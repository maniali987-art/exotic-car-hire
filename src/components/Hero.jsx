import React from 'react';


function Hero() {
  return (
    <section id="Home" className="hero-section">
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <h1>
          Reliable & Luxury Transport in <span>Makkah & Madinah</span>
        </h1>
        <p>
          Premium Umrah, Hajj, and Ziyarat transport services with professional 
          drivers and maximum comfort.
        </p>

        <div className="hero-buttons">
          <a href="#Contact" className="btn-primary">Book Your Ride</a>
          <a href="#Packages" className="btn-secondary">View Packages</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;