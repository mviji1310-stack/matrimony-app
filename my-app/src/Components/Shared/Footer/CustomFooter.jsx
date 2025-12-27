import React from "react";
import { Link } from "react-router-dom";
import { BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import logo from "../../../assets/logo.png";
import './CustomFooter.css'; // import CSS

const CustomFooter = () => {
  return (
    <footer className="footer-container">
      <div className="footer-inner">
        {/* Top Section */}
        <div className="footer-top">
          {/* Logo & Description */}
          <div className="footer-section">
            <div className="footer-brand">
              <img src={logo} alt="Logo" className="footer-logo"/>
              <span className="footer-brand-name">METRO</span>
            </div>
            <p className="footer-description">
              Connecting hearts with trust and reliability. Your perfect match starts here!
            </p>
          </div>

          {/* About Section */}
          <div className="footer-section">
            <h4 className="footer-title">About</h4>
            <div className="footer-links">
              <Link to="/bioData" className="footer-link">BioData</Link>
              <Link to="/aboutUs" className="footer-link">About Us</Link>
              <Link to="/contactUs" className="footer-link">Contact Us</Link>
            </div>
          </div>

          {/* Follow Us Section */}
          <div className="footer-section">
            <h4 className="footer-title">Follow Us</h4>
            <div className="footer-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">Github</a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="footer-link">Discord</a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="footer-link">Youtube</a>
            </div>
          </div>

          {/* Legal Section */}
          <div className="footer-section">
            <h4 className="footer-title">Legal</h4>
            <div className="footer-links">
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; 2024 METRO™
          </p>

          <div className="footer-social-icons">
            <a href="#"><BsFacebook /></a>
            <a href="#"><BsInstagram /></a>
            <a href="#"><BsTwitter /></a>
            <a href="#"><BsGithub /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CustomFooter;
