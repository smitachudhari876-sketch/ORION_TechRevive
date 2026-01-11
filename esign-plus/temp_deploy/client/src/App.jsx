import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

import Landing from './pages/Landing';
import StudentDashboard from './pages/student/StudentDashboard';
import AuthorityDashboard from './pages/authority/AuthorityDashboard';
import StaffDashboard from './pages/canteen/StaffDashboard';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { userRole } = useApp();
    if (!userRole) return <Navigate to="/" />;
    if (allowedRole && userRole !== allowedRole) return <Navigate to="/" />;
    return children;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/student/*" element={<ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>} />
            <Route path="/authority/*" element={<ProtectedRoute allowedRole="authority"><AuthorityDashboard /></ProtectedRoute>} />
            <Route path="/canteen/*" element={<ProtectedRoute allowedRole="staff"><StaffDashboard /></ProtectedRoute>} />
        </Routes>
    );
};

function App() {
    return (
        <AppProvider>
            <Router>
                <AppRoutes />
            </Router>
        </AppProvider>
    );
}

export default App;
