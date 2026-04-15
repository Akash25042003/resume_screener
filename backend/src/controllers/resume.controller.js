import { extractResumeText, matchResumeWithJD } from "../services/ai.service.js";
import Job from "../models/Job.model.js";
import Candidate from "../models/Candidate.model.js";
import Score from "../models/Score.model.js";
import AdmZip from "adm-zip";
import path from "path";
import fs from "fs";

class ResumeController {
    async uploadResume(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ error: "No file uploaded" });
            }

            const { jobId } = req.body;
            if (!jobId) {
                return res.status(400).json({ error: "Job ID is required" });
            }

            const job = await Job.findById(jobId);
            if (!job) {
                return res.status(404).json({ error: "Job not found" });
            }

            const jd = job.description;

            // Helper to process a single PDF smoothly
            const processPDF = async (pdfPath, originalName, customFileName) => {
                // Call Python AI to extract text
                const extractedText = await extractResumeText(pdfPath);
                
                // Score with AI
                const resume_score = await matchResumeWithJD(extractedText, jd);
                
                // Parse score from AI service
                const numericScore = typeof resume_score === 'number' ? resume_score : 
                                     (resume_score.final_score || resume_score.score || resume_score.Screening_Score || 0);

                let matchingSkills = [];
                if (resume_score && typeof resume_score === 'object') {
                    matchingSkills = resume_score.matching_skills || resume_score.Matched_Skills || [];
                }

                // Create Candidate
                const candidateName = (resume_score.candidate_info && resume_score.candidate_info.name) ? resume_score.candidate_info.name : "Unknown Candidate";

                const candidate = await Candidate.create({
                    name: candidateName,
                    resume_url: customFileName,
                    jobId: job._id,
                    candidate_info: resume_score.candidate_info || undefined
                });

                // Create Score
                await Score.create({
                    candidateId: candidate._id,
                    JobId: job._id,
                    Score: numericScore,
                    matchingSkills: matchingSkills
                });
            };

            const ext = path.extname(req.file.originalname).toLowerCase();

            if (ext === ".pdf") {
                await processPDF(req.file.path, req.file.originalname, req.file.filename);
                return res.json({ message: "Resume uploaded & scored successfully" });
                
            } else if (ext === ".zip") {
                const zip = new AdmZip(req.file.path);
                const zipEntries = zip.getEntries();
                
                let processedCount = 0;
                
                for (const zipEntry of zipEntries) {
                    if (!zipEntry.isDirectory && path.extname(zipEntry.entryName).toLowerCase() === ".pdf") {
                        // Avoid deep nested folders affecting URL
                        const newFileName = Date.now() + "-" + path.basename(zipEntry.entryName);
                        const extractPath = path.join("uploads", newFileName);
                        
                        // write file native
                        const fileData = zipEntry.getData();
                        fs.writeFileSync(extractPath, fileData);
                        
                        // process seamlessly
                        await processPDF(extractPath, path.basename(zipEntry.entryName), newFileName);
                        processedCount++;
                    }
                }
                
                return res.json({ message: `Successfully extracted and evaluated ${processedCount} candidates from ZIP.` });
            } else {
                return res.status(400).json({ error: "Unsupported file type" });
            }

        } catch (error) {
            console.error("Resume Upload Error:", error);
            return res.status(500).json({ error: "Server error" });
        }
    }

    async deleteCandidate(req, res) {
        try {
            const candidateId = req.params.id;

            // Delete Candidate
            const candidate = await Candidate.findByIdAndDelete(candidateId);
            if (!candidate) {
                return res.status(404).json({ error: "Candidate not found" });
            }

            // Also delete associated score
            await Score.deleteMany({ candidateId });

            return res.json({ message: "Candidate deleted successfully" });
        } catch (error) {
            console.error("Delete Candidate Error:", error);
            return res.status(500).json({ error: "Server error" });
        }
    }
}

export default new ResumeController();
