import { useNavigate } from "react-router-dom";

export default function JobCard({ job }) {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/job/${job._id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md cursor-pointer transition"
    >

      {/* Job Title */}
      <h2 className="text-xl font-semibold mb-2">
        {job.title}
      </h2>

      {/* Application Count */}
      <p className="text-gray-500">
        {job.applications} Applications
      </p>

    </div>
  );
}