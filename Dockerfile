# --- Build stage ---
FROM node:22-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# --- Production stage ---
FROM nginx:1.27-alpine

# Remove default config
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy nginx config template
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Copy build output
COPY --from=builder /app/dist /usr/share/nginx/html

# Default environment variable for API proxy target
ENV API_UPSTREAM=http://localhost:3000

EXPOSE 80

# nginx docker image will auto-envsubst templates in /etc/nginx/templates/
CMD ["nginx", "-g", "daemon off;"]
