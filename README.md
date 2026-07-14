# Smart Traffic ATCS Dashboard

Fondasi aplikasi dashboard ATCS berdasarkan PRD di `PRD_Smart_Traffic_ATCS_Dashboard_ID.md`.

## Struktur

- `frontend` - Next.js 15, React 19, TypeScript, Tailwind CSS, komponen UI lokal bergaya shadcn/ui, Solar Icons.
- `backend` - FastAPI modular dengan endpoint dashboard, cameras, analytics, prediction, incidents, inference, dan WebSocket awal.
- `docker-compose.yml` - PostgreSQL, Redis, dan backend service.

## Menjalankan Frontend

```bash
npm install
npm run dev
```

Frontend berjalan di `http://localhost:3000`.

## Menjalankan Backend

```bash
docker compose up --build backend
```

Backend berjalan di `http://localhost:8000`, dokumentasi OpenAPI di `http://localhost:8000/docs`.

## Catatan PRD

- Ikon menggunakan `solar-icon-set` saja.
- Data dashboard saat ini masih mock agar UI dan kontrak API siap sebelum integrasi database, autentikasi, AI inference, dan WebSocket real-time penuh.
