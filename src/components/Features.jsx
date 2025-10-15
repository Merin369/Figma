import React from "react";

// Renamed the component to better reflect the full section's content
export default function DescriptionAndFeatures() {
  return (
    <section className="main-content">
      <div className="container">

        {/* This is the long descriptive text shown right under the sub-nav in the image */}
        <p className="description-text">
          Asif Firewall Backup Provides Businesses With A Flexible, Reliable, And Cost-Effective Solution For Data Backup And Restoration. Deployable As A Physical Or Virtual Appliance On-Premises, Asif Firewall Backup Serves As A Backup Target For Data From Various Sources, Including Servers, Virtual Machines, Databases, And Applications.
        </p>

        {/* This is the three-column layout section */}
        <div className="feature-grid">
          
          {/* COLUMN 1: Reliable ransomware safeguard */}
          <div className="feature-card-content">
            <h3>Reliable ransomware safeguard, ensuring quick recovery</h3>
            <p>
              Don’t let criminals hold your data hostage. With Asif Firewall, data recovery is straightforward—eliminate the malware, delete attacker-encrypted files, and restore a secure copy of your valuable data.
            </p>
          </div>

          {/* COLUMN 2: Affordable and user-friendly data protection */}
          <div className="feature-card-content">
            <h3>Affordable and user-friendly data protection</h3>
            <p>
              Simple to configure and manage. Asif Firewall Backup is a secure, all-in-one solution that provides total peace of mind. With a capacity-based, all-inclusive subscription model, you pay only for the protection you need today, avoiding large upfront hardware costs—all essentials included.
            </p>
          </div>

          {/* COLUMN 3: Flexible on-premises and cloud replication */}
          <div className="feature-card-content">
            <h3>Flexible on-premises and cloud replication for any environment</h3>
            <p>
              With cloud-based subscriptions, Asif Firewall Backup securely backs up and recovers data across virtual and physical environments.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}