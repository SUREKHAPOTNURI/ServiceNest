import axios from "axios";

const API_URL = "http://localhost:5001/api/bookings";

export const addBooking = async (bookingData) => {
  const response = await axios.post(API_URL, bookingData);
  return response.data;
};

export const getBookings = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const deleteBooking = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const updateBooking = async (id, bookingData) => {
  const response = await axios.put(`${API_URL}/${id}`, bookingData);
  return response.data;
};