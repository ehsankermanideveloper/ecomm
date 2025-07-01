# STAGE 1: Dependencies
FROM node:20-alpine AS deps

RUN npm install -g pnpm@8.15.6
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --force

# STAGE 2: Builder
FROM node:20-alpine AS builder

RUN npm install -g pnpm@8.15.6
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

# STAGE 3: Production Runner
FROM node:20-alpine AS runner

WORKDIR /app
RUN npm install -g pnpm@8.15.6

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/tsconfig.json ./tsconfig.json

EXPOSE 3000

CMD ["pnpm", "start"]