
import React, { useState } from "react";
import logo from "../assets/logo.jpeg";

function Navbar() {
  const [hovered, setHovered] = useState(null);

  const handleMouseEnter = (linkName) => setHovered(linkName);
  const handleMouseLeave = () => setHovered(null);

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <img
          src={logo}
          alt="WWAP Logo"
          style={{ height: 90, borderRadius: "50%" }}
        />
      </div>

      <div style={styles.right}>
        {["Home", "About", "Programs", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              ...styles.link,
              ...(hovered === item ? styles.linkHover : {}),
            }}
            onMouseEnter={() => handleMouseEnter(item)}
            onMouseLeave={handleMouseLeave}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2e2e2e",
    padding: "0.8rem 2rem",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
  right: {
    display: "flex",
    gap: "1.5rem",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    transition: "color 0.3s ease",
  },
  linkHover: {
    color: "#00ff66",
  },
};

export default Navbar;
