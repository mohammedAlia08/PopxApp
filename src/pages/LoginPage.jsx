// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import './LoginPage.css';

const LoginPage = () => {
    const { login } = useAuth(); 
    const navigate = useNavigate();
    
    // State for form data
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // --- Dummy Authentication Logic ---
        // In a real app, you would check credentials against a server.
        if (formData.email && formData.password) {
            // Simulate successful login
            login({ name: 'Shaw Kailash', email: formData.email }); 
            // Redirect to a protected page (e.g., profile)
            navigate('/profile');
        } else {
            alert("Please enter both email and password.");
        }
    };

    return (
        <div className="popx-page-container login-page">
            <div className="popx-content-wrapper">
                
                <h1 className="popx-form-heading">Signin to your PopX account</h1>
                <p className="popx-form-subheading">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

                <form className="popx-form" onSubmit={handleSubmit}>
                    
                    {/* Email Input */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            required
                        />
                    </div>

                    {/* Submit Button (The gray one in the screenshot) */}
                    <button 
                        type="submit" 
                        className="popx-button secondary full-width gray-btn"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;