import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { db } from '../../firebase';
import { collection, query, onSnapshot, doc, updateDoc, orderBy } from 'firebase/firestore';
import { ChefHat, Bell, LogOut, CheckCircle } from 'lucide-react';

const StaffDashboard = () => {
    const { logout } = useApp();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        // Real-time listener for all orders
        const q = query(
            collection(db, 'orders'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const ords = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setOrders(ords);
        });

        return () => unsubscribe();
    }, []);

    const handleStatus = async (id, newStatus) => {
        try {
            await updateDoc(doc(db, 'orders', id), {
                status: newStatus,
                updatedAt: new Date().toISOString()
            });
        } catch (err) {
            console.error(err);
            alert('Update failed');
        }
    };

    const activeOrders = orders.filter(o => o.status === 'Preparing');
    const readyOrders = orders.filter(o => o.status === 'Ready');

    return (
        <div className="min-h-screen bg-orange-50 p-6">
            <header className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-500 rounded-full text-white">
                        <ChefHat size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Canteen Kitchen</h1>
                        <p className="text-gray-500">Live Orders Display</p>
                    </div>
                </div>
                <button
                    onClick={() => { logout(); navigate('/'); }}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-red-500 font-bold rounded-lg hover:bg-red-50"
                >
                    <LogOut size={18} /> Logout
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* PREPARING */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-orange-500">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Bell className="text-orange-500" /> Incoming / Preparing
                        <span className="bg-orange-100 text-orange-600 px-2 rounded-full text-sm">{activeOrders.length}</span>
                    </h2>

                    <div className="space-y-4">
                        {activeOrders.map(order => (
                            <div key={order.id} className="border border-gray-100 p-4 rounded-xl flex justify-between items-center">
                                <div>
                                    <div className="text-lg font-bold text-gray-800">#{order.id.substring(0, 4)}</div>
                                    <div className="text-gray-500 text-sm mt-1">{order.items.join(', ')}</div>
                                    <div className="text-xs font-bold text-orange-600 uppercase mt-2">Pickup: {order.pickupTime}</div>
                                </div>
                                <button
                                    onClick={() => handleStatus(order.id, 'Ready')}
                                    className="px-4 py-2 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 shadow-md shadow-green-200"
                                >
                                    Mark Ready
                                </button>
                            </div>
                        ))}
                        {activeOrders.length === 0 && <p className="text-center text-gray-400 py-8">No active orders</p>}
                    </div>
                </div>

                {/* READY */}
                <div className="bg-gray-100 p-6 rounded-2xl border-t-4 border-green-500 opacity-80">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <CheckCircle className="text-green-500" /> Ready for Pickup
                        <span className="bg-green-100 text-green-600 px-2 rounded-full text-sm">{readyOrders.length}</span>
                    </h2>

                    <div className="space-y-4">
                        {readyOrders.map(order => (
                            <div key={order.id} className="bg-white p-4 rounded-xl flex justify-between items-center opacity-70">
                                <div>
                                    <div className="text-lg font-bold text-gray-800 line-through">#{order.id.substring(0, 4)}</div>
                                    <div className="text-gray-500 text-sm mt-1">{order.items.join(', ')}</div>
                                </div>
                                <button
                                    onClick={() => handleStatus(order.id, 'Delivered')}
                                    className="px-3 py-1 bg-gray-200 text-gray-600 rounded text-sm font-bold hover:bg-gray-300"
                                >
                                    Clear
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
