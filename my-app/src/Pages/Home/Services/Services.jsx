import React from "react";
import "./Services.css"; // Import CSS

const Services = () => {
  return (
    <div className="service-card">
      <img
        src="https://via.placeholder.com/300x200"
        alt="Sample"
        className="service-image"
      />

      {/* Glass effect content appears on hover */}
      <div className="service-content">
        <h3 className="service-title">Card Title</h3>
        <p className="service-text">This text appears on hover from bottom.</p>
      </div>
    </div>
  );
};

export default Services;
