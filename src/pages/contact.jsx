import React from "react";
import "./Pages.css";

function Contact() {
  return (
    <section className="page-section">
      <h1>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder="Enter Your Name" />
        <input type="email" placeholder="Enter Your Email" />
        <input type="text" placeholder="Enter Your Phone Number" />
        <textarea placeholder="Enter Your Message"></textarea>
        <button type="button">Submit</button>
      </form>
    </section>
  );
}

export default Contact;