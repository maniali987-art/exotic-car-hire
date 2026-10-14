import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar.jsx';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Packages from './components/Packages';
import Fleet from './components/Fleet';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import Page from './components/Page'; // Agar BookingPage src/pages mein hai

// 1. Home Page Layout (Jahan saaray main sections aayenge)
function HomePage() {
  return (
    <>
      <Hero />
      <AboutUs />
      <Packages />
      <Fleet />
      <Testimonials />
      <Contact />
    </>
  );
}

// 2. Main App Component
function App() {
  return (
    <Router>
      <div className="App-div">
        {/* Fixed Navbar jo har page par dikhegi */}
        <header style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000 }}>
          <Navbar />
        </header>

        {/* Fixed Navbar ke peeche content chupne se bachane ke liye wrapper */}
        <main style={{ paddingTop: '70px' }}>
          <Routes>
            {/* 1. Main Website Route (Home Page ke liye) */}
            <Route path="/" element={<HomePage />} />

            {/* 2. Book Now Button wala Naya Page */}
            <Route path="/Page" element={<Page />} />

            {/* 3. Fallback Route: Agar koi galat URL par jaye toh bhi Home Page khule */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        {/* Footer aur WhatsApp Widget */}
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}

export default App;