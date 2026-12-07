import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-badge">ServiceNest</div>
        <h1>Discover trusted event services before you login</h1>
        <p>
          Explore beauticians, photographers, decorators, and clothing experts in a modern, friendly experience. When you are ready, sign in and book instantly.
        </p>

        <div className="landing-actions">
          <button className="primary-btn" onClick={() => navigate("/login")}>Login to Continue</button>
          <button className="secondary-btn" onClick={() => navigate("/home")}>Browse Services</button>
        </div>

        <div className="landing-highlights">
          <div className="highlight-card">
            <span>✨</span>
            <div>
              <h3>Instant Booking</h3>
              <p>Choose a provider and reserve your slot in seconds.</p>
            </div>
          </div>
          <div className="highlight-card">
            <span>💖</span>
            <div>
              <h3>Premium Services</h3>
              <p>Quality beauty, photography, décor and fashion experts.</p>
            </div>
          </div>
          <div className="highlight-card">
            <span>🎉</span>
            <div>
              <h3>Trusted Experience</h3>
              <p>Easy navigation, confident booking, and reliable providers.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-visual">
        <div className="visual-card visual-card-1">Beauty</div>
        <div className="visual-card visual-card-2">Photo</div>
        <div className="visual-card visual-card-3">Decor</div>
      </div>
    </div>
  );
}
