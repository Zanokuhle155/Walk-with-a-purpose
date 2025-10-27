import React from "react";
import zoleka from "../assets/zm.png";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10" style={styles.footer} id="contact">
      <div style={styles.container}>
        <div style={styles.profile}>
          <img
            src={zoleka}
            alt="Zoleka Majola"
            style={styles.profileImage}
          />
          <div>
            <h3 style={styles.title}>ZOLEKA MAJOLA</h3>
            <p style={styles.subtitle}>Walk With A Purpose Founder</p>
          </div>
        </div>

        <div style={styles.contact}>
          <h4 style={styles.heading}>Contact</h4>
          <p>📞 <strong>073 166 8862</strong></p>
          {/* <p>✉️ info@walkwithapurpose.org</p> */}
        </div>

        <div style={styles.location}>
          <h4 style={styles.heading}>Location</h4>
          <p>🏠 Walk of Hope Church Building Baden Powell Drive Makhaza Khayelitsha, South Africa</p>
          <p>Open: Mon - Fri, 8am - 5pm</p>
        </div>
      </div>

      <p style={styles.credit}>
        © {new Date().getFullYear()} Walk With A Purpose | Made with ❤️ by <span style={{ textDecoration: "underline" }}>NCODIA</span>
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    // backgroundColor: "#b90060ff",
    backgroundColor: "rgba(255, 0, 70, 0.85)",
    color: "white",
    padding: "2rem 1rem",
    textAlign: "center",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2rem",
    marginBottom: "1rem",
  },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  profileImage: {
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid white",
  },
  contact: {
    textAlign: "left",
  },
  location: {
    textAlign: "left",
  },
  heading: {
    fontWeight: "bold",
    marginBottom: "0.5rem",
  },
  title: {
    fontWeight: "bold",
    marginBottom: "0.2rem",
    textDecoration: "underline"
  },
  subtitle: {
    fontSize: "0.85rem",
    color: "#ffe6e6",
  },
  credit: {
    marginTop: "1.5rem",
    fontSize: "12px",
    color: "#f3f3f3",
  },
};

export default Footer;
