import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Success.css";

function Success() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const booking = state;

  return (
    <div className="success-page">
      <div className="success-layout">
        <section className="success-card">
          <div className="success-check" aria-hidden="true">{booking ? "✓" : "✦"}</div>
          <p className="success-kicker">{booking ? "BOOKING REQUEST RECEIVED" : "SERVICENEST"}</p>
          <h1>{booking ? "Your plans are in motion." : "No booking to show yet."}</h1>
          <p className="success-intro">
            {booking
              ? "We’ve received your request. Your provider will reach out to confirm the details."
              : "Choose a service and provider to create a booking. Your confirmation will appear here."}
          </p>

          {booking && (
            <>
              <div className="success-details">
                <div><span>Service</span><strong>{booking.service}</strong></div>
                <div><span>Provider</span><strong>{booking.provider}</strong></div>
                <div><span>Event date</span><strong>{booking.date}</strong></div>
                <div><span>Preferred time</span><strong>{booking.time}</strong></div>
                <div><span>Booked for</span><strong>{booking.customerName}</strong></div>
                <div><span>Starting price</span><strong>₹{booking.price}</strong></div>
              </div>

              <div className="success-contact">
                <span className="success-contact-icon">✦</span>
                <p>
                  Provider contact
                  <strong>{booking.providerPhone}</strong>
                  {booking.providerEmail && <a href={`mailto:${booking.providerEmail}`}>{booking.providerEmail}</a>}
                </p>
              </div>
            </>
          )}

          <div className="success-actions">
            <button type="button" className="success-primary" onClick={() => navigate("/home#home-services")}>
              Explore more services <span>→</span>
            </button>
            <button type="button" className="success-secondary" onClick={() => navigate("/home")}>
              Back to home
            </button>
          </div>
        </section>

        <aside className="success-visual">
          <img
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=88"
            alt="Beautiful flowers arranged for a celebration"
          />
          <div className="success-visual-shade" />
          <div className="success-visual-copy">
            <span>THE BEST PART IS AHEAD</span>
            <strong>Make memories that feel like you.</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Success;
