# Étape 1 : Construction
FROM oven/bun:1.4-alpine AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

ARG CDN_URL
ARG PLAUSIBLE_URL
ARG PLAUSIBLE_DOMAIN

ENV CDN_URL=$CDN_URL
ENV PLAUSIBLE_URL=$PLAUSIBLE_URL
ENV PLAUSIBLE_DOMAIN=$PLAUSIBLE_DOMAIN

COPY . .
RUN bun run generate
# Code de l'invitation Discord pour nginx/discord-counts.sh, copié hors du site servi
RUN bun scripts/discord-invite.ts > discord-invite


# Étape 2 : Service - image non-root
FROM nginxinc/nginx-unprivileged:alpine-slim

ARG CDN_URL
ARG PLAUSIBLE_URL

ENV CDN_URL=${CDN_URL}
ENV PLAUSIBLE_URL=$PLAUSIBLE_URL

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY nginx/security-headers.conf.template /etc/nginx/templates/security-headers.conf.template
# Lancé par l'entrypoint avant nginx : relit les chiffres Discord de /bio toutes les heures
COPY --chmod=0755 nginx/discord-counts.sh /docker-entrypoint.d/40-discord-counts.sh
COPY --from=builder /app/discord-invite /etc/efreipara/discord-invite
COPY --from=builder /app/.output/public /usr/share/nginx/html

USER 101

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s CMD wget -q --spider http://127.0.0.1:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
