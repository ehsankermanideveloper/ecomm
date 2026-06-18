# syntax=docker/dockerfile:1.7

# =========================
# STAGE 1: Dependencies
# =========================
FROM node:20-alpine AS deps

RUN apk add --no-cache libc6-compat \
    && corepack enable \
    && corepack prepare pnpm@8.15.6 --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

# =========================
# STAGE 2: Build
# =========================
FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@8.15.6 --activate

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# Build-time public env vars. Provided via --build-arg in CI; otherwise the
# values from the committed `.env` file are used (Next.js auto-loads .env at
# build time). NEXT_PUBLIC_* are inlined into the client bundle, so they must
# exist at build time, not runtime.
ARG NEXT_PUBLIC_API_URL=""
ARG NEXT_PUBLIC_SITE_URL=""
ARG NEXT_PUBLIC_ENV=""
ARG NEXT_PUBLIC_CLIENT_URL=""
ARG NEXT_PUBLIC_ADMIN_URL=""
ARG NEXT_PUBLIC_SELLER_URL=""
ARG NEXT_PUBLIC_DEFAULT_LOCALE=""
ARG NEXT_PUBLIC_CONFIG_IMAGE_URL=""
ARG NEXT_PUBLIC_GOOGLE_API_MAP=""
ARG NEXT_PUBLIC_stripe_pk=""
ARG NEXT_PUBLIC_SENTRY_ENABLED=""
ARG NEXT_PUBLIC_SENTRY_DSN=""
ARG SENTRY_AUTH_TOKEN=""

# Write only non-empty build args into `.env.local`, which Next.js loads with
# higher precedence than `.env`. This means: keep `.env` as a sane default and
# selectively override individual values in CI without touching the repo.
RUN set -e; \
    : > .env.local; \
    write_var() { \
        name="$1"; value="$2"; \
        if [ -n "$value" ]; then echo "$name=$value" >> .env.local; fi; \
    }; \
    write_var NEXT_PUBLIC_API_URL          "$NEXT_PUBLIC_API_URL"; \
    write_var NEXT_PUBLIC_SITE_URL         "$NEXT_PUBLIC_SITE_URL"; \
    write_var NEXT_PUBLIC_ENV              "$NEXT_PUBLIC_ENV"; \
    write_var NEXT_PUBLIC_CLIENT_URL       "$NEXT_PUBLIC_CLIENT_URL"; \
    write_var NEXT_PUBLIC_ADMIN_URL        "$NEXT_PUBLIC_ADMIN_URL"; \
    write_var NEXT_PUBLIC_SELLER_URL       "$NEXT_PUBLIC_SELLER_URL"; \
    write_var NEXT_PUBLIC_DEFAULT_LOCALE   "$NEXT_PUBLIC_DEFAULT_LOCALE"; \
    write_var NEXT_PUBLIC_CONFIG_IMAGE_URL "$NEXT_PUBLIC_CONFIG_IMAGE_URL"; \
    write_var NEXT_PUBLIC_GOOGLE_API_MAP   "$NEXT_PUBLIC_GOOGLE_API_MAP"; \
    write_var NEXT_PUBLIC_stripe_pk        "$NEXT_PUBLIC_stripe_pk"; \
    write_var NEXT_PUBLIC_SENTRY_ENABLED   "$NEXT_PUBLIC_SENTRY_ENABLED"; \
    write_var NEXT_PUBLIC_SENTRY_DSN       "$NEXT_PUBLIC_SENTRY_DSN"; \
    SENTRY_AUTH_TOKEN="$SENTRY_AUTH_TOKEN" pnpm run build; \
    rm -f .env.local
# Note: SENTRY_AUTH_TOKEN is exported inline for the build process only and
# is NOT persisted as a Docker ENV layer, so it never lands in the image.

# =========================
# STAGE 3: Runner
# =========================
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Bind to all interfaces so the port is reachable from outside the container.
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
# Default to 2 cluster workers; override at runtime to match container CPU quota.
ENV WEB_CONCURRENCY=2

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs \
    && apk add --no-cache wget tini

# Next.js standalone bundle (includes server.js, minimal node_modules, package.json)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# Static assets emitted by next build
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Public folder
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Cluster bootstrap script
COPY --from=builder --chown=nextjs:nodejs /app/cluster.js ./cluster.js

# Shared (Redis-backed) incremental cache handler referenced by next.config.mjs.
# The standalone bundle already traces its node_modules deps; we still need the
# handler file itself at the path baked into the build config (/app/...).
COPY --from=builder --chown=nextjs:nodejs /app/cache-handler.mjs ./cache-handler.mjs

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
    CMD wget -qO- "http://127.0.0.1:${PORT}/" >/dev/null 2>&1 || exit 1

# tini ensures SIGTERM/SIGINT are forwarded cleanly to the cluster primary.
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "cluster.js"]
