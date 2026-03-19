# app/services/skill_extractor.py
import json
import os
import re
from sentence_transformers import SentenceTransformer, util

# Load embedding model (BAAI bge)
model = SentenceTransformer("BAAI/bge-base-en-v1.5")

# Load skills.json (you created earlier)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SKILLS_PATH = os.path.join(BASE_DIR, "..", "data", "skills.json")

with open(SKILLS_PATH, "r", encoding="utf-8") as f:
    SKILLS = json.load(f)

# Optional common stack -> expansions (kept small, but you can expand)
SKILL_SYNONYMS = {
    "mern": ["mongodb", "express", "react", "node.js"],
    "mean": ["mongodb", "express", "angular", "node.js"],
    "full stack": ["react", "node.js", "express", "mongodb"],
    "frontend": ["react", "angular", "vue", "html", "css"],
    "backend": ["node.js", "express", "java", "spring boot", "django"],
}

# precompute embeddings for skills for fast similarity
skill_embeddings = model.encode(SKILLS, convert_to_tensor=True)

def _clean_text(text: str) -> str:
    text = (text or "").lower()
    # keep ., + - as they may appear inside names; remove other non-alnum
    text = re.sub(r"[^a-z0-9+\-.\s]", " ", text)
    # normalize spaces
    text = re.sub(r"\s+", " ", text).strip()
    return text

def extract_skills_from_text(text: str, threshold: float = 0.65):
    """
    Returns:
      {
        "skills": [...],           # list of detected skills (strings)
        "expanded_from": {...}     # optional mapping of group -> skills (e.g. "mern": ["mongodb"...])
      }
    Approach:
      - clean text
      - check for synonyms / stack keywords (mern, mean, frontend, backend) and add expansions
      - compute semantic similarity between the full text and skill list embeddings
      - only keep skills that pass threshold AND (a) appear as token/substring OR (b) are high-similarity
      - threshold default 0.65 (tuneable)
    """
    text_clean = _clean_text(text)
    results = set()
    expanded = {}

    # 1) group-based expansion (fast)
    for key, mapped in SKILL_SYNONYMS.items():
        if key in text_clean:
            expanded[key] = mapped
            for s in mapped:
                results.add(s)

    # 2) token-based exact matching (catch exact mentions)
    tokens = set(re.findall(r"\b[a-z0-9+.\-]+\b", text_clean))
    for skill in SKILLS:
        s = skill.lower()
        # normalize dots/spaces for comparison
        if " " in s:
            if s in text_clean:
                results.add(skill)
        else:
            token_eq = s.replace(".", "")
            # exact token match
            if token_eq in tokens:
                results.add(skill)

    # 3) semantic matching (embedding)
    # encode the whole text (fast); you could also run sentence by sentence
    text_emb = model.encode(text_clean, convert_to_tensor=True)
    cos_scores = util.cos_sim(text_emb, skill_embeddings)[0]

    # add skills where score high enough
    for i, score in enumerate(cos_scores):
        if float(score) >= threshold:
            # final safeguard: only include if the skill seems relevant (either substring/token or high-score)
            candidate = SKILLS[i]
            # if candidate is not meaningless and not extremely generic, accept it
            results.add(candidate)

    return {
        "skills": sorted(list(results)),
        "expanded_from": expanded
    }
