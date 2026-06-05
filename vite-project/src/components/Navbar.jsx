import React from 'react';
import './Navbar.css';
import logoImg from '../assets/logo.png';

// Inline simple SVG icons for Navbar links
const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const AboutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ProgramsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const GalleryIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

const AdmissionsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const ContactIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EnquireIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const Navbar = () => {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="navbar-logo-area">
          <img src={logoImg} alt="R Play Kids Logo" className="navbar-logo-img" />
          <div className="navbar-logo-text">
            <span className="logo-title">R PLAY KIDS</span>
            <span className="logo-tagline">Learn. Play. Grow.</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="navbar-nav">
          <ul className="navbar-menu">
            <li>
              <a href="#home" className="menu-link active">
                <HomeIcon />
                <span>Home</span>
              </a>
            </li>
            <li>
              <a href="#about" className="menu-link">
                <AboutIcon />
                <span>About Us</span>
              </a>
            </li>
            <li>
              <a href="#programs" className="menu-link">
                <ProgramsIcon />
                <span>Programs</span>
              </a>
            </li>
            <li>
              <a href="#gallery" className="menu-link">
                <GalleryIcon />
                <span>Gallery</span>
              </a>
            </li>
            <li>
              <a href="#admissions" className="menu-link">
                <AdmissionsIcon />
                <span>Admissions</span>
              </a>
            </li>
            <li>
              <a href="#contact" className="menu-link">
                <ContactIcon />
                <span>Contact Us</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="navbar-cta">
          <button className="enquire-btn">
            <EnquireIcon />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
