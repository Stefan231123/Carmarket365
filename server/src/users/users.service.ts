import { Injectable, NotFoundException, ConflictException, Logger, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User, UserRole, DealerStatus } from './user.entity';
import { SavedCar } from './saved-car.entity';
import { BadRequestException } from '@nestjs/common';
import { SearchAlert } from './search-alert.entity';
import { Car } from '../cars/car.entity';
import { CarInquiry } from '../cars/car-inquiry.entity';
import { CarView } from '../cars/car-view.entity';
import { CarImage } from '../cars/car-image.entity';
import { RegisterInput } from '../auth/dto/auth.input';
import * as bcrypt from 'bcryptjs';
import { S3Service } from '../common/s3/s3.service';
import { DealerProfileChanges, dealerProfilePatch } from './dealer-profile';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(SavedCar)
    private readonly savedCarRepository: Repository<SavedCar>,
    @InjectRepository(SearchAlert)
    private readonly searchAlertRepository: Repository<SearchAlert>,
    private readonly dataSource: DataSource,
    private readonly s3Service: S3Service,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      relations: ['cars'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      relations: ['cars'],
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      relations: ['cars'],
    });
  }

  /** Store (or clear) a user's Expo push token for mobile notifications. */
  async setPushToken(userId: string, token: string): Promise<void> {
    await this.userRepository.update(userId, { expoPushToken: token });
  }

  async create(registerInput: RegisterInput, role: UserRole = UserRole.USER): Promise<User> {
    // Check if user already exists
    const existingUser = await this.findByEmail(registerInput.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(registerInput.password, saltRounds);

    // The form sends one "name"; the table stores first and last name.
    // Spreading "name" straight in was silently dropped, leaving users nameless.
    const { name, ...fields } = registerInput;
    const [firstName, ...rest] = (name ?? '').trim().split(/\s+/).filter(Boolean);

    // Create user with server-assigned role (never from client input)
    const user = this.userRepository.create({
      ...fields,
      firstName,
      lastName: rest.join(' ') || undefined,
      password: hashedPassword,
      role,
      // Dealers wait for an admin to approve them
      ...(role === UserRole.DEALER ? { dealerStatus: DealerStatus.PENDING } : {}),
    });

    return this.userRepository.save(user);
  }

  async updateSavedListings(userId: string, carId: string, action: 'add' | 'remove'): Promise<User> {
    // This method will be replaced with SavedCar entity operations
    // For now, return the user without modification
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findOrCreateOAuthUser(
    email: string,
    name: string | undefined,
    provider: string,
    avatarUrl?: string,
  ): Promise<User> {
    const existingUser = await this.findByEmail(email);

    if (existingUser) {
      if (!existingUser.isActive) {
        // A bulk-imported seller who never activated proves ownership of the
        // email by signing in with Google/Apple, which activates the account.
        // Anyone who has signed in before and is now inactive was suspended.
        if (existingUser.lastLoginAt) {
          throw new UnauthorizedException('This account has been suspended. Contact info@carmarket365.com.');
        }
        existingUser.isActive = true;
        existingUser.isEmailVerified = true;
        // The activation link is spent; TypeORM skips undefined, so null it.
        Object.assign(existingUser, { passwordResetToken: null, passwordResetExpires: null });
      }
      // Update provider info and last login
      existingUser.authProvider = provider;
      existingUser.lastLoginAt = new Date();
      if (avatarUrl && !existingUser.avatarUrl) {
        existingUser.avatarUrl = avatarUrl;
      }
      return this.userRepository.save(existingUser);
    }

    // Create new OAuth user (no password needed)
    const [firstName, ...lastParts] = (name || email.split('@')[0]).split(' ');
    const lastName = lastParts.join(' ') || undefined;

    const user = this.userRepository.create({
      email,
      firstName,
      lastName,
      authProvider: provider,
      avatarUrl,
      role: UserRole.USER,
      isEmailVerified: true, // OAuth emails are pre-verified
      isActive: true,
    });

    return this.userRepository.save(user);
  }

  async setEmailVerificationToken(userId: string, hashedToken: string): Promise<void> {
    await this.userRepository.update(userId, {
      emailVerificationToken: hashedToken,
      isEmailVerified: false,
    });
  }

  async verifyEmail(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      isEmailVerified: true,
      emailVerificationToken: null as any,
    });
  }

  async setPasswordResetToken(userId: string, hashedToken: string, expires: Date): Promise<void> {
    await this.userRepository.update(userId, {
      passwordResetToken: hashedToken,
      passwordResetExpires: expires,
    });
  }

  async updatePassword(userId: string, hashedPassword: string): Promise<void> {
    // null, not undefined: TypeORM skips undefined columns, which left a used
    // reset link valid until it expired.
    await this.userRepository.update(userId, {
      password: hashedPassword,
      passwordResetToken: null as any,
      passwordResetExpires: null as any,
    });
  }

  /**
   * Activate an account that was created for someone (bulk import) once they
   * prove control of the inbox by setting a password. Accounts that have
   * logged in before and are inactive were suspended and stay that way.
   */
  async activatePendingAccount(user: User): Promise<void> {
    if (user.isActive || user.lastLoginAt) return;
    await this.userRepository.update(user.id, { isActive: true, isEmailVerified: true });
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    if (!user.password) return false;
    return bcrypt.compare(password, user.password);
  }

  // --- GDPR: Right to Data Portability (Art. 20) ---

  async exportUserData(userId: string): Promise<Record<string, unknown>> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['cars', 'cars.images', 'savedCars', 'savedCars.car', 'searchAlerts'],
    });
    if (!user) throw new NotFoundException('User not found');

    const inquiries = await this.dataSource.getRepository(CarInquiry).find({
      where: { userId },
      relations: ['car'],
    });

    const views = await this.dataSource.getRepository(CarView).find({
      where: { userId },
      relations: ['car'],
    });

    // Internal fields and loaded relations stay out of the profile block; each
    // relation is exported below with only the fields that belong to this user.
    const {
      password,
      passwordResetToken,
      passwordResetExpires,
      emailVerificationToken,
      cars,
      savedCars,
      searchAlerts,
      ...profileData
    } = user;

    return {
      exportedAt: new Date().toISOString(),
      profile: profileData,
      listings: (cars || []).map(car => ({
        id: car.id,
        make: car.make,
        model: car.model,
        year: car.year,
        price: car.price,
        mileage: car.mileage,
        description: car.description,
        contactPhone: car.contactPhone,
        contactEmail: car.contactEmail,
        location: car.location,
        createdAt: car.createdAt,
        images: (car.images || []).map(img => ({ url: img.url, isMain: img.isMain })),
      })),
      savedCars: (savedCars || []).map(sc => ({
        carId: sc.carId,
        make: sc.car?.make,
        model: sc.car?.model,
        savedAt: sc.createdAt,
      })),
      searchAlerts: (searchAlerts || []).map(sa => ({
        name: sa.name,
        make: sa.make,
        model: sa.model,
        priceFrom: sa.priceFrom,
        priceTo: sa.priceTo,
        frequency: sa.frequency,
        isActive: sa.isActive,
        createdAt: sa.createdAt,
      })),
      inquiries: inquiries.map(inq => ({
        carId: inq.carId,
        carMake: inq.car?.make,
        carModel: inq.car?.model,
        type: inq.type,
        message: inq.message,
        status: inq.status,
        createdAt: inq.createdAt,
      })),
      viewHistory: views.map(v => ({
        carId: v.carId,
        viewedAt: v.createdAt,
      })),
      preferences: {
        marketingEmailsEnabled: user.marketingEmailsEnabled,
        smsNotificationsEnabled: user.smsNotificationsEnabled,
        languagePreference: user.languagePreference,
        countryPreference: user.countryPreference,
      },
    };
  }

  // --- GDPR: Right to Erasure / Right to be Forgotten (Art. 17) ---

  async deleteAccount(userId: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['cars', 'cars.images'],
    });
    if (!user) throw new NotFoundException('User not found');

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Anonymize inquiries (preserve for seller records but remove PII)
      await queryRunner.manager.update(CarInquiry, { userId }, {
        userId: null,
        name: '[Deleted User]',
        email: '[deleted]',
        phone: null,
        ipAddress: null,
        userAgent: null,
      } as Partial<CarInquiry>);

      // 2. Anonymize car views
      await queryRunner.manager.update(CarView, { userId }, {
        userId: null,
        ipAddress: null,
        userAgent: null,
      } as Partial<CarView>);

      // 3. Delete car images for user's listings
      for (const car of user.cars || []) {
        await queryRunner.manager.delete(CarImage, { carId: car.id });
      }

      // 4. Delete user's car listings
      await queryRunner.manager.delete(Car, { sellerId: userId });

      // 5. SavedCars and SearchAlerts cascade automatically via onDelete: CASCADE,
      //    so take this user's saves out of the other sellers' counters first
      await queryRunner.query(
        `UPDATE "cars" SET "favoriteCount" = GREATEST("favoriteCount" - 1, 0)
         WHERE "id" IN (SELECT "carId" FROM "saved_cars" WHERE "userId" = $1)`,
        [userId],
      );

      // 6. Delete the user account
      await queryRunner.manager.delete(User, { id: userId });

      await queryRunner.commitTransaction();
      this.logger.log(`Account deleted for user ${userId} (GDPR Art. 17)`);
      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.logger.error(`Failed to delete account for user ${userId}`, error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  // --- Preferences ---

  async updateLanguagePreference(
    userId: string,
    languageCode: string,
    countryCode?: string,
  ): Promise<User> {
    await this.userRepository.update(userId, {
      languagePreference: languageCode,
      ...(countryCode ? { countryPreference: countryCode } : {}),
    });
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateCookieConsent(userId: string, accepted: boolean): Promise<User> {
    await this.userRepository.update(userId, {
      cookieConsent: accepted,
      cookieConsentAt: new Date(),
    });
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  // --- GDPR: Marketing Preferences ---

  async updateMarketingPreferences(
    userId: string,
    marketingEmails: boolean,
    smsNotifications: boolean,
  ): Promise<User> {
    await this.userRepository.update(userId, {
      marketingEmailsEnabled: marketingEmails,
      smsNotificationsEnabled: smsNotifications,
    });
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async getApprovedDealers(): Promise<User[]> {
    return this.userRepository.find({
      where: { role: UserRole.DEALER, dealerStatus: DealerStatus.APPROVED, isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async updateProfile(
    userId: string,
    data: { firstName?: string; lastName?: string; phone?: string; avatarUrl?: string },
    dealer: DealerProfileChanges = {},
  ): Promise<User> {
    // Strip undefined so we don't stomp existing fields with null.
    const patch: Partial<User> = {};
    if (data.firstName !== undefined) patch.firstName = data.firstName;
    if (data.lastName !== undefined) patch.lastName = data.lastName;
    if (data.phone !== undefined) patch.phone = data.phone;
    const current = await this.userRepository.findOne({ where: { id: userId } });
    if (!current) throw new NotFoundException('User not found');

    if (data.avatarUrl !== undefined && data.avatarUrl !== current.avatarUrl) {
      // Only our own uploads (or clearing it). Clients re-send the current
      // value, e.g. a Google profile photo, which is left alone.
      const ownUpload = ['avatars', 'images', 'thumbnails'].some((folder) =>
        this.s3Service.isUploadIn(`${folder}/${userId}`, data.avatarUrl!),
      );
      if (data.avatarUrl !== '' && !ownUpload) {
        throw new BadRequestException('Profile photo must be uploaded through CarMarket365');
      }
      patch.avatarUrl = data.avatarUrl;
    }
    // Dealer fields are ignored for other accounts
    if (current.role === UserRole.DEALER) {
      Object.assign(
        patch,
        dealerProfilePatch(dealer, current, (url) => this.s3Service.isUploadIn(`avatars/${userId}`, url)),
      );
    }
    if (Object.keys(patch).length > 0) {
      await this.userRepository.update(userId, patch);
    }
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    if (!user.password) {
      throw new Error('Cannot change password for OAuth accounts');
    }

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) {
      throw new Error('Current password is incorrect');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.userRepository.update(userId, { password: hashedPassword });
    return true;
  }
}