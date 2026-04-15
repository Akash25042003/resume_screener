import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await authService.getProfile();
      setProfile({ name: data.name, email: data.email });
    } catch (error) {
      toast.error("Failed to load profile");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!profile.name || !profile.email) {
      toast.error("Name and email are required!");
      return;
    }
    
    setLoading(true);
    try {
      await authService.updateProfile({ name: profile.name, email: profile.email });
      
      localStorage.setItem("userName", profile.name);
      localStorage.setItem("userInitial", profile.name.charAt(0).toUpperCase());
      
      toast.success("Profile updated successfully!");
      setIsEditing(false);
      // Let the browser refresh to update navbar immediately (or manage context state)
      window.dispatchEvent(new Event("storage"));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex text-left bg-gray-100 p-10">
      
      <div className="max-w-xl w-full mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">User Profile</h1>
          <button 
            onClick={() => navigate(-1)} 
            className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition font-semibold"
          >
            ← Back
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          
          <div className="flex justify-between items-center mb-6 pb-4 border-b">
            <h2 className="text-xl font-semibold">Account Details</h2>
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ✏️ Edit Profile
              </button>
            ) : (
              <button 
                onClick={handleSave}
                disabled={loading}
                className={`bg-green-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-green-600 transition ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Saving...' : '💾 Save Changes'}
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                disabled={!isEditing}
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                disabled={!isEditing}
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="your@email.com"
              />
            </div>
            
            {/* Form submit catch if user presses enter inside input */}
            <button type="submit" className="hidden">Submit</button>
          </form>

        </div>
      </div>
      
    </div>
  );
}
