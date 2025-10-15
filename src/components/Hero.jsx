// src/components/Hero.jsx

import React from "react";

export default function Hero() {
  return (
    // The main hero section class will handle the background image via CSS
    <section className="hero">
      
      {/* 1. Main Hero Image/Overlay Area (Top Section) */}
      <div className="overlay">
        <div className="hero-content">
          <h1>Reduce Disruptions And Safeguard Data</h1>
          <button className="btn-primary">▶ View in Action</button>
        </div>
      </div>
      
    </section>
  );
}