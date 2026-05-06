FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# 👇 فقط خروجی build
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public

EXPOSE 3000

CMD ["node", "server.js"]