import { ExecutionContext, Injectable } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerRequest } from '@nestjs/throttler';
import { THROTTLER_LIMIT } from '@nestjs/throttler/dist/throttler.constants';
import { GqlExecutionContext } from '@nestjs/graphql';
import { clientIp } from '../client-ip';

@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const contextType = context.getType<string>();
    if (contextType === 'graphql') {
      const gqlCtx = GqlExecutionContext.create(context);
      const ctx = gqlCtx.getContext();
      return { req: ctx.req, res: ctx.res };
    }
    const http = context.switchToHttp();
    return { req: http.getRequest(), res: http.getResponse() };
  }

  /**
   * Nest applies every named throttler to every route. Only `default` should
   * work like that; the others count only where a route asks for them with
   * `@Throttle({ <name>: ... })`.
   */
  protected async handleRequest(props: ThrottlerRequest): Promise<boolean> {
    const { context, throttler } = props;
    if (throttler.name !== 'default') {
      const declared = this.reflector.getAllAndOverride(THROTTLER_LIMIT + throttler.name, [
        context.getHandler(),
        context.getClass(),
      ]);
      if (declared === undefined) {
        return true;
      }
    }
    return super.handleRequest(props);
  }

  protected async getTracker(req: Record<string, any>): Promise<string> {
    return clientIp(req);
  }
}
