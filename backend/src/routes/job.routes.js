import express from "express";
import jobController from "../controllers/job.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, jobController.createJob);
router.get("/", protect, jobController.getJobs);
router.get("/all-candidates", protect, jobController.getAllCandidates);
router.get("/:id", protect, jobController.getJobById);

export default router;
