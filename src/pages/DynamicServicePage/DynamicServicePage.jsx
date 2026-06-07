import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { servicesData } from '../../data/servicesData';
import Wizard from '../../components/Wizard/Wizard';
import './DynamicServicePage.css';

const DynamicServicePage = () => {
  const { serviceId } = useParams();
  
  // Find the matching service from our data store
  const service = servicesData.find(s => s.id === serviceId);

  // If the service doesn't exist, redirect to home
  if (!service) {
    return <Navigate to="/" replace />;
  }

  // Generate dynamic SEO structured data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "provider": {
      "@type": "LegalService",
      "name": "India Legal Desk"
    },
    "description": service.description
  };

  return (
    <div className="service-details-page">
      <Helmet>
        <title>{service.title} | India Legal Desk</title>
        <meta name="description" content={service.description} />
        <meta property="og:title" content={`${service.title} | India Legal Desk`} />
        <meta property="og:description" content={service.description} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="service-hero" style={{ background: 'linear-gradient(to right, #f0f4ff, #ffffff)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '3rem', textAlign: 'left' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <motion.p 
              className="kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {service.cluster}
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
            >
              {service.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 }}
              style={{ margin: '1rem 0 2rem 0', fontSize: '1.1rem' }}
            >
              {service.description}
            </motion.p>
            
            <motion.ul 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}
            >
              {service.features.map((feature, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>✓</span> {feature}
                </li>
              ))}
            </motion.ul>
          </div>
          
          <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Reuse our interactive wizard for all pages as a lead generation tool */}
              <Wizard />
            </motion.div>
          </div>
        </div>
      </div>
      
      <section className="about-service-section" style={{ backgroundColor: '#f8fafc', padding: '5rem 0', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container service-content" style={{ padding: '0 1.5rem', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'flex-start' }}>
          <div className="content-main" style={{ flex: '1 1 600px' }}>
            {service.detailedContent ? (
              <div 
                className="rich-text-container" 
                dangerouslySetInnerHTML={{ __html: service.detailedContent }} 
              />
            ) : (
              <>
                <h2>About {service.title}</h2>
                <p>
                  Our specialized {service.title} services fall under our {service.cluster} portfolio. 
                  We ensure 100% compliance with current Indian regulations while providing a seamless, digital-first experience.
                </p>
                
                <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
                  <div className="feature-card" style={{ backgroundColor: 'white' }}>
                    <h4>Expert Consultation</h4>
                    <p>Get dedicated support from our certified professionals.</p>
                  </div>
                  <div className="feature-card" style={{ backgroundColor: 'white' }}>
                    <h4>Document Preparation</h4>
                    <p>We handle all the heavy lifting and legal drafting.</p>
                  </div>
                  <div className="feature-card" style={{ backgroundColor: 'white' }}>
                    <h4>Filing & Tracking</h4>
                    <p>Real-time updates on your application status via our portal.</p>
                  </div>
                </div>
              </>
            )}
          </div>
          
          {/* Sidebar Image */}
          <div className="content-sidebar" style={{ flex: '1 1 300px', position: 'sticky', top: '120px' }}>
            <img 
              src="/images/service-abstract.png" 
              alt="Legal Compliance 3D Abstract" 
              style={{ 
                width: '100%', 
                borderRadius: '16px', 
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
              }} 
            />
          </div>
        </div>
      </section>
      <section className="process-section" style={{ padding: '5rem 0', backgroundColor: 'white' }}>
        <div className="container" style={{ padding: '0 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>Detailed Process for {service.title}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>We manage the entire lifecycle from document collection to final approval.</p>
          </div>

          <div className="process-timeline">
            <div className="timeline-item">
              <div className="timeline-number">1</div>
              <div className="timeline-content">
                <h3>Initial Consultation & Assessment</h3>
                <p>Our experts review your specific requirements for {service.title} and provide a detailed checklist of mandatory documents, eligibility criteria, and regulatory prerequisites.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-number">2</div>
              <div className="timeline-content">
                <h3>Document Verification & Drafting</h3>
                <p>You upload the required documents to our secure portal. Our legal team verifies them for accuracy and drafts the necessary government applications, affidavits, or deeds.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-number">3</div>
              <div className="timeline-content">
                <h3>Application Filing & Submission</h3>
                <p>Once approved by you, we digitally sign and file the application with the respective government authority (e.g., MCA, Income Tax Dept, Trademark Registry) ensuring zero errors.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-number">4</div>
              <div className="timeline-content">
                <h3>Government Processing & Follow-up</h3>
                <p>We actively track your application status. If the government raises any queries or objections, our experts draft and file the necessary legal responses on your behalf.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-number">5</div>
              <div className="timeline-content">
                <h3>Final Delivery & Compliance Setup</h3>
                <p>Upon approval, you receive all official certificates and documentation directly in your dashboard. We also brief you on any ongoing compliance requirements to keep you penalty-free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DynamicServicePage;
