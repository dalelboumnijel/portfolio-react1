import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="intro">
        <img src={process.env.PUBLIC_URL + "/images/profile.jpg"} alt="Dalel Boumnijel" />
        <div className="intro-text">
          <h1>Bienvenue sur mon portfolio 👋</h1>
          <p>
            Je suis <strong>Dalel Boumnijel</strong>, étudiante à l’<strong>ISG Bizerte</strong>,
            passionnée par le développement web et les technologies modernes.
            J’aime concevoir des interfaces claires, dynamiques et élégantes.
          </p>
          <p className="skills">
            <span>React</span> • <span>Java</span> • <span>Flutter</span> • <span>HTML</span>• <span>CSS</span>• <span>Visual Basic (VB.NET)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
