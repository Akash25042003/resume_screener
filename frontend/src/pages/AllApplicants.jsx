import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import jobService from "../services/jobService";
import resumeService from "../services/resumeService";
import toast from "react-hot-toast";

export default function AllApplicants() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [candidates, setCandidates] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/"); 
    } else {
      fetchAllCandidates();
    }
  }, [navigate]);

  const fetchAllCandidates = async () => {
    try {
      const data = await jobService.getAllCandidates();
      setCandidates(data);
    } catch (error) {
      toast.error("Failed to load applicants");
    }
  };

  const handleDeleteCandidate = async (candidateId) => {
    if (!window.confirm("Are you sure you want to delete this candidate completely?")) return;

    try {
      await resumeService.deleteCandidate(candidateId);
      toast.success("Candidate deleted safely.");
      fetchAllCandidates();
    } catch (error) {
      toast.error("Failed to delete candidate");
    }
  };

  const filteredCandidates = useMemo(() => {
    if (!searchQuery) return candidates;
    const lowerQuery = searchQuery.toLowerCase();
    
    return candidates.filter(c => {
      const nameMatch = c.name?.toLowerCase().includes(lowerQuery);
      const emailMatch = c.candidate_info?.email?.toLowerCase().includes(lowerQuery);
      const jobMatch = c.jobId?.title?.toLowerCase().includes(lowerQuery);
      return nameMatch || emailMatch || jobMatch;
    });
  }, [candidates, searchQuery]);

  return (
    <div className="flex h-screen bg-gray-50 flex-col">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar open={sidebarOpen} />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">All Applicants</h1>
            
            <input 
              type="text"
              placeholder="Search by name, email, or job..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm w-72 focus:outline-none focus:border-black focus:ring-1 focus:ring-black shadow-sm"
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {candidates.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                You do not have any applicants across any jobs yet.
              </div>
            ) : filteredCandidates.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No applicants match your search.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                    <tr>
                      <th className="p-4 font-semibold uppercase tracking-wider">Candidate</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Job Applied</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Score</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Email</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Exp</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Links</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Resume</th>
                      <th className="p-4 font-semibold uppercase tracking-wider w-24">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredCandidates.map((candidate) => (
                      <tr key={candidate._id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900 border-r border-gray-50 bg-white shadow-[1px_0_0_0_#f3f4f6]">
                          {candidate.name || 'Anonymous'}
                          <div className="text-xs text-gray-500 mt-1">{candidate.candidate_info?.location || '-'}</div>
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {candidate.jobId?.title || "Unknown Job"}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <span className={`h-2.5 w-2.5 rounded-full mr-2 ${
                              candidate.score >= 80 ? 'bg-green-500' :
                              candidate.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}></span>
                            <span className="font-semibold text-gray-700">{candidate.score}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-gray-600">
                          {candidate.candidate_info?.email || '-'}
                          <div className="text-xs text-gray-400">{candidate.candidate_info?.phone || '-'}</div>
                        </td>
                        <td className="p-4 text-sm text-gray-600">
                          {candidate.candidate_info?.years_of_experience ? `${candidate.candidate_info.years_of_experience} yrs` : '-'}
                        </td>
                        <td className="p-4 text-sm text-blue-600">
                          <div className="flex flex-col gap-1 text-xs">
                            {candidate.candidate_info?.linkedin && <a href={candidate.candidate_info.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>}
                            {candidate.candidate_info?.github && <a href={candidate.candidate_info.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>}
                            {candidate.candidate_info?.portfolio && <a href={candidate.candidate_info.portfolio} target="_blank" rel="noreferrer" className="hover:underline">Portfolio</a>}
                            {!candidate.candidate_info?.linkedin && !candidate.candidate_info?.github && !candidate.candidate_info?.portfolio && <span className="text-gray-400">-</span>}
                          </div>
                        </td>
                        <td className="p-4 text-sm text-blue-600 hover:underline">
                          <a href={`http://localhost:5000/uploads/${candidate.resume_url}`} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                            📄 View PDF
                          </a>
                        </td>
                        <td className="p-4">
                          <button 
                            onClick={() => handleDeleteCandidate(candidate._id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-md transition text-sm font-medium border border-transparent hover:border-red-200"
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
        </main>
      </div>
    </div>
  );
}
