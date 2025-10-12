// src/components/Header.jsx (FINAL CORRECT VERSION)

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Must be here
import './Header.css';

const Header = () => {
    const location = useLocation();
    // Get auth state and functions from context
    const { isAuthenticated, logout } = useAuth(); 

    // Define paths where the header should be hidden
    const hideOnPaths = ['/', '/login', '/create-account'];
    
    // Hide the header if on a public/splash page OR if the user is not authenticated
    if (hideOnPaths.includes(location.pathname) || !isAuthenticated) {
        return null;
    }

    return (
        <header className="app-header">
            <div className="header-content">
                <Link to="/" className="app-logo">PopX</Link>
                <nav className="header-nav">
                    
                    {/* PROFILE Link: Applies 'active' class based on location.pathname */}
                    <Link 
                        to="/profile" 
                        className={location.pathname === '/profile' ? 'nav-link active' : 'nav-link'}
                    >
                        Profile
                    </Link>
                    
                    {/* SETTINGS Link: Applies 'active' class based on location.pathname */}
                    <Link 
                        to="/settings" 
                        className={location.pathname === '/settings' ? 'nav-link active' : 'nav-link'}
                    >
                        Settings
                    </Link>
                    
                    {/* Logout Button */}
                    <button className="logout-btn" onClick={logout}> 
                        Logout
                    </button>
                    
                </nav>
            </div>
        </header>
    );
};

export default Header;