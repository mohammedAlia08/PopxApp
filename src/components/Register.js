import React, { useState } from 'react';

// SonarQube Warnings Addressed:
// 1. "A form label must be associated with a control." (Lines 53, 64, 75, 86, 97 etc. addressed)
// 2. "Avoid non-native interactive elements." (The submit button is a native <button>)

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration Data:', formData);
    // Add your registration logic (e.g., API call) here
  };

  return (
    <div className="register-container">
      <h2>Create Your Account</h2>
      
      <form onSubmit={handleSubmit} className="register-form">
        
        {/* --- First Name Field --- */}
        <div className="form-group">
          {/* Label is correctly associated with the input using 'htmlFor' and 'id' */}
          <label htmlFor="firstName">First Name</label> 
          <input
            type="text"
            id="firstName" // Unique ID matches label's htmlFor
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- Last Name Field --- */}
        <div className="form-group">
          {/* Label is correctly associated with the input using 'htmlFor' and 'id' */}
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName" // Unique ID matches label's htmlFor
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- Email Field --- */}
        <div className="form-group">
          {/* Label is correctly associated with the input using 'htmlFor' and 'id' */}
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email" // Unique ID matches label's htmlFor
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- Password Field --- */}
        <div className="form-group">
          {/* Label is correctly associated with the input using 'htmlFor' and 'id' */}
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password" // Unique ID matches label's htmlFor
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- Confirm Password Field --- */}
        <div className="form-group">
          {/* Label is correctly associated with the input using 'htmlFor' and 'id' */}
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword" // Unique ID matches label's htmlFor
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        {/* --- Submit Button --- */}
        {/* The submit button uses the native <button> tag, resolving the "non-native interactive elements" warning. */}
        <button type="submit" className="submit-btn">
          Register
        </button>

      </form>

    </div>
  );
};

export default Register;