
import React, { useEffect } from "react";
import styles from "./HomePage.module.css"; 
import "../Context/Style.css";

const HomePage = () => {
  useEffect(() => {
    console.log("Homepage loaded");

  }, []); 

  const headlineStyle = { fontSize: "28px", color:"Bisque", marginTop: "20px" };

  return (
    <div className={styles.homeContainer} >
      <header className="navbar">
        <div className={styles.logo}> </div>
        <nav>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </nav>
      </header>

      <h2 style={headlineStyle}>Discover the Beauty of India</h2>
      <p className="tagline">Plan your dream trip with us!</p>

      <button className={styles.ctaBtn}>Book Now</button>

      <img
        src="https://cdn.dribbble.com/userupload/37439203/file/original-99306815400931957cefec008d5ae421.png?resize=752x&vertical=center"
        alt="India Tourism"
        className="hero-img"
      />

      <section className={styles.info}>
        <h3>Why Choose Us?</h3>
        <p>We provide the best tour packages, travel guides, and 24/7 support.</p>
      </section>

      <footer className="footer">
        <p> 2025 Explore India | Contact: explore@india.com</p>
        <p>Follow us on Instagram & Facebook</p>
      </footer>
    </div>
  );
};

export default HomePage;
