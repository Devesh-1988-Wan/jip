from fastapi import APIRouter

router = APIRouter()

@router.get("/dashboard")
def get_dashboard():
    return {
        "total_issues": 120,
        "avg_cycle_time": "3.2 days",
        "throughput": 45,
        "aging_issues": 10,
        "sla_breaches": 3
    }