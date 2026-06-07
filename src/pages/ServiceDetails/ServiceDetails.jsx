import React from 'react';
import './ServiceDetails.css';

const ServiceDetails = ({ title }) => {
  return (
    <div className="service-details-page">
      <div className="service-hero">
        <div className="container">
          <h1>{title}</h1>
          <p>Expert professional support and intelligent automation for your business.</p>
          <button className="btn-primary" style={{ marginTop: '2rem' }}>Get Started Today</button>
        </div>
      </div>
      
      <div className="container service-content">
        <div className="content-main">
          <h2>Overview</h2>
          <p>
            India Legal Desk provides comprehensive {title.toLowerCase()} services to ensure your business remains fully compliant with the latest regulations.
            Our platform leverages AI-powered automation combined with expert professional support to deliver a seamless experience.
          </p>
          
          <h3>Why Choose Us?</h3>
          <ul>
            <li>End-to-end support and guidance</li>
            <li>Transparent pricing with no hidden fees</li>
            <li>Dedicated account manager</li>
            <li>100% online process</li>
          </ul>
        </div>
        
        <div className="content-sidebar">
          <div className="contact-card">
            <h3>Need Help?</h3>
            <p>Talk to our experts today.</p>
            <button className="btn-outline" style={{ width: '100%', marginTop: '1rem' }}>Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
