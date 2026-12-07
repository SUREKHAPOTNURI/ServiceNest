import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim()) {
      setError("Please enter your name.");
      return;
    }
    setSubmitting(true);

    try {
      localStorage.setItem("username", username.trim());
      if (email.trim()) localStorage.setItem("userEmail", email.trim());
      navigate("/home", { state: { userName: username.trim(), userEmail: email.trim() } });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-wrapper login-flow">
      <div className="login-visual">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=88"
          alt="A couple celebrating a special day"
        />
        <div className="login-visual-shade" />
        <div className="login-visual-brand"><span>SN</span> ServiceNest</div>
        <div className="login-visual-copy">
          <p>YOUR DAY, BEAUTIFULLY PLANNED</p>
          <h2>Big moments deserve the right people.</h2>
          <span>Beauty · Photography · Décor · Clothing</span>
        </div>
        <div className="login-visual-note"><span>✦</span> Start with one small step</div>
      </div>

      <div className="login-card">
        <p className="login-tag">WELCOME TO SERVICENEST</p>
        <h1>Let’s make your day yours.</h1>
        <p className="login-subtitle">
          Tell us a little about yourself to explore services and start planning.
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <label>
            Your name
            <input
              type="text"
              placeholder="e.g. Ananya Rao"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="name"
              required
            />
          </label>
          <label>
            <span className="login-label-head">
              <span>Email address</span>
              <span className="optional-label">Optional</span>
            </span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "Getting things ready…" : "Continue to services"}
            {!submitting && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <p className="login-note">Your details help us personalize your booking experience.</p>
      </div>
    </div>
  );
}