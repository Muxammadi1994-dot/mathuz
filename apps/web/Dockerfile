# OnlineMath web app + background worker (one image, two commands). Build from the repository root:
#   docker build -f apps/web/Dockerfile -t mathuz-web .
# Behind a TLS-intercepting proxy, pass its CA without baking it into the image:
#   docker build --secret id=ca,src=/path/to/proxy-ca.crt ...
# full Debian image: ships openssl/libssl (Prisma) and CA certificates, so no apt step is needed
FROM node:22-bookworm AS base
RUN --mount=type=secret,id=ca,required=false \
  if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca; fi; \
  corepack enable && corepack prepare pnpm@10.28.0 --activate
WORKDIR /app

# dependencies (cached until a package.json / the lockfile / the Prisma schema changes)
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches patches
COPY apps/web/package.json apps/web/
COPY apps/web/prisma apps/web/prisma
COPY apps/web/scripts/copy-assets.mjs apps/web/scripts/
COPY packages/ai/package.json packages/ai/
COPY packages/content/package.json packages/content/
RUN --mount=type=secret,id=ca,required=false \
  if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca npm_config_cafile=/run/secrets/ca; fi; \
  pnpm install --frozen-lockfile \
  # the musl compiler is never used on this (glibc) image
  && rm -rf node_modules/.pnpm/@next+swc-linux-x64-musl* node_modules/.pnpm/@next+swc-linux-arm64-musl*

FROM deps AS build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN LOW_MEMORY_BUILD=1 pnpm --filter @mathuz/web build && rm -rf apps/web/.next/cache \
  # app files without node_modules: shipped as a separate, small image layer
  && mkdir /out && tar -C /app --exclude=node_modules -cf - . | tar -C /out -xf -

# runtime: keeps dev tools that the runtime needs (prisma CLI for migrations, tsx for the worker and the seed)
FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
# two layers: dependencies (change only with the lockfile, so servers re-use them) and the app itself (small)
COPY --from=deps --chown=node:node /app /app
COPY --from=build --chown=node:node /out /app
WORKDIR /app/apps/web
RUN mkdir -p .data public/audio-cache && chown -R node:node .data public/audio-cache
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD node -e "fetch('http://localhost:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node_modules/.bin/next", "start", "--port", "3000"]
