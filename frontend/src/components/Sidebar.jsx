import { NavLink } from "react-router-dom";

export default function Sidebar({ open }) {
  if (!open) return null;

  const baseStyle = "block p-3 rounded-lg transition-colors font-medium";
  const activeStyle = "bg-black text-white";
  const inactiveStyle = "hover:bg-gray-100 text-gray-700";

  return (
    <div className="w-64 bg-white border-r h-[calc(100vh-4rem)] p-6">
      <div className="space-y-4">
        
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`}
        >
          Dashboard
        </NavLink>

        <NavLink 
          to="/applicants" 
          className={({ isActive }) => `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`}
        >
          All Applicants
        </NavLink>

      </div>
    </div>
  );
}