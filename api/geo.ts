// Returns the visitor's country as detected by Vercel's edge network.
// Replaces the third-party ipapi.co lookup, which was rate-limited.
export const config = { runtime: 'edge' };

export default function handler(request: Request): Response {
  const country = (request.headers.get('x-vercel-ip-country') || '').toLowerCase();
  return new Response(JSON.stringify({ countryCode: country }), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'private, no-store',
    },
  });
}
