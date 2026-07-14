from pydantic import BaseModel


class KpiSummary(BaseModel):
    total_vehicles: int
    online_cameras: int
    total_cameras: int
    average_density: float
    active_incidents: int


class CameraStatus(BaseModel):
    id: int
    camera_name: str
    location: str
    status: str
    total_vehicle: int
    avg_speed: float
    density_level: str


class IncidentSummary(BaseModel):
    id: int
    camera_id: int
    incident_type: str
    severity: str
    description: str
    created_at: str


class DashboardResponse(BaseModel):
    kpi: KpiSummary
    cameras: list[CameraStatus]
    incidents: list[IncidentSummary]
