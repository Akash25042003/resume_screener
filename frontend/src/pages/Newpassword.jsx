import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Newpassword = () => {
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate()

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert("Passwords do not match ❌");
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        { password }
      );

    //   alert(res.data.message);
    navigate("/login")

      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center items-center bg-black text-white p-10">
          <h1 className="text-3xl font-bold mb-4">ATS Dashboard</h1>
          <p className="text-sm text-center opacity-90">
            Securely reset your password and continue managing your dashboard.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 sm:p-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold">Reset Password</h2>
            <span className="text-sm text-gray-500">HR Panel</span>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-6">

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black outline-none"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg hover:opacity-90 transition"
            >
              Reset Password
            </button>
          </form>

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-8 text-center">
            © 2026 ATS Dashboard. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newpassword;