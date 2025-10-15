import React from "react";

export default function Subscribe() {
  // Define the background image style here
  const sectionStyle = {
    backgroundImage: "url('/public/footer.jpg')", // <--- REPLACE THIS PATH
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundBlendMode: 'overlay', // This helps maintain text contrast
    backgroundColor: '#0b0b0b' // Fallback color and part of the overlay blend
  };

  return (
    <section className="newsletter-section" style={sectionStyle}> {/* Apply the style here */}
      <div className="container newsletter-content-wrapper">
        
        {/* LEFT Side: Text and Form */}
        <div className="newsletter-text-and-form">
          <h2 className="newsletter-headline">Join Us For Security Insights, Threat Spotlights, And More.</h2>
          <p className="newsletter-description">
            Get the newest insights, research, and news sent directly to you.
          </p>

          <form className="newsletter-form">
            <label htmlFor="email-address" className="email-label">
              Email Address <span className="required-star">*</span>
            </label>
            <div className="input-group">
              <input 
                type="email" 
                id="email-address" 
                name="email" 
                placeholder="exaprie@frsharmaail.com" 
                className="email-input" 
                required 
              />
              <button type="submit" className="subscribe-button">
                 SUBSCRIBE
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT Side: Character Image */}
        <div className="newsletter-image-wrapper">
          <img src="/public/suit.png" alt="Business person with megaphone" className="newsletter-character-img" />
        </div>
      </div>
    </section>
  );
}