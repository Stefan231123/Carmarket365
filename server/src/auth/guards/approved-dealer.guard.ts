import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { User, UserRole, DealerStatus } from '../../users/user.entity';

/**
 * Admins, or active dealers an admin has approved. The DEALER role alone is
 * self-assigned at sign-up, so it proves nothing. Use after JwtAuthGuard.
 */
@Injectable()
export class ApprovedDealerGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const user: User | undefined = GqlExecutionContext.create(context).getContext().req.user;
    if (!user) return false;
    if (user.role === UserRole.ADMIN) return true;
    return user.role === UserRole.DEALER && user.dealerStatus === DealerStatus.APPROVED && user.isActive;
  }
}
