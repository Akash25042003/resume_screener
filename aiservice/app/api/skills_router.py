# app/api/skills_router.py
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.skill_extractor import extract_skills_from_text

router = APIRouter()

class SkillsReq(BaseModel):
    text: str

@router.post("/skills")
def skills_api(body: SkillsReq):
    res = extract_skills_from_text(body.text)
    return {"skills": res["skills"], "expanded_from": res.get("expanded_from", {})}
