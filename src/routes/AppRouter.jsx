// src/routes/AppRouter.jsx (Final Router Structure)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from '../components/Header'; 
import ProtectedRoute from './ProtectedRoute'; // Import the new ProtectedRoute

// Import all your page components
import HomePage from '../pages/HomePage'; 
import CreateAccountPage from '../pages/CreateAccountPage'; 
import LoginPage from '../pages/LoginPage'; 
import ProfilePage from '../pages/ProfilePage'; 
import SettingsPage from '../pages/SettingsPage'; 


const AppRouter = () => {
  return (
    <Router>
        <Header /> 
      <Routes>
        {/* Public Routes (Accessible by anyone) */}
        <Route path="/" element={<HomePage />} /> 
        <Route path="/create-account" element={<CreateAccountPage />} /> 
        <Route path="/login" element={<LoginPage />} /> 
        <Route path="*" element={<div>404 Page Not Found</div>} />

        {/* Protected Routes (Require Login) */}
        {/* We wrap the target component in the ProtectedRoute */}
        <Route path="/profile" element={
            <ProtectedRoute>
                <ProfilePage />
            </ProtectedRoute>
        } />
        <Route path="/settings" element={
            <ProtectedRoute>
                <SettingsPage />
            </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
};

export default AppRouter;