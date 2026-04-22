from fastapi import APIRouter
import json
from services.jira_service import fetch_all_queries
from services.metrics_service import compute_metrics
from services.risk_service import compute_rag
from services.ai_service import ai_insight

router = APIRouter()

@router.get("/dashboard")
async def dashboard(project_type: str):

    config = json.load(open("app/config/jql_config.json"))
    jql_map = config.get(project_type, {})

    data = await fetch_all_queries(jql_map)

    metrics = compute_metrics(data)
    rag = compute_rag(metrics)
    insight = ai_insight(metrics, project_type)

    return {
        "metrics": metrics,
        "rag": rag,
        "insight": insight,
        "raw": data
    }