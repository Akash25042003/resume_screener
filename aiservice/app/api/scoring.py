from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()

class ScoreRequest(BaseModel):
    semantic_score: float = Field(ge=0, le=100)
    skill_score: float = Field(ge=0, le=100)
    semantic_weight: float = 0.70
    skill_weight: float = 0.30

@router.post("/finalscore")
def calculate_score(body: ScoreRequest):
    
    # Normalize weights if needed
    total_weight = body.semantic_weight + body.skill_weight
    w_sem = body.semantic_weight / total_weight
    w_skill = body.skill_weight / total_weight

    # Final weighted score
    final_score = (w_sem * body.semantic_score) + (w_skill * body.skill_score)
    final_score = round(final_score, 2)

    # Categorize score
    if final_score >= 85:
        level = "Excellent Match"
    elif final_score >= 65:
        level = "Good Match"
    elif final_score >= 40:
        level = "Average Match"
    else:
        level = "Poor Match"

    return {
        "semantic_score": body.semantic_score,
        "skill_score": body.skill_score,
        "weights": {
            "semantic_weight": w_sem,
            "skill_weight": w_skill
        },
        "final_score": final_score,
        "match_level": level
    }
