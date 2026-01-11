import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [userRole, setUserRole] = useState(null); // 'student', 'authority', 'staff'

    // Global Data State - will be populated by fetching from API
    // We use triggers to re-fetch data when needed
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const login = (role) => {
        setUserRole(role);
    };

    const logout = () => {
        setUserRole(null);
    };

    const refreshData = () => {
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <AppContext.Provider value={{
            userRole,
            login,
            logout,
            refreshTrigger,
            refreshData
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
