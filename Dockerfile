# --- Stage 1: build the static assets ---
FROM node:22-alpine AS builder

WORKDIR /app

# Copy manifests first so npm ci is cached independently of source changes
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Stage 2: serve the build output with nginx ---
FROM nginx:1.27-alpine AS runner

# Replace the default nginx config with our SPA-aware config (gzip, caching,
# security headers, and try_files fallback for React Router)
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# nginx:alpine ships busybox wget, so no extra package install is needed
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --spider -q http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
