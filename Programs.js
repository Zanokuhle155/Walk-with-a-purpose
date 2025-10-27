

import React from "react";
import CAMP from "../assets/camp.jpeg";
import DISCIPLESHIP from "../assets/discipleship2.jpg";
import AFTERSCHOOL from "../assets/after-school.jpeg";

function Programs() {
  const programs = [
    { title: "CAMPING", img: CAMP },
    { title: "DISCIPLESHIP", img: DISCIPLESHIP },
    { title: "AFTER-SCHOOL PROGRAM", img: AFTERSCHOOL },
  ];

  return (
    <section id="programs" className="py-16 bg-gray-100" style={styles.section}>
      <h2 style={styles.heading}>OUR PROGRAMS</h2>
      <div style={styles.programs}>
        {programs.map((p, i) => (
          <div key={i} style={styles.card}>
            <img src={p.img} alt={p.title} style={styles.image} />
            <div style={styles.cardText}>{p.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "2rem", backgroundColor: "#fff", textAlign: "center" },
  heading: {
    marginBottom: "1.5rem",
    color: "#333",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  programs: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "1rem",
  },
  card: {
    width: "300px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  cardText: {
    backgroundColor: "#333",
    color: "white",
    padding: "0.8rem 0",
    fontWeight: "bold",
  },
};

export default Programs;
