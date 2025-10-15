import React from "react";
import { FaArrowRight } from "react-icons/fa"; // Assuming react-icons for the arrow

export default function Footer() {
  return (
    <footer className="main-footer">

      {/* ------------------------------------- */}
      {/* FOOTER TOP BANNER: "Let's Secure Together" */}
      {/* ------------------------------------- */}
      <div className="footer-top-banner">
        <div className="container footer-top-content">
          <h2>Let’s Secure Together</h2>
          <p className="footer-tagline">
            Contact Us for Firewall Solutions
          </p>
          <p className="footer-subtext">
            Connect with us to explore how Asif Firewall can secure your digital world. We're here to help!
          </p>
          <div className="contact-link-wrapper">
            <span className="contact-arrow-circle">
              <FaArrowRight className="contact-arrow" />
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------- */}
      {/* FOOTER MAIN CONTENT: Links and Newsletter */}
      {/* ------------------------------------- */}
      <div className="footer-main-content">
        <div className="container footer-grid">
          
          {/* Column 1: Company Info & Newsletter */}
          <div className="footer-col company-col">
            <h4 className="company-name">Company name</h4>
            <div className="newsletter-sign-up">
              <p className="subscribe-title">Subscribe to Our Newsletter:</p>
              <p className="subscribe-text">
                Receive updates on Asif Firewall and Special Promotions!
              </p>
              <form className="footer-subscribe-form">
                <input type="email" placeholder="Email" className="footer-email-input" />
                <button type="submit" className="footer-submit-btn">
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Product Links */}
          <div className="footer-col">
            <h5>Product</h5>
            <ul>
              <li><a href="#email-protection">Email Protection</a></li>
              <li><a href="#data-protection">Data Protection</a></li>
              <li><a href="#cloud-security">Cloud Security</a></li>
              <li><a href="#network-security">Network Security</a></li>
              <li><a href="#application-protection">Application Protection</a></li>
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div className="footer-col">
            <h5>Services</h5>
            <ul>
              <li><a href="#managed-security">Managed Security Services</a></li>
              <li><a href="#support-plan">Support Plan</a></li>
              <li><a href="#incident-response">Incident Response</a></li>
              <li><a href="#management-platform">Management Platform</a></li>
            </ul>
          </div>

          {/* Column 4: Solution Links (Empty in screenshot, but included structure) */}
          <div className="footer-col">
            <h5>Solution</h5>
            <ul>
              <li><a href="#ai-security">AI in Cybersecurity</a></li>
            </ul>
          </div>

          {/* Column 5: Support Links */}
          <div className="footer-col">
            <h5>Support</h5>
            <ul>
              <li><a href="#get-help">Get Help</a></li>
              <li><a href="#support-plan">Support Plan</a></li>
            </ul>
          </div>

          {/* Column 6: About Us Links */}
          <div className="footer-col">
            <h5>About us</h5>
            <ul>
              <li><a href="#company">Company</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#news">News</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* ------------------------------------- */}
      {/* FOOTER BOTTOM: Policy Links and Copyright */}
      
      <div className="footer-bottom-strip">
        <div className="container footer-bottom-content">
          <p className="copyright-left">© 2025 Asif Firewall | All Rights Reserved</p>
          <div className="policy-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms and Conditions</a>
            <a href="#website-terms">Website Terms & Conditions</a>
            <a href="#accessibility">Accessibility Statement</a>
            <a href="#cookies">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}