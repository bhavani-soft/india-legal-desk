import React from 'react';
import './LogoCarousel.css';

const LogoCarousel = () => {
  // Using placeholder text for logos to avoid broken image links
  const logos = [
    "iInvolve", "Duracool", "Joyalukkas", "Yes Bank", "Flipkart", "Cello",
    "EaseMyTrip", "ICICI", "Milton", "DBS", "Tirumala", "Bombay Savings"
  ];

  return (
    <section className="logo-section">
      <div className="container">
        <p className="kicker" style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Clients</p>
        
        <div className="logo-carousel-wrap">
          <div className="logo-track">
            {/* Double the logos to create a seamless infinite loop */}
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="logo-item">
                <span className="logo-placeholder">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoCarousel;
