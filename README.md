# Catalog-DB

Учебный каталог с бэкендом на **Express** и хранением в **SQLite** (`better-sqlite3`).  
Эволюция простого `Catalog-maket`: вместо `items.json` — БД, счётчики просмотров, модульный сервер и клиент на TypeScript → JS.

## Стек

- **Server:** Node.js, Express, better-sqlite3, xlsx, CORS  
- **Front:** HTML / CSS / TypeScript (сборка в JS через `tsc`)

## Что умеет

- `GET /items` — товары из SQLite  
- `GET /stats` — товары + просмотры (join)  
- `GET /views`, `GET|POST /views/:id` — просмотры  
- `GET /images/<файл>` — статика картинок  
- `GET /health` — жив ли сервер  
- На клиенте: карточки, поиск, сортировка, локальное состояние

При старте сервер может подтянуть внешние данные через `wires.js` и записать их в БД.

## Требования

- Node.js + npm  
- Фронт обычно на live-server / Cursor preview: `http://127.0.0.1:5500`  
- CORS на сервере разрешает только этот origin

## Установка

```bash
cd server
npm install

cd ../front
npm install
npm run build:once
```

`*.db` в git не коммитятся — базы создадутся при первом запуске.

## Запуск

```bash
cd server
npm start
# http://127.0.0.1:3000
```

Фронт — статическим сервером на `http://127.0.0.1:5500` (папка `front`).

Проверки:

- `http://127.0.0.1:3000/health`
- `http://127.0.0.1:3000/items`
- `http://127.0.0.1:3000/stats`

## Структура

```
front/          страница, стили, TS/JS клиент
server/
  server.js     маршруты
  items.js      товары + статика images
  views.js      просмотры
  validate.js   проверка id
  wires.js      внешняя подгрузка данных
  paths.js      пути к файлам/БД
  images/       картинки товаров
```

## Ограничения

- API зашит на `http://127.0.0.1:3000` — с телефона/чужой машины не откроется без правки  
- CORS только для `http://127.0.0.1:5500`  
- Учебный стенд, не продакшен-магазин

## Связанные репозитории

- [Catalog-maket](https://github.com/Strongpool/Catalog-maket) — предыдущая версия на JSON  
- [Portfolio](https://github.com/Strongpool/Portfolio) — витрина проектов
