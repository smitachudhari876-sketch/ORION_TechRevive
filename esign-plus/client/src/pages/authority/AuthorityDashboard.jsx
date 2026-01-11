import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Check, X, AlertTriangle, LogOut } from 'lucide-react';

const AuthorityDashboard = () => {
    const { logout } = useApp();
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await api.get('/leaves');
            // Show Pending first
            const sorted = res.data.sort((a, b) => (a.status === 'Pending' ? -1 : 1));
            setRequests(sorted);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDecision = async (id, decision) => {
        try {
            await api.put(`/leaves/${id}`, { status: decision });
            fetchRequests(); // refresh
        } catch (err) {
            alert('Action failed');
        }
    };

    const getAISuggestion = (request) => {
        const att = parseInt(request.attendance);
        if (!att) return { text: 'Review', color: 'text-gray-500' };

        if (att < 75) return { text: 'Suggest Reject (Low Attendance)', color: 'text-red-500' };
        if (request.leaveType === 'Medical') return { text: 'Suggest Approve (Medical)', color: 'text-green-500' };

        return { text: 'Suggest Approve', color: 'text-green-600' };
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-10">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Authority Portal</h1>
                    <p className="text-gray-500">Review and action leave requests.</p>
                </div>
                <button
                    onClick={() => { logout(); navigate('/'); }}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-red-500 font-bold rounded-lg hover:bg-red-50"
                >
                    <LogOut size={18} /> Logout
                </button>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 font-bold text-sm uppercase tracking-wider">
                            <tr>
                                <th className="p-6">Student</th>
                                <th className="p-6">Dates & Type</th>
                                <th className="p-6">Reason & Attendance</th>
                                <th className="p-6">AI Recommendation</th>
                                <th className="p-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {requests.map(req => {
                                const suggestion = getAISuggestion(req);
                                return (
                                    <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-6">
                                            <div className="font-bold text-gray-800">{req.studentName}</div>
                                            <div className="text-xs text-indigo-600 font-bold">{req.status}</div>
                                        </td>
                                        <td className="p-6">
                                            <div className="text-sm font-medium">{req.dates}</div>
                                            <div className="inline-block mt-1 px-2 py-0.5 rounded text-xs bg-gray-200 text-gray-700">{req.leaveType}</div>
                                        </td>
                                        <td className="p-6 max-w-xs">
                                            <p className="text-xs text-gray-600 italic mb-2">"{req.reason.substring(0, 80)}..."</p>
                                            <div className="text-xs font-bold text-gray-500">Attendance: {req.attendance}</div>
                                        </td>
                                        <td className="p-6">
                                            <div className={`text-sm font-bold flex items-center gap-2 ${suggestion.color}`}>
                                                <AlertTriangle size={14} />
                                                {suggestion.text}
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            {req.status === 'Pending' ? (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleDecision(req.id, 'Approved')}
                                                        className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDecision(req.id, 'Rejected')}
                                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                                                        title="Reject"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">Actioned</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                            {requests.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-400">No requests found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuthorityDashboard;
