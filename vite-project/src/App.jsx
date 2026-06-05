import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Down arrow for scroll down button
const ArrowDownIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" x2="12" y1="5" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

function App() {
  return (
    <div className="app-wrapper">
      {/* Navbar Component */}
      <Navbar />

      {/* Hero Component */}
      <Hero />

      {/* Scroll Down Button Overlay */}
      <div className="scroll-down-container">
        <button 
          className="scroll-down-btn"
          onClick={() => {
            const nextSection = document.getElementById('about');
            if (nextSection) {
              nextSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <ArrowDownIcon />
          <span>Scroll Down</span>
        </button>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="wave-bottom"></div>
    </div>
  );
}

export default App;
