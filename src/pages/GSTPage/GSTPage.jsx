import React from 'react';
import { motion } from 'framer-motion';

const GSTPage = () => {
  return (
    <div className="service-details-page">
      <div className="service-hero" style={{ background: 'linear-gradient(to right, #ecfdf5, #ffffff)' }}>
        <div className="container" style={{ textAlign: 'left', display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>GST Registration & Filing</motion.h1>
            <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              Stay compliant with India's Goods and Services Tax. Let our experts handle your registration and monthly returns seamlessly.
            </motion.p>
            <motion.button 
              className="btn-primary" 
              style={{ marginTop: '2rem' }}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }}
            >
              Get GST Registered
            </motion.button>
          </div>
        </div>
      </div>
      
      <div className="container service-content">
        <div className="content-main">
          <h2>Why GST Registration is Mandatory?</h2>
          <p>
            If your business turnover exceeds Rs. 40 Lakhs (Rs. 20 Lakhs for special category states), or if you are selling goods online through e-commerce platforms, getting a GST registration is mandatory by law.
          </p>
          
          <h3>Benefits of GST Registration</h3>
          <ul>
            <li>Legally recognized as supplier of goods or services.</li>
            <li>Proper accounting of taxes paid on the input goods or services.</li>
            <li>Pass on the credit of the taxes paid on the goods or services supplied to purchasers or recipients.</li>
          </ul>

          <div style={{ marginTop: '3rem', padding: '2rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>GST Return Filing Service</h3>
            <p>Our monthly compliance package ensures you never miss a deadline. We handle GSTR-1, GSTR-3B, and GSTR-9 annual returns.</p>
            <button className="btn-outline">View Pricing</button>
          </div>
        </div>
        
        <div className="content-sidebar">
          <div className="contact-card">
            <h3>Talk to a GST Expert</h3>
            <p>Unsure if you need to register? Get a free consultation.</p>
            <input type="text" placeholder="Your Name" className="wizard-input" style={{ marginTop: '1rem' }} />
            <input type="tel" placeholder="Phone Number" className="wizard-input" />
            <button className="btn-primary" style={{ width: '100%' }}>Request Callback</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GSTPage;
