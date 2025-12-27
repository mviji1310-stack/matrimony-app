import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "../../../Pages/Home/Category/Catrgory.css"; // custom CSS

import slide1 from "../../../assets/Home-img/c1.jpg";
import slide2 from "../../../assets/Home-img/c2.jpg";
import slide3 from "../../../assets/Home-img/c3.jpg";
import slide4 from "../../../assets/Home-img/c4.jpg";
import slide5 from "../../../assets/Home-img/c5.jpg";
import slide6 from "../../../assets/Home-img/c6.jpg";
import SectionTitle from "../../../Components/SectionTitle";

const cards = [
  { img: slide1, title: "Couples", desc: "Find your ideal match" },
  { img: slide2, title: "Marriage", desc: "Ready for commitment" },
  { img: slide3, title: "Engagement", desc: "Celebrate love & unity" },
  { img: slide4, title: "Haldi Ceremony", desc: "Make it bright & yellow" },
  { img: slide5, title: "Reception", desc: "A grand celebration" },
  { img: slide6, title: "Nikah", desc: "Sacred Islamic union" },
];

const Category = () => {
  return (
    <section className="category-section">
      <SectionTitle
        heading={"Perfect Match"}
        subHeading={"Search Perfect Match For You!"}
      />
      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="category-swiper"
      >
        {cards.map((card, idx) => (
          <SwiperSlide key={idx}>
            <div className="card">
              <img src={card.img} alt={card.title} className="card-image" />
              <div className="card-hover">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Category;
