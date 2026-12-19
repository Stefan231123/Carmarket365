import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { allowedOrigins } from './allowed-origins';

/**
 * The auth cookie is SameSite=None (site and API are on different hosts), so
 * browsers attach it to cross-site requests. GraphQL is covered by Apollo's
 * csrfPrevention; this covers the REST routes under /api (uploads, bulk
 * import). Native app requests carry no Origin header and pass.
 */
@Injectable()
export class CrossSiteRequestMiddleware implements NestMiddleware {
  private readonly origins = allowedOrigins();

  use(req: Request, res: Response, next: NextFunction): void {
    const origin = req.headers.origin;
    const safe = req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS';
    if (!safe && origin && !this.origins.includes(origin)) {
      res.status(403).json({ statusCode: 403, message: 'Cross-site request blocked' });
      return;
    }
    next();
  }
}
