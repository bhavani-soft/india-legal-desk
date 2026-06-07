import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={footerVariants}
        >
          <motion.div className="footer-brand" variants={itemVariants}>
            <h3>India Legal Desk</h3>
            <p>India's Largest AI-Powered Corporate Services & Compliance Platform. Simplify and automate your MCA, GST, and Income Tax compliance with intelligent automation and expert professional support.</p>
          </motion.div>
          
          <motion.div className="footer-links" variants={itemVariants}>
            <h4>Start a Business</h4>
            <ul>
              <li><Link to="/startup">Private Limited Company</Link></li>
              <li><Link to="/startup">One Person Company</Link></li>
              <li><Link to="/startup">Limited Liability Partnership</Link></li>
              <li><Link to="/startup">Partnership Firm</Link></li>
              <li><Link to="/startup">Proprietorship</Link></li>
            </ul>
          </motion.div>

          <motion.div className="footer-links" variants={itemVariants}>
            <h4>Tax & Compliance</h4>
            <ul>
              <li><Link to="/gst">GST Registration</Link></li>
              <li><Link to="/gst">GST Return Filing</Link></li>
              <li><Link to="/income-tax">Income Tax Return</Link></li>
              <li><Link to="/mca">Annual Compliance</Link></li>
              <li><Link to="/compliance">Payroll Services</Link></li>
            </ul>
          </motion.div>

          <motion.div className="footer-links" variants={itemVariants}>
            <h4>Trademark & IP</h4>
            <ul>
              <li><Link to="/trademark">Trademark Search</Link></li>
              <li><Link to="/trademark">Trademark Registration</Link></li>
              <li><Link to="/trademark">Copyright Registration</Link></li>
              <li><Link to="/trademark">Patent Registration</Link></li>
              <li><Link to="/trademark">Design Registration</Link></li>
            </ul>
          </motion.div>
        </motion.div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} India Legal Desk. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
