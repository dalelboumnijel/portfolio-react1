import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      const success = onLogin(email, password);
      if (success) {
        navigate("/home");
      } else {
        setError("Email ou mot de passe incorrect");
      }
    }
  };

  const handleForgotPassword = () => {
    alert("Redirection vers la page de récupération de mot de passe !");
  };

  const handleSignup = () => {
    alert("Redirection vers la page d'inscription !");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          {/* Logo supprimé */}
          <h2>Bienvenue</h2>
          <p>Connectez-vous pour accéder à votre compte</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <p className="error-message">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-login">
            Se connecter
          </button>
        </form>

        <div className="login-links">
          <button onClick={handleForgotPassword} className="link-button">
            Mot de passe oublié ?
          </button>
          <button onClick={handleSignup} className="link-button">
            Créer un compte
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
