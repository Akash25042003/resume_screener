import fitz  # PyMuPDF

def extract_text_from_pdf(pdf_path: str):
    """
    Extract all text from a PDF resume.
    """

    text = ""
    pdf = fitz.open(pdf_path)

    for page in pdf:
        text += page.get_text()

    return text
