import re

def extract_candidate_info(text):
    info = {}

    # -----------------------------
    # 🔹 EMAIL
    # -----------------------------
    email_regex = r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+"
    info["email"] = re.search(email_regex, text).group(0) if re.search(email_regex, text) else None

    # -----------------------------
    # 🔹 PHONE
    # Supports: +91, +1, 10-digit, hyphens, spaces
    # -----------------------------
    phone_regex = r"\+?\d[\d\s\-]{8,15}\d"
    info["phone"] = re.search(phone_regex, text).group(0) if re.search(phone_regex, text) else None

    # -----------------------------
    # 🔹 LINKEDIN
    # -----------------------------
    linkedin_regex = r"(https?://)?(www\.)?linkedin\.com/[A-Za-z0-9_/.\-]+"
    info["linkedin"] = re.search(linkedin_regex, text).group(0) if re.search(linkedin_regex, text) else None

    # -----------------------------
    # 🔹 GITHUB
    # -----------------------------
    github_regex = r"(https?://)?(www\.)?github\.com/[A-Za-z0-9_\-]+"
    info["github"] = re.search(github_regex, text).group(0) if re.search(github_regex, text) else None

    # -----------------------------
    # 🔹 PORTFOLIO / WEBSITE
    # -----------------------------
    website_regex = r"(https?://)?(www\.)?[a-zA-Z0-9\-]+\.(com|in|dev|io|net|app|co)"
    website = re.search(website_regex, text)
    info["portfolio"] = website.group(0) if website else None

    # -----------------------------
    # 🔹 DETECT NAME
    # Strategy:
    #   1. first non-empty line with 2–4 words
    #   2. avoid lines with email/phone
    # -----------------------------
    lines = [line.strip() for line in text.split("\n") if line.strip()]

    name = None
    for line in lines[:5]:  # check first 5 lines only
        if (
            2 <= len(line.split()) <= 4
            and not re.search(email_regex, line)
            and not re.search(phone_regex, line)
            and not "@" in line
            and not line.lower().startswith(("mobile", "phone"))
        ):
            name = line
            break

    info["name"] = name

    # -----------------------------
    # 🔹 Detect Job Title
    # -----------------------------
    job_titles = [
        "full stack developer", "frontend developer", "backend developer",
        "software engineer", "web developer", "data scientist",
        "react developer", "node developer"
    ]

    job_title_found = None
    lower_text = text.lower()
    for title in job_titles:
        if title in lower_text:
            job_title_found = title.title()
            break

    info["job_title"] = job_title_found

    # -----------------------------
    # 🔹 Detect Location
    # (Basic detection using known keywords)
    # -----------------------------
    location_regex = r"(chennai|bangalore|bengaluru|hyderabad|mumbai|delhi|pune|coimbatore|india)"
    loc = re.search(location_regex, text.lower())
    info["location"] = loc.group(0).title() if loc else None

    # -----------------------------
    # 🔹 Years of Experience
    # -----------------------------
    exp_regex = r"(\d+)\+?\s+years?"
    exp_match = re.search(exp_regex, text.lower())
    info["years_of_experience"] = exp_match.group(1) if exp_match else None

    return info
