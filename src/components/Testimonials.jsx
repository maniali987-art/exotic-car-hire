import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    flag: '🇺🇸',
    review: 'From airport pickup to hotel drop-offs, everything was seamless. We traveled in a luxury Mercedes van and the driver was professional and courteous. Exotic Car Hire really understands the needs of pilgrims.',
    name: 'Omar L.',
    country: 'USA'
  },
  {
    id: 2,
    flag: '🇨🇦',
    review: 'We booked a Mercedes car for our Umrah trip, and it was absolutely perfect. The driver was punctual, professional, and very respectful. The car was clean and comfortable. Highly recommended for anyone visiting Makkah and Madinah!',
    name: 'Ahmed R.',
    country: 'Canada'
  },
  {
    id: 3,
    flag: '🇦🇪',
    review: 'Our family of seven traveled in a 7-seater vehicle from the hotel to Haram. The journey was smooth, safe, and very comfortable. The staff made sure all our luggage was handled properly. Will definitely use Exotic Car Hire again.',
    name: 'Fatima S.',
    country: 'UAE'
  },
  {
    id: 4,
    flag: '🇬🇧',
    review: 'Exceptional VIP transport service! Driver met us right outside Jeddah Airport arrival terminal. Vehicle was brand new and child seats were provided as requested.',
    name: 'Zubair K.',
    country: 'UK'
  },
  {
    id: 5,
    flag: '🇵🇰',
    review: 'Booking via WhatsApp was effortless. Best rates and strictly followed timing for our Makkah to Madinah transfer. JazakAllah khair!',
    name: 'Tariq M.',
    country: 'Pakistan'
  },
  {
    id: 6,
    flag: '🇲🇾',
    review: 'Very respectful and calm driver. High roof coaster bus was spacious for all group members and luggage. Five star service all the way!',
    name: 'Nurul A.',
    country: 'Malaysia'
  }
];

function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = 3;

  const totalPages = Math.ceil(testimonialsData.length / itemsPerPage);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, totalPages]);

  const displayedReviews = testimonialsData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section id="Testimonials" className="testimonials-section">
      <div 
        className="testimonials-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="testimonials-header">
          <span className="sub-tag">TESTIMONIAL</span>
          <h2>Happy Clients</h2>
        </div>

        <div className="testimonials-grid">
          {displayedReviews.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="client-flag-wrap">
                <span className="client-flag">{item.flag}</span>
              </div>
              <p className="client-review">"{item.review}"</p>
              <div className="client-meta">
                <h4 className="client-name">{item.name}</h4>
                <span className="client-country">{item.country}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonial-dots">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              className={`testi-dot ${currentPage === index ? 'active' : ''}`}
              onClick={() => setCurrentPage(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;