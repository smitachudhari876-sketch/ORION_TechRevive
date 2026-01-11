import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GraduationCap, ShieldCheck, Soup, Search } from 'lucide-react';

const RoleCard = ({ icon: Icon, title, role, color, description }) => {
    const navigate = useNavigate();
    const { login } = useApp();

    const handleSelect = () => {
        login(role);
        navigate(`/${role === 'staff' ? 'canteen' : role}`);
    };

    return (
        <div
            onClick={handleSelect}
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
                Enter Dashboard &rarr;
            </div>
        </div>
    );
};

const Landing = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col justify-center items-center p-6">
            <div className="mb-12 text-center">
                <h1 className="mb-4 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    E-SIGN+
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                    Smart Campus Decision Support System.
                    <br />Data-driven workflows for Students, Authorities, and Staff.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full text-left">
                <RoleCard
                    title="Student"
                    role="student"
                    icon={GraduationCap}
                    color="border-indigo-500"
                    description="Request leaves & order food intelligently."
                />
                <RoleCard
                    title="Authority"
                    role="authority"
                    icon={ShieldCheck}
                    color="border-emerald-500"
                    description="Approve requests with AI suggestions."
                />
                <RoleCard
                    title="Canteen Staff"
                    role="staff"
                    icon={Soup}
                    color="border-orange-500"
                    description="Manage orders & update queue status."
                />
                {/* Teammate finder is part of student dashboard usually, but adding a shortcut ?? 
                    Actually, let's keep it strictly roles. 
                    Maybe "Teammate Finder" is a feature inside Student.
                    But user asked for "Find Teammate Module" as STEP 5.
                    I'll add it as a feature inside Student dashboard, not a separate role.
                 */}
            </div>
        </div>
    );
};

export default Landing;
