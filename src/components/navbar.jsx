import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">Panto</h2>

        {/* Menu */}
        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li>Furniture</li>
          <li>Shop</li>
          <li>About Us</li>
          <li>Contact</li>
        </ul>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
