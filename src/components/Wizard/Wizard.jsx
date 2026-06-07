import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Wizard.css';

const Wizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: '',
    name: '',
    email: '',
    phone: ''
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted! (This is a frontend demo)');
    setStep(1); // Reset
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  return (
    <div className="wizard-container">
      <div className="wizard-progress">
        <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>1. Needs</div>
        <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
        <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>2. Details</div>
        <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
        <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>3. Confirm</div>
      </div>

      <div className="wizard-content">
        <AnimatePresence mode="wait" custom={1}>
          {step === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h3>What type of business are you starting?</h3>
              <select 
                value={formData.businessType} 
                onChange={e => setFormData({...formData, businessType: e.target.value})}
                className="wizard-input"
              >
                <option value="">Select an option</option>
                <option value="pvt_ltd">Private Limited Company</option>
                <option value="llp">Limited Liability Partnership</option>
                <option value="opc">One Person Company</option>
                <option value="sole">Sole Proprietorship</option>
              </select>
              <button 
                className="btn-primary wizard-btn" 
                onClick={nextStep}
                disabled={!formData.businessType}
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h3>Tell us about yourself</h3>
              <input 
                type="text" 
                placeholder="Full Name" 
                className="wizard-input"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="wizard-input"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="wizard-input"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <div className="wizard-actions">
                <button className="btn-outline" onClick={prevStep}>Back</button>
                <button 
                  className="btn-primary" 
                  onClick={nextStep}
                  disabled={!formData.name || !formData.email || !formData.phone}
                >
                  Review
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h3>Review Your Information</h3>
              <div className="summary-box">
                <p><strong>Business Type:</strong> {formData.businessType}</p>
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
              </div>
              <div className="wizard-actions">
                <button className="btn-outline" onClick={prevStep}>Back</button>
                <button className="btn-primary" onClick={handleSubmit}>Submit Application</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wizard;
