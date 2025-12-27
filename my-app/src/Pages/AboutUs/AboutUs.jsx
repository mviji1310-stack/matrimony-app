import React from "react";
import { Helmet } from "react-helmet-async";
import coverImg from "../../assets/Cover/cover2.jpg";
import Cover from "../../Components/Shared/Cover/Cover.jsx";
import aboutImg from "../../assets/About/about.jpg";
import aboutImg1 from "../../assets/About/about1.jpg";
import aboutImg2 from "../../assets/About/about2.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAward, faGlobe, faUser } from '@fortawesome/free-solid-svg-icons';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div>
      <Helmet>
        <title>Metro || About Us</title>
      </Helmet>

      <Cover img={coverImg} title={"About Us"} />

      {/* About Section */}
      <section className="about-section">
        <div className="about-grid">
          <div className="about-image">
            <img src={aboutImg} alt="About Us" />
          </div>
          <div className="about-content">
            <h6 className="about-subtitle">About Us</h6>
            <h1 className="about-title">
              We Provide the Best Matchmaking Options Tailored for You
            </h1>
            <p className="about-text">
              Finding your perfect life partner has never been easier. Our
              platform offers a wide range of verified profiles based on your
              preferences, values, and interests. Whether you're looking for
              compatibility in culture, profession, or lifestyle, we ensure a
              seamless experience with trusted matchmaking solutions.
            </p>
            <div className="about-gallery">
              <img src={aboutImg1} alt="Gallery 1" />
              <img src={aboutImg2} alt="Gallery 2" />
            </div>
            <a href="#" className="join-btn">Join Now</a>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="feature-section">
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faUser} size="3x" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Verified Profiles</h5>
              <p className="feature-desc">
                We ensure authenticity with thoroughly verified profiles, giving you confidence in finding your perfect match.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faAward} size="3x" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Premium Services</h5>
              <p className="feature-desc">
                Our expert team provides personalized matchmaking services to help you find the perfect match.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faGlobe} size="3x" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Global Reach</h5>
              <p className="feature-desc">
                Connect with potential partners across the world through our extensive global network.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
