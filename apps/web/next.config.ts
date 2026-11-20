import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/**
 * Pages get their Content-Security-Policy (with a per-request script nonce) from the middleware (src/lib/csp.ts).
 * Responses the middleware does not see (API routes, files) get this strict fallback: no scripts at all.
 */
const FALLBACK_CSP =
  "default-src 'self'; script-src 'none'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'";

const nextConfig: NextConfig = {
  transpilePackages: ['@mathuz/ai', '@mathuz/content'],
  serverExternalPackages: ['@prisma/client'],
  poweredByHeader: false,
  // ESLint runs from the repo root (`pnpm lint`, root eslint.config.mjs with the Next.js plugin) locally and in CI;
  // `next build` would look for a config inside apps/web, warn that the plugin is missing and lint a second time
  eslint: { ignoreDuringBuilds: true },
  // LOW_MEMORY_BUILD=1 (the Docker build on the server, which shares its RAM with the running sites): types are
  // checked before every push (pnpm typecheck), so the build skips its own type-check pass, and webpack
  // trades some speed for a smaller memory peak with fewer parallel workers
  typescript: { ignoreBuildErrors: process.env.LOW_MEMORY_BUILD === '1' },
  experimental: {
    ...(process.env.LOW_MEMORY_BUILD === '1'
      ? { webpackMemoryOptimizations: true, cpus: 2, workerThreads: false }
      : {}),
    optimizePackageImports: ['lucide-react'],
    // board snapshots and notebook photos are sent to server actions as base64
    serverActions: { bodySizeLimit: '6mb' },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
        ],
      },
      {
        // API responses and static files never run scripts (the middleware sets the page policy)
        source: '/api/:path*',
        headers: [{ key: 'Content-Security-Policy', value: FALLBACK_CSP }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
