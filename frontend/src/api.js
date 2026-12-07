import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Example API functions
export const createBooking = (bookingData) => {
  return api.post("/bookings", bookingData);
};

export const getBookings = () => {
  return api.get("/bookings");
};

export default api;