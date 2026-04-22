# backend/app/main.py

from fastapi import FastAPI
from app.routes.config import router as config_router
from app.routes.dashboard import router as dashboard_router
from app.routes.webhook import router as webhook_router

app = FastAPI(title="Jira Intelligence Platform")

app.include_router(config_router, prefix="/api")
app.include_router(dashboard_router, prefix="/api")
app.include_router(webhook_router, prefix="/api")


@app.get("/")
def health():
    return {"status": "running"}