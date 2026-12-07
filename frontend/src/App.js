import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login.jsx";
import Landing from "./pages/Landing";
import Beautician from "./pages/Beautician";
import Photographer from "./pages/Photographer";
import Decoration from "./pages/Decoration";
import Clothing from "./pages/Clothing";
import Booking from "./pages/Booking";
import Success from "./pages/Success";
import Admin from "./pages/Admin";
import BookingList from "./pages/BookingList";
import Navbar from "./components/Navbar";
import "./styles/App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/beautician" element={<Beautician />} />
          <Route path="/photographer" element={<Photographer />} />
          <Route path="/decoration" element={<Decoration />} />
          <Route path="/clothing" element={<Clothing />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/success" element={<Success />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/bookings" element={<BookingList />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
