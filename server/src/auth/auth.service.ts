import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OAuth2Client } from 'google-auth-library';
import appleSignin from 'apple-signin-auth';
import * as crypto from 'crypto';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { EmailService } from '../common/email/email.service';
import { CrmService } from '../common/crm/crm.service';
import { LoginInput, RegisterInput } from './dto/auth.input';
import { AuthResponse } from './dto/auth.response';
import { User, UserRole } from '../users/user.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
    private readonly crmService: CrmService,
  ) {}

  /**
   * Failed password attempts per email. The mobile app can't run reCAPTCHA, so
   * per-IP throttling is the only other brake on login; this stops guessing
   * against one account spread across many addresses.
   */
  private readonly failedLogins = new Map<string, { count: number; since: number }>();
  private static readonly LOCKOUT_ATTEMPTS = 10;
  private static readonly LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

  private assertNotLockedOut(key: string): void {
    const entry = this.failedLogins.get(key);
    if (!entry) return;
    if (Date.now() - entry.since > AuthService.LOCKOUT_WINDOW_MS) {
      this.failedLogins.delete(key);
      return;
    }
    if (entry.count >= AuthService.LOCKOUT_ATTEMPTS) {
      throw new UnauthorizedException('Too many failed attempts. Try again in 15 minutes or reset your password.');
    }
  }

  private recordFailedLogin(key: string): void {
    const now = Date.now();
    if (this.failedLogins.size > 10000) {
      for (const [k, v] of this.failedLogins) {
        if (now - v.since > AuthService.LOCKOUT_WINDOW_MS) this.failedLogins.delete(k);
      }
    }
    const entry = this.failedLogins.get(key);
    if (!entry || now - entry.since > AuthService.LOCKOUT_WINDOW_MS) {
      this.failedLogins.set(key, { count: 1, since: now });
    } else {
      entry.count += 1;
    }
  }

  async login(loginInput: LoginInput): Promise<AuthResponse> {
    const key = loginInput.email.trim().toLowerCase();
    this.assertNotLockedOut(key);

    const user = await this.usersService.findByEmail(loginInput.email);
    if (!user) {
      this.recordFailedLogin(key);
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.usersService.validatePassword(user, loginInput.password);
    if (!isPasswordValid) {
      this.recordFailedLogin(key);
      throw new UnauthorizedException('Invalid credentials');
    }
    this.failedLogins.delete(key);

    if (!user.isActive) {
      throw new UnauthorizedException('This account has been suspended. Contact info@carmarket365.com.');
    }

    const access_token = this.generateJwtToken(user);

    return {
      user,
      access_token,
    };
  }

  async register(registerInput: RegisterInput): Promise<AuthResponse> {
    // Auto-assign DEALER role if dealer fields are provided, otherwise USER
    const role = registerInput.dealerName ? UserRole.DEALER : UserRole.USER;
    const user = await this.usersService.create(registerInput, role);
    const access_token = this.generateJwtToken(user);

    // Send welcome email (fire-and-forget). The old verification link flow is
    // parked — the verify-email UI still exists for OAuth/legacy paths, but
    // password signup no longer forces a click-through step users complained
    // was broken. Owners can re-enable sendVerificationToken() here when the
    // verify flow is polished.
    this.emailService
      .sendWelcomeEmail(user.email, user.name || '')
      .catch((err) =>
        this.logger.warn(`Failed to send welcome email: ${err.message}`),
      );

    // Push every new signup into the CRM as a Person; dealers also get a
    // Company linked to that Person (fire-and-forget, no-ops if unconfigured)
    this.crmService.syncUserRegistration({
      email: user.email,
      firstName: registerInput.name?.split(' ')[0],
      lastName: registerInput.name?.split(' ').slice(1).join(' ') || undefined,
      phone: registerInput.dealerPhoneNumber,
      dealerName: registerInput.dealerName,
      dealerAddress: registerInput.dealerAddress,
      dealerCity: registerInput.dealerCity,
      dealerPhoneNumber: registerInput.dealerPhoneNumber,
    }).catch(err => this.logger.warn(`Failed to sync user to CRM: ${err.message}`));

    return {
      user,
      access_token,
    };
  }

  async verifyEmail(token: string, email: string): Promise<boolean> {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.emailVerificationToken) {
      return false;
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    if (hashedToken !== user.emailVerificationToken) {
      return false;
    }

    await this.usersService.verifyEmail(user.id);
    return true;
  }

  async resendVerificationEmail(email: string): Promise<boolean> {
    const user = await this.usersService.findByEmail(email);
    if (!user || user.isEmailVerified) {
      // Don't reveal user existence
      return true;
    }

    await this.sendVerificationToken(user);
    return true;
  }

  private async sendVerificationToken(user: User): Promise<void> {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    await this.usersService.setEmailVerificationToken(user.id, hashedToken);

    await this.emailService.sendVerificationEmail(
      user.email,
      user.name || '',
      rawToken,
    );
  }

  async socialLogin(
    provider: string,
    token: string,
    email: string,
    name?: string,
  ): Promise<AuthResponse> {
    let verifiedEmail: string;
    let verifiedName: string | undefined;
    let avatarUrl: string | undefined;

    if (provider === 'google') {
      // Accept any of the configured client IDs as a valid audience. The mobile
      // app (expo-auth-session) issues per-platform ID tokens whose `aud` is the
      // web, iOS, or Android client ID, so we verify against all of them.
      // GOOGLE_CLIENT_IDS is a comma-separated list; GOOGLE_CLIENT_ID kept for back-compat.
      const googleClientIds = (
        process.env.GOOGLE_CLIENT_IDS ||
        process.env.GOOGLE_CLIENT_ID ||
        ''
      )
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);
      if (googleClientIds.length === 0) {
        throw new UnauthorizedException('Google OAuth is not configured');
      }

      const client = new OAuth2Client(googleClientIds[0]);
      try {
        const ticket = await client.verifyIdToken({
          idToken: token,
          audience: googleClientIds,
        });
        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
          throw new Error('Invalid Google token payload');
        }
        // Google can issue tokens for addresses it hasn't verified (e.g. some
        // Workspace domains); trusting those would let anyone sign in to an
        // existing account by its email.
        if (payload.email_verified !== true) {
          throw new Error('Google email not verified');
        }
        verifiedEmail = payload.email;
        verifiedName = payload.name || name;
        avatarUrl = payload.picture;
      } catch (err) {
        this.logger.warn(`Google token verification failed: ${err}`);
        throw new UnauthorizedException('Invalid Google token');
      }
    } else if (provider === 'apple') {
      // Apple's identity token audience is the app's bundle ID for native Sign in
      // with Apple (as opposed to a web client ID for the browser flow).
      const appleClientIds = (process.env.APPLE_CLIENT_IDS || 'com.carmarket365.app')
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);

      try {
        const payload = await appleSignin.verifyIdToken(token, {
          audience: appleClientIds,
        });
        if (!payload.email) {
          throw new Error('Invalid Apple token payload');
        }
        verifiedEmail = payload.email;
        verifiedName = name;
      } catch (err) {
        this.logger.warn(`Apple token verification failed: ${err}`);
        throw new UnauthorizedException('Invalid Apple token');
      }
    } else {
      throw new UnauthorizedException(`Unsupported OAuth provider: ${provider}`);
    }

    // Find or create user
    const user = await this.usersService.findOrCreateOAuthUser(
      verifiedEmail,
      verifiedName,
      provider,
      avatarUrl,
    );

    const access_token = this.generateJwtToken(user);

    // Send welcome email for new users (fire-and-forget)
    if (!user.lastLoginAt) {
      this.emailService.sendWelcomeEmail(user.email, user.name || '').catch(err =>
        this.logger.warn(`Failed to send welcome email: ${err.message}`),
      );

      // New OAuth signup — sync to CRM as a Person (deduped by email)
      this.crmService.syncUserRegistration({
        email: user.email,
        firstName: user.firstName ?? undefined,
        lastName: user.lastName ?? undefined,
        phone: user.phone ?? undefined,
      }).catch(err => this.logger.warn(`Failed to sync OAuth user to CRM: ${err.message}`));
    }

    return { user, access_token };
  }

  async sendContactMessage(
    name: string,
    email: string,
    phone: string | undefined,
    subject: string,
    inquiryType: string,
    message: string,
  ): Promise<boolean> {
    const result = await this.emailService.sendContactFormEmail(name, email, phone, subject, inquiryType, message);

    // Send auto-reply confirmation to sender (fire-and-forget)
    this.emailService.sendContactAutoReplyEmail(email, name).catch(err =>
      this.logger.warn(`Failed to send contact auto-reply: ${err.message}`),
    );

    return result;
  }

  async requestPasswordReset(email: string): Promise<boolean> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // Don't reveal whether email exists — always return true
      return true;
    }

    // Generate a secure random token
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.usersService.setPasswordResetToken(user.id, hashedToken, expires);

    // Send email with the raw token (user will present it back to verify)
    this.emailService.sendPasswordResetEmail(user.email, user.name || '', rawToken, user.languagePreference).catch(err =>
      this.logger.warn(`Failed to send password reset email: ${err.message}`),
    );

    return true;
  }

  async resetPassword(token: string, email: string, newPassword: string): Promise<boolean> {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.passwordResetToken || !user.passwordResetExpires) {
      throw new UnauthorizedException('Invalid or expired reset token');
    }

    // Check expiry
    if (new Date() > user.passwordResetExpires) {
      throw new UnauthorizedException('Reset token has expired');
    }

    // Verify token
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    if (hashedToken !== user.passwordResetToken) {
      throw new UnauthorizedException('Invalid or expired reset token');
    }

    // Hash new password and save
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.updatePassword(user.id, hashedPassword);
    // Accounts created by bulk import are activated by setting a password.
    await this.usersService.activatePendingAccount(user);

    // Notify user that their password was changed (security notice)
    this.emailService.sendPasswordChangedEmail(user.email, user.name || '').catch(err =>
      this.logger.warn(`Failed to send password changed email: ${err.message}`),
    );

    return true;
  }

  async validateUser(userId: string): Promise<User | null> {
    return this.usersService.findById(userId);
  }

  private generateJwtToken(user: User): string {
    const payload = { 
      email: user.email, 
      sub: user.id,
      role: user.role,
    };
    
    return this.jwtService.sign(payload);
  }
}