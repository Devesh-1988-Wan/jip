from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class InputData(BaseModel):
    total_issues: int
    avg_cycle_time: str
    throughput: int

@router.post("/ai-insights")
def ai_insights(data: dict):
    return {
        "insights": f"High cycle time detected. Throughput: {data.get('throughput')}"
    }