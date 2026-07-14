# Smart Traffic ATCS Dashboard PRD (Revised)

## UI Design System

### Component Library
- shadcn/ui
- Tailwind CSS
- Radix UI
- TypeScript

### Icon Library
Use **Solar Icons** exclusively.

Rules:
- Do not mix Heroicons, Lucide, Material Icons, Font Awesome, or Tabler Icons.
- Every navigation item, button, status badge, KPI card, dialog, and notification must use Solar Icons.
- Prefer Bold icons for navigation and Outline icons for secondary actions.

## Solar Icon Mapping

| Feature | Solar Icon |
|----------|------------|
| Dashboard | Home |
| Cameras | Camera |
| Live Stream | Video Camera |
| Analytics | Chart |
| Prediction | Graph Up |
| Traffic | Road |
| Vehicle | Bus / Car |
| Notifications | Bell |
| Incidents | Danger Triangle |
| Users | User |
| Settings | Settings |
| AI | Artificial Intelligence |
| Database | Database |
| Reports | Document |
| Map | Map Point |
| Search | Magnifier |
| Theme | Moon / Sun |

---

## Database Tables

### cameras
- id
- camera_name
- location
- latitude
- longitude
- rtsp_url
- status
- created_at

### vehicle_counts
- id
- camera_id
- motorcycle_count
- car_count
- truck_count
- bus_count
- total_vehicle
- avg_speed
- density_level
- queue_length
- created_at

### incidents
- id
- camera_id
- incident_type
- severity
- description
- image_url
- created_at

### predictions
- id
- camera_id
- prediction_time
- predicted_density
- confidence
- created_at

### users
- id
- name
- email
- password_hash
- role
- created_at

---

## AI Output

```json
{
  "camera_id": 12,
  "motorcycle_count": 142,
  "car_count": 75,
  "truck_count": 9,
  "bus_count": 4,
  "total_vehicle": 230,
  "avg_speed": 26.8,
  "queue_length": 20,
  "density_level": "HIGH"
}
```

---

## AI Coding Requirements

Build with:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Solar Icons
- FastAPI
- PostgreSQL
- SQLAlchemy
- Redis
- WebSocket
- Docker Compose

Requirements:
1. Use Solar Icons only.
2. Use shadcn/ui throughout.
3. PostgreSQL as primary database.
4. Vehicle classes:
   - Motorcycle
   - Car
   - Truck
   - Bus
5. Responsive enterprise dashboard.
6. Dark & Light mode.
7. Clean Architecture.
8. Real-time WebSocket updates.
