from fastapi import APIRouter
from app.api.embedding_engine import generate_embedding

router = APIRouter()

@router.post("/embed")
def embed_text(data: dict):
    text = data.get("text", "")
    print("Embedding text:", text[:50], "...")

    embedding = generate_embedding(text)
    return {"embedding": embedding}
