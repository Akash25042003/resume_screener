import axios from "axios";
import path from "path";

// filePath = only the filename (ex: "12345-resume.pdf")
export const extractResumeText = async (fileName) => {
    try {
        // Your actual correct uploads folder
        const absolutePath = path.join(
            "C:/Users/akash/Desktop/ai-resume-screener/backend/",
            fileName
        );

        // Python needs forward slashes
        const fixedPath = absolutePath.replace(/\\/g, "/");

        console.log("Sending fixed path:", fixedPath);

        const response = await axios.post("http://127.0.0.1:8000/api/extract", {
            file_path: fixedPath
        });

        return response.data.text;

    } catch (error) {
        console.error("AI Service Error:", error.response?.data || error.message);
        throw new Error("Failed to extract text from AI service");
    }
};

export const matchResumeWithJD = async (resumeText, jdText) => {
    try {

        const response = await axios.post("http://127.0.0.1:8000/api/score_full", {
            resume_text: resumeText,
            jd_text: jdText,
            skill_threshold: 0.65,
            semantic_weight: 0.4
        });

        return response.data;

    } catch (error) {
        console.error("AI Match Error:", error.response?.data || error.message);
        throw new Error("Failed to match resume with JD");
    }
};

