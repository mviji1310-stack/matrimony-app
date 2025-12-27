import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "../../../Pages/DashBoard/ViewBio/ViewBio.css";

const ViewBio = ({ biodata: initialBiodata, userEmail }) => {
  const [biodata, setBiodata] = useState(initialBiodata || null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPremiumRequestSent, setIsPremiumRequestSent] = useState(false);

  // Fetch biodata if not provided initially
  useEffect(() => {
    const fetchBiodata = async () => {
      try {
        const response = await axios.get(`/bioData?email=${userEmail}`);
        if (response.data.length > 0) {
          setBiodata(response.data[0]);
        }
      } catch (error) {
        console.error("Error fetching biodata:", error);
      }
    };

    if (userEmail && !initialBiodata) {
      fetchBiodata();
    }
  }, [userEmail, initialBiodata]);

  // Handle Premium Request
  const handlePremiumRequest = async () => {
    try {
      const response = await axios.post("/premiumRequest", {
        biodataId: biodata?.biodataId,
        name: biodata?.name,
        email: userEmail,
      });

      // Update biodata after request
      const updatedResponse = await axios.get(`/bioData?email=${userEmail}`);
      if (updatedResponse.data.length > 0) {
        setBiodata(updatedResponse.data[0]);
      }

      if (response.status === 200) {
        setIsPremiumRequestSent(true);
        setIsModalOpen(false);
        Swal.fire({
          icon: "success",
          title: "Request sent for admin approval!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error("Error sending premium request:", error);
      Swal.fire(
        "Warning!",
        "You have already sent a request for admin approval!",
        "warning"
      );
    }
  };

  return (
    <div className="viewbio-container">
      {biodata ? (
        <div className="viewbio-card">
          <h1 className="viewbio-title">Your Premium Biodata</h1>

          <div className="profile-image-wrapper">
            <img
              src={biodata?.profileImage || "/default-profile.png"}
              alt="Profile"
              className="profile-image"
            />
          </div>

          <div className="biodata-grid">
            <div className="biodata-left">
              {["Name", "Gender", "Date of Birth", "Height", "Weight", "Age", "Occupation"].map(
                (field) => (
                  <div className="biodata-row" key={field}>
                    <h4>{field}</h4>
                    <p>{biodata[field.toLowerCase().replace(/ /g, "")] || "N/A"}</p>
                  </div>
                )
              )}
            </div>

            <div className="biodata-right">
              {[
                "Race",
                "Father's Name",
                "Mother's Name",
                "Permanent Division",
                "Present Division",
                "Expected Partner's Age",
                "Expected Partner's Height",
                "Expected Partner's Weight",
                "Email",
                "Mobile",
              ].map((field) => (
                <div className="biodata-row" key={field}>
                  <h4>{field}</h4>
                  <p>{biodata[field.toLowerCase().replace(/ /g, "")] || "N/A"}</p>
                </div>
              ))}
            </div>
          </div>

          {biodata?.isPremium ? (
            <span className="premium-label">Premium Member</span>
          ) : (
            <button
              className={`premium-btn ${isPremiumRequestSent ? "disabled" : ""}`}
              disabled={isPremiumRequestSent}
              onClick={() => setIsModalOpen(true)}
            >
              {isPremiumRequestSent ? "Request Sent" : "Request Premium"}
            </button>
          )}

          {isModalOpen && (
            <div className="modal-backdrop">
              <div className="modal-content">
                <h3>Request Premium</h3>
                <p>Are you sure you want to request a premium membership?</p>
                <div className="modal-actions">
                  <button className="modal-btn" onClick={handlePremiumRequest}>
                    Yes, Request
                  </button>
                  <button
                    className="modal-btn cancel-btn"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="no-biodata-text">Please add your biodata.</div>
      )}
    </div>
  );
};

export default ViewBio;
