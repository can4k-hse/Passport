# Passport Микросервис

Микросервис авторизации для управления пользовательскими сессиями через уникальные идентификаторы.

## Описание

Passport микросервис предоставляет простую систему авторизации основанную на сессиях. При первом обращении пользователя сервис генерирует уникальный идентификатор (UID) и сессию, сохраняет их в базе данных и устанавливает cookie с сессией. При повторных обращениях сервис возвращает существующий UID на основе переданной сессии.

## Архитектура

Микросервис построен с использованием архитектуры из трех слоев:

- **Controller** - обработка HTTP запросов и управление cookie
- **Service** - бизнес-логика работы с паспортами
- **Repository** - работа с базой данных

## Технологический стек

- **Node.js** с **TypeScript**
- **Express.js** - веб-фреймворк
- **Sequelize** - ORM для работы с БД
- **SQLite** - база данных
- **Jest** - тестирование
- **logger-ts** - логирование

## Установка и запуск

### Установка зависимостей

```bash
npm install
```

### Разработка

```bash
npm run dev
```

### Сборка проекта

```bash
npm run build
```

### Запуск продакшн версии

```bash
npm start
```

### Запуск тестов

```bash
npm test
```

## API

### GET /

Основной эндпоинт для получения UID пользователя.

**Поведение:**
- Если cookie с сессией отсутствует - создает новый UID и сессию, устанавливает cookie
- Если cookie присутствует - возвращает существующий UID

**Ответ:**
```
200 OK
Content-Type: text/html; charset=utf-8

<generated_uid>
```

**Пример curl запроса:**
```bash
# Первый запрос - получение нового UID
curl -c cookies.txt http://localhost:3000/

# Последующие запросы - получение существующего UID
curl -b cookies.txt http://localhost:3000/
```

## Конфигурация

Конфигурация находится в [`src/config.ts`](src/config.ts):

```typescript
export const config = {
    sessionKey: 'sessionId',      // Имя cookie для сессии
    PORT: 3000,                   // Порт сервера
    DB_PATH: './test_db/database.sqlite',  // Путь к БД
    UID_LEN: 16,                  // Длина UID
    SESSION_LEN: 120,             // Длина сессии
} as const;
```

### Переменные окружения

Микросервис поддерживает следующие переменные окружения:

- `PORT` - порт сервера (по умолчанию 3000)
- `DB_PATH` - путь к файлу базы данных SQLite
- `UID_LEN` - длина генерируемого UID
- `SESSION_LEN` - длина генерируемой сессии

## Структура базы данных

### Таблица PassportDB

| Поле | Тип | Описание |
|------|-----|----------|
| uid | STRING | Уникальный идентификатор пользователя (Primary Key) |
| session | STRING | Идентификатор сессии (Unique) |
| createdAt | DATE | Дата создания записи |
| updatedAt | DATE | Дата последнего обновления |

## Структура проекта

```
src/
├── config.ts                    # Конфигурация приложения
├── server.ts                    # Точка входа сервера
├── controller/
│   └── PassportController.ts    # HTTP контроллер
├── service/
│   └── Passport/
│       ├── IPassportService.ts     # Интерфейс сервиса
│       ├── PassportService.ts      # Реализация сервиса
│       └── PassportService.test.ts # Тесты сервиса
├── db/
│   ├── index.ts                 # Подключение к БД
│   └── models/
│       └── PassportDB/
│           ├── IPassportRepository.ts  # Интерфейс репозитория
│           ├── PassportRepository.ts   # Реализация репозитория
│           └── PassportDB.ts          # Модель Sequelize
└── utility/
    ├── PassportUtility.ts       # Утилиты для генерации UID и сессий
    └── PassportUtility.test.ts  # Тесты утилит
```

## Разработка

### Добавление новых функций

1. Создайте новые методы в интерфейсе [`IPassportService`](src/service/Passport/IPassportService.ts)
2. Реализуйте методы в [`PassportService`](src/service/Passport/PassportService.ts)
3. При необходимости добавьте методы в [`PassportRepository`](src/db/models/PassportDB/PassportRepository.ts)
4. Обновите [`PassportController`](src/controller/PassportController.ts)
5. Добавьте тесты для новой функциональности

### Запуск тестов

```bash
# Запуск всех тестов
npm test

# Запуск тестов в режиме watch
npm test -- --watch

# Запуск тестов с coverage
npm test -- --coverage
```

## Логирование

Микросервис использует библиотеку `logger-ts` для логирования. Логи включают:

- Запуск сервера
- Ошибки подключения к БД
- Ошибки при работе с сессиями

## Лицензия

UNLICENSED

## Автор

aaiakovlev@edu.hse.ru