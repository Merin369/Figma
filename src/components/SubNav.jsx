// src/components/SubNav.jsx - CORRECTED ORDER FOR TITLE ON LEFT

import React from 'react';

export default function SubNav() {
  return (
    <div className="hero-sub-nav">
      {/* The .container ensures 90% width and centering */}
      <div className="container">
        
        <div className="sub-nav-header">
          
          {/* 1. TITLE (Must be FIRST in the code to appear on the LEFT) */}
          <h2 className="sub-nav-title">Asif Firewall Data Protection</h2> 
          
          {/* 2. TABS (Must be SECOND in the code to appear on the RIGHT) */}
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