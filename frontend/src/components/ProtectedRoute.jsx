import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex items-center justify-center h-screen text-indigo-600">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their appropriate dashboard if they try to access a wrong route
        if (user.role === 'admin') return <Navigate to="/admin-dashboard" replace />;
        if (user.role === 'doctor') return <Navigate to="/doctor-dashboard" replace />;
        return <Navigate to="/patient-dashboard" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
