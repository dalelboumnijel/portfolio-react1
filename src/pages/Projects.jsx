import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All"); // état catégorie

  const projects = [
    { id: 1, title: "Application de gestion de contacts", description: "Application Java Swing pour gérer les contacts.", image: "projet1.jpg", category: "Java" },
    { id: 3, title: "Application Flutter Auth", description: "Application mobile Flutter avec authentification.", image: "projet3.jpg", category: "Flutter" },
    { id: 4, title: "Weather App", description: "Application météo avec API OpenWeatherMap.", image: "projet4.jpg", category: "React" },
    { id: 5, title: "Calculatrice VB.NET", description: "Calculatrice simple développée en VB.NET.", image: "projet5.jpg", category: "VB" },
    { id: 6, title: "Ancien portfolio HTML/CSS", description: "Premier portfolio réalisé en HTML et CSS.", image: "projet6.jpg", category: "HTML/CSS" },
  ];

  const categories = ["All", "Java", "React", "Flutter", "VB", "HTML/CSS"]; // catégories disponibles

  // projets filtrés selon la catégorie choisie
  const filteredProjects = selectedCategory === "All" ? projects : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="projects">
      <h2>Mes Projets</h2>

      {/* Boutons de filtrage */}
      <div className="projects-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
