import React from "react";
import "../Components/SectionTitle.css";

const SectionTitle = ({ heading, subHeading }) => {
  return (
    <div className="section-title-container">
      <h3 className="section-title-heading">{heading}</h3>
      <p className="section-title-subheading">{subHeading}</p>
    </div>
  );
};

export default SectionTitle;
