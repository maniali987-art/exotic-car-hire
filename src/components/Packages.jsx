import React from 'react';


const packagesData = [
  {
    id: 1,
    title: 'Jeddah to Makkah Transfer',
    car: 'Sedan / GMC SUV',
    price: 'From 200 SAR',
    features: ['Airport Meet & Greet', 'Luggage Assistance', 'AC & Luxury Comfort', 'Urdu/Arabic Speaking Driver'],
    badge: 'Popular'
  },
  {
    id: 2,
    title: 'Makkah to Madinah VIP',
    car: 'GMC Yukon / Suburban',
    price: 'From 500 SAR',
    features: ['Direct Highway Express', 'Family Comfort & Free WiFi', 'Door to Door Drop-off', 'Flexible Rest Stops'],
    badge: 'Best Value'
  },
  {
    id: 3,
    title: 'Makkah & Madinah Ziyarat',
    car: 'Toyota HiAce / Family Van',
    price: 'From 250 SAR',
    features: ['Historical Places Visit', 'Ghar-e-Hira, Thawr & Quba', 'Up to 10 Passengers', 'Experienced Guide Driver'],
    badge: 'Family Special'
  }
];

function Packages() {
  return (
    <section id="Packages" className="packages-section">
      <div className="packages-container">
        <div className="section-header">
          <h2>Our Popular <span>Packages</span></h2>
          <p>Affordable, reliable, and premium transport for your blessed journey.</p>
        </div>

        <div className="packages-grid">
          {packagesData.map((pkg) => (
            <div key={pkg.id} className="package-card">
              <span className="card-badge">{pkg.badge}</span>
              <h3>{pkg.title}</h3>
              <p className="car-type">{pkg.car}</p>
              <div className="price-tag">{pkg.price}</div>
              
              <ul className="package-features">
                {pkg.features.map((item, index) => (
                  <li key={index}>✓ {item}</li>
                ))}
              </ul>

              <a href="#Contact" className="btn-book-card">Book Now</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;