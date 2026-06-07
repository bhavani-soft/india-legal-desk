import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import DynamicServicePage from './pages/DynamicServicePage/DynamicServicePage';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="app-container">
          <Header />
          <div className="main-content" style={{ minHeight: 'calc(100vh - 300px)' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* The dynamic route catches any /service-name from the schema */}
              <Route path="/:serviceId" element={<DynamicServicePage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
