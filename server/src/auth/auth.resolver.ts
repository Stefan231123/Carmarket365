import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { UnauthorizedException } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RecaptchaService } from '../common/recaptcha/recaptcha.service';
import { LoginInput, RegisterInput } from './dto/auth.input';
import { AuthResponse } from './dto/auth.response';

// In production the API is served from api.carmarket365.com while the site is
// on www.carmarket365.com. Scoping the cookie to the parent domain makes it
// valid on both, so it counts as first-party rather than a third-party cookie
// (which Safari's tracking prevention and Chrome's 3p-cookie phase-out block).
const COOKIE_DOMAIN =
  process.env.COOKIE_DOMAIN ||
  (process.env.NODE_ENV === 'production' ? '.carmarket365.com' : undefined);

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: (process.env.NODE_ENV === 'production' ? 'none' : 'lax') as 'none' | 'lax',
  maxAge: 90 * 24 * 60 * 60 * 1000, // 90 days
  path: '/',
  ...(COOKIE_DOMAIN ? { domain: COOKIE_DOMAIN } : {}),
};

@Resolver()
export class AuthResolver {
  constructor(
    private readonly authService: AuthService,
    private readonly recaptchaService: RecaptchaService,
  ) {}

  private setAuthCookie(res: Response, token: string) {
    res.cookie('access_token', token, COOKIE_OPTIONS);
  }

  private clearAuthCookie(res: Response) {
    // Domain must match how the cookie was set, or the browser won't clear it.
    res.clearCookie('access_token', {
      path: '/',
      httpOnly: true,
      ...(COOKIE_DOMAIN ? { domain: COOKIE_DOMAIN } : {}),
    });
  }

  /**
   * reCAPTCHA v3 is web-only, so the first-party mobile app can't produce a
   * token. It identifies itself with a header; requests from it skip the CAPTCHA
   * check. Brute force is still bounded by the 5/min auth rate limiter.
   */
  /**
   * The returned user's private fields (email, phone…) only resolve for the
   * viewer on req.user. No auth guard runs on sign-in, so set it here.
   */
  private setViewer(req: Request | undefined, user: unknown): void {
    if (req) (req as any).user = user;
  }

  private isTrustedMobileClient(req?: Request): boolean {
    const expected = process.env.MOBILE_APP_CLIENT || 'carmarket365-mobile';
    return req?.headers?.['x-app-client'] === expected;
  }

  @Mutation(() => AuthResponse, { description: 'Authenticate with email and password. Sets httpOnly cookie.' })
  @Throttle({ auth: { ttl: 60000, limit: 5 } })
  async login(
    @Args('input') loginInput: LoginInput,
    @Args('captchaToken', { nullable: true }) captchaToken: string | undefined,
    @Context() ctx: { req: Request; res: Response },
  ): Promise<AuthResponse> {
    const isHuman = this.isTrustedMobileClient(ctx.req) || (await this.recaptchaService.verify(captchaToken, 'login'));
    if (!isHuman) {
      throw new UnauthorizedException('CAPTCHA verification failed');
    }
    const result = await this.authService.login(loginInput);
    this.setAuthCookie(ctx.res, result.access_token);
    this.setViewer(ctx.req, result.user);
    return result;
  }

  @Mutation(() => AuthResponse, { description: 'Register a new user or dealer account. Requires reCAPTCHA.' })
  @Throttle({ auth: { ttl: 60000, limit: 3 } })
  async register(
    @Args('input') registerInput: RegisterInput,
    @Args('captchaToken', { nullable: true }) captchaToken: string | undefined,
    @Context() ctx: { req: Request; res: Response },
  ): Promise<AuthResponse> {
    const isHuman = this.isTrustedMobileClient(ctx.req) || (await this.recaptchaService.verify(captchaToken, 'register'));
    if (!isHuman) {
      throw new UnauthorizedException('CAPTCHA verification failed');
    }
    const result = await this.authService.register(registerInput);
    this.setAuthCookie(ctx.res, result.access_token);
    this.setViewer(ctx.req, result.user);
    return result;
  }

  @Mutation(() => AuthResponse, { description: 'Login or register via Google OAuth.' })
  @Throttle({ auth: { ttl: 60000, limit: 5 } })
  async socialLogin(
    @Args('provider') provider: string,
    @Args('token') token: string,
    @Args('email') email: string,
    @Args('name', { nullable: true }) name: string | undefined,
    @Context() ctx: { req: Request; res: Response },
  ): Promise<AuthResponse> {
    const result = await this.authService.socialLogin(provider, token, email, name);
    this.setAuthCookie(ctx.res, result.access_token);
    this.setViewer(ctx.req, result.user);
    return result;
  }

  @Mutation(() => Boolean, { description: 'Logout and clear authentication cookie.' })
  async logout(
    @Context() ctx: { res: Response },
  ): Promise<boolean> {
    this.clearAuthCookie(ctx.res);
    return true;
  }

  @Mutation(() => Boolean)
  @Throttle({ auth: { ttl: 60000, limit: 5 } })
  async sendContactMessage(
    @Args('name') name: string,
    @Args('email') email: string,
    @Args('subject') subject: string,
    @Args('inquiryType') inquiryType: string,
    @Args('message') message: string,
    @Args('phone', { nullable: true }) phone?: string,
    @Args('captchaToken', { nullable: true }) captchaToken?: string,
  ): Promise<boolean> {
    const isHuman = await this.recaptchaService.verify(captchaToken, 'contact');
    if (!isHuman) {
      throw new UnauthorizedException('CAPTCHA verification failed');
    }
    return this.authService.sendContactMessage(name, email, phone, subject, inquiryType, message);
  }

  @Mutation(() => Boolean)
  async verifyEmail(
    @Args('token') token: string,
    @Args('email') email: string,
  ): Promise<boolean> {
    return this.authService.verifyEmail(token, email);
  }

  @Mutation(() => Boolean)
  @Throttle({ auth: { ttl: 60000, limit: 3 } })
  async resendVerificationEmail(
    @Args('email') email: string,
  ): Promise<boolean> {
    return this.authService.resendVerificationEmail(email);
  }

  @Mutation(() => Boolean)
  @Throttle({ auth: { ttl: 60000, limit: 3 } })
  async requestPasswordReset(
    @Args('email') email: string,
    @Args('captchaToken', { nullable: true }) captchaToken: string | undefined,
  ): Promise<boolean> {
    const isHuman = await this.recaptchaService.verify(captchaToken, 'request_password_reset');
    if (!isHuman) {
      throw new UnauthorizedException('CAPTCHA verification failed');
    }
    return this.authService.requestPasswordReset(email);
  }

  @Mutation(() => Boolean)
  @Throttle({ auth: { ttl: 60000, limit: 3 } })
  async resetPassword(
    @Args('token') token: string,
    @Args('email') email: string,
    @Args('newPassword') newPassword: string,
    @Args('captchaToken', { nullable: true }) captchaToken: string | undefined,
  ): Promise<boolean> {
    const isHuman = await this.recaptchaService.verify(captchaToken, 'reset_password');
    if (!isHuman) {
      throw new UnauthorizedException('CAPTCHA verification failed');
    }
    return this.authService.resetPassword(token, email, newPassword);
  }
}
