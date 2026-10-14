import React, { useState } from 'react';

const destinations = [
  {
    id: 1,
    title: 'Hunza Valley, Pakistan',
    price: '$450',
    rating: '4.9',
    img: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80',
    tag: 'Mountain Escape',
  },
  {
    id: 2,
    title: 'Santorini, Greece',
    price: '$890',
    rating: '4.8',
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
    tag: 'Island View',
  },
  {
    id: 3,
    title: 'Kyoto, Japan',
    price: '$720',
    rating: '4.9',
    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    tag: 'Culture & Nature',
  },
];

export default function TravelApp() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <header style={styles.navbar}>
        <div style={styles.logo}>Wander<span style={{ color: '#0ea5e9' }}>Lust</span></div>
        <nav style={styles.navLinks}>
          <a href="#destinations" style={styles.navLink}>Destinations</a>
          <a href="#packages" style={styles.navLink}>Packages</a>
          <a href="#about" style={styles.navLink}>About</a>
        </nav>
        <button style={styles.primaryBtn}>Book Now</button>
      </header>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay}>
          <span style={styles.badge}>Explore The World With Us</span>
          <h1 style={styles.heroTitle}>Discover Your Next Epic Journey</h1>
          <p style={styles.heroSubtitle}>
            Hand-curated itineraries, unforgettable mountain vistas, and coastal escapes designed for curious travelers.
          </p>

          {/* Search Box */}
          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="Where do you want to explore?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <button style={styles.searchBtn}>Search Trip</button>
          </div>
        </div>
      </section>

      {/* Destination Grid */}
      <section id="destinations" style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Destinations</h2>
          <p style={styles.sectionSubtitle}>Select your next favorite getaway spot</p>
        </div>

        <div style={styles.grid}>
          {destinations.map((place) => (
            <div key={place.id} style={styles.card}>
              <div style={styles.imageWrapper}>
                <img src={place.img} alt={place.title} style={styles.cardImg} />
                <span style={styles.cardTag}>{place.tag}</span>
              </div>
              <div style={styles.cardBody}>
                <div style={styles.cardRow}>
                  <h3 style={styles.cardTitle}>{place.title}</h3>
                  <span style={styles.rating}>⭐ {place.rating}</span>
                </div>
                <div style={styles.cardFooter}>
                  <div>
                    <span style={styles.priceLabel}>Starting from</span>
                    <p style={styles.priceValue}>{place.price} <span style={styles.perPerson}>/ person</span></p>
                  </div>
                  <button style={styles.cardBtn}>Explore</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    minHeight: '100vh',
    margin: 0,
    padding: 0,
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.25rem 3rem',
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderBottom: '1px solid #1e293b',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '-0.5px',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
  },
  primaryBtn: {
    backgroundColor: '#0ea5e9',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.6rem 1.4rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  heroSection: {
    backgroundImage: 'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '75vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroOverlay: {
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    width: '100%',
    minHeight: '75vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    textAlign: 'center',
  },
  badge: {
    backgroundColor: 'rgba(14, 165, 233, 0.2)',
    color: '#38bdf8',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '1rem',
    border: '1px solid rgba(14, 165, 233, 0.4)',
  },
  heroTitle: {
    fontSize: '3.2rem',
    fontWeight: '800',
    maxWidth: '750px',
    lineHeight: 1.15,
    margin: '0 0 1rem 0',
  },
  heroSubtitle: {
    color: '#cbd5e1',
    maxWidth: '550px',
    fontSize: '1.05rem',
    lineHeight: 1.6,
    margin: '0 0 2rem 0',
  },
  searchBar: {
    display: 'flex',
    gap: '0.5rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '0.5rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    width: '100%',
    maxWidth: '500px',
  },
  searchInput: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#ffffff',
    fontSize: '0.95rem',
    padding: '0.5rem 1rem',
  },
  searchBtn: {
    backgroundColor: '#0ea5e9',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.75rem 1.4rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  section: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '4rem 1.5rem',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    margin: '0 0 0.5rem 0',
  },
  sectionSubtitle: {
    color: '#94a3b8',
    fontSize: '1rem',
    margin: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid #334155',
    display: 'flex',
    flexDirection: 'column',
  },
  imageWrapper: {
    position: 'relative',
    height: '220px',
  },
  cardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardTag: {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    color: '#38bdf8',
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  cardBody: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  cardRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    margin: 0,
  },
  rating: {
    fontSize: '0.9rem',
    color: '#facc15',
    fontWeight: '600',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid #334155',
    paddingTop: '1rem',
  },
  priceLabel: {
    fontSize: '0.75rem',
    color: '#94a3b8',
    display: 'block',
  },
  priceValue: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#38bdf8',
    margin: 0,
  },
  perPerson: {
    fontSize: '0.8rem',
    color: '#64748b',
    fontWeight: 'normal',
  },
  cardBtn: {
    backgroundColor: '#334155',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
};