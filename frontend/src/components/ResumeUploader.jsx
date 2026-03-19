import { useState } from "react";
import axios from "axios";

function ResumeUploader({ setResults, setLoading }) {

  const [file, setFile] = useState(null);

  const uploadResume = async () => {

    const formData = new FormData();
    formData.append("resume", file);

    setLoading(true);

    const res = await axios.post(
      "http://localhost:5000/api/resume/upload",
      formData
    );

    setResults(res.data);
    setLoading(false);
  };

  return (
    <div className="flex gap-4 mt-4">

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2"
      />

      <button
        onClick={uploadResume}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Upload
      </button>

    </div>
  );
}

export default ResumeUploader;