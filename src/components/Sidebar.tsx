import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import "./sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.setAuth);

  const handleLogout = () => {
    logout(null);
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">IS</div>
        <span className="sidebar-title">IntelliSQR</span>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/todos" className="sidebar-item">
          📝 <span>Sticky Wall</span>
        </NavLink>

        <NavLink to="/todos/completed" className="sidebar-item">
          ✅ <span>Completed</span>
        </NavLink>

        <NavLink to="/todos/pending" className="sidebar-item">
          ⏳ <span>Pending</span>
        </NavLink>

        <NavLink to="/todos/history" className="sidebar-item">
          📜 <span>Todo History</span>
        </NavLink>

        <NavLink to="/todos/deleted" className="sidebar-item">
          🗑 <span>Deleted Todos</span>
        </NavLink>

      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        🚪 Logout
      </button>
    </aside>
  );
}
