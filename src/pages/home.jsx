import React from "react";
import "./Pages.css";

function Home() {
  return (
    <div>
      <section className="home-banner">
        <div className="banner-content">
          <h1>RIDE YOUR DREAMS</h1>
          <h2>WELCOME TO HERCULES</h2>
          <p>Discover Your Perfect Bicycle</p>
          <a href="/cycles" className="shop-btn">
            Explore Cycles
          </a>
        </div>
      </section>

      <section className="home-info">
        <h2>Ride Beyond Limits</h2>
        <p>
          Experience freedom, adventure and fitness with
          Hercules bicycles.
        </p>
      </section>
    </div>
  );
}

export default Home;