import React from 'react';


function About() {
  const highlights = [
    { title: '24/7 Availability', desc: 'Round-the-clock service for timely airport and haram transfers.' },
    { title: 'Multilingual Drivers', desc: 'Friendly drivers fluent in Urdu, English, and Arabic.' },
    { title: 'Punctual & Reliable', desc: 'Pre-scheduled pickups with zero waiting hassle.' },
    { title: 'Full Saudi Coverage', desc: 'Specialized routes across Makkah, Madinah, and Jeddah.' }
  ];

  return (
    <section id="About" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <span className="about-badge">About Exotic Car Hire</span>
          <h2>Your Trusted Travel Partner for <span>Umrah & Ziyarat</span></h2>
          <p className="about-text">
            Based in Al Umumah, Makkah, Exotic Car Hire is committed to providing seamless, 
            luxurious, and stress-free ground transport for pilgrims and travelers. We recognize 
            the spiritual importance of your journey and ensure maximum comfort every mile of the way.
          </p>

          <div className="about-highlights-grid">
            {highlights.map((item, index) => (
              <div key={index} className="highlight-item">
                <span className="highlight-dot">✦</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-visual">
          <div className="about-image-card">
            <img 
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=900&q=80" 
              alt="Makkah Travel" 
            />
            <div className="experience-badge">
              <strong>100%</strong>
              <span>Pilgrim Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;