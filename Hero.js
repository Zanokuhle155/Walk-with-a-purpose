import React from "react";
import hero from "../assets/hero.jpeg";

function Hero() {
  return (
    <section id="about" className="relative h-screen flex items-center justify-center" style={{ ...styles.hero, backgroundImage: `url(${hero})` }}>
      <div style={styles.overlay}>
        <div style={styles.textBox}>
          <h1 style={styles.title}>
            WALK WITH <span style={{ color: "#00ff66" }}>A PURPOSE</span>
          </h1>
          <p style={styles.subtitle}>
            Empowering young people to serve, grow, and transform their
            communities through Christ-centered leadership and compassion.
          </p>
          <ul style={styles.list}>
            <li>✔ Outreach & Community Service</li>
            <li>✔ Servanthood Leadership</li>
            <li>✔ Youth Empowerment</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    backgroundSize: "cover",
    backgroundPosition: "center 25%",
    height: "500px",
    position: "relative",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.35)",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: "2rem",
  },
  textBox: {
    backgroundColor: "rgba(255, 0, 70, 0.85)",
    padding: "2rem",
    borderRadius: "8px",
    color: "white",
    maxWidth: "480px",
  },
  title: {
    marginBottom: "1rem",
    fontSize: "2.4rem",
    lineHeight: "2.8rem",
  },
  subtitle: {
    fontSize: "1rem",
    lineHeight: "1.6rem",
    marginBottom: "1rem",
  },
  list: {
    listStyle: "none",
    marginTop: "1rem",
    lineHeight: "1.8rem",
    paddingLeft: 0,
  },
};

export default Hero;
