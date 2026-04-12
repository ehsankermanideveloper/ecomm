# STAGE 1: Build (use local node_modules)
FROM node:20-bookworm-slim AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
COPY node_modules ./node_modules
COPY . .

# Ensure standalone build
RUN npm run build

# STAGE 2: Runner
FROM node:20-bookworm-slim AS runner

WORKDIR /app
ENV NODE_ENV=production

ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# Copy only the necessary output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["node", "server.js"]
