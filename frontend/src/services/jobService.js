import api from "./api";

const jobService = {
  createJob: async (jobData) => {
    const response = await api.post("/job", jobData);
    return response.data;
  },
  
  getJobs: async () => {
    const response = await api.get("/job");
    return response.data;
  },

  getJobById: async (jobId) => {
    const response = await api.get(`/job/${jobId}`);
    return response.data;
  },

  getAllCandidates: async () => {
    const response = await api.get("/job/all-candidates");
    return response.data;
  }
};

export default jobService;
