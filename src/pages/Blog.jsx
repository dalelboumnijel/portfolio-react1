import React, { useState } from "react";
import "./Blog.css";

function Blog() {
  
  const [articles] = useState([
    {
      id: 1,
      title: "Créer une app Flutter Mobile 🔥",
      category: "Mobile",
      content:
        "Apprenez à créer une application mobile Flutter avec authentification et design épuré.",
      date: "Novembre 2025",
    },
    {
      id: 2,
      title: "Comprendre useState  ⚛️",
      category: "Web",
      content:
        "Découvrez comment gérer l’état et les effets secondaires dans vos composants React grâce à ce hooks essentiels.",
      date: "Novembre 2025",
    },
    {
      id: 3,
      title: "Connexion à une base SQLite en Java 💻",
      category: "Backend",
      content:
        "Un guide complet pour connecter une application Java Swing à une base de données SQLite et effectuer des opérations CRUD.",
      date: "Novembre 2025",
    },
  ]);

  return (
    <div className="blog">
      <h2>📝 Mon Blog</h2>
      <p className="blog-intro">
        Voici quelques tutoriels et articles techniques que j’ai écrits pour partager mes connaissances.
      </p>

      <div className="blog-grid">
        {articles.map((a) => (
          <div key={a.id} className="blog-card">
            <div className="blog-content">
              <h3>{a.title}</h3>
              <span className="blog-category">{a.category}</span>
              <p>{a.content}</p>
              <p className="blog-date">📅 {a.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
