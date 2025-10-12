// src/pages/SettingsPage.jsx (FIXED)

import React from 'react';
import { useAuth } from '../context/AuthContext'; // <--- FIX 1: ADDED useAuth IMPORT
import './SettingsPage.css'; 

// Import your local assets here:
import authorImage from '../assets/author.jpg'; 
import homeIcon from '../assets/home.png'; 

const SettingsPage = () => {
    
    const { user } = useAuth(); // <--- FIX 1: ADDED useAuth CALL to define 'user'
    
    // Fallback data for display
    const displayName = user ? user.name : 'Marry Doe'; 
    const displayEmail = user ? user.email : 'Marry@Gmail.com';
    
    const hardcodedDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elitr. Sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam';

    return (
        <div className="popx-settings-container single-card-layout">
            
            <div className="popx-single-card">
                
                {/* --- 1. Account Settings Block (Head) --- */}
                <div className="account-settings-block">
                    <h2>Account Settings</h2>
                    
                    <div className="profile-info-header">
                        <img 
                            src={authorImage} 
                            alt="Profile" 
                            className="profile-pic" 
                        />
                        <div className="user-details">
                            <h3>{displayName}</h3>
                            <p>{displayEmail}</p>
                        </div>
                    </div>
                    
                    <div className="user-description-box">
                        <p>{hardcodedDescription}</p>
                    </div>
                </div>

                <hr className="card-divider" /> 
                
                {/* --- 2. Profile Sidebar Content (Footer Section) --- */}
                <div className="profile-sidebar-block">
                    
                    <div className="sidebar-header">
                        <p>Make a comment</p>
                        <div className="sidebar-actions">
                            <button className="sidebar-btn cancel-btn">Cancel</button>
                            <button className="sidebar-btn submit-btn">Submit</button>
                        </div>
                    </div>

                    <div className="profile-list">
                        {/* <--- FIX 2: CORRECTED THE BROKEN <h4> TAG HERE --> */}
                       <h4><img src={homeIcon} alt="Home Icon" className="list-icon"/> Profile </h4>
                        {/* Placeholder details were removed here */}
                    </div>
                    
                    <div className="screen-toggle">
                        <input type="checkbox" id="all-screens" defaultChecked />
                        <label htmlFor="all-screens">All screen comments</label>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default SettingsPage;