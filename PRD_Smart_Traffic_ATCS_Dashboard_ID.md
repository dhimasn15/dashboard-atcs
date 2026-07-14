
# PRD Smart Traffic ATCS Dashboard

## Gambaran Proyek

**Nama Proyek:** Smart Traffic ATCS Dashboard  
**Peran:** Backend + Frontend + AI Inference Engineer

## Tujuan

Mengembangkan dashboard web modern untuk Area Traffic Control System (ATCS) yang mengintegrasikan analisis CCTV berbasis AI, pemantauan real-time, analitik historis, serta prediksi kondisi lalu lintas.

---

# Teknologi yang Digunakan

## Frontend

- Next.js 15 (App Router)
- React 19
- TypeScript (Strict Mode)
- Tailwind CSS
- shadcn/ui
- Solar Icons
- TanStack Query
- Zustand
- Recharts
- Leaflet / MapLibre
- Framer Motion
- Socket.IO Client

## Backend

- FastAPI
- SQLAlchemy
- Alembic
- PostgreSQL
- Redis
- JWT Authentication
- WebSocket
- OpenAPI / Swagger

## AI

- Python
- YOLO
- ByteTrack / DeepSORT
- OpenCV
- ONNX Runtime / TensorRT

## Deployment

- Docker
- Docker Compose
- Nginx

---

# Sistem Desain

## Komponen UI

Gunakan **shadcn/ui** untuk seluruh komponen antarmuka seperti:

- Sidebar
- Button
- Card
- Table
- Badge
- Dialog
- Dropdown
- Input
- Tabs
- Toast
- Tooltip
- Sheet
- Alert
- Skeleton

## Ikon

Gunakan **Solar Icons** sebagai **satu-satunya** library ikon.

**Jangan menggunakan:**

- Lucide Icons
- Heroicons
- Material Icons
- Font Awesome
- Tabler Icons

### Standar Penggunaan

- **Bold** → Navigasi utama
- **Outline** → Aksi sekunder
- **Linear** → Form dan tabel

### Mapping Solar Icons

| Menu | Ikon |
|------|------|
| Dashboard | Home |
| Kamera | Camera |
| Live CCTV | Video Camera |
| Analitik | Chart |
| Prediksi | Graph Up |
| Lalu Lintas | Road |
| Kendaraan | Bus / Car |
| Insiden | Danger Triangle |
| Notifikasi | Bell |
| Pengguna | User |
| Database | Database |
| Pengaturan | Settings |
| Peta | Map Point |
| Pencarian | Magnifier |
| Mode Gelap | Moon |
| Mode Terang | Sun |

---

# Arsitektur Sistem

```text
CCTV
   │
RTSP Stream
   │
AI Inference (YOLO + Tracking)
   │
REST API / WebSocket
   │
Backend FastAPI
   │
PostgreSQL + Redis
   │
Dashboard Next.js
```

---

# Modul Utama

## Dashboard
- Ringkasan KPI
- Status Kamera
- Statistik Kendaraan
- Tingkat Kepadatan
- Indeks Kemacetan
- Daftar Insiden Terbaru

## Kamera
- Live CCTV
- Overlay Deteksi AI
- Jumlah Kendaraan
- Kecepatan Rata-rata
- Panjang Antrean
- Status Kamera

## Analitik
- Statistik per Jam
- Statistik Harian
- Statistik Mingguan
- Heatmap Kepadatan
- Riwayat Data

## Prediksi
- Prediksi Kepadatan 15–30 Menit
- Probabilitas Kemacetan
- Rekomendasi AI

## Insiden
- Salah Arah
- Kendaraan Berhenti
- Kecelakaan
- Kamera Offline
- Peringatan Darurat

## Manajemen Pengguna
- Login
- Hak Akses (RBAC)
- Log Aktivitas

---

# Skema Database

## users
- id
- nama
- email
- password_hash
- role
- created_at

## cameras
- id
- nama_kamera
- ip_address
- latitude
- longitude
- status
- created_at

## vehicle_counts
- id
- camera_id
- motorcycle_count
- car_count
- truck_count
- bus_count
- total_vehicle
- avg_speed
- queue_length
- density_level
- created_at

## incidents
- id
- camera_id
- incident_type
- severity
- description
- image_url
- created_at

## predictions
- id
- camera_id
- prediction_time
- predicted_density
- confidence
- created_at

---

# Endpoint API

GET /dashboard

GET /cameras

GET /analytics

GET /prediction

GET /incident

POST /inference

WebSocket

- /ws/dashboard
- /ws/camera

---

# Format Output AI

```json
{
  "camera_id": 1,
  "motorcycle_count": 60,
  "car_count": 80,
  "truck_count": 7,
  "bus_count": 5,
  "total_vehicle": 152,
  "avg_speed": 42,
  "queue_length": 21,
  "density_level": "HIGH"
}
```

---

# Pedoman UI/UX

- Tampilan Smart City modern
- Gaya Enterprise Dashboard
- Responsif (Desktop, Tablet, Mobile)
- Mode Gelap & Terang
- Sidebar Navigation
- Header
- KPI Cards
- Interactive Map
- Grafik menggunakan Recharts
- Tabel Data
- Panel Notifikasi

---

# Aturan Frontend

- Gunakan shadcn/ui untuk seluruh komponen.
- Gunakan Solar Icons secara eksklusif.
- Jangan menggunakan emoji sebagai ikon.
- Gunakan grid 8px.
- Radius sudut 12px.
- Terapkan prinsip Atomic Design.
- Terapkan Clean Code.
- Mendukung aksesibilitas (WCAG).

---

# Roadmap Pengembangan

## Tahap 1
- Setup proyek
- Desain database
- Desain UI

## Tahap 2
- Autentikasi
- Dashboard
- Modul Kamera

## Tahap 3
- Integrasi AI
- WebSocket
- Data Real-time

## Tahap 4
- Analitik
- Prediksi
- Modul Insiden

## Tahap 5
- Pengujian
- Deployment Docker
- Optimasi

---

# Prompt untuk AI Coding Assistant

Bangun aplikasi Smart Traffic ATCS Dashboard menggunakan Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Solar Icons, FastAPI, PostgreSQL, Redis, Docker Compose, dan WebSocket.

Persyaratan:

1. Menggunakan Clean Architecture.
2. Struktur folder modular.
3. Autentikasi JWT.
4. Role Based Access Control (RBAC).
5. Dashboard responsif.
6. Update data real-time menggunakan WebSocket.
7. PostgreSQL sebagai database utama.
8. Endpoint AI Inference.
9. Dokumentasi API menggunakan OpenAPI.
11. Grafik menggunakan Recharts.
12. Peta menggunakan Leaflet atau MapLibre.
13. Komponen reusable menggunakan shadcn/ui.
14. UI/UX bergaya enterprise.
15. Deployment menggunakan Docker.
16. Gunakan Solar Icons sebagai satu-satunya library ikon.
17. Jangan gunakan Lucide, Heroicons, Material Icons, Font Awesome, atau Tabler Icons.
18. Gunakan TypeScript Strict Mode.
19. Terapkan Atomic Design.
20. Terapkan prinsip Clean Code.
