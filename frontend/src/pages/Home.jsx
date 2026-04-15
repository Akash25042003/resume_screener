import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, Legend, CartesianGrid, 
  PieChart, Pie, Cell, ResponsiveContainer 
} from "recharts";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import JobCard from "../components/JobCard";
import CreateJobModal from "../components/CreateJobModal";
import jobService from "../services/jobService";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ff6b6b', '#1dd1a1'];

export default function Home() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [jobs, setJobs] = useState([]);

  // 🔐 Check auth on load and fetch jobs
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/"); // redirect if not logged in
    } else {
      fetchJobs();
    }
  }, [navigate]);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getJobs();
      setJobs(data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
      toast.error("Failed to load jobs");
    }
  };

  const handleSaveJob = async (job) => {
    try {
      await jobService.createJob({
        title: job.title,
        description: job.jd
      });
      toast.success("Job created successfully!");
      setModalOpen(false);
      // Refresh job list
      fetchJobs();
    } catch (error) {
      console.error("Failed to create job", error);
      toast.error("Failed to create job");
    }
  };

  const kpis = useMemo(() => {
    const totalJobs = jobs.length;
    const totalApplicants = jobs.reduce((acc, job) => acc + (job.applications || 0), 0);
    const avgApplicants = totalJobs ? (totalApplicants / totalJobs).toFixed(1) : 0;

    return { totalJobs, totalApplicants, avgApplicants };
  }, [jobs]);

  const chartData = useMemo(() => {
    return jobs.map(job => ({
      name: job.title.length > 15 ? job.title.substring(0, 15) + "..." : job.title,
      fullName: job.title,
      applications: job.applications || 0
    })).reverse(); // Reverse to show oldest first from API or just sorted
  }, [jobs]);

  const pieData = useMemo(() => {
    return chartData.filter(d => d.applications > 0);
  }, [chartData]);

  return (
    <div className="flex h-screen bg-gray-50 flex-col">
      {/* Navbar fixed to top structure */}
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} />

        {/* Main Content scrollable independently */}
        <main className="flex-1 p-8 overflow-y-auto">
          
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Overview Dashboard</h1>
              <p className="text-gray-500 mt-1">Monitor your recruitment stats and active job postings natively.</p>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-black text-white px-6 py-2.5 rounded-lg shadow-md hover:bg-gray-800 transition font-medium flex items-center gap-2"
            >
              <span>+</span> Create New Job
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Active Jobs</span>
              <span className="text-4xl font-bold text-gray-900">{kpis.totalJobs}</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Applicants Processed</span>
              <span className="text-4xl font-bold text-blue-600">{kpis.totalApplicants}</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2">Avg. Applicants per Job</span>
              <span className="text-4xl font-bold text-green-500">{kpis.avgApplicants}</span>
            </div>
          </div>

          {/* Charts Row */}
          {jobs.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10 h-96">
              
              {/* Bar Chart */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-700 mb-4 h-6">Applicants per Job Posting</h3>
                <div className="flex-1 w-full h-full min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B7280' }} angle={-30} textAnchor="end" />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                      <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Bar dataKey="applications" fill="#000000" radius={[4, 4, 0, 0]} name="Applicants" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-700 mb-4 h-6">Applicant Distribution</h3>
                <div className="flex-1 w-full h-full min-h-0 relative">
                  {pieData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={100}
                          innerRadius={60}
                          fill="#8884d8"
                          dataKey="applications"
                          paddingAngle={2}
                          label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                      No applicant data available yet.
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* Job Postings Grid */}
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Job Postings</h2>
            
            {jobs.length === 0 ? (
              <div className="bg-white p-10 rounded-xl shadow-sm text-center border border-dashed border-gray-300">
                <p className="text-gray-500 mb-4">You haven't posted any jobs yet.</p>
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800"
                >
                  Create Your First Job
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {jobs.map((job) => (
                  <JobCard key={job._id || job.id} job={job} />
                ))}
              </div>
            )}
          </div>

        </main>
      </div>

      {/* Create Job Modal */}
      <CreateJobModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveJob}
      />

    </div>
  );
}