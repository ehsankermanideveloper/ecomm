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

RUN pnpm run build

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

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
    CMD wget -qO- "http://127.0.0.1:${PORT}/" >/dev/null 2>&1 || exit 1

# tini ensures SIGTERM/SIGINT are forwarded cleanly to the cluster primary.
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "cluster.js"]
