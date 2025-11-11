import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onLogout, onToggleMode, darkMode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav 
      className="navbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: darkMode ? "#1f1f1f" : "#f2f2f2",
        borderBottom: darkMode ? "2px solid #333" : "2px solid #ccc",
        borderRadius: "0 0 12px 12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
      }}
    >
      <div 
        className="navbar-logo"
        style={{ fontWeight: "600", fontSize: "1.3rem", color: darkMode ? "#fff" : "#000" }}
      >
        Dalel Boumnijel
      </div>

      <ul 
        className="navbar-links"
        style={{ display: "flex", gap: "20px", listStyle: "none", margin: 0, padding: 0 }}
      >
        <li><Link to="/home" style={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>Accueil</Link></li>
        <li><Link to="/projects" style={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>Projets</Link></li>
        <li><Link to="/contact" style={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>Contact</Link></li>
        <li><Link to="/blog">Blog</Link></li>

      </ul>

      <div className="navbar-actions" style={{ display: "flex", gap: "15px" }}>
        <button 
          className="mode-btn" 
          onClick={onToggleMode}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: darkMode ? "#444" : "#ddd",
            color: darkMode ? "#fff" : "#000",
            fontSize: "16px"
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <button 
          className="logout-btn" 
          onClick={handleLogout}
          style={{
            padding: "6px 14px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#ff4d4f",
            color: "#fff",
            fontWeight: "500",
            transition: "transform 0.2s, background-color 0.2s"
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.backgroundColor = "#d9363e";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.backgroundColor = "#ff4d4f";
          }}
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
