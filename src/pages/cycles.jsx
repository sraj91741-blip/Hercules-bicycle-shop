import React from "react";
import "./Pages.css";

function Cycles() {
  const bicycles = [
    {
      name: "Hercules Roadeo",
      price: "₹12,999",
      image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600"
    },
    {
      name: "Mountain Bicycle",
      price: "₹15,999",
      image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600"
    },
    {
      name: "Sports Bicycle",
      price: "₹9,999",
      image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=600"
    }
  ];

  return (
    <section className="cycles-section">
      <h1>Our Bicycle Collection</h1>

      <div className="cycles-container">
        {bicycles.map((cycle, index) => (
          <div className="cycle-card" key={index}>
            <img src={cycle.image} alt={cycle.name} />
            <h3>{cycle.name}</h3>
            <p>{cycle.price}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cycles;