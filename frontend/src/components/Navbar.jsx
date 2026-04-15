import { Link,useNavigate } from "react-router-dom";

export default function Navbar({ toggleSidebar }) {

    const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="text-2xl">
          ☰
        </button>

        <h1 className="text-xl font-bold">ATS Dashboard</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
<div>
          {token ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-6 py-2 rounded-lg text-white hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-black px-6 py-2 rounded-lg text-white transition"
            >
              Log in
            </Link>
          )}
        </div>

        <div className="relative">
          🔔
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
            29
          </span>
        </div>

        {token && (
          <Link to="/profile">
            <div className="w-10 h-10 bg-purple-500 text-white flex items-center justify-center rounded-full font-bold shadow hover:bg-purple-600 transition">
              {localStorage.getItem("userInitial") || "U"}
            </div>
          </Link>
        )}

      </div>

    </div>
  );
}