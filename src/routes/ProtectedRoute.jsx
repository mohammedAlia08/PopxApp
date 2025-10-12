// src/routes/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import the Auth context

/**
 * A wrapper component that checks for authentication.
 * If authenticated, it renders the child component (Outlet or element).
 * Otherwise, it redirects to the login page.
 */
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    
    // If the user is NOT authenticated, redirect them to the login page.
    if (!isAuthenticated) {
        // Navigate component handles the redirection within the router
        return <Navigate to="/login" replace />; 
    }

    // If the user IS authenticated, render the children (the requested page)
    return children;
};

export default ProtectedRoute;