import React from 'react';
import './Hero.css';
import { Building2, Landmark, BadgeCheck, FileText, Banknote, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-container container">
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className="hero-title" variants={itemVariants}>
            India's Leading AI-Powered <br />
            <span className="text-gradient">Legal & Compliance Platform</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            Join thousands of businesses that trust India Legal Desk to simplify registration, GST, and Income Tax compliance with smart automation and expert support.
          </motion.p>
          <motion.div className="hero-actions" variants={itemVariants}>
            <button className="btn-primary hero-btn">
              Get Started <span className="arrow">→</span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-quick-links"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Link to="/startup" className="quick-link-card">
              <div className="icon-wrapper startup-bg">
                <Building2 size={20} className="startup-icon" />
              </div>
              <div className="quick-link-text">
                <strong>Startup</strong>
                <small>Company, LLP & OPC</small>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/gst" className="quick-link-card">
              <div className="icon-wrapper gst-bg">
                <FileText size={20} className="gst-icon" />
              </div>
              <div className="quick-link-text">
                <strong>GST</strong>
                <small>Registration & Returns</small>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/mca" className="quick-link-card">
              <div className="icon-wrapper mca-bg">
                <Landmark size={20} className="mca-icon" />
              </div>
              <div className="quick-link-text">
                <strong>MCA</strong>
                <small>ROC Filings</small>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/income-tax" className="quick-link-card">
              <div className="icon-wrapper tax-bg">
                <Banknote size={20} className="tax-icon" />
              </div>
              <div className="quick-link-text">
                <strong>Income Tax</strong>
                <small>ITR & TDS</small>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/trademark" className="quick-link-card">
              <div className="icon-wrapper tm-bg">
                <BadgeCheck size={20} className="tm-icon" />
              </div>
              <div className="quick-link-text">
                <strong>Trademark</strong>
                <small>Brand Protection</small>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
