import React, { useState, useEffect } from 'react';

const fleetData = [
  {
    id: 1,
    name: 'GMC Yukon XL / Suburban',
    category: 'VIP Luxury SUV',
    passengers: '7 Passengers',
    luggage: '5 Large Bags',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    description: 'Ultimate comfort for executive travel and family transfers.'
  },
  {
    id: 2,
    name: 'Toyota HiAce VIP',
    category: 'Family Mini Van',
    passengers: '10–12 Passengers',
    luggage: '8 Large Bags',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    description: 'Spacious seating for groups, ziyarat trips, and heavy luggage.'
  },
  {
    id: 3,
    name: 'Toyota Camry / Sonata',
    category: 'Comfort Sedan',
    passengers: '4 Passengers',
    luggage: '2 Medium Bags',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80',
    description: 'Smooth and affordable ride for individuals and couples.'
  },
  {
    id: 4,
    name: 'Luxury Coaster',
    category: 'Medium Group Bus',
    passengers: '18–20 Passengers',
    luggage: '15–20 Suitcases',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    description: 'Perfect for medium-sized pilgrim groups and extended families.'
  },
  {
    id: 5,
    name: 'VIP Large Bus',
    category: 'Group Transport',
    passengers: '45–50 Passengers',
    luggage: '40 Large Bags',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    description: 'Economical and safe transport for large Umrah and Hajj groups.'
  },
  {
    id: 6,
    name: 'Mercedes Benz V-Class',
    category: 'Executive Luxury',
    passengers: '6 Passengers',
    luggage: '6 Medium Bags',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    description: 'Premium business-class comfort for sacred city travel.'
  }
];

function Fleet() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = 3; // Har page par 3 gaariyan show hongi

  const totalPages = Math.ceil(fleetData.length / itemsPerPage);
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
    }, 3000); // 3000ms = 3 seconds (apni marzi se time set karein)

    // Cleanup: jab component unmount ho ya page change ho toh memory leak na ho
    return () => clearInterval(timer); 
  }, [isPaused, totalPages]);

  // Pagination slice logic
  const displayedFleet = fleetData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section id="Fleet" className="fleet-section">
      <div 
        className="fleet-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Section Heading */}
        <div className="section-header">
          <h2>Our Luxury <span>Fleet</span></h2>
          <p>Well-maintained, fully air-conditioned vehicles for your sacred journey.</p>
        </div>

        {/* Fleet Cards Grid */}
        <div className="fleet-grid">
          {displayedFleet.map((car) => (
            <div key={car.id} className="fleet-card">
              <div className="fleet-image-wrapper">
                <img src={car.image} alt={car.name} className="fleet-image" />
                <span className="fleet-category">{car.category}</span>
              </div>

              <div className="fleet-info">
                <h3>{car.name}</h3>
                <p className="fleet-desc">{car.description}</p>

                <div className="fleet-specs">
                  <span>👥 {car.passengers}</span>
                  <span>🧳 {car.luggage}</span>
                </div>

                <a href="#Contact" className="btn-book-fleet">Reserve Vehicle</a>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="pagination-dots">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              className={`dot ${currentPage === index ? 'active' : ''}`}
              onClick={() => setCurrentPage(index)}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
}

export default Fleet;