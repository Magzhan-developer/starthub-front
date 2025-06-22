# Этап 1: сборка Angular
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Этап 2: продовый nginx-контейнер
FROM nginx:alpine
COPY --from=builder /app/dist/frontend /usr/share/nginx/html
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf
