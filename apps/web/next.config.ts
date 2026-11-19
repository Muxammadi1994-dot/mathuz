import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/**
 * Content-Security-Policy. Scripts and styles may only come from this site (Next.js, KaTeX, MathLive and
 * Excalidraw assets are self-hosted); inline is still allowed (Next.js boot data, the theme script) — the
 * XSS surface (KaTeX/LaTeX rendering) escapes text with trust off. No plugins, no foreign frames or forms,
 * no <base> hijack. Media/connect allow https/wss for the voice clips (Supabase storage) and LiveKit video.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  // board fonts are served from /excalidraw-assets (layout sets EXCALIDRAW_ASSET_PATH); Excalidraw also lists
  // esm.sh as a backup source of each font — allowed so the browser does not log a violation per backup URL
  "font-src 'self' data: https://esm.sh",
  "media-src 'self' data: blob: https:",
  "connect-src 'self' https: wss:",
  "worker-src 'self' blob:",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

const nextConfig: NextConfig = {
  transpilePackages: ['@mathuz/ai', '@mathuz/content'],
  serverExternalPackages: ['@prisma/client'],
  poweredByHeader: false,
  // ESLint runs from the repo root (`pnpm lint`, root eslint.config.mjs with the Next.js plugin) locally and in CI;
  // `next build` would look for a config inside apps/web, warn that the plugin is missing and lint a second time
  eslint: { ignoreDuringBuilds: true },
  experimental: {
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
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
