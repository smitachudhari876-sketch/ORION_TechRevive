import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const LeaveForm = () => {
    const [formData, setFormData] = useState({
        studentName: 'Akhilesh', // Hardcoded mockup or editable
        leaveType: 'Medical',
        startDate: '',
        endDate: '',
        reason: ''
    });
    const [generatedText, setGeneratedText] = useState('');
    const [attendance, setAttendance] = useState(null);
    const [status, setStatus] = useState(null); // 'submitted'
    const [isLoading, setIsLoading] = useState(false);
    const [userLeaves, setUserLeaves] = useState([]);

    useEffect(() => {
        // Fetch existing leaves for this user (mock filter on client side or API)
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        try {
            const res = await api.get('/leaves');
            // Mock filter by name for demo
            const myLeaves = res.data.filter(l => l.studentName === formData.studentName);
            setUserLeaves(myLeaves);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerate = () => {
        if (!formData.reason) return;

        // Simulating AI Text Gen
        const formality = `Subject: Application for ${formData.leaveType} Leave\n\nRespected Authority,\n\nI am writing to formally request leave from ${formData.startDate} to ${formData.endDate}. ${formData.reason} I assure you that I will catch up on missed coursework.\n\nSincerely,\n${formData.studentName}`;

        setGeneratedText(formality);

        // Simulating AI Attendance Reasoning
        const randomAtt = Math.floor(Math.random() * (98 - 65 + 1)) + 65;
        setAttendance(`${randomAtt}%`);
    };

    const handleSubmit = async () => {
        if (!generatedText) return;

        setIsLoading(true);
        try {
            await api.post('/leaves', {
                ...formData,
                dates: `${formData.startDate} to ${formData.endDate}`,
                reason: generatedText,
                attendance: attendance
            });
            setStatus('submitted');
            fetchLeaves(); // refresh
        } catch (err) {
            alert('Failed to submit');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* FORM */}
                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2">New Request</h3>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
                        <select name="leaveType" onChange={handleChange} className="w-full border rounded-lg p-2.5 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none">
                            <option>Medical</option>
                            <option>Event</option>
                            <option>Personal</option>
                            <option>Outstation</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                            <input type="date" name="startDate" onChange={handleChange} className="w-full border rounded-lg p-2 bg-gray-50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                            <input type="date" name="endDate" onChange={handleChange} className="w-full border rounded-lg p-2 bg-gray-50" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Reason (Informal)</label>
                        <textarea
                            name="reason"
                            rows="3"
                            onChange={handleChange}
                            placeholder="e.g. I have a fever and need rest..."
                            className="w-full border rounded-lg p-2 bg-gray-50 focus:border-indigo-500 outline-none"
                        ></textarea>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={!formData.reason || !formData.startDate}
                        className="w-full py-2 bg-indigo-100 text-indigo-700 font-bold rounded-lg hover:bg-indigo-200 transition-colors"
                    >
                        ✨ Generate Formal Request
                    </button>

                    {generatedText && (
                        <div className="animate-fade-in">
                            <label className="block text-sm font-medium text-gray-700 mb-1 mt-4">Preview (AI Generated)</label>
                            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 whitespace-pre-line italic">
                                {generatedText}
                            </div>
                            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                                <span>Attendance: <strong className={parseInt(attendance) > 75 ? 'text-green-600' : 'text-red-500'}>{attendance}</strong> (Simulated)</span>
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={isLoading}
                                className="mt-4 w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                            >
                                {isLoading ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </div>
                    )}
                </div>

                {/* HISTORY */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Request History</h3>
                    <div className="space-y-3">
                        {userLeaves.map((leave) => (
                            <div key={leave.id} className="p-4 border rounded-xl bg-white shadow-sm flex justify-between items-start">
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{leave.leaveType}</span>
                                    <p className="text-sm font-medium text-gray-800 mt-1">{leave.dates}</p>
                                    <p className="text-xs text-gray-500 mt-2 truncate w-48">{leave.reason.substring(0, 50)}...</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${leave.status === 'Approve' || leave.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                        leave.status === 'Reject' || leave.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                            'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {leave.status}
                                </span>
                            </div>
                        ))}
                        {userLeaves.length === 0 && <p className="text-gray-400 text-sm">No requests yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeaveForm;
