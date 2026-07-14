from pydantic import BaseModel, Field


class InferencePayload(BaseModel):
    camera_id: int
    motorcycle_count: int = Field(ge=0)
    car_count: int = Field(ge=0)
    truck_count: int = Field(ge=0)
    bus_count: int = Field(ge=0)
    total_vehicle: int = Field(ge=0)
    avg_speed: float = Field(ge=0)
    queue_length: float = Field(ge=0)
    density_level: str


class InferenceResponse(BaseModel):
    accepted: bool
    message: str
    data: InferencePayload
