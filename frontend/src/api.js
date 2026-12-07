import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const createBooking = (bookingData) => {
  return api.post("/bookings", bookingData);
};

export const getBookings = () => {
  return api.get("/bookings");
};

export default api;