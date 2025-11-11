import React from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <div 
      className="project-card" 
      style={{
        border: "2px solid #ddd", // cadre
        borderRadius: "12px",     // coins arrondis
        overflow: "hidden",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)", // ombre
        transition: "transform 0.2s, box-shadow 0.2s",
        backgroundColor: "#fff", // fond clair
        cursor: "pointer",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.1)";
      }}
    >
      <img 
        src={process.env.PUBLIC_URL + `/images/${project.image}`} 
        alt={project.title} 
        style={{ width: "100%", height: "200px", objectFit: "cover" }} // taille uniforme
      />
      <div 
        className="project-content" 
        style={{ padding: "15px" }}
      >
        <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{project.title}</h3>
        <p style={{ color: "#555", fontSize: "14px" }}>{project.description}</p>
        <Link 
          to={`/project/${project.id}`} 
          className="btn-view"
          style={{
            display: "inline-block",
            marginTop: "10px",
            padding: "6px 12px",
            backgroundColor: "#007bff",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "14px",
            transition: "background-color 0.2s, transform 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#0056b3"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "#007bff"}
        >
          Voir plus
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;
