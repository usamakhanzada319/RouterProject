import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
function Header() {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("authToken");
    console.log("log out ");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white shadow">
      <div className="text-xl font-bold text-blue-600">MyLogo</div>

      <div className="flex space-x-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-medium ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `font-medium ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `font-medium ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`
          }
        >
          Contact
        </NavLink>
        <NavLink
          to="/service"
          className={({ isActive }) =>
            `font-medium ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"}`
          }
        >
          Service
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) =>
            `px-4 py-1 rounded ${isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`
          }
        >
          Login
        </NavLink>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-4 py-1 rounded ${isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`
          }
          onClick={handleLogout}
        >
          Logout
        </NavLink>
      </div>
    </div>
  );
}
export default Header;
