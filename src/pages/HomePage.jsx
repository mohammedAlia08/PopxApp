// src/pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // We'll create this CSS next

const HomePage = () => {
  return (
    <div className="popx-page-container home-page">
      <div className="popx-content-wrapper">
        <div className="popx-logo-placeholder">
          {/* This is a placeholder for the animated dots/logo */}
          <div className="dot dot-1"></div>
          <div className="dot dot-2"></div>
          <div className="dot dot-3"></div>
          <div className="dot dot-4"></div>
          <div className="dot dot-5"></div>
          <div className="dot dot-6"></div>
        </div>

        <h3 className="popx-welcome-heading">Welcome to PopX</h3>
          <div className="popx-button-group">
          <Link to="/create-account" className="popx-button primary">
            Create Account
          </Link>
          <Link to="/login" className="popx-button secondary">
            Already Registered? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;