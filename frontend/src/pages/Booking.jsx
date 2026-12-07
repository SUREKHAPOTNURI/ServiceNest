import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Booking.css";

export default function Booking() {
  const location = useLocation();
  const state = location.state;
  const navigate = useNavigate();
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  const serviceName = state?.service || "Selected Service";
  const provider = state?.person || {
    name: "Not Available",
    phone: "Not Available",
    email: "Not Available",
    price: "Not Available",
  };
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: localStorage.getItem("username") || "",
    email: localStorage.getItem("userEmail") || "",
    phone: localStorage.getItem("userPhone") || "",
    address: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!state) {
      setError("Choose a provider before confirming your booking.");
      navigate("/home");
      return;
    }

    setSubmitting(true);
    setError("");
    const bookingPayload = {
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      address: form.address,
      service: serviceName,
      provider: provider.name,
      providerPhone: provider.phone,
      providerEmail: provider.email,
      price: provider.price,
      date: form.date,
      time: form.time,
    };

    try {
      await axios.post("http://localhost:5001/api/bookings", bookingPayload);
      navigate("/success", { state: bookingPayload });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "We couldn't confirm your booking. Please try again.");
      setSubmitting(false);
    }
  };

  if (!state) {
    return (
      <div className="booking-page">
        <div className="booking-empty">
          <div className="booking-empty-icon">✦</div>
          <p className="booking-kicker">One lovely event starts here</p>
          <h1>Choose your service first</h1>
          <p>Select a trusted provider, then come back to confirm your date and details.</p>
          <button type="button" onClick={() => navigate("/home")}>Explore services</button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-shell">
        <header className="booking-heading">
          <div>
            <p className="booking-kicker">YOUR CELEBRATION, YOUR WAY</p>
            <h1>Let’s make it <span>official.</span></h1>
            <p className="booking-intro">Share a few details to reserve your provider. We’ll take care of the rest.</p>
          </div>
          <div className="booking-steps" aria-label="Booking steps">
            <div className="booking-step booking-step-active"><span>1</span><strong>Your details</strong></div>
            <i />
            <div className="booking-step"><span>2</span><strong>Confirmation</strong></div>
          </div>
        </header>

        <div className="booking-layout">
          <section className="booking-card">
            <div className="booking-section-heading">
              <span className="booking-section-number">01</span>
              <div>
                <h2>Tell us about yourself</h2>
                <p>So your provider knows how to reach you.</p>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Ananya Rao"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                />
              </label>
              <label className="booking-field-wide">
                Event address
                <input
                  type="text"
                  name="address"
                  placeholder="House / venue, street, city"
                  value={form.address}
                  onChange={handleChange}
                  autoComplete="street-address"
                  required
                />
              </label>

              <div className="booking-form-divider">
                <span className="booking-section-number">02</span>
                <div>
                  <h2>Pick your date & time</h2>
                  <p>Choose when you’d like the service.</p>
                </div>
              </div>

              <label>
                Event date
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  min={today}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Preferred time
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </label>

              {error && <p className="booking-error" role="alert">{error}</p>}

              <button className="booking-submit" type="submit" disabled={submitting}>
                {submitting ? "Confirming your booking…" : "Confirm booking"}
                {!submitting && <span aria-hidden="true">→</span>}
              </button>
              <p className="booking-secure-note">No payment is collected now. Your provider will contact you to confirm.</p>
            </form>
          </section>

          <aside className="booking-summary">
            <div className="booking-summary-top">
              <p className="booking-summary-label">YOUR SELECTION</p>
              <span className="booking-summary-check">✓</span>
            </div>
            <div className="booking-provider-photo">
              {provider.image ? (
                <img src={provider.image} alt={provider.name} />
              ) : (
                <span>{provider.name?.slice(0, 1)}</span>
              )}
            </div>
            <p className="booking-provider-category">{serviceName}</p>
            <h2>{provider.name}</h2>
            {provider.specialty && <p className="booking-provider-specialty">{provider.specialty}</p>}
            <div className="booking-summary-divider" />
            <div className="booking-summary-line">
              <span>Provider contact</span>
              <strong>{provider.phone}</strong>
            </div>
            {provider.email && (
              <div className="booking-summary-line">
                <span>Email</span>
                <strong>{provider.email}</strong>
              </div>
            )}
            <div className="booking-price-line">
              <span>Service starts at</span>
              <strong>₹{provider.price}</strong>
            </div>
            <div className="booking-note">
              <span>✦</span>
              <p>Your date is requested now. The provider will confirm availability with you.</p>
            </div>
            <button className="booking-back" type="button" onClick={() => navigate(-1)}>
              ← Back to providers
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
