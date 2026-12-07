import React, { useState } from "react";
import { createBooking } from "../api/bookingapi";
import "./booking.css";

const BookingForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await createBooking(form);

      alert(data.message || "Booking successful ✅");

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
      });
    } catch (error) {
      alert("Booking failed ❌");
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Service</h2>

      <form onSubmit={handleSubmit} className="booking-form">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />

        <select name="service" value={form.service} onChange={handleChange}>
          <option value="">Select Service</option>
          <option value="Beautician">Beautician</option>
          <option value="Photographer">Photographer</option>
          <option value="Decoration">Decoration</option>
        </select>

        <input type="date" name="date" value={form.date} onChange={handleChange} />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookingForm;