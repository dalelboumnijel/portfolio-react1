import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer 
      className="footer"
      style={{
        backgroundColor: "#f5f5f5",      // fond clair
        borderTop: "2px solid #ccc",      // bordure supérieure
        borderRadius: "12px 12px 0 0",    // coins arrondis
        padding: "20px 30px",
        textAlign: "center",
        boxShadow: "0 -2px 12px rgba(0,0,0,0.05)", // ombre subtile
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      <p style={{ margin: "5px 0", color: "#333", fontWeight: "500" }}>
        © 2025 Dalel Boumnijel — Étudiante à l’ISG Bizerte
      </p>

      <div 
        className="socials" 
        style={{ 
          marginTop: "10px", 
          display: "flex", 
          justifyContent: "center", 
          gap: "20px" 
        }}
      >
        {/* 🔹 Lien GitHub */}
        <a 
          href="https://github.com/dalelboumnijel" 
          target="_blank" 
          rel="noreferrer"
          style={{
            textDecoration: "none",
            color: "#007bff",
            fontWeight: "500",
            transition: "color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#0056b3"}
          onMouseLeave={e => e.currentTarget.style.color = "#007bff"}
        >
          GitHub
        </a>

        {/* 🔹 Lien LinkedIn */}
        <a 
          href="https://www.linkedin.com/in/dalel-boumnijel-016069334/" 
          target="_blank" 
          rel="noreferrer"
          style={{
            textDecoration: "none",
            color: "#007bff",
            fontWeight: "500",
            transition: "color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#0056b3"}
          onMouseLeave={e => e.currentTarget.style.color = "#007bff"}
        >
          LinkedIn
        </a>

        {/* 🔹 Lien Facebook (nouveau) */}
        <a 
          href="https://www.facebook.com/dalel.boumnijel"   // 🔸 mets ton vrai lien ici
          target="_blank" 
          rel="noreferrer"
          style={{
            textDecoration: "none",
            color: "#007bff",
            fontWeight: "500",
            transition: "color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#0056b3"}
          onMouseLeave={e => e.currentTarget.style.color = "#007bff"}
        >
          Facebook
        </a>
      </div>
    </footer>
  );
}

export default Footer;

