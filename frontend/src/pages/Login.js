import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    const storedEmail = localStorage.getItem("userEmail");
    const storedPhone = localStorage.getItem("userPhone");
    if (storedName) setUsername(storedName);
    if (storedEmail) setEmail(storedEmail);
    if (storedPhone) setPhone(storedPhone);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const trimmedName = username.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      alert("Please enter your name to continue.");
      return;
    }

    localStorage.setItem("username", trimmedName);
    if (trimmedEmail) localStorage.setItem("userEmail", trimmedEmail);
    if (trimmedPhone) localStorage.setItem("userPhone", trimmedPhone);

    navigate("/home", {
      state: { userName: trimmedName, userEmail: trimmedEmail, userPhone: trimmedPhone },
    });
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-circle">SN</div>
          <div>
            <p className="login-tag">Welcome to ServiceNest</p>
            <h1>Book your dream service in style</h1>
          </div>
        </div>

        <p className="login-subtitle">
          Enter your details to discover beauticians, photographers, decorators, and clothing experts.
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            placeholder="Full name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button type="submit">Get Started</button>
        </form>

        <p className="login-note">
          Experience a fast and colorful way to book your event services.
        </p>
      </div>
    </div>
  );
}

export default Login;
