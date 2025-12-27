import React from "react";
import { Link } from "react-router-dom";
import "./BioDataCard.css";

const BioDataCard = ({ data }) => {
  const {
    _id,
    biodataId,
    name,
    biodataType,
    profileImage,
    permanentDivision,
    age,
    occupation,
  } = data;
  

  return (
    <div className="biodata-card">
      {/* <img src={profileImage} alt="profile" className="biodata-image" /> */}
      <img
  src={profileImage?.[0]?.url}
  alt={name} className="biodata-image"
/>


      <div className="biodata-text">
        <p className="biodata-title">BioData ID: {biodataId}</p>

        <p className="biodata-line">
          <span>Name:</span> {name}
        </p>
        <p className="biodata-line">
          <span>Gender:</span> {biodataType}
        </p>
        <p className="biodata-line">
          <span>Division:</span> {permanentDivision}
        </p>
        <p className="biodata-line">
          <span>Age:</span> {age}
        </p>
        <p className="biodata-line">
          <span>Occupation:</span> {occupation}
        </p>

        <Link to={`/home/biodata/${_id}`}>
          <button className="biodata-btn">View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default BioDataCard;
