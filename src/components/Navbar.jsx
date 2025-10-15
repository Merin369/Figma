import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <h2 className="logo">Asif Firewall</h2>
        <ul className="nav-links">
          <li>Products</li>
          <li>Support</li>
          <li>Services</li>
          <li>Solutions</li>
          <li>About Us</li>
          <li>Blog</li>
        </ul>
        <button className="lang-btn">🌐 English</button>
      </div>
    </nav>
  );
}
