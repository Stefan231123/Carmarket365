import { Injectable, NotFoundException, ForbiddenException, BadRequestException, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, In, Not } from 'typeorm';
import { Conversation } from './conversation.entity';
import { Message } from './message.entity';
import { Car } from '../cars/car.entity';
import { User } from '../users/user.entity';
import { EmailService } from '../common/email/email.service';
import { PushService } from '../common/push/push.service';

/** Email the recipient if a message stays unread this long. */
const UNREAD_EMAIL_AFTER_MS = 6 * 60 * 60 * 1000; // 6 hours

@Injectable()
export class MessagingService {
  private readonly logger = new Logger(MessagingService.name);

  constructor(
    @InjectRepository(Conversation) private readonly conversations: Repository<Conversation>,
    @InjectRepository(Message) private readonly messages: Repository<Message>,
    @InjectRepository(Car) private readonly cars: Repository<Car>,
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly emailService: EmailService,
    private readonly pushService: PushService,
  ) {}

  private assertParticipant(conv: Conversation, userId: string): void {
    if (conv.buyerId !== userId && conv.sellerId !== userId) {
      throw new ForbiddenException('You are not a participant in this conversation');
    }
  }

  /** Unread messages in a conversation that the user did NOT send. */
  private async unreadCountFor(conversationId: string, userId: string): Promise<number> {
    return this.messages
      .createQueryBuilder('m')
      .where('m.conversationId = :conversationId', { conversationId })
      .andWhere('m.senderId != :userId', { userId })
      .andWhere('m.isRead = false')
      .getCount();
  }

  /**
   * Start a conversation about a listing (or return the existing one) and post
   * the first message. The seller is derived from the car; a user cannot start a
   * conversation with themselves.
   */
  async startConversation(carId: string, content: string, buyerId: string): Promise<Conversation> {
    const body = content?.trim();
    if (!body) throw new BadRequestException('Message content is required');

    const car = await this.cars.findOne({ where: { id: carId } });
    if (!car) throw new NotFoundException('Car not found');
    if (car.sellerId === buyerId) {
      throw new BadRequestException('You cannot start a conversation on your own listing');
    }

    let conv = await this.conversations.findOne({
      where: { carId, buyerId, sellerId: car.sellerId },
    });
    if (!conv) {
      conv = await this.conversations.save(
        this.conversations.create({ carId, buyerId, sellerId: car.sellerId, lastMessageAt: new Date() }),
      );
    }

    await this.postMessage(conv.id, buyerId, body);
    return this.getConversation(conv.id, buyerId);
  }

  /** Post a message to an existing conversation (participants only). */
  async sendMessage(conversationId: string, senderId: string, content: string): Promise<Message> {
    const body = content?.trim();
    if (!body) throw new BadRequestException('Message content is required');

    const conv = await this.conversations.findOne({ where: { id: conversationId } });
    if (!conv) throw new NotFoundException('Conversation not found');
    this.assertParticipant(conv, senderId);

    return this.postMessage(conversationId, senderId, body);
  }

  private async postMessage(conversationId: string, senderId: string, content: string): Promise<Message> {
    const saved = await this.messages.save(
      this.messages.create({ conversationId, senderId, content, isRead: false }),
    );
    await this.conversations.update(conversationId, { lastMessageAt: new Date() });
    // Fire a push to the recipient — best-effort, never blocks the reply.
    void this.pushNewMessage(conversationId, senderId, content).catch(() => {});
    // Reload with the sender relation: `save()` doesn't populate relations, and
    // Message.sender is a non-nullable GraphQL field, so returning the bare
    // entity makes `sendMessage { sender { ... } }` fail to resolve.
    return this.messages.findOneOrFail({ where: { id: saved.id }, relations: ['sender'] });
  }

  /** Push-notify the other participant about a new message (best-effort). */
  private async pushNewMessage(conversationId: string, senderId: string, content: string): Promise<void> {
    const conv = await this.conversations.findOne({ where: { id: conversationId } });
    if (!conv) return;
    const recipientId = senderId === conv.buyerId ? conv.sellerId : conv.buyerId;
    const [recipient, sender] = await Promise.all([
      this.users.findOne({ where: { id: recipientId } }),
      this.users.findOne({ where: { id: senderId } }),
    ]);
    if (!recipient?.expoPushToken) return;
    await this.pushService.sendToTokens([recipient.expoPushToken], {
      title: sender?.name || 'New message',
      body: content.length > 120 ? `${content.slice(0, 117)}…` : content,
      data: { type: 'message', conversationId },
    });
  }

