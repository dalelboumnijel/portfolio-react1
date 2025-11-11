import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./ProjectDetail.css";

// Données locales mises à jour
const fallbackDetails = {
  1: {
    title: "Application de gestion de contacts",
    description:
      "Une application de bureau en Java Swing qui permet d’ajouter, modifier, rechercher et supprimer des contacts facilement.",
    technologies: "Java, Swing",
    link: "https://github.com/dalelboumnijel/ds-java2.git",
    image: "projet1.jpg",
  },
  3: {
    title: "Application Flutter Auth",
    description:
      "Une application mobile avec authentification d’utilisateurs, design épuré et base de données Firebase.",
    technologies: "Flutter, Firebase",
    link: "https://github.com/dalelboumnijel/AUTHENTIFICATION1.git",
    image: "projet3.jpg",
  },
  4: {
    title: "Weather App",
    description:
      "Application météo connectée à l’API OpenWeatherMap affichant les conditions en temps réel.",
    technologies: "React, API REST",
    link: "https://github.com/dalelboumnijel/weather-cour.git",
    image: "projet4.jpg",
  },
  5: {
    title: "Calculatrice VB.NET",
    description:
      "Application de calculatrice développée en Visual Basic, simple et intuitive.",
    technologies: "VB.NET, WinForms",
    link: "https://github.com/dalelboumnijel/calculatrice2.git",
    image: "projet5.jpg",
  },
  6: {
    title: "Ancien portfolio HTML/CSS",
    description:
      "Mon premier portfolio réalisé entièrement en HTML et CSS, avant la version React.",
    technologies: "HTML, CSS",
    link: "https://github.com/dalelboumnijel/dalel-potfilio.git",
    image: "projet6.jpg",
  },
};

function ProjectDetail() {
  const { id } = useParams();
  // On initialise directement le projet sélectionné depuis fallbackDetails
  const [project] = useState(fallbackDetails[id] || null);

  if (!project) return <p>Projet non trouvé.</p>;

  return (
    <div className="project-detail">
      <h2>{project.title}</h2>
      <img
        src={process.env.PUBLIC_URL + `/images/${project.image}`}
        alt={project.title}
      />
      <p>{project.description}</p>
      <p>
        <strong>Technologies :</strong> {project.technologies}
      </p>
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="btn-link"
      >
        Voir sur GitHub
      </a>
    </div>
  );
}

export default ProjectDetail;
