import React from 'react';
import './Services.css';
import { Building2, Landmark, BadgeCheck, FileText, Banknote, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Services = () => {
  const servicesList = [
    {
      title: "Business Registration",
      description: "Private Limited, LLP, OPC — DIN, DSC, PAN, name approval, and incorporation end-to-end.",
      icon: <Building2 size={24} />,
      link: "/startup"
    },
    {
      title: "GST Compliance",
      description: "GST registration, GSTR-1, GSTR-3B filing, reconciliation, and notice handling — automated.",
      icon: <FileText size={24} />,
      link: "/gst"
    },
    {
      title: "MCA Compliance",
      description: "ROC annual filings, director KYC, company changes with full MCA portal integration.",
      icon: <Landmark size={24} />,
      link: "/mca"
    },
    {
      title: "Income Tax Filing",
      description: "Individual and corporate ITR filing, TDS returns, and tax planning with expert guidance.",
      icon: <Banknote size={24} />,
      link: "/income-tax"
    },
    {
      title: "Trademark Protection",
      description: "Search, file, and protect your brand with trademark registration and watch services.",
      icon: <BadgeCheck size={24} />,
      link: "/trademark"
    },
    {
      title: "HR & Payroll",
      description: "Payroll, PF, ESI, TDS on salary, payslips, and attendance — all on a single platform.",
      icon: <Briefcase size={24} />,
      link: "/compliance"
    }
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="services-section">
      <div className="container">
        <motion.div 
          className="services-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
        >
          <p className="kicker">Our Services</p>
          <h2>India's trusted platform for business solutions</h2>
          <p>From incorporation to compliance — end-to-end support to help you start, manage, and grow your business at every stage of your journey.</p>
        </motion.div>

        <motion.div 
          className="services-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {servicesList.map((service, index) => (
            <motion.div variants={cardVariants} key={index}>
              <Link to={service.link} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="learn-more">Learn more →</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
