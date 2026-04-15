import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-4 shadow-sm">
        <h1 className="text-xl font-bold">ATS System</h1>

        <button
          onClick={() => navigate("/login")}
          className="bg-black text-white px-5 py-2 rounded-lg"
        >
          Log in
        </button>
      </div>

      {/* Hero */}
      <div className="text-center py-20 px-6">
        <h1 className="text-4xl font-bold mb-4">
          Smart ATS for Modern Hiring
        </h1>
        <p className="text-gray-600 mb-6">
          Manage job postings, track applications, and hire faster.
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Get Started
          </button>

          <button
            onClick={() => navigate("/login")}
            className="border px-6 py-3 rounded-lg"
          >
            Login
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 px-10 py-16 bg-gray-100">
        <div className="p-6 bg-white rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2">Job Management</h2>
          <p className="text-gray-600">
            Easily create and manage job postings.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2">Applicant Tracking</h2>
          <p className="text-gray-600">
            Track all candidates in one place.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2">Fast Hiring</h2>
          <p className="text-gray-600">
            Speed up your recruitment process.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">
          Start hiring smarter today
        </h2>

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Get Started
        </button>
      </div>

    </div>
  );
}