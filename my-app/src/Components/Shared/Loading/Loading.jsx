import React from "react";
import './Loading.css'; // Import the CSS file

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-box">
        <div className="spinner" aria-label="Loading..."></div>
        <p className="loading-text">Loading, please wait...</p>
      </div>
    </div>
  );
};

export default Loading;
