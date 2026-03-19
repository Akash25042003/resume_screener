from fastapi import APIRouter
from app.services.pdf_reader import extract_text_from_pdf

router = APIRouter()

@router.post("/extract")
def extract_resume(data: dict):
    pdf_path = data.get("file_path")
    print("Received file path:", data)

    extracted_text = extract_text_from_pdf(pdf_path)
    return { "text": extracted_text }
