import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
const [resetEmail, setResetEmail] = useState("");
const [resetLink, setResetLink] = useState("");


const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    // ✅ Save token and user info
    localStorage.setItem("token", data.token);
    localStorage.setItem("userName", data.user.name);
    localStorage.setItem("userInitial", data.user.name.charAt(0).toUpperCase());

    // ✅ Navigate to home
    navigate("/dashboard");

  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};
const handleForgotPassword = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/forgot-password",
      { email: resetEmail }
    );

    // 🔥 Get reset link from backend
    const link = res.data.resetLink;

    // ✅ Show it (for now)
    alert(`Reset link:\n${link}`);

    // OR better → store in state
    setResetLink(link);

    setResetEmail("");

  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* LEFT SIDE (Branding) */}
        <div className="hidden md:flex flex-col justify-center items-center bg-black text-white p-10">
          <h1 className="text-3xl font-bold mb-4">ATS Dashboard</h1>
          <p className="text-sm text-center opacity-90">
            Manage job postings, applicants, and reports all in one place.
          </p>
        </div>

        {/* RIGHT SIDE (Login Form) */}
        <div className="p-8 sm:p-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold">Log in</h2>
            <span className="text-sm text-gray-500">HR Panel</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
                required
              />
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" />
                Remember me
              </label>
                <button
                type="button"
                onClick={() => setShowModal(true)}
                className="text-blue-600 hover:underline"
                >
                Forgot password?
                </button>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg  transition"
            >
              Log in
            </button>
          </form>
          {showModal && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    
    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
      
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">
        Reset Password
      </h2>

      {/* Input */}
      <input
        type="email"
        placeholder="Enter your email"
        value={resetEmail}
        onChange={(e) => setResetEmail(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg mb-4 focus:ring-2 focus:ring-black outline-none"
      />

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowModal(false)}
          className="px-4 py-2 rounded-lg border"
        >
          Cancel
        </button>

        <button
        onClick={handleForgotPassword}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Send Reset Link
        </button> 
        {resetLink && (
  <div className="mt-4 p-3 bg-gray-100 rounded text-sm break-all">
    <p className="font-semibold mb-1">Reset Link:</p>
    <a
      href={resetLink}
      className="text-blue-600 underline"
      target="_blank"
      rel="noreferrer"
    >
      {resetLink}
    </a>
  </div>
)}
      </div>
    </div>
  </div>
)}

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-8 text-center">
            © 2026 ATS Dashboard. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
