import React from "react";

export default function Protection() {
  return (
    <section className="protection">
      <div className="container">

        {/* ------------------------------------- */}
        {/* BLOCK 1: Text Left, Image Right (DEFAULT) */}
        {/* ------------------------------------- */}
        <div className="protection-block">
          <div className="protection-text">
            <h2>Secure Your Data with Advanced Ransomware Defense</h2>
            {/* ... (rest of Block 1 text) ... */}
            <p>
              Most cybersecurity experts agree that the top priority in ransomware protection is the ability to recover from an attack with a secure backup. Asif Firewall Backup's ransomware protection features include:
            </p>
            <ul className="feature-list">
              <li>Irreversible Data Backups</li>
              <li>Multi-Layered Login Protection</li>
              <li>End-to-End Data Protection</li>
              <li>Role-Defined Access Security</li>
              <li>Block Unauthorized Network Sharing</li>
            </ul>
          </div>
          <img src="public/protectingthread.jpg" alt="Streamlined Interface for Quick and Simple Data Restoration" /> 
        </div>


        {/* ------------------------------------- */}
        {/* BLOCK 2: Image Left, Text Right (RE-ADDED 'reverse' class) */}
        {/* ------------------------------------- */}
        <div className="protection-block reverse"> 
          <img src="public/lockthread.jpg" alt="Efficient and Cost-Effective Data Protection" /> 
          <div className="protection-text">
            <h2>Efficient, Cost-Effective Data Protection Made Easy</h2>
            {/* ... (rest of Block 2 text) ... */}
            <p>
              Asif Firewall offers flexible backup options, including physical and virtual sources, with no hidden fees. Each Asif Firewall Backup subscription includes an appliance with local storage, software, and support, with an optional cloud storage, a 3-year hardware refresh, and our Instant Replacement service.
              Choose the deployment that works best for your environment:
            </p>
            <ul className="deployment-list">
              <li>Reliable Backup Appliance from Asif Firewall</li>
              <li>Virtual Backup Solution from Asif Firewall</li>
            </ul>
          </div>
        </div>

        {/* ------------------------------------- */}
        {/* BLOCK 3: Text Left, Image Right (DEFAULT) */}
        {/* ------------------------------------- */}
        <div className="protection-block">
          <div className="protection-text">
            <h2>Effortless Data Replication in the Cloud or On-Premises</h2>
            {/* ... (rest of Block 3 text) ... */}
            <p>
              User error, malicious deletion, natural disasters, and cyberattacks can all destroy your data and ultimately, your business. Asif Firewall can securely back up and recover data, including files located in both physical and virtual environments, suchs as:
            </p>
            <ul className="environment-list">
              <li>VMware vSphere and Microsoft Hyper-V</li>
              <li>Microsoft Windows, Linux, MacOS, Microsoft SQL data, and Microsoft Exchange</li>
              <li>Network-attached storage</li>
            </ul>
          </div>
          <img src="/public/savethread.jpg" alt="Keep Your Most Valuable Data Safe" /> 
        </div>

        {/* ------------------------------------- */}
        {/* BLOCK 4: Image Left, Text Right (RE-ADDED 'reverse' class) */}
        {/* ------------------------------------- */}
        <div className="protection-block reverse"> 
          <img src="/public/Protection.jpg" alt="24 Hour Support" /> 
          <div className="protection-text">
            <h2>Asif Firewall: The Trusted Choice for Cyber Protection</h2>
            {/* ... (rest of Block 4 text) ... */}
            <p>
              User error, malicious deletion, natural disasters, and cyberattacks can all destroy your data and ultimately, your business. Asif Firewall can securely back up and recover data, including files located in both physical and virtual environments, such as:
            </p>
            <ul className="support-list">
              <li>Asif Firewall Cloud-to-Cloud Backup. Safeguard your Microsoft 365 Environment including emails, attachments, calendars, contacts, tasks, as well as Teams, SharePoint Online, OneDrive, OneNote, and Entra ID</li>
            </ul>
          </div>
        </div>
        
      </div>
    </section>
  );
}