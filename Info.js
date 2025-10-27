
import React from "react";

function Info() {
  return (
    <section style={styles.info}>
      <p>
        <b>Our camps create unforgettable experiences where young people grow spiritually, build teamwork, and discover their purpose in God
          Through mentoring, prayer, and fellowship.We raise leaders who live out faith with love and boldness in their communities,
          We provide a safe space for children to learn, play, and develop character while receiving academic support and biblical values.</b>

      </p>
      <p style={{ marginTop: "1rem" }}>
        <b>WALK WITH A PURPOSE HAS:</b>
        <br />• An After-School Program
        <br />• Camps
        <br />• Discipleship
        <br />• Outreach
        <br />• Servanthood Leadership
      </p>
    </section>
  );
}

const styles = {
  info: {
    padding: "2rem",
    backgroundColor: "#f9f9f9",
    lineHeight: "1.8rem",
    fontSize: "16px",
  },
};

export default Info;
