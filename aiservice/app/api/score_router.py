# app/api/score_router.py
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.skill_extractor import extract_skills_from_text
from sentence_transformers import SentenceTransformer, util

router = APIRouter()
model = SentenceTransformer("BAAI/bge-base-en-v1.5")

class ScoreReq(BaseModel):
    resume_text: str
    jd_text: str
    skill_threshold: float = 0.65   # tuning param
    semantic_weight: float = 0.40    # portion of final score from semantic
    # skill_weight will be (1 - semantic_weight)

@router.post("/score_full")
def score_full(body: ScoreReq):
    # 1) Extract skills
    resume_skills_res = extract_skills_from_text(body.resume_text, threshold=body.skill_threshold)
    jd_skills_res = extract_skills_from_text(body.jd_text, threshold=body.skill_threshold)

    resume_skills = set(resume_skills_res["skills"])
    jd_skills = set(jd_skills_res["skills"])

    # 2) Skill-level match
    matched = list(resume_skills.intersection(jd_skills))
    skill_match_pct = 0.0
    if jd_skills:
        skill_match_pct = (len(matched) / len(jd_skills)) * 100.0

    # 3) semantic similarity between skill lists (embedding on concatenated skills)
    resume_text_for_embed = " . ".join(list(resume_skills)) if resume_skills else body.resume_text
    jd_text_for_embed = " . ".join(list(jd_skills)) if jd_skills else body.jd_text

    emb_resume = model.encode(resume_text_for_embed, convert_to_tensor=True)
    emb_jd = model.encode(jd_text_for_embed, convert_to_tensor=True)
    semantic_sim = util.cos_sim(emb_resume, emb_jd).item()  # 0..1

    # 4) final score combine
    semantic_weight = body.semantic_weight
    skill_weight = 1.0 - semantic_weight

    final_score = (semantic_sim * 100.0 * semantic_weight) + (skill_match_pct * skill_weight)

    return {
        "resume_skills": sorted(list(resume_skills)),
        "jd_skills": sorted(list(jd_skills)),
        "matched_skills": sorted(matched),
        "skill_match_pct": round(skill_match_pct, 2),
        "semantic_similarity": round(semantic_sim, 4),
        "final_score": round(final_score, 2),
        "expanded_resume": resume_skills_res.get("expanded_from", {}),
        "expanded_jd": jd_skills_res.get("expanded_from", {})
    }
