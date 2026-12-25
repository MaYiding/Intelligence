FROM node:22-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY index.html vite.config.js postcss.config.js ./
COPY public/ ./public/
COPY src/ ./src/

FROM dependencies AS build-demo
RUN npm run build:demo

FROM dependencies AS build-live
RUN npm run build

FROM nginx:alpine AS demo
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build-demo /app/dist-demo /usr/share/nginx/html

FROM nginx:alpine AS live
COPY nginx-live.conf /etc/nginx/conf.d/default.conf
COPY --from=build-live /app/dist /usr/share/nginx/html
