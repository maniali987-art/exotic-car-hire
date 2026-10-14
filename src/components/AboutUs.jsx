import React from 'react';


function AboutUs() {
  return (
    <section id="About" className="about-section">
      <div className="about-container">
        
        {/* Left Side: Image Box */}
        <div className="about-image-box">
          <img 
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80" 
            alt="Makkah and Madinah Pilgrims Transport" 
            className="about-image"
          />
        </div>

        {/* Right Side: Green Text Content */}
        <div className="about-content">
          <span className="about-tag">ABOUT US</span>
          <h2>Welcome to Exotic Car Hire</h2>
          <p>
            Your trusted Makkah and Madinah transport service. We specialize in providing luxury cars, SUVs, vans, and buses for pilgrims visiting the holy cities of Makkah and Madinah.
          </p>
          <p>
            Whether you are traveling for Umrah, Hajj, or Ziyarat, our professional and reliable transport services ensure a safe, comfortable, and stress-free journey.
          </p>
          <a href="#Packages" className="btn-read-more">Read More</a>
        </div>

      </div>
    </section>
  );
}

export default AboutUs;