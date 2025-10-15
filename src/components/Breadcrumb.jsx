import React from "react";

export default function Breadcrumb() {
  return (
    <section className="breadcrumb">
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
