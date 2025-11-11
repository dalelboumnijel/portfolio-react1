import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog"; // ✅ Import du blog
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // état connexion global
  const [darkMode, setDarkMode] = useState(false); // état dark/light

  // ✅ Fonction pour basculer dark/light mode
  const toggleMode = () => setDarkMode(!darkMode);

  // ✅ Fonction login utilisée par Login.jsx
  const handleLogin = (email, password) => {
    if (email === "dalel.boumnijel@gmail.com" && password === "123456") {
      setIsLoggedIn(true); // connexion réussie
      return true;
    } else {
      return false; // échec
    }
  };

  // ✅ Fonction déconnexion
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Router>
        {/* ✅ Navbar et footer visibles seulement si connecté */}
        {isLoggedIn && (
          <Navbar
            onLogout={handleLogout}
            onToggleMode={toggleMode}
            darkMode={darkMode}
          />
        )}

        <Routes>
          {/* ✅ Page login accessible seulement si non connecté */}
          {!isLoggedIn ? (
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
          ) : (
            <>
              <Route path="/home" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} /> {/* ✅ Nouvelle page Blog */}
              {/* ✅ Redirection par défaut vers /home */}
              <Route path="*" element={<Navigate to="/home" />} />
            </>
          )}

          {/* ✅ Redirection vers login si URL non reconnue et non connecté */}
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}
        </Routes>

        {/* ✅ Footer visible uniquement si connecté */}
        {isLoggedIn && <Footer />}
      </Router>
    </div>
  );
}

export default App;
