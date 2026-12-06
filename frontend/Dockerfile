# ==========================================
# STAGE 1: Node Build Stage
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /app

# Nur package*.json zuerst kopieren für optimales Docker Layer Caching
COPY package*.json ./
RUN npm install

# Quellcode kopieren und statisches Production-Bundle (dist/) bauen
COPY . .
RUN npm run build


# ==========================================
# STAGE 2: Unprivileged & Patched Nginx Runtime
# ==========================================
FROM nginxinc/nginx-unprivileged:alpine

USER root
RUN apk upgrade --no-cache \
    && rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=101:101 /app/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]