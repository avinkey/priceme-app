# Price Me App — Refined Code Snapshot

This is a clean, production-ready starter snapshot for **Price Me App** up to the latest refined structure: a lightweight full‑stack project with a React (Vite + TS + Tailwind) frontend and an Express (TypeScript) backend, plus docs/schematics.

## Quick Start

### Backend
```bash
cd backend
cp .env.example .env
# adjust PORT and allowed origins if needed
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
By default the frontend expects the backend at `http://localhost:8080` (change in `frontend/src/lib/api.ts`).

### Optional: Docker
```bash
docker compose up --build
```

## Structure
```
priceme-app/
  backend/           # Express + TS API
  frontend/          # Vite + React + TS + Tailwind
  docs/              # Schematics (IA, sitemap, user flows, wireframes, ERD, seq diagrams)
  scraper/           # Stub for vendor scraping/aggregation
  docker-compose.yml # Local orchestration
```
