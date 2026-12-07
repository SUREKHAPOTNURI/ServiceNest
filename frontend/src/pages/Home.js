import { useState } from "react";
﻿import { useNavigate } from "react-router-dom";
import "./Home.css";

const services = [
  {
    service: "Beautician",
    title: "Feel your best, beautifully.",
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=85",
    description: "Makeup, hair and styling for your special moments.",
    route: "/beautician",
  },
  {
    service: "Photographer",
    title: "Keep every moment close.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85",
    description: "Capture celebrations, portraits and the moments in between.",
    route: "/photographer",
  },
  {
    service: "Decoration",
    title: "Set the scene for magic.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85",
    description: "Create a beautiful setting for your gathering.",
    route: "/decoration",
  },
  {
    service: "Clothing",
    title: "Find the fit that feels like you.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
    description: "Explore custom outfits, tailoring and personal styling.",
    route: "/clothing",
  },
];

function Home() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("username");
  const [search, setSearch] = useState("");
  const scrollToServices = () => {
    document.getElementById("home-services")?.scrollIntoView({ behavior: "smooth" });
  };
  const visibleServices = services.filter((item) => {
    const searchableText = `${item.service} ${item.title} ${item.description}`.toLowerCase();
    return searchableText.includes(search.trim().toLowerCase());
  });

  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="home-welcome-pill"><span /> PLAN YOUR CELEBRATION</div>
          <h1>{userName ? `Welcome, ${userName}.` : "Your day."} <span>Your way.</span></h1>
          <p>Find services for beauty, photos, decoration and clothing—all in one place.</p>
          <div className="hero-actions">
            <button className="hero-primary" onClick={scrollToServices}>
              Explore services <span>→</span>
            </button>
            <button
              className="hero-secondary"
              onClick={() => document.getElementById("home-how")?.scrollIntoView({ behavior: "smooth" })}
            >
              How it works
            </button>
          </div>
          <div className="home-trust-line">Find the right service in three simple steps.</div>
        </div>
        <div className="home-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=88"
            alt="A couple celebrating their wedding day"
          />
          <div className="hero-photo-caption">
            <span>PLAN THE DETAILS</span>
            <strong>Make room for the moments.</strong>
          </div>
          <div className="hero-floating-card">
            <span className="hero-floating-icon">✦</span>
            <div><strong>One place to plan</strong><span>Find a service that fits</span></div>
          </div>
        </div>
      </section>

      <section id="home-how" className="home-benefits" aria-label="How ServiceNest works">
        <div><span className="benefit-icon">01</span><p><strong>Choose a category</strong><span>Start with what you need</span></p></div>
        <div><span className="benefit-icon">02</span><p><strong>Compare providers</strong><span>Review service details</span></p></div>
        <div><span className="benefit-icon">03</span><p><strong>Request a booking</strong><span>Pick a date and time</span></p></div>
      </section>

      <section id="home-services" className="home-services-section">
      <div className="home-heading">
        <div>
          <p>EXPLORE SERVICE CATEGORIES</p>
          <h2>Find the right fit.</h2>
        </div>
      </div>

      <div className="home-service-tools">
        <label className="home-search">
          <span className="home-search-icon" aria-hidden="true">⌕</span>
          <span className="visually-hidden">Search services</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search makeup, photos, decor, clothing..."
          />
          {search && (
            <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>
          )}
        </label>
      </div>

      {visibleServices.length > 0 ? (
      <div className="service-grid home-service-grid">
        {visibleServices.map((item) => (
          <article className={`card home-card home-card-${item.service.toLowerCase()}`} key={item.service}>
            <div className="home-card-photo">
              <img src={item.image} alt={`${item.service} service`} />
            </div>
            <div className="card-content home-card-content">
              <p className="home-category">{item.service}</p>
              <h3>{item.title}</h3>
              <p className="home-description">{item.description}</p>
            </div>
            <button className="view-button" onClick={() => navigate(item.route)}>
              Explore {item.service}
            </button>
          </article>
        ))}
      </div>
      ) : (
        <div className="home-no-results">
          <strong>No matching service found</strong>
          <span>Try another search or view all categories.</span>
          <button type="button" onClick={() => setSearch("")}>
            Clear search
          </button>
        </div>
      )}
      </section>

      <section className="home-bottom-cta">
        <div><p>READY WHEN YOU ARE</p><h2>Let’s make your day unforgettable.</h2></div>
        <button type="button" onClick={scrollToServices}>Start planning <span>→</span></button>
      </section>
    </div>
  );
}

export default Home;
