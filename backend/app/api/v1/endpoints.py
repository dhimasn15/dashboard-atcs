from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from app.schemas.dashboard import CameraStatus, DashboardResponse, IncidentSummary, KpiSummary
from app.schemas.inference import InferencePayload, InferenceResponse

router = APIRouter(tags=["ATCS Dashboard"])


def dashboard_snapshot() -> DashboardResponse:
    return DashboardResponse(
        kpi=KpiSummary(
            total_vehicles=18420,
            online_cameras=42,
            total_cameras=48,
            average_density=68.0,
            active_incidents=7,
        ),
        cameras=[
            CameraStatus(
                id=1,
                camera_name="Simpang Sudirman",
                location="Jakarta Pusat",
                status="ONLINE",
                total_vehicle=152,
                avg_speed=42,
                density_level="HIGH",
            ),
            CameraStatus(
                id=2,
                camera_name="Bundaran HI",
                location="Jakarta Pusat",
                status="ONLINE",
                total_vehicle=118,
                avg_speed=35,
                density_level="MEDIUM",
            ),
        ],
        incidents=[
            IncidentSummary(
                id=1,
                camera_id=1,
                incident_type="QUEUE_LENGTH",
                severity="HIGH",
                description="Antrean panjang terdeteksi di Simpang Sudirman.",
                created_at="2026-07-14T08:10:00Z",
            )
        ],
    )


@router.get("/dashboard", response_model=DashboardResponse)
def get_dashboard() -> DashboardResponse:
    return dashboard_snapshot()


@router.get("/cameras", response_model=list[CameraStatus])
def get_cameras() -> list[CameraStatus]:
    return dashboard_snapshot().cameras


@router.get("/analytics")
def get_analytics() -> dict[str, list[dict[str, int | str]]]:
    return {
        "hourly": [
            {"time": "06:00", "vehicles": 240, "density": 35},
            {"time": "08:00", "vehicles": 680, "density": 82},
            {"time": "16:00", "vehicles": 740, "density": 88},
        ]
    }


@router.get("/prediction")
def get_prediction() -> dict[str, object]:
    return {
        "prediction_time": "2026-07-14T08:30:00Z",
        "predicted_density": "HIGH",
        "confidence": 0.87,
        "recommendation": "Prioritaskan pemantauan Simpang Sudirman dan Jl. Gatot Subroto.",
    }


@router.get("/incident", response_model=list[IncidentSummary])
def get_incidents() -> list[IncidentSummary]:
    return dashboard_snapshot().incidents


@router.post("/inference", response_model=InferenceResponse)
def post_inference(payload: InferencePayload) -> InferenceResponse:
    return InferenceResponse(accepted=True, message="Inference payload accepted", data=payload)


@router.websocket("/ws/dashboard")
async def dashboard_websocket(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
      await websocket.send_json(dashboard_snapshot().model_dump())
      while True:
          await websocket.receive_text()
          await websocket.send_json(dashboard_snapshot().model_dump())
    except WebSocketDisconnect:
      return


@router.websocket("/ws/camera")
async def camera_websocket(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
      await websocket.send_json([camera.model_dump() for camera in dashboard_snapshot().cameras])
      while True:
          await websocket.receive_text()
          await websocket.send_json([camera.model_dump() for camera in dashboard_snapshot().cameras])
    except WebSocketDisconnect:
      return
