import React from "react";
import SectionTitle from "../../../Components/SectionTitle";
import "./HowIt.css";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  return (
    <>
      {/* Section Title */}
      <SectionTitle
        heading="How It Works"
        subHeading="To Know More Keep Eyes On Our Website!"
      />

      <section className="how-it-section">
        {/* Dark Gradient Overlay */}
        <div className="overlay"></div>

        <div className="how-it-content">
          <div className="how-it-inner">
            <div className="how-it-text">
              <h1>Find your perfect Match now</h1>
              <p>
                Lacinia viverra lectus. Fusce imperdiet ullamcorper metus eu
                fringilla. Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.
              </p>
              <button>Apply Now</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
