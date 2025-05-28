# HungryHulk Backend API

TypeScript + Express + MongoDB REST API powering the HungryHulk web application.

## Local Setup with Docker Compose

```bash
cp .env.example .env
docker compose up -d
npm install
npm run seed
npm run dev
```

- **API Server:** `http://localhost:5000`
- **Health Check:** `GET http://localhost:5000/health`
- **Mongo Express UI:** `http://localhost:8081`

## API Endpoints

- `GET /health` — Server and MongoDB status
- `GET /api/menu?category=&search=` / `POST /api/menu`
- `GET /api/popularmenu` / `POST /api/popularmenu`
- `GET /api/blog` / `GET /api/blog/:id` / `POST /api/blog`
- `GET /api/review` / `POST /api/review`
- `GET /api/reservations` / `POST /api/reservations`
- `POST /api/contact`
- `POST /api/newsletter`
- `GET /api/orders` / `POST /api/orders`
