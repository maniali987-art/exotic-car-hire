import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';


export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollToSection = (sectionId) => {
    // Agar user Home page par nahi hai (maslan /Page par hai)
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      // Agar pehle se hi Home page par hai
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar-test">
      {/* Brand Logo - click karne se home par le jaye */}
      <Link to="/" className="navbar-div">
        EXOTIC<span className="navbar-logo-highlight">CAR</span>HIRE
      </Link>

      <nav className="navbar-links">
        {/* Home Link */}
        <button 
          type="button" 
          className="navbar-link" 
          onClick={() => {
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Home
        </button>

        {/* Section Scroll Buttons */}
        <button 
          type="button" 
          className="navbar-link" 
          onClick={() => handleScrollToSection('Packages')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Packages
        </button>

        <button 
          type="button" 
          className="navbar-link" 
          onClick={() => handleScrollToSection('Fleet')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Fleet
        </button>

        <button 
          type="button" 
          className="navbar-link" 
          onClick={() => handleScrollToSection('Contact')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Contact
        </button>

        <button 
          type="button" 
          className="navbar-link" 
          onClick={() => handleScrollToSection('About')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          About
        </button>
      </nav>

      {/* Book Now Button */}
      <Link to="/Page" id="navbar-btn" className="nav-book-btn">
        Book Now
      </Link>
    </header>
  );
};