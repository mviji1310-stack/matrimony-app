import React, { useEffect, useState } from "react";
import SectionTitle from "../../../Components/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { Button } from "flowbite-react";
import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

import "../../../Pages/Home/SuccessStory/Success_Strory.css";


const SuccessStory = () => {
  const [reviews, setReviews] = useState([]);
  const [sortOrder, setSortOrder] = useState("ascending");

  useEffect(() => {
    fetch("https://b10-a12-metro-server.vercel.app/successReview")
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);

  const sortedReviews = [...reviews].sort((a, b) => {
    return sortOrder === "ascending"
      ? new Date(a.marriageDate) - new Date(b.marriageDate)
      : new Date(b.marriageDate) - new Date(a.marriageDate);
  });

  return (
    <section className="success-section">
      <SectionTitle
        heading="Success Story"
        subHeading="Want to Become a part of Success Story"
      />

      {/* Sort */}
      <div className="success-sort">
        <label className="success-sort-label">
          Sort by: <span className="success-highlight">Marriage Date</span>
        </label>

        <select
          className="success-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
        </select>
      </div>

      {/* Slider */}
      <div className="success-slider-wrapper">
        <Swiper navigation={true} modules={[Navigation]} className="success-swiper">
          {sortedReviews.map((review) => (
            <SwiperSlide key={review._id} className="success-slide">
              <div className="success-img-wrapper">
                <img
                  src={review.image}
                  alt="story"
                  className="success-img"
                />
              </div>

              <div className="success-rating">
                <Rating style={{ maxWidth: 180 }} value={review.reviewStar} readOnly />
              </div>

              <div className="success-text">
                <p className="success-date">Marriage Date: {review.marriageDate}</p>
                <span className="success-story">{review.successStory}</span>
              </div>

              <div className="success-btn-wrapper">
                <Link to={`/successReview/${review._id}`}>
                  <Button className="success-btn">
                    See More <HiArrowRight className="success-btn-icon" />
                  </Button>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SuccessStory;
