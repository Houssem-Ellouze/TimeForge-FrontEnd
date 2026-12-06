# Étape 1 : compilation de l'application Angular
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# Dépendances aux versions croisées incompatibles (peer deps) : résolution historique de npm.
RUN npm ci --legacy-peer-deps --no-audit --no-fund
COPY . .
RUN npx ng build --configuration production

# Étape 2 : fichiers statiques servis par nginx, sans privilèges root
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/templates/default.conf.template
ENV GATEWAY_UPSTREAM=http://gateway:8222 \
    MESSAGES_UPSTREAM=http://collaboration-frontend:8080
COPY --from=build /app/dist/workspace-workflow/browser /usr/share/nginx/html
EXPOSE 8080
