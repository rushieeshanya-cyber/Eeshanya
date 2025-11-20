import React, { useState, useEffect } from 'react';
import { Login } from './components/Login.js';
import { SuperAdminConsole } from './components/SuperAdminConsole.js';
import { SalesView } from './components/SalesView.js';
import { getUsers } from './services/storageService.js';
import { ADMIN_USER } from './constants.js';

const App = () => {
    const [user, setUser] = useState(null);
    const [authAttempted, setAuthAttempted] = useState(false);

    useEffect(() => {
        // Attempt to load user from session storage on component mount
        try {
            const storedUser = sessionStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to parse user from session storage", error);
            sessionStorage.removeItem('user');
        }
        setAuthAttempted(true);
    }, []);

    const handleLogin = (email, password) => {
        const allUsers = [...getUsers(), ADMIN_USER];
        const foundUser = allUsers.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (foundUser) {
            const userToStore = { email: foundUser.email, name: foundUser.name, role: foundUser.role };
            setUser(userToStore);
            sessionStorage.setItem('user', JSON.stringify(userToStore));
        } else {
            alert('Invalid credentials. Please try again.');
        }
    };

    const handleLogout = () => {
        setUser(null);
        sessionStorage.removeItem('user');
    };

    if (!authAttempted) {
        return React.createElement('div', { className: "flex h-screen items-center justify-center" }, 'Loading...');
    }

    if (!user) {
        return (
            React.createElement('div', { className: "bg-gray-100 flex items-center justify-center min-h-screen p-4" },
                React.createElement(Login, { onLogin: handleLogin })
            )
        );
    }

    if (user.role === 'Admin') {
        return React.createElement(SuperAdminConsole, { user: user, onLogout: handleLogout });
    }

    if (user.role === 'Sales') {
        return React.createElement(SalesView, { user: user, onLogout: handleLogout });
    }

    return React.createElement('div', { className: "flex h-screen items-center justify-center text-red-500" }, 'Error: Unknown user role.');
};

export default App;