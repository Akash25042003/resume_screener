import express from "express";
import upload from "../middleware/upload.middleware.js";
import Resumecontroller from "../controllers/resume.controller.js";

const router = express.Router();

router.post("/upload", upload.single("resume"), Resumecontroller.uploadResume);
router.delete("/candidate/:id", Resumecontroller.deleteCandidate);

export default router;
