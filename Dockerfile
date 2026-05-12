# =========================
# STAGE 1: Dependencies
# =========================
FROM node:20-alpine AS deps

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

# =========================
# STAGE 2: Build
# =========================
FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY . .
COPY --from=deps /app/node_modules ./node_modules

RUN pnpm run build

# =========================
# STAGE 3: Runner
# =========================
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# standalone server
COPY --from=builder /app/.next/standalone ./

# static assets
COPY --from=builder /app/.next/static ./.next/static

# public folder
COPY --from=builder /app/public ./public

# cluster file
COPY --from=builder /app/cluster.js ./cluster.js

EXPOSE 3000

CMD ["node", "cluster.js"]