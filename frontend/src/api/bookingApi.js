import api from "../api";

const BOOKINGS_URL = "/bookings";

export const addBooking = async (bookingData) => {
  const response = await api.post(BOOKINGS_URL, bookingData);
  return response.data;
};

export const getBookings = async () => {
  const response = await api.get(BOOKINGS_URL);
  return response.data;
};

export const deleteBooking = async (id) => {
  const response = await api.delete(`${BOOKINGS_URL}/${id}`);
  return response.data;
};

export const updateBooking = async (id, bookingData) => {
  const response = await api.put(`${BOOKINGS_URL}/${id}`, bookingData);
  return response.data;
};