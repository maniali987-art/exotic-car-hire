import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Left Column: Brand & Social */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            EXOTIC <span className="logo-highlight">CAR</span> HIRE
          </div>
          <p className="footer-desc">
            Exotic Car Hire provides reliable transport services in Makkah and Madinah for pilgrims performing Umrah, Hajj, and Ziyarat.
          </p>
          <div className="footer-socials">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Info */}
        <div className="footer-col contact-col">
          <h3 className="footer-heading">Have a Questions?</h3>
          <ul className="contact-list">
            <li>
              <span className="contact-icon">📍</span>
              <span>Al Umumah, Makkah, Saudi Arabia</span>
            </li>
            <li>
              <span className="contact-icon">📞</span>
              <a href="tel:+966574317548">+966 57 431 7548</a>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <a href="mailto:exoticcarshire@gmail.com">exoticcarshire@gmail.com</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Exotic Car Hire. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
