import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import jobService from "../services/jobService";
import resumeService from "../services/resumeService";

export default function JobDashboard() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const data = await jobService.getJobById(id);
      setJob(data.job);
      setCandidates(data.candidates || []);
    } catch (error) {
      console.error("Failed to fetch job", error);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }

    setUploading(true);
    try {
      await resumeService.uploadResume(id, file);
      toast.success("File uploaded and processed successfully!");
      setFile(null);
      
      // Clear file input manually
      const fileInput = document.getElementById("resume-upload-input");
      if (fileInput) fileInput.value = "";

      // Refresh data
      fetchJobDetails();
    } catch (error) {
      console.error("Failed to upload resume", error);
      toast.error("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteCandidate = async (candidateId) => {
    if (!window.confirm("Are you sure you want to delete this candidate?")) return;

    try {
      await resumeService.deleteCandidate(candidateId);
      toast.success("Candidate deleted safely.");
      // Refresh list
      fetchJobDetails();
    } catch (error) {
      console.error("Failed to delete candidate", error);
      toast.error("Failed to delete candidate");
    }
  };

  const filteredCandidates = useMemo(() => {
    if (!searchQuery) return candidates;
    const lowerQuery = searchQuery.toLowerCase();
    
    return candidates.filter(c => {
      const nameMatch = c.name?.toLowerCase().includes(lowerQuery);
      const emailMatch = c.candidate_info?.email?.toLowerCase().includes(lowerQuery);
      const locationMatch = c.candidate_info?.location?.toLowerCase().includes(lowerQuery);
      return nameMatch || emailMatch || locationMatch;
    });
  }, [candidates, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Job Dashboard - {job?.title || "Loading..."}
        </h1>

        <button 
          onClick={() => navigate(-1)} 
          className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition font-semibold shadow"
        >
          &larr; Back
        </button>
      </div>

      {/* JD View */}
      <div className="mb-6 bg-white p-6 rounded-lg shadow-sm border">
        <label className="block text-lg font-semibold mb-2">
          Job Description
        </label>
        <p className="text-gray-700 whitespace-pre-wrap">
          {job ? job.description : "Loading job description..."}
        </p>
      </div>

      {/* Resume Upload */}
      <div className="mb-6 bg-white p-6 rounded-lg shadow-sm border">
        <label className="block text-lg font-semibold mb-2">
          Upload PDF or ZIP Batch Archive
        </label>

        <div className="flex gap-4 items-center">
          <input
            id="resume-upload-input"
            type="file"
            accept=".pdf, .zip"
            onChange={handleFileChange}
            className="border p-2 rounded w-1/3"
          />

          <button
            onClick={handleSubmit}
            disabled={uploading || !file}
            className={`px-6 py-2 rounded-lg text-white font-medium ${
              uploading || !file ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow"
            }`}
          >
            {uploading ? "Processing (May take a while)..." : "Upload & Analyze"}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">Currently supports .pdf files and .zip folders containing PDFs.</p>
      </div>

      {/* Candidates Scoreboard */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Candidates Scoreboard</h2>
          
          <input 
            type="text"
            placeholder="Search matching candidates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 text-sm w-72 outline-none focus:border-blue-500"
          />
        </div>
        
        {candidates.length === 0 ? (
          <p className="text-gray-500 italic">No candidates have applied yet.</p>
        ) : filteredCandidates.length === 0 ? (
          <p className="text-gray-500 italic">No candidates match your search filter.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-3 font-semibold text-gray-700">Name</th>
                  <th className="p-3 font-semibold text-gray-700">Email</th>
                  <th className="p-3 font-semibold text-gray-700">Phone</th>
                  <th className="p-3 font-semibold text-gray-700">Exp</th>
                  <th className="p-3 font-semibold text-gray-700">Location</th>
                  <th className="p-3 font-semibold text-gray-700">LinkedIn</th>
                  <th className="p-3 font-semibold text-gray-700">GitHub</th>
                  <th className="p-3 font-semibold text-gray-700">Portfolio</th>
                  <th className="p-3 font-semibold text-gray-700">File</th>
                  <th className="p-3 font-semibold text-gray-700">Score</th>
                  <th className="p-3 font-semibold text-gray-700 w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate, index) => (
                  <tr key={candidate._id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-900 whitespace-nowrap">
                      {candidate.name || 'Anonymous'}
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {candidate.candidate_info?.email || '-'}
                    </td>
                    <td className="p-3 text-sm text-gray-600 whitespace-nowrap">
                      {candidate.candidate_info?.phone || '-'}
                    </td>
                    <td className="p-3 text-sm text-gray-600 whitespace-nowrap">
                      {candidate.candidate_info?.years_of_experience ? `${candidate.candidate_info.years_of_experience} yrs` : '-'}
                    </td>
                    <td className="p-3 text-sm text-gray-600 whitespace-nowrap">
                      {candidate.candidate_info?.location || '-'}
                    </td>
                    <td className="p-3 text-sm text-blue-600 truncate max-w-[120px]">
                      {candidate.candidate_info?.linkedin ? <a href={candidate.candidate_info.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a> : '-'}
                    </td>
                    <td className="p-3 text-sm text-blue-600 truncate max-w-[120px]">
                      {candidate.candidate_info?.github ? <a href={candidate.candidate_info.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a> : '-'}
                    </td>
                    <td className="p-3 text-sm text-blue-600 truncate max-w-[120px]">
                      {candidate.candidate_info?.portfolio ? <a href={candidate.candidate_info.portfolio} target="_blank" rel="noreferrer" className="hover:underline">Portfolio</a> : '-'}
                    </td>
                    <td className="p-3 text-sm text-blue-600 hover:underline whitespace-nowrap">
                      <a href={`http://localhost:5000/uploads/${candidate.resume_url}`} target="_blank" rel="noreferrer">
                        PDF
                      </a>
                    </td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        candidate.score >= 80 ? 'bg-green-100 text-green-800' :
                        candidate.score >= 50 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {candidate.score}
                      </span>
                    </td>
                    <td className="p-3">
                      <button 
                        onClick={() => handleDeleteCandidate(candidate._id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition text-sm font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}