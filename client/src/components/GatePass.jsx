import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2, Calendar, Clock, User } from 'lucide-react';

const GatePass = ({ data }) => {
    if (!data || data.status !== 'Approved') return null;

    // Create a secure token string for the QR code
    const qrValue = JSON.stringify({
        id: data.id,
        studentId: data.studentId,
        studentName: data.studentName,
        validDate: data.date,
        token: data.id.substring(0, 8)
    });

    return (
        <div className="glass-card p-6 max-w-sm mx-auto rounded-3xl animate-fade-in border-t-8 border-emerald-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <CheckCircle2 className="h-32 w-32" />
            </div>

            <div className="text-center mb-6 relative z-10">
                <div className="inline-flex items-center justify-center p-2 bg-emerald-100 text-emerald-600 rounded-full mb-3">
                    <CheckCircle2 className="w-6 h-6 mr-2" />
                    <span className="font-bold uppercase tracking-wider text-sm">Gate Pass Active</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Permission Granted</h2>
                <p className="text-sm text-gray-500 mt-1">Scan this at the main gate</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-inner border border-gray-100 flex justify-center mb-6">
                <QRCodeSVG value={qrValue} size={180} level="H" includeMargin={true} />
            </div>

            <div className="space-y-3 relative z-10">
                <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                    <User className="w-5 h-5 text-indigo-500 mr-3" />
                    <div>
                        <p className="text-xs text-gray-400 uppercase font-semibold">Student</p>
                        <p className="font-medium">{data.studentName}</p>
                    </div>
                </div>

                <div className="flex justify-between gap-3">
                    <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg w-full">
                        <Calendar className="w-5 h-5 text-orange-500 mr-3" />
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Date</p>
                            <p className="font-medium">{data.date}</p>
                        </div>
                    </div>
                    {data.returnTime && (
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg w-full">
                            <Clock className="w-5 h-5 text-blue-500 mr-3" />
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-semibold">Return By</p>
                                <p className="font-medium">{data.returnTime}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-6 text-center">
                <p className="text-xs text-gray-400 font-mono">ID: {data.id}</p>
            </div>
        </div>
    );
};

export default GatePass;
