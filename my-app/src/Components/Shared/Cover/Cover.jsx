import React from "react";
import { Link } from "react-router-dom";
import './Cover.css'; // import the CSS file

const Cover = ({ img, title }) => {
  return (
    <div
      className="cover-container"
      style={{ backgroundImage: `url("${img}")` }}
    >
      <div className="cover-overlay"></div>
      <div className="cover-content">
        <h1 className="cover-title">{title}</h1>
        <p className="cover-text">
          Present yourself with confidence and authenticity. Let your bio-data reflect your true personality, 
          values, and aspirations.
        </p>
        <Link to="/">
          <button className="cover-button">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cover;
