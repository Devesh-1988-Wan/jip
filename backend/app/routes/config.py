# backend/app/routes/config.py

from fastapi import APIRouter, UploadFile
from services.jql_parser import parse_excel_to_json

router = APIRouter()

@router.post("/upload-jql")
async def upload_jql(file: UploadFile):

    path = f"/tmp/{file.filename}"

    with open(path, "wb") as f:
        f.write(await file.read())

    config = parse_excel_to_json(path, "app/config/jql_config.json")

    return {"status": "success", "config": config}