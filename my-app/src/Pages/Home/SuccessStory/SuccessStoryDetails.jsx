import React from "react";
import { useLoaderData } from "react-router-dom";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { Helmet } from "react-helmet-async";

import "../../../Pages/Home/SuccessStory/SuccessStoryDetails.css"; // ⬅ ADD CSS FILE

const SuccessStoryDetails = () => {
  const {
    selfBiodataId,
    partnerBiodataId,
    image,
    reviewStar,
    marriageDate,
    successStory,
    brideName,
    groomName,
    extraStory,
  } = useLoaderData();

  return (
    <>
      <Helmet>
        <title>Metro || SuccessStory</title>
      </Helmet>

      <div className="ssd-wrapper">
        <div className="ssd-card">

          <div className="ssd-ribbon">Success Story</div>

          {/* Image */}
          <div className="ssd-image-wrapper">
            <img src={image} alt="Success Couple" className="ssd-image" />
          </div>

          {/* Names */}
          <h2 className="ssd-names">
            {brideName} & {groomName}
          </h2>

          <h2 className="ssd-bio-ids">
            {partnerBiodataId} & {selfBiodataId}
          </h2>

          {/* Marriage Date */}
          <h2 className="ssd-date">
            Married on: <span>{marriageDate}</span>
          </h2>

          {/* Rating */}
          <div className="ssd-rating">
            <Rating style={{ maxWidth: 180 }} value={reviewStar} readOnly />
          </div>

          {/* Success Story */}
          <p className="ssd-story">“{successStory}”</p>

          {/* Extra Story */}
          {extraStory && (
            <div className="ssd-extra">
              <h3 className="ssd-extra-title">
                More About {brideName} & {groomName}
              </h3>
              <p className="ssd-extra-text">{extraStory}</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default SuccessStoryDetails;