  /** Conversations the user participates in, newest activity first, with unread counts. */
  async getMyConversations(userId: string): Promise<Conversation[]> {
    const rows = await this.conversations.find({
      where: [{ buyerId: userId }, { sellerId: userId }],
      order: { lastMessageAt: 'DESC' },
    });
    for (const c of rows) {
      c.unreadCount = await this.unreadCountFor(c.id, userId);
    }
    return rows;
  }

  /** A single conversation with its messages (participants only). */
  async getConversation(id: string, userId: string): Promise<Conversation> {
    const conv = await this.conversations.findOne({
      where: { id },
      relations: ['messages', 'messages.sender'],
      order: { messages: { createdAt: 'ASC' } },
    });
    if (!conv) throw new NotFoundException('Conversation not found');
    this.assertParticipant(conv, userId);
    conv.unreadCount = await this.unreadCountFor(id, userId);
    return conv;
  }

  /** Mark every message the user did NOT send as read. Returns count updated. */
  async markRead(conversationId: string, userId: string): Promise<number> {
    const conv = await this.conversations.findOne({ where: { id: conversationId } });
    if (!conv) throw new NotFoundException('Conversation not found');
    this.assertParticipant(conv, userId);

    const res = await this.messages
      .createQueryBuilder()
      .update(Message)
      .set({ isRead: true })
      .where('conversationId = :conversationId', { conversationId })
      .andWhere('senderId != :userId', { userId })
      .andWhere('isRead = false')
      .execute();
    return res.affected ?? 0;
  }

  /** Total unread messages across all the user's conversations. */
  async totalUnread(userId: string): Promise<number> {
    return this.messages
      .createQueryBuilder('m')
      .innerJoin(Conversation, 'c', 'c.id = m.conversationId')
      .where('(c.buyerId = :userId OR c.sellerId = :userId)', { userId })
      .andWhere('m.senderId != :userId', { userId })
      .andWhere('m.isRead = false')
      .getCount();
  }

  /**
   * Email recipients who have had a message sitting unread for over 6 hours and
   * haven't yet been notified. One email per conversation+recipient; the covered
   * messages are then flagged so we never email about them again. Returns the
   * number of notification emails sent (used by tests).
   */
  @Cron(CronExpression.EVERY_30_MINUTES)
  async handleUnreadNotifications(): Promise<void> {
    try {
      await this.notifyStaleUnread();
    } catch (err) {
      this.logger.error(`Unread-notification job failed: ${(err as Error).message}`);
    }
  }

  async notifyStaleUnread(maxAgeMs: number = UNREAD_EMAIL_AFTER_MS, now: Date = new Date()): Promise<number> {
    const cutoff = new Date(now.getTime() - maxAgeMs);

    const pending = await this.messages.find({
      where: { isRead: false, emailNotified: false, createdAt: LessThanOrEqual(cutoff) },
      relations: ['conversation', 'conversation.buyer', 'conversation.seller', 'conversation.car'],
      order: { createdAt: 'ASC' },
    });

    // Group by conversation + recipient (the participant who is NOT the sender).
    const groups = new Map<string, { recipient: { id: string; email: string; name: string }; carTitle: string; conversationId: string; ids: string[] }>();
    for (const m of pending) {
      const conv = m.conversation;
      if (!conv) continue;
      const recipientUser = m.senderId === conv.buyerId ? conv.seller : conv.buyer;
      if (!recipientUser?.email) continue;
      const key = `${conv.id}:${recipientUser.id}`;
      const carTitle = conv.car ? `${conv.car.year} ${conv.car.make} ${conv.car.model}` : 'your listing';
      const group = groups.get(key) ?? {
        recipient: { id: recipientUser.id, email: recipientUser.email, name: recipientUser.name || '' },
        carTitle,
        conversationId: conv.id,
        ids: [],
      };
      group.ids.push(m.id);
      groups.set(key, group);
    }

    let sent = 0;
    for (const group of groups.values()) {
      // Only ever email a recipient once per thread: if any earlier message from
      // the other party in this conversation was already notified, don't send a
      // second email — just flag these so they aren't reconsidered.
      const priorEmail = await this.messages.count({
        where: { conversationId: group.conversationId, senderId: Not(group.recipient.id), emailNotified: true },
      });
      if (priorEmail > 0) {
        await this.messages.update({ id: In(group.ids) }, { emailNotified: true });
        continue;
      }

      const ok = await this.emailService
        .sendNewMessageEmail(group.recipient.email, group.recipient.name || '', group.carTitle, group.conversationId, group.ids.length)
        .catch((err) => {
          this.logger.warn(`Failed to send unread-message email: ${err.message}`);
          return false;
        });
      if (ok) {
        await this.messages.update({ id: In(group.ids) }, { emailNotified: true });
        sent += 1;
      }
    }
    if (sent > 0) this.logger.log(`Sent ${sent} unread-message notification email(s)`);
    return sent;
  }
}
