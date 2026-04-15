import api from "./api";

const resumeService = {
  uploadResume: async (jobId, file) => {
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobId", jobId);

    const response = await api.post("/resume/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    
    return response.data;
  },

  deleteCandidate: async (candidateId) => {
    const response = await api.delete(`/resume/candidate/${candidateId}`);
    return response.data;
  }
};

export default resumeService;
