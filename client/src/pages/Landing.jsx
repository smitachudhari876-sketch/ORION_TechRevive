import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GraduationCap, ShieldCheck, Soup } from 'lucide-react';
import LoginModal from '../components/LoginModal';

const RoleCard = ({ icon: Icon, title, role, color, description, onSelect }) => {
    return (
        <div
            onClick={() => onSelect(role)}
            className={`cursor-pointer group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl border-l-4 ${color}`}
        >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gray-50 transition-all group-hover:scale-150 group-hover:bg-opacity-50"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
                <div className={`mb-4 rounded-full p-4 ${color.replace('border-', 'bg-').replace('500', '100')}`}>
                    <Icon className={`h-8 w-8 ${color.replace('border-', 'text-')}`} />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
            <div className="mt-4 w-full rounded-lg bg-gray-50 py-2 text-center text-sm font-medium text-gray-600 group-hover:bg-gray-100">
                Secure Login &rarr;
            </div>
        </div>
    );
};

const Landing = () => {
    const navigate = useNavigate();
    const { login, userRole } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState('student');

    // Auto-redirect if already logged in
    useEffect(() => {
        if (userRole) {
            navigate(`/${userRole === 'staff' ? 'canteen' : userRole}`);
        }
    }, [userRole, navigate]);

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        setIsModalOpen(true);
    };

    const handleLogin = async (email, password) => {
        await login(email, password);
        // Navigation handled by useEffect
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col justify-center items-center p-6 relative overflow-hidden">

            {/* Background blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute top-20 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

            <div className="mb-12 text-center relative z-10">
                <h1 className="mb-4 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 drop-shadow-sm">
                    E-SIGN+
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
                    The Next-Gen Smart Campus Decision Support System.<br />
                    <span className="font-semibold text-indigo-500">Secure. Fast. Intelligent.</span>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full relative z-10">
                <RoleCard
                    title="Student Portal"
                    role="student"
                    icon={GraduationCap}
                    color="border-indigo-500"
                    description="Smart Leave Requests & Cafeteria Ordering"
                    onSelect={handleRoleSelect}
                />
                <RoleCard
                    title="Authority Console"
                    role="authority"
                    icon={ShieldCheck}
                    color="border-emerald-500"
                    description="AI-Assisted Approvals & Gate Pass Validation"
                    onSelect={handleRoleSelect}
                />
                <RoleCard
                    title="Canteen Manager"
                    role="staff"
                    icon={Soup}
                    color="border-orange-500"
                    description="Efficient Order Queue & Inventory Management"
                    onSelect={handleRoleSelect}
                />
            </div>

            <LoginModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onLogin={handleLogin}
                role={selectedRole}
            />

            <footer className="absolute bottom-4 text-center text-gray-400 text-sm">
                &copy; 2024 Orion E-Sign+. All rights reserved.
            </footer>
        </div>
    );
};

export default Landing;
