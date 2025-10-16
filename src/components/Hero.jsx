// src/components/Hero.jsx

import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      
      {/* 1. Main Hero Image/Overlay Area (Top Section) */}
      <div className="overlay">
        {/* Container for content */}
        <div className="container"> 
          <div className="hero-content">
            <h1>Reduce Disruptions And Safeguard Data</h1>
            
            <button 
              className="view-action-btn"
              // Note: onClick has been removed since the state/modal is gone.
            >
              <span className="icon-wrapper">▶</span> View in Action
            </button> 

          </div>
        </div>
      </div>
      
    </section>
  );
}