# Этап 1: сборка приложения
FROM node:20-alpine AS builder

# Установка рабочей директории
WORKDIR /app

# Копирование package*.json и установка зависимостей
COPY package*.json ./
RUN npm install

# Копирование остального кода
COPY . .

# Сборка Angular-приложения (замени 'production' на нужную конфигурацию)
RUN npm run build

## Этап 2: создание финального образа на основе Nginx
#FROM nginx:alpine
#
## Копирование кастомного конфига nginx (опционально)
#COPY nginx.conf /etc/nginx/nginx.conf
#
## Копирование собранного Angular-приложения в папку Nginx
#COPY --from=builder /app/dist/your-project-name /usr/share/nginx/html
#
## Открытие порта
#EXPOSE 80
#
## Запуск nginx
#CMD ["nginx", "-g", "daemon off;"]
