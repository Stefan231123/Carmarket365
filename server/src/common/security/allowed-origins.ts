/** Browser origins allowed to call the API with credentials. */
export function allowedOrigins(): string[] {
  const origins = [
    'http://localhost:8081', // Vite dev server
    'http://localhost:3000', // Next.js dev server (for future migration)
    'http://192.168.0.249:8081', // Mobile access
    'https://www.carmarket365.com', // Production frontend
    'https://carmarket365.com', // Production frontend (without www)
  ];
  if (process.env.CORS_ORIGIN) {
    origins.push(...process.env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean));
  }
  return origins;
}
