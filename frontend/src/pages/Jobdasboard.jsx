import { useParams } from "react-router-dom";
import { useState } from "react";

export default function JobDashboard() {

  const { id } = useParams();

  const [jd, setJd] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (!jd || !file) {
      alert("Please enter JD and upload resume");
      return;
    }

    console.log("JD:", jd);
    console.log("File:", file);

    // later we will call backend API here
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-6">
        Job Dashboard - {id}
      </h1>

      {/* JD Input */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Job Description
        </label>
        <p>We are seeking a highly skilled and experienced Senior Frontend Developer to lead the development of our user-facing web applications. Responsibilities include designing, implementing, and maintaining scalable UI components, collaborating with design/backend teams, and optimizing performance.

Requirements: 5+ years experience, expert proficiency in React, TypeScript, modern CSS, responsive design, state management (Redux/Zustand), and testing frameworks. Apply below.</p>

        {/* <textarea
          className="w-full p-3 border rounded-lg"
          rows="6"
          placeholder="Paste Job Description here..."
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        /> */}
      </div>

      {/* Resume Upload */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Upload Resume
        </label>

        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Upload & Process
      </button>

    </div>
  );
}