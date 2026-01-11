import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { db } from '../../firebase';
import { collection, addDoc, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { Send, Clock, AlertCircle } from 'lucide-react';
import GatePass from '../../components/GatePass';

const LeaveRequest = () => {
    const { user, userData } = useApp();
    const [reason, setReason] = useState('');
    const [date, setDate] = useState('');
    const [returnTime, setReturnTime] = useState('');
    const [activeRequest, setActiveRequest] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Listen for active requests
    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, 'leaves'),
            where('studentId', '==', user.uid),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            // Just get the most recent one for now
            if (!snapshot.empty) {
                const latest = snapshot.docs[0].data();
                latest.id = snapshot.docs[0].id; // Append ID
                setActiveRequest(latest);
            } else {
                setActiveRequest(null);
            }
        });

        return () => unsubscribe();
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await addDoc(collection(db, 'leaves'), {
                studentId: user.uid,
                studentName: userData?.name || user.email,
                reason,
                date,
                returnTime,
                status: 'Pending',
                createdAt: new Date().toISOString()
            });
            setReason('');
            setDate('');
            setReturnTime('');
        } catch (error) {
            console.error("Error submitting leave request:", error);
            alert("Failed to submit request.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Request Form */}
            <div className="space-y-6">
                <div className="glass-card p-6 rounded-2xl">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <Send className="w-5 h-5 mr-2 text-indigo-600" />
                        New Leave Request
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Leave</label>
                            <textarea
                                required
                                className="glass-input w-full rounded-xl p-3 min-h-[100px]"
                                placeholder="I need to visit the hospital..."
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    className="glass-input w-full rounded-xl p-3"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Return Time</label>
                                <input
                                    type="time"
                                    required
                                    className="glass-input w-full rounded-xl p-3"
                                    value={returnTime}
                                    onChange={(e) => setReturnTime(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary w-full py-3 flex justify-center items-center"
                        >
                            {isLoading ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Status / Gate Pass */}
            <div className="space-y-6">
                {activeRequest ? (
                    <>
                        {activeRequest.status === 'Pending' && (
                            <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                                <div className="p-4 bg-orange-100 rounded-full mb-4 animate-pulse">
                                    <Clock className="w-10 h-10 text-orange-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Request Pending</h3>
                                <p className="text-gray-500 mt-2 max-w-xs">
                                    Your request for <span className="font-semibold text-gray-700">{activeRequest.date}</span> is awaiting authority approval.
                                </p>
                            </div>
                        )}

                        {activeRequest.status === 'Approved' && (
                            <GatePass data={activeRequest} />
                        )}

                        {activeRequest.status === 'Rejected' && (
                            <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[300px] border-red-100 border-2">
                                <div className="p-4 bg-red-100 rounded-full mb-4">
                                    <AlertCircle className="w-10 h-10 text-red-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Request Rejected</h3>
                                <p className="text-gray-500 mt-2">
                                    Your leave request was declined by the authority.
                                </p>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[300px] opacity-70">
                        <p className="text-gray-400 font-medium">No active requests found.</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default LeaveRequest;
