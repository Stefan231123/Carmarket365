import { FieldMiddleware, MiddlewareContext, NextFn } from '@nestjs/graphql';

/**
 * Field middleware that resolves a field only for its owner or an admin and
 * returns null for everyone else. The viewer is whatever an auth guard put on
 * `req.user`; public queries run no guard, so anonymous callers always get null.
 * Fields guarded this way must be declared nullable.
 */
function ownerOrAdmin(
  ownerIdOf: (source: any) => string | undefined,
  alsoAllow?: (viewer: any, source: any) => boolean,
): FieldMiddleware {
  return async (ctx: MiddlewareContext, next: NextFn) => {
    const viewer = ctx.context?.req?.user;
    if (!viewer) return null;
    if (viewer.role === 'ADMIN' || viewer.id === ownerIdOf(ctx.source)) return next();
    if (alsoAllow?.(viewer, ctx.source)) return next();
    return null;
  };
}

/** A user's private account data: only that user or an admin. */
export const userPrivate = ownerOrAdmin((user) => user?.id);

/**
 * A listing's contact email: the seller, an admin, or an approved dealer looking
 * at an Express Sale listing (the private seller asked dealers to contact them).
 */
export const listingContactPrivate = ownerOrAdmin(
  (car) => car?.sellerId ?? car?.seller?.id,
  (viewer, car) => !!car?.quickSale && viewer.role === 'DEALER' && viewer.dealerStatus === 'APPROVED',
);
