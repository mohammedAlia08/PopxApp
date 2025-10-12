// src/context/AuthContext.jsx

import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context object
export const AuthContext = createContext(null);

// Custom Hook to easily consume the context
export const useAuth = () => {
    return useContext(AuthContext);
};

// 2. Create the Provider component
export const AuthProvider = ({ children }) => {
    // Initial state: isAuthenticated is false, user is null
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);

    // Placeholder Login function
    const login = (userData) => {
        // In a real app, this would involve API calls
        setIsAuthenticated(true);
        setUser(userData); // e.g., { name: 'Marry Doe', email: 'marrydoe@gmail.com' }
        console.log('User logged in!');
    };

    // Placeholder Logout function
    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        console.log('User logged out!');
    };

    // The value exposed to consuming components
    const value = {
        isAuthenticated,
        user,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};