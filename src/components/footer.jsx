import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h2>🚴HERCULES</h2>
          <p>🚴 Life is better on two wheels, every pedal makes you healthy, happy, and free.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Cycles</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Email: info@hercules.com</p>
          <p>Phone: +91 95855 43210</p>
          <p>Chennai</p>
        </div>

      </div>

      <hr />
      <p className="copyright">
        © 2026 HERCULES Bicycle Shop. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;