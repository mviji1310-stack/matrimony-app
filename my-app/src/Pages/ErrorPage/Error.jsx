import React from "react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import errorLottie from "../../assets/lottie/error.json";
import { Helmet } from "react-helmet-async";
import "../../Pages/ErrorPage/Error.css";

const Error = () => {
  return (
    <>
      <Helmet>
        <title>Metro || Error Page </title>
      </Helmet>
      <section className="error-section">
        <div className="error-container">
          <div className="error-text">
            <p className="error-code">404 error</p>
            <h1 className="error-title">Page not found</h1>
            <p className="error-desc">
              Sorry, the page you are looking for doesn't exist.
            </p>
            <div className="error-btn-wrapper">
              <Link to="/" className="error-btn">
                Go Home
              </Link>
            </div>
          </div>

          <div className="error-animation">
            <Lottie animationData={errorLottie} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Error;
