import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateJobModal({ isOpen, onClose, onSave }) {

  const [jobName, setJobName] = useState("");
  const [jd, setJd] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    if (!jobName || !jd) {
      toast.error("Please fill all fields");
      return;
    }

    onSave({
      title: jobName,
      jd: jd
    });

    setJobName("");
    setJd("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-xl w-[500px]">

        <h2 className="text-xl font-bold mb-4">
          Create Job
        </h2>

        {/* Job Name */}
        <input
          type="text"
          placeholder="Job Title"
          className="w-full border p-2 rounded mb-4"
          value={jobName}
          onChange={(e) => setJobName(e.target.value)}
        />

        {/* JD */}
        <textarea
          placeholder="Job Description"
          className="w-full border p-2 rounded mb-4"
          rows="5"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            add
          </button>

        </div>

      </div>

    </div>
  );
}