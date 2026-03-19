# app/api/embedding_engine.py
from sentence_transformers import SentenceTransformer
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()
model = SentenceTransformer("BAAI/bge-base-en-v1.5")

class EmbRequest(BaseModel):
    text: str

@router.post("/embed")
def embed_text(body: EmbRequest):
    emb = model.encode(body.text)
    return {"embedding": emb.tolist()}
