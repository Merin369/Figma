// src/components/SubNav.jsx

import React from 'react';

export default function SubNav() {
  return (
    <div className="hero-sub-nav">
      {/* The .container ensures 90% width and centering */}
      <div className="container">
        
        {/* This header is responsible for the 5% left alignment and stacking */}
        <div className="sub-nav-header">
          
          <h2 className="sub-nav-title">Asif Firewall Data Protection</h2> 
          
          <nav className="section-tabs">
            <ul>
              <li className="active">Overview</li>
              <li>Features</li>
              <li>Models</li>
              <li>FAQs</li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}