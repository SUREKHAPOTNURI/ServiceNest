const BASE_URL = "http://localhost:5001/api/bookings";

// CREATE BOOKING
export const createBooking = async (form) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  return res.json();
};

// GET ALL BOOKINGS
export const getBookings = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};