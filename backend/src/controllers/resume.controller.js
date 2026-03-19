import { extractResumeText,matchResumeWithJD } from "../services/ai.service.js";

class ResumeController {
    async uploadResume(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ error: "No file uploaded" });
            }

            // File path from multer
            const pdfPath = req.file.path;

            // Call Python AI
            const extractedText = await extractResumeText(pdfPath);
            const jd="Backend Developer\n\nWe are looking for a Backend Developer to build and maintain server-side applications.\n\nRequirements:\n- Strong knowledge of Node.js\n- Experience with Express.js\n- Experience with SQL or MongoDB\n- Knowledge of REST API design\n- Understanding of authentication and authorization\n- Familiarity with Git\n\nPreferred Skills:\n- Docker\n- Redis\n- Microservices architecture\n- AWS\n\nResponsibilities:\n- Develop backend services\n- Optimize database queries\n- Build secure APIs\n- Collaborate with frontend developers"

            const resume_score = await matchResumeWithJD (extractedText,jd)
            // console.log("this is the extracted text:",extractedText)
            // const job_jd = "Job Title: Frontend Developer We are looking for a Frontend Developer with experience in modern JavaScript frameworks. Requirements: - Strong knowledge of HTML, CSS, and JavaScript - Experience with React.js - Knowledge of TypeScript - Experience with REST APIs - Familiarity with Git and GitHub - Understanding of responsive design - Experience with Bootstrap or Tailwind CSS Preferred Skills: - Redux - Vite - Webpack Responsibilities: - Develop responsive web applications - Work with backend APIs - Write clean and maintainable code"

            return res.json({
                message: "Resume uploaded & extracted successfully",
                file: req.file.filename,
                resume_score,
            });

        } catch (error) {
            console.error("Resume Upload Error:", error);
            return res.status(500).json({ error: "Server error" });
        }
    }
}

export default new ResumeController();
