import React from "react";

export default function Breadcrumb() {
  return (
    <section className="breadcrumb">
      {/* ✅ The .container class is what controls the width (95%) and centering. 
        No inline styles or structural changes are needed here.
      */}
      <div className="container">
        <p>
          <span className="crumb">Home</span> /{" "}
          <span className="crumb">Services</span> /{" "}
          <span className="active-crumb">Data Protection</span>
        </p>
      </div>
    </section>
  );
}