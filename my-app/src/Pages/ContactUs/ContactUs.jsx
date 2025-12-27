import React from "react";
import { Helmet } from "react-helmet-async";
import Swal from 'sweetalert2';
import coverImg from '../../assets/Cover/cover.jpg';
import Cover from "../../Components/Shared/Cover/Cover.jsx";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import './ContactUs.css';

const ContactUs = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: 'Success!',
      text: 'Your message has been sent successfully.',
      icon: 'success',
      confirmButtonText: 'OK'
    });
  };

  return (
    <div>
      <Helmet>
        <title>Metro || Contact Us</title>
      </Helmet>

      <Cover img={coverImg} title="Contact Us" />

      {/* Contact Section */}
      <section className="contact-section">
        <h2 className="contact-title">Get in Touch</h2>
        <div className="contact-grid">

          {/* Contact Info */}
          <div className="contact-info">
            <p className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <strong className="contact-label">Address:</strong> Dhaka 1205, Bangladesh
            </p>
            <p className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <strong className="contact-label">Phone:</strong> +123 456 789
            </p>
            <p className="contact-item">
              <FaEnvelope className="contact-icon" />
              <strong className="contact-label">Email:</strong> info@gmail.com
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="contact-form">
            <input type="text" placeholder="Your Name" className="input-field" required />
            <input type="email" placeholder="Your Email" className="input-field" required />
            <input type="text" placeholder="Subject" className="input-field" required />
            <textarea placeholder="Your Message" className="textarea-field" required></textarea>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>

        </div>
      </section>

      {/* Google Map */}
      <div className="map-container">
        <iframe
          className="map-iframe"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509019!2d144.95565131567598!3d-37.81724897975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce840!2sMelbourne%20VIC!5e0!3m2!1sen!2sau!4v1613965560442!5m2!1sen!2sau"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
