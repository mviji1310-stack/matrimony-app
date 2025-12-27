import React, { useEffect, useState } from "react";
import SectionTitle from "../../../Components/SectionTitle";
import axios from "axios";
import { Link } from "react-router-dom";
import "./PremiumMember.css";

const PremiumMember = () => {
  const [premium, setPremium] = useState([]);
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    axios
      .get("https://b10-a12-metro-server.vercel.app/bioData")
      .then((res) => {
        setPremium(res.data);
      })
      .catch((error) =>
        console.error("Error fetching premium members:", error)
      );
  }, []);

  const sortData = (data, order) => {
    if (order === "default") return data;
    return data.sort((a, b) => {
      const ageA = a.age;
      const ageB = b.age;
      return order === "ascending" ? ageA - ageB : ageB - ageA;
    });
  };

  const handleSortChange = (event) => setSortOrder(event.target.value);

  const sortedPremium = sortData([...premium], sortOrder);

  return (
    <section className="premium-section">
      <SectionTitle
        heading="Our Premium Members"
        subHeading="Be a Premium Member to Be Part of Our Story"
      />

      <div className="sort-container">
        <label htmlFor="sortOrder">Sort by Age:</label>
        <select id="sortOrder" value={sortOrder} onChange={handleSortChange}>
          <option value="default">Default</option>
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
        </select>
      </div>

      <div className="premium-grid">
        {sortedPremium.slice(0, 6).map((member) => (
          <div key={member._id} className="premium-card">
            <img
              src={member.profileImage || "/images/blog/image-1.jpg"}
              alt={member.name}
              className="premium-img"
            />

            <div className="premium-overlay">
              <h5>BioData Id: {member.biodataId}</h5>
              <h3>{member.name}</h3>
              <p>Age: {member.age} | Gender: {member.gender}</p>
              <p>Occupation: {member.occupation}</p>
              <p>Division: {member.presentDivision}</p>
              <Link to={`/bioData/${member._id}`} className="premium-button">
                See More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PremiumMember;
