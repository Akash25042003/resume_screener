import Job from "../models/Job.model.js";
import Candidate from "../models/Candidate.model.js";
import Score from "../models/Score.model.js";

class JobController {
  async createJob(req, res) {
    try {
      const { title, description } = req.body;
      
      if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
      }

      const job = await Job.create({
        title,
        description,
        createdBy: req.user.id
      });

      res.status(201).json(job);
    } catch (error) {
      console.error("Create Job Error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }

  async getJobs(req, res) {
    try {
      // Get jobs created by this user
      const jobs = await Job.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
      
      // Calculate application counts
      const jobsWithCounts = await Promise.all(
        jobs.map(async (job) => {
          const applicationCount = await Candidate.countDocuments({ jobId: job._id });
          return {
            ...job.toObject(),
            applications: applicationCount
          };
        })
      );

      res.json(jobsWithCounts);
    } catch (error) {
      console.error("Get Jobs Error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }

  async getJobById(req, res) {
    try {
      const job = await Job.findById(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }

      const candidates = await Candidate.find({ jobId: job._id });
      
      // Get scores for these candidates
      const candidateIds = candidates.map(c => c._id);
      const scores = await Score.find({ candidateId: { $in: candidateIds } });

      // Merge candidate info with score
      const mergedCandidates = candidates.map(candidate => {
        const scoreObj = scores.find(s => s.candidateId.toString() === candidate._id.toString());
        return {
          ...candidate.toObject(),
          score: scoreObj ? scoreObj.Score : 0
        };
      });

      // Sort by score descending
      mergedCandidates.sort((a, b) => b.score - a.score);

      res.json({
        job,
        candidates: mergedCandidates
      });
    } catch (error) {
      console.error("Get Job BY ID Error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
  async getAllCandidates(req, res) {
    try {
      // Find jobs belonging to current user
      const jobs = await Job.find({ createdBy: req.user.id });
      const jobIds = jobs.map(j => j._id);

      // Find candidates for those jobs
      const candidates = await Candidate.find({ jobId: { $in: jobIds } }).populate("jobId", "title");

      // Get scores
      const candidateIds = candidates.map(c => c._id);
      const scores = await Score.find({ candidateId: { $in: candidateIds } });

      // Merge candidate info with score
      const mergedCandidates = candidates.map(candidate => {
        const scoreObj = scores.find(s => s.candidateId.toString() === candidate._id.toString());
        return {
          ...candidate.toObject(),
          score: scoreObj ? scoreObj.Score : 0
        };
      });

      // Sort by score descending
      mergedCandidates.sort((a, b) => b.score - a.score);

      res.json(mergedCandidates);
    } catch (error) {
      console.error("Get All Candidates Error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
}

export default new JobController();
