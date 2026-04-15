# app/api/match_router.py
from fastapi import APIRouter
from pydantic import BaseModel, Field
from typing import Optional
from app.services.skill_extractor import extract_skills_from_text
from sentence_transformers import SentenceTransformer, util
from app.services.info_extractor import extract_candidate_info
from app.api.extract_router import extract_resume

router = APIRouter()
# Use the same embedding model you used elsewhere
model = SentenceTransformer("BAAI/bge-base-en-v1.5")


class MatchRequest(BaseModel):
    resume_text: str
    jd_text: str
    skill_threshold: Optional[float] = Field(0.65, ge=0.4, le=0.9)
    semantic_weight: Optional[float] = Field(0.40, ge=0.0, le=1.0)


@router.post("/match")
def match_resume_jd(body: MatchRequest):
    # 1) Extract skills (AI-based extractor)
    resume_res = extract_skills_from_text(body.resume_text, threshold=body.skill_threshold)
    jd_res = extract_skills_from_text(body.jd_text, threshold=body.skill_threshold)
    candidate_info = extract_candidate_info(body.resume_text)

    resume_skills = set([s.lower() for s in resume_res.get("skills", [])])
    jd_skills = set([s.lower() for s in jd_res.get("skills", [])])

    # 2) Skill-level match (feature-level)
    matched = sorted(list(resume_skills.intersection(jd_skills)))
    skill_match_pct = 0.0
    if jd_skills:
        skill_match_pct = (len(matched) / len(jd_skills)) * 100.0

    # 3) Semantic similarity between skill-sets (embedding)
    # Build a short text for embeddings (concatenate skills or fall back to full text)
    resume_text_for_embed = " . ".join(sorted(resume_skills)) if resume_skills else body.resume_text
    jd_text_for_embed = " . ".join(sorted(jd_skills)) if jd_skills else body.jd_text

    emb_resume = model.encode(resume_text_for_embed, convert_to_tensor=True)
    emb_jd = model.encode(jd_text_for_embed, convert_to_tensor=True)
    semantic_sim = util.cos_sim(emb_resume, emb_jd).item()  # float in [-1,1], usually 0..1 for these models

    # clamp semantic_sim to [0,1]
    semantic_sim = max(0.0, min(1.0, float(semantic_sim)))

    # 4) Final weighted score
    semantic_weight = float(body.semantic_weight)
    skill_weight = 1.0 - semantic_weight

    final_score = (semantic_sim * 100.0 * semantic_weight) + (skill_match_pct * skill_weight)
    final_score = round(final_score, 2)

    # 5) Return the detailed breakdown
    return {
        "resume_skills": sorted(list(resume_skills)),
        "jd_skills": sorted(list(jd_skills)),
        "matched_skills": matched,
        "skill_match_pct": round(skill_match_pct, 2),
        "semantic_similarity": round(semantic_sim, 4),
        "final_score": final_score,
        "expanded_resume": resume_res.get("expanded_from", {}),
        "expanded_jd": jd_res.get("expanded_from", {}),
        "candidate_info": candidate_info
    }
