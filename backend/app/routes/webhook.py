# backend/app/routes/webhook.py

from fastapi import APIRouter, Request

router = APIRouter()


@router.post("/jira-webhook")
async def jira_webhook(req: Request):

    payload = await req.json()

    issue_key = payload.get("issue", {}).get("key")

    print("Webhook received for:", issue_key)

    # TODO: invalidate cache

    return {"status": "ok"}