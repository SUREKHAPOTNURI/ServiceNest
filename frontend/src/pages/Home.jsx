import { useNavigate, useLocation } from "react-router-dom";
import "../styles/App.css";

const categories = [
  {
    title: "Beautician",
    description: "Makeup, hair styling and skincare services.",
    path: "/beautician",
    className: "beautician",
  },
  {
    title: "Photographer",
    description: "Capture every occasion with expert photographers.",
    path: "/photographer",
    className: "photographer",
  },
  {
    title: "Decoration",
    description: "Beautiful event decoration and styling.",
    path: "/decoration",
    className: "decoration",
  },
  {
    title: "Clothing",
    description: "Custom outfits tailored for special events.",
    path: "/clothing",
    className: "clothing",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const savedName = localStorage.getItem("username");
  const savedEmail = localStorage.getItem("userEmail");
  const savedPhone = localStorage.getItem("userPhone");
  const userName = state?.userName || savedName || "Guest";
  const userEmail = state?.userEmail || savedEmail || null;
  const userPhone = state?.userPhone || savedPhone || null;

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-text">
          <p className="breadcrumb">Home &gt; Services</p>
          <h1>Choose your service and book in a few clicks</h1>
          <p>
            Select a category, view the available providers, and confirm your
            booking with ease.
          </p>
        </div>

        <div className="hero-user">
          <p>Welcome back,</p>
          <h2>{userName}</h2>
          {userEmail && <p className="hero-contact">{userEmail}</p>}
          {userPhone && <p className="hero-contact">{userPhone}</p>}
        </div>
      </section>

      <div className="category-grid">
        {categories.map((category) => (
          <div
            key={category.title}
            className={`category-card ${category.className}`}
            onClick={() => navigate(category.path)}
          >
            <div className="category-card-content">
              <span className="category-label">{category.title}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <button>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}