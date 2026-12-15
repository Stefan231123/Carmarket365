/**
 * The visitor's address. Behind Railway, `req.ip` is the edge proxy and the
 * real address is in X-Real-IP, which the edge sets itself. The header is only
 * trusted there, so a client elsewhere cannot spoof it.
 */
export function clientIp(req: Record<string, any>): string {
  const realIp = req.headers?.['x-real-ip'];
  if (process.env.RAILWAY_ENVIRONMENT_ID && typeof realIp === 'string' && realIp) {
    return realIp;
  }
  return req.ip;
}
