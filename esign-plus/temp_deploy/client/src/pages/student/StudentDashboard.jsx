import React, { useState } from 'react';
import { FileText, Pizza, Users, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import LeaveForm from './LeaveForm';
import CanteenOrder from './CanteenOrder';
import TeammateFinder from './TeammateFinder';

const StudentDashboard = () => {
    const { logout } = useApp();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('leave'); // 'leave', 'canteen', 'teammate'

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-8 text-indigo-600 font-bold text-xl">
                        <span className="p-2 bg-indigo-100 rounded-lg">🎓</span> E-SIGN+
                    </div>

                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('leave')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'leave' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-600 hover:bg-gray-100'}`}
                        >
                            <FileText size={20} /> Leave Request
                        </button>
                        <button
                            onClick={() => setActiveTab('canteen')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'canteen' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-gray-100'}`}
                        >
                            <Pizza size={20} /> Smart Canteen
                        </button>
                        <button
                            onClick={() => setActiveTab('teammate')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'teammate' ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'text-gray-600 hover:bg-gray-100'}`}
                        >
                            <Users size={20} /> Find Teammate
                        </button>
                    </nav>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 text-red-500 font-medium hover:bg-red-50 rounded-xl transition-all"
                >
                    <LogOut size={20} /> Logout
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 md:p-10 overflow-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            {activeTab === 'leave' && 'E-SIGN Request Portal'}
                            {activeTab === 'canteen' && 'Smart Canteen Ordering'}
                            {activeTab === 'teammate' && 'Teammate Finder'}
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            {activeTab === 'leave' && 'Submit and track your formal leave applications.'}
                            {activeTab === 'canteen' && 'Skip the queue with smart time estimation.'}
                            {activeTab === 'teammate' && 'Connect with skilled peers for your projects.'}
                        </p>
                    </div>
                </header>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[500px]">
                    {activeTab === 'leave' && <LeaveForm />}
                    {activeTab === 'canteen' && <CanteenOrder />}
                    {activeTab === 'teammate' && <TeammateFinder />}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
