import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LogOut, Calendar, Users, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LeaveRequest from './LeaveRequest';
// Assuming TeammateFinder and CanteenOrder exist or will be placeholders
// import TeammateFinder from './TeammateFinder'; 
// import CanteenOrder from './CanteenOrder';

const StudentDashboard = () => {
    const { userData, logout } = useApp();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('leaves');

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-white sticky top-0 z-30 border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                Student Portal
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-gray-900">{userData?.name || 'Student'}</p>
                                <p className="text-xs text-gray-500">ID: {userData?.studentId || 'N/A'}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                title="Logout"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation Tabs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                    <button
                        onClick={() => setActiveTab('leaves')}
                        className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2
                            ${activeTab === 'leaves'
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                                : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                    >
                        <Calendar className="w-4 h-4" /> Leave & Gate Pass
                    </button>
                    <button
                        onClick={() => setActiveTab('canteen')}
                        className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2
                            ${activeTab === 'canteen'
                                ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                                : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                    >
                        <Utensils className="w-4 h-4" /> Canteen
                    </button>
                    <button
                        onClick={() => setActiveTab('teammates')}
                        className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap flex items-center gap-2
                            ${activeTab === 'teammates'
                                ? 'bg-blue-500 text-white shadow-lg shadow-blue-200'
                                : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                    >
                        <Users className="w-4 h-4" /> Find Teammates
                    </button>
                </div>

                {/* Content Area */}
                <div className="mt-8">
                    {activeTab === 'leaves' && (
                        <div className="animate-fade-in">
                            <LeaveRequest />
                        </div>
                    )}

                    {activeTab === 'canteen' && (
                        <div className="glass-card p-10 text-center animate-fade-in">
                            <Utensils className="w-16 h-16 text-orange-200 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-800">Canteen Module</h3>
                            <p className="text-gray-500">Feature coming in next update.</p>
                        </div>
                    )}

                    {activeTab === 'teammates' && (
                        <div className="glass-card p-10 text-center animate-fade-in">
                            <Users className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-800">Teammate Finder</h3>
                            <p className="text-gray-500">Feature coming in next update.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
