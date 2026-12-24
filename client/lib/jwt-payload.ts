/** Read a JWT's payload. JWTs use base64url and UTF-8; plain atob() fails on both. */
export function decodeJwtPayload<T = Record<string, unknown>>(jwt: string): T {
  const base64 = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}
