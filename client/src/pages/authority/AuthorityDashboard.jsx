import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { db } from '../../firebase';
import { collection, query, where, onSnapshot, doc, updateDoc, orderBy } from 'firebase/firestore';
import { LogOut, Check, X, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AuthorityDashboard = () => {
    const { userData, logout } = useApp();
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Query for Pending requests
        const q = query(
            collection(db, 'leaves'),
            where('status', '==', 'Pending'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const reqs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setRequests(reqs);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleAction = async (id, action) => {
        try {
            const status = action === 'approve' ? 'Approved' : 'Rejected';
            await updateDoc(doc(db, 'leaves', id), {
                status: status,
                actionBy: userData?.name || 'Authority',
                actionAt: new Date().toISOString()
            });
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white sticky top-0 z-30 border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600">
                                Authority Console
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-gray-900">{userData?.name || 'Admin'}</p>
                                <p className="text-xs text-gray-500">Role: Authority</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6 flex justify-between items-end">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Pending Requests</h2>
                        <p className="text-gray-500 text-sm">Review leave applications from students.</p>
                    </div>
                    <div className="glass-card px-4 py-2 rounded-lg text-sm font-semibold text-emerald-600">
                        {requests.length} Application{requests.length !== 1 ? 's' : ''} Pending
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-gray-400">Loading requests...</div>
                ) : requests.length === 0 ? (
                    <div className="glass-card p-12 text-center rounded-2xl border-dashed border-2 border-gray-200">
                        <Check className="w-12 h-12 text-emerald-200 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
                        <p className="text-gray-500">No pending leave requests to review.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {requests.map((req) => (
                            <div key={req.id} className="glass-card rounded-xl p-6 relative group hover:shadow-2xl transition-all animate-fade-in">
                                <div className="absolute top-4 right-4 text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
                                    {req.date}
                                </div>

                                <h3 className="text-lg font-bold text-gray-800 mb-1">{req.studentName}</h3>
                                <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wide mb-4">Gate Pass Request</p>

                                <div className="bg-gray-50 rounded-lg p-3 mb-6 text-sm text-gray-600 italic">
                                    "{req.reason}"
                                </div>

                                <div className="flex items-center justify-between text-xs text-gray-500 mb-6 font-medium">
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> Return: {req.returnTime}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleAction(req.id, 'reject')}
                                        className="py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors font-medium flex justify-center items-center gap-2"
                                    >
                                        <X className="w-4 h-4" /> Reject
                                    </button>
                                    <button
                                        onClick={() => handleAction(req.id, 'approve')}
                                        className="py-2 rounded-lg bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all font-medium flex justify-center items-center gap-2"
                                    >
                                        <Check className="w-4 h-4" /> Approve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AuthorityDashboard;
