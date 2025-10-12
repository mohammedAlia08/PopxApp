import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateAccountPage.css'; 

const CreateAccountPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        email: '',
        password: '',
        role: '',
        agreedToTerms: false
    });
    const [errors, setErrors] = useState({}); // State for validation errors

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
        
        // Clear error as the user types
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    // Simple validation function
    const validate = () => {
        let newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!formData.name) newErrors.name = "Full Name is required.";
        if (!formData.phoneNumber) newErrors.phoneNumber = "Phone number is required.";
        if (!emailRegex.test(formData.email)) newErrors.email = "Please enter a valid email address.";
        if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
        if (!formData.role) newErrors.role = "Please select your role.";
        if (!formData.agreedToTerms) newErrors.agreedToTerms = "You must agree to the terms.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log('Account created successfully with:', formData);
            // Simulate account creation success
            alert("Account created! Redirecting to login.");
            navigate('/login'); // Redirect to login page after successful creation
        } else {
            console.log('Validation failed:', errors);
        }
    };

    // Component Rendering
    return (
        <div className="popx-page-container create-account-page">
            <div className="popx-content-wrapper">
                <h1 className="popx-form-heading">Create your PopX account</h1>

                <form className="popx-form" onSubmit={handleSubmit}>
                    
                    {/* Name Input */}
                    <div className="form-group">
                        <label htmlFor="name">Full Name*</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Marry Doe" required />
                        {errors.name && <p className="error-message">{errors.name}</p>}
                    </div>
                    
                    {/* Phone Number Input */}
                    <div className="form-group">
                        <label htmlFor="phoneNumber">Phone number*</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Marry Doe" required />
                        {errors.phoneNumber && <p className="error-message">{errors.phoneNumber}</p>}
                    </div>

                    {/* Email Input */}
                    <div className="form-group">
                        <label htmlFor="email">Email address*</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Marry Doe" required />
                        {errors.email && <p className="error-message">{errors.email}</p>}
                    </div>

                    {/* Password Input */}
                    <div className="form-group">
                        <label htmlFor="password">Password*</label>
                        <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="Marry Doe" required />
                        {errors.password && <p className="error-message">{errors.password}</p>}
                    </div>
                    
                    {/* Role Select/Dropdown (Using 'Company name' from screenshot as role for simplicity) */}
                    <div className="form-group">
                        <label htmlFor="role">Company name</label>
                        <select id="role" name="role" value={formData.role} onChange={handleChange} required>
                            <option value="" disabled>Select Role/Company</option>
                            <option value="individual">Individual</option>
                            <option value="agency">Agency</option>
                            <option value="influencer">Influencer</option>
                        </select>
                        {errors.role && <p className="error-message">{errors.role}</p>}
                    </div>

                    {/* Radio Buttons (Are you an Agency?) */}
                    <div className="radio-group-container">
                        <p>Are you an Agency?*</p>
                        <div className="radio-options">
                            <input type="radio" id="isAgencyYes" name="isAgency" value="Yes" onChange={handleChange} required />
                            <label htmlFor="isAgencyYes">Yes</label>
                            
                            <input type="radio" id="isAgencyNo" name="isAgency" value="No" onChange={handleChange} required />
                            <label htmlFor="isAgencyNo">No</label>
                        </div>
                    </div>
                    
                    {/* Terms & Conditions Checkbox (We'll reuse this concept) */}
                    <div className="form-group checkbox-group">
                        <input type="checkbox" id="agreedToTerms" name="agreedToTerms" checked={formData.agreedToTerms} onChange={handleChange} required />
                        <label htmlFor="agreedToTerms">I agree to the Terms and Conditions</label>
                        {errors.agreedToTerms && <p className="error-message">{errors.agreedToTerms}</p>}
                    </div>


                    {/* Submit Button */}
                    <button type="submit" className="popx-button primary full-width">
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateAccountPage;