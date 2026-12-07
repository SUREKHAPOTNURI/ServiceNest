import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const username = localStorage.getItem("username");

  return (
    <nav className="navbar">
      <Link className="brand" to="/home">
        <span className="brand-mark">SN</span>
        <span>Service<span>Nest</span></span>
      </Link>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/home#home-services">Services</Link></li>
        <li><Link to="/admin">Bookings</Link></li>
        <li><Link className="nav-login" to="/login">{username || "Login"}</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;