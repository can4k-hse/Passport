FROM node:18-alpine

# Переменные времени сборки
ARG REGISTRY_URL=http://registry.aaiakovlev.ru/

# Переменные окружения по умолчанию
ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production -registry ${REGISTRY_URL}

COPY dist ./dist

EXPOSE ${PORT}

CMD ["npm", "start"]
