# app/api/similarity_router.py
from fastapi import APIRouter
import numpy as np
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer, util

router = APIRouter()
model = SentenceTransformer("BAAI/bge-base-en-v1.5")

class SimilarityReq(BaseModel):
    texts_a: list   # list of strings
    texts_b: list   # list of strings

@router.post("/similarity")
def similarity_api(body: SimilarityReq):
    # we create an averaged embedding per list
    emb_a = model.encode(" . ".join(body.texts_a), convert_to_tensor=True)
    emb_b = model.encode(" . ".join(body.texts_b), convert_to_tensor=True)
    sim = util.cos_sim(emb_a, emb_b).item()
    return {"similarity": float(sim)}
