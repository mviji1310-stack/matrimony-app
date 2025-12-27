import React from "react";
import SectionTitle from "../../../Components/SectionTitle";
import "./TeamMember.css";

const members = [
  {
    name: "Azlin Aman",
    role: "CEO",
    image: "https://i.ibb.co.com/gbyH2wbH/BQlvy7o-WLD11t-Hj0h-IIKOGAQOY.jpg",
  },
  {
    name: "Rafi Ahmed",
    role: "HR",
    image: "https://i.ibb.co.com/3SHVzc4/360-F-7C.jpg",
  },
  {
    name: "Zahin Rahman",
    role: "Manager",
    image: "https://i.ibb.co.com/YTjjwRXG/41b52a558b662a35edd420cf12f0358b.jpg",
  },
  {
    name: "Tanzib Sohan",
    role: "Project Manager",
    image: "https://i.ibb.co.com/b58hJMc/waist-up-portrait-handsome-serious-unshaven-male-keeps-hands-together-dressed-dark-blue-shirt-has-ta.jpg",
  },
];

const TeamMember = () => {
  return (
    <section className="team-section">
      <SectionTitle heading="Meet Our Team" subHeading="Behind the website" />

      <div className="team-slider">
        <div className="team-track">
          {members.map((m, i) => (
            <div className="team-card" key={i}>
              <img src={m.image} alt={m.name} className="team-image" />
              <h3 className="team-name">{m.name}</h3>
              <p className="team-role">{m.role}</p>
            </div>
          ))}

          {/* duplicate for infinite loop */}
          {members.map((m, i) => (
            <div className="team-card" key={`dup-${i}`}>
              <img src={m.image} alt={m.name} className="team-image" />
              <h3 className="team-name">{m.name}</h3>
              <p className="team-role">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMember;
