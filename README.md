# Ayah Quran Audio

A React and Express application for browsing Quran surahs, searching ayah text, and listening to seeded recitations.

## Requirements

- Node.js 20 or newer
- PostgreSQL 16

## Local setup

1. Start PostgreSQL using `docker compose -f backend/docker-compose.yaml up -d`.
2. Create `backend/.env` with `DATABASE_URL="postgresql://postgres:password@localhost:5432/quran_audio?schema=public"` and `PORT=5000`.
3. From `backend`, run `npm install`, `npx prisma migrate deploy`, then seed the catalog with `node scripts/seedSurahsAndAyahs.js` and `node scripts/seedReciters.js`.
4. Start the API from `backend` with `npm run dev`.
5. From `frontend/my-app`, run `npm install` and `npm run dev`. Set `VITE_API_BASE_URL` if the API is hosted somewhere other than `http://localhost:5000/api/v1`.

API health is available at `/health`. The versioned API exposes `/api/v1/surahs`, `/api/v1/reciters`, `/api/v1/surahs/:surahNumber/playback`, and `/api/v1/ayahs/search?q=...`.

## Current scope and follow-up

The catalog and playback lookup flow are implemented. Timing ingestion is still empty, so verse synchronization is unavailable. Search currently uses substring matching and should move to PostgreSQL full-text/trigram indexing for larger datasets. The API also needs automated coverage, stricter CORS configuration, and deployment-specific environment/secrets management before production use.
