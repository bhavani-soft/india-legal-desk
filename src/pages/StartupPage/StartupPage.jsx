import React from 'react';
import Wizard from '../../components/Wizard/Wizard';
import { motion } from 'framer-motion';

const StartupPage = () => {
  return (
    <div className="service-details-page">
      <div className="service-hero">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '3rem', textAlign: 'left' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
            >
              Start Your Business in India
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 }}
              style={{ margin: '0 0 2rem 0' }}
            >
              Register your Private Limited Company, LLP, or OPC with India Legal Desk. 100% online process with expert assistance.
            </motion.p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>✓ Digital Signature Certificate (DSC) included</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Director Identification Number (DIN)</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ Name Approval & Incorporation</li>
              <li style={{ marginBottom: '0.5rem' }}>✓ PAN & TAN included</li>
            </ul>
          </div>
          
          <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Wizard />
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="container service-content">
        <div className="content-main">
          <h2>Registration Process</h2>
          <p>We've simplified the complex process of registering a business into a few easy steps:</p>
          
          <div style={{ display: 'grid', gap: '2rem', marginTop: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>1</div>
              <div>
                <h4>Fill the Form</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Complete our simple online wizard with your basic details.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>2</div>
              <div>
                <h4>Document Submission</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Upload your PAN, Aadhaar, and address proof via our secure portal.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>3</div>
              <div>
                <h4>Name Approval & Filing</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Our experts will apply for your company name and file the incorporation forms.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupPage;
