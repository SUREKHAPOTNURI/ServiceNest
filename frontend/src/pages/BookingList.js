import React, { useEffect, useState } from "react";
import { getBookings } from "../api/bookingApi";
import "./Booking.css";

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);

  // Load data from backend
  const fetchData = async () => {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      console.log("Error fetching bookings", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="booking-list-container">
      <h2>All Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <table className="booking-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Service</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((b, index) => (
              <tr key={index}>
                <td>{b.name}</td>
                <td>{b.email}</td>
                <td>{b.phone}</td>
                <td>{b.service}</td>
                <td>{b.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BookingsList;