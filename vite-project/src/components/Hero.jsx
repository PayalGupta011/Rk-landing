import React from 'react';
import './Hero.css';
import schoolImg from '../assets/school_illustration.jpg';
import { 
  Crown, 
  PaperPlane, 
  Star, 
  RedUnderline, 
  SunSketch, 
  PaperClip, 
  ShieldIcon, 
  SmileIcon, 
  GradIcon, 
  SparkleIcon 
} from './Doodles';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        
        {/* Left Content Column */}
        <div className="hero-left">
          {/* Main Playful Typography Headline */}
          <div className="headline-wrapper">
            <Crown className="doodle-crown" />
            <PaperPlane className="doodle-plane" />
            <SunSketch className="doodle-sun-sketch" />
            
            <h1 className="hero-headline">
              <span className="text-learn">Learn.</span><br />
              <span className="text-play">Play.</span> <span className="text-grow">Grow.</span><br />
              <span className="text-shine">
                Shine!
                <Star className="doodle-star" />
                <RedUnderline className="doodle-underline" />
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="hero-description">
            A joyful learning journey from <span className="highlight-pink">Play School to 8th Class</span> – nurturing young minds to be confident, creative and kind. <span className="purple-heart">💜</span>
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button className="btn-explore">
              <span>Explore Programs</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" x2="19" y1="12" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <button className="btn-tour">
              <span>Take a School Tour</span>
              <span className="play-icon-bg">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </span>
            </button>
          </div>

          {/* Bottom Floating Card (Features) */}
          <div className="features-card">
            <PaperClip className="doodle-paperclip" />
            <div className="feature-item">
              <div className="feature-icon-wrapper blue">
                <ShieldIcon className="feature-icon" />
              </div>
              <span className="feature-text">Safe & Caring Environment</span>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper pink">
                <SmileIcon className="feature-icon" />
              </div>
              <span className="feature-text">Play Based Learning</span>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper dark-blue">
                <GradIcon className="feature-icon" />
              </div>
              <span className="feature-text">Holistic Development</span>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper purple">
                <SparkleIcon className="feature-icon" />
              </div>
              <span className="feature-text">From Play School to 8th Class</span>
            </div>
          </div>
        </div>

        {/* Right Illustration Column */}
        <div className="hero-right">
          <div className="illustration-wrapper">
            {/* Floating Cloud Bubble */}
            <div className="dream-bubble">
              <p>Where Little Dreams Take Big Flight!</p>
              <span className="bubble-heart">💖</span>
            </div>

            {/* Main 3D render containing bubble, sun, rainbow, and children */}
            <img 
              src={schoolImg} 
              alt="R Play Kids 3D School Building and children playing illustration" 
              className="school-illustration-img" 
            />
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
