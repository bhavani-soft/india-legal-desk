import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import { Search, ChevronDown } from 'lucide-react';
import { clustersData, servicesData } from '../../data/servicesData';

const Header = () => {
  const location = useLocation();
  const [hideMenu, setHideMenu] = useState(false);

  // Temporarily force hide the mega menu when the route changes
  // This breaks the CSS :hover state so it vanishes immediately after clicking
  useEffect(() => {
    setHideMenu(true);
    const timer = setTimeout(() => {
      setHideMenu(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <header className="header">
      <div className="header-container container">
        <div className="header-logo">
          <Link to="/">
            <span className="logo-text">India Legal Desk</span>
          </Link>
        </div>
        
        <nav className="header-nav">
          {clustersData.slice(0, 5).map((cluster, index) => (
            <div key={index} className="nav-item-wrapper">
              <button className="nav-link">
                {cluster.split(' ')[0].replace(',', '')}
                <ChevronDown size={14} className="nav-chevron" />
              </button>

              <div className={`mega-menu ${hideMenu ? 'force-hide' : ''}`}>
                <div className="mega-menu-inner container">
                  <div className="mega-menu-sidebar">
                    <h4>{cluster}</h4>
                    <p>Professional legal and compliance services tailored for your business needs in India.</p>
                  </div>
                  <div className="mega-menu-content">
                    <div className="mega-menu-grid">
                      {servicesData
                        .filter(s => s.cluster === cluster)
                        .map(service => (
                          <Link 
                            key={service.id} 
                            to={`/${service.id}`} 
                            className="mega-menu-link"
                          >
                            <span className="link-text">{service.title}</span>
                          </Link>
                        ))
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            <Search size={18} />
          </button>
          <button className="btn-outline login-btn">Login</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
