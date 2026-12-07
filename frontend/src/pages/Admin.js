import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Bookingform.css";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5001/api/bookings");
      setBookings(response.data);
      setError("");
    } catch (err) {
      setError("Could not load bookings. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-heading">
        <div>
          <p className="breadcrumb">Admin &gt; Bookings</p>
          <h1>Booking dashboard</h1>
        </div>
        <button type="button" onClick={fetchBookings}>Refresh</button>
      </div>
      {loading && <p className="admin-state">Loading bookings...</p>}
      {error && <p className="admin-error">{error}</p>}
      {!loading && !error && (
        <div className="booking-table-wrap">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Provider</th>
                <th>Date & time</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.name}</td>
                  <td>{booking.service}</td>
                  <td>{booking.provider}</td>
                  <td>{booking.date} · {booking.time}</td>
                  <td>{booking.phone}</td>
                  <td><span className="status-pill">{booking.status || "confirmed"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && <p className="admin-state">No bookings have been created yet.</p>}
        </div>
      )}
    </div>
  );
}

export default Admin;