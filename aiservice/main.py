# app/main.py  OR main.py at project root referencing app.main depending on your layout
from fastapi import FastAPI
from app.api.skills_router import router as skills_router
from app.api.similarity_engine import router as similarity_router
from app.api.score_router import router as score_router
from app.api.embedding_engine import router as embed_router
from app.api.extract_router import router as extract_router
from app.api.scoring import router as final_score 
from app.api.match_router import router as match_router  # keep your extract endpoint

app = FastAPI(title="AI Resume Service")

app.include_router(extract_router, prefix="/api")
app.include_router(embed_router, prefix="/api")
app.include_router(skills_router, prefix="/api")
app.include_router(similarity_router, prefix="/api")
app.include_router(score_router, prefix="/api")
app.include_router(final_score, prefix="/api")
app.include_router(match_router, prefix="/api")
