import React from "react";
import SectionTitle from "../../../Components/SectionTitle";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  const cards = [
    {
      id: 1,
      title: "Card One",
      desc: "This is the first card.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      id: 2,
      title: "Card Two",
      desc: "This is the second card.",
      img: "https://via.placeholder.com/300x200",
    },
    {
      id: 3,
      title: "Card Three",
      desc: "This is the third card.",
      img: "https://via.placeholder.com/300x200",
    },
  ];

  return (
    <section className="why-section">
      <SectionTitle
        heading="Why Choose Us"
        subHeading="Thousands trust us to find their perfect match"
      />

      <div className="why-cards-container">
        {cards.map((card) => (
          <div key={card.id} className="why-card">
            <img src={card.img} alt={card.title} className="why-card-img" />

            <div className="why-card-content">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
