import { useState, useEffect } from "react";
import { FaFemale, FaMale, FaHeart } from "react-icons/fa";
import SectionTitle from "../../../Components/SectionTitle";
import "./SuccessCounter.css"; // <-- Add CSS file

const SuccessCounter = () => {
  const [stats, setStats] = useState({
    girls: 0,
    boys: 0,
    marriages: 0,
  });

  useEffect(() => {
    setTimeout(() => {
      setStats({
        girls: 800,
        boys: 1100,
        marriages: 350,
      });
    }, 1000);
  }, []);

  return (
    <section className="success-section">
      <div className="success-container">
        <SectionTitle
          heading="Success Counter"
          subHeading="Our Success Counter"
        />
        <div className="success-grid">
          {/* Girls Count */}
          <div className="success-card">
            <FaFemale className="success-icon female-icon" />
            <h3 className="success-number">{stats.girls}</h3>
            <p className="success-text">Girls' Biodata</p>
          </div>

          {/* Boys Count */}
          <div className="success-card">
            <FaMale className="success-icon male-icon" />
            <h3 className="success-number">{stats.boys}</h3>
            <p className="success-text">Boys' Biodata</p>
          </div>

          {/* Marriages Count */}
          <div className="success-card">
            <FaHeart className="success-icon heart-icon" />
            <h3 className="success-number">{stats.marriages}</h3>
            <p className="success-text">Marriages Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessCounter;
