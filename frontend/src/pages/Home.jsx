import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import JobCard from "../components/JobCard";
import CreateJobModal from "../components/CreateJobModal";

export default function Home() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      applications: 12
    },
    {
      id: 2,
      title: "Backend Developer",
      applications: 8
    },
    {
      id: 3,
      title: "Full Stack Developer",
      applications: 5
    }
  ]);

  const handleSaveJob = (job) => {
    const newJob = {
      id: Date.now(),
      title: job.title,
      jd: job.jd,
      applications: 0
    };

    setJobs([...jobs, newJob]);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">

        {/* Sidebar */}
        <Sidebar open={sidebarOpen} />

        {/* Main Content */}
        <div className="flex-1 p-10">

          {/* Job Posting Section */}
          <div className="flex justify-between mb-4">
            <h1 className="text-2xl font-bold mb-6">
              Job Postings
            </h1>

            <button
              onClick={() => setModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Create
            </button>
          </div>

          {/* Job Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

        </div>

      </div>

      <CreateJobModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveJob}
      />

    </div>
  );
}