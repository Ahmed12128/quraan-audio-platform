# Sukoon — Quran Audio Platform

Sukoon is a full-stack web application for browsing Quran surahs, searching ayah text, and accessing recitations. It is designed around a calm, Arabic-first listening experience.

**Project status:** In active development.

## Current scope

- Surah and ayah catalog with PostgreSQL-backed data.
- Reciter catalog and recitation playback lookup.
- Ayah text search using substring matching.
- React frontend and a versioned Express REST API.
- Database migrations and seed scripts for local development.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | PostgreSQL 16 |
| ORM | Prisma |
| Local infrastructure | Docker Compose |

## Getting started

### Requirements

- Node.js 20 or newer
- Docker and Docker Compose (or a locally running PostgreSQL 16 instance)

### 1. Start the database

From the repository root:

```bash
docker compose -f backend/docker-compose.yaml up -d
```

Create a local `backend/.env` file:

```dotenv
DATABASE_URL="postgresql://postgres:password@localhost:5432/quran_audio?schema=public"
PORT=5000
```

The values above are local development examples. Use your own credentials for deployed environments and never commit real secrets.

### 2. Install and seed the backend

```bash
cd backend
npm install
npx prisma migrate deploy
node scripts/seedSurahsAndAyahs.js
node scripts/seedReciters.js
npm run dev
```

### 3. Start the frontend

In a separate terminal, from the repository root:

```bash
cd frontend/my-app
npm install
npm run dev
```

Set `VITE_API_BASE_URL` if the API is hosted somewhere other than `http://localhost:5001/api/v1`.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | API health check |
| GET | `/api/v1/surahs` | Browse Surah catalog |
| GET | `/api/v1/reciters` | Browse reciter catalog |
| GET | `/api/v1/surahs/:surahNumber/playback` | Look up available playback data |
| GET | `/api/v1/ayahs/search?q=...` | Search Ayah text |

## Roadmap

- Complete the frontend browsing, search, and playback experience.
- Implement timing ingestion and verse-level synchronization; timing ingestion is currently empty.
- Improve search with PostgreSQL full-text or trigram indexing.
- Add automated API tests.
- Tighten CORS configuration and production environment management.
- Verify Quran text integrity and recitation usage permissions before public release.

## Author

[Ahmed Hesham Rashad](https://github.com/Ahmed12128)
