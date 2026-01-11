import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Clock, ShoppingBag, AlertCircle, CheckCircle } from 'lucide-react';

const MENU_ITEMS = [
    { id: 1, name: 'Veg Sandwich', time: 5, price: 50 },
    { id: 2, name: 'Chicken Wrap', time: 10, price: 120 },
    { id: 3, name: 'Cold Coffee', time: 3, price: 80 },
    { id: 4, name: 'Fried Rice', time: 15, price: 100 },
    { id: 5, name: 'Fruit Salad', time: 4, price: 60 },
];

const CanteenOrder = () => {
    const [cart, setCart] = useState([]);
    const [pickupTime, setPickupTime] = useState('');
    const [queueLoad, setQueueLoad] = useState(0); // in minutes
    const [recommendation, setRecommendation] = useState(null); // { type: 'success' | 'warning', msg: '' }
    const [status, setStatus] = useState(null);

    useEffect(() => {
        // Fetch current queue load from Backend
        fetchOrders();
        // Poll every 10 seconds for real-time queue updates
        const interval = setInterval(fetchOrders, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            // Mock Calculation: Sum of prep time of all 'Preparing' orders
            // In a real app, this would be more complex or return from backend
            const activeOrders = res.data.filter(o => o.status === 'Preparing');

            // Assume Average 5 mins remaining per active order for simplicity
            const load = activeOrders.length * 5;
            setQueueLoad(load);
        } catch (err) {
            console.error(err);
        }
    };

    const addToCart = (item) => {
        setCart([...cart, item]);
        setRecommendation(null); // reset validation
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
        setRecommendation(null);
    };

    const totalPrepTime = cart.reduce((acc, item) => acc + item.time, 0);

    const checkFeasibility = () => {
        if (cart.length === 0 || !pickupTime) return;

        // Current time + Queue Load + Prep Time
        const now = new Date();
        const estReadyMinutes = queueLoad + totalPrepTime;

        // Requested Pickup Time
        const [hours, minutes] = pickupTime.split(':').map(Number);
        const reqTime = new Date();
        reqTime.setHours(hours, minutes, 0);

        // Diff in minutes
        const diffMs = reqTime - now;
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < estReadyMinutes) {
            setRecommendation({
                type: 'warning',
                msg: `Too tight! Estimated wait is ${estReadyMinutes} mins (Queue: ${queueLoad}m + Prep: ${totalPrepTime}m). Choose a later time or faster items.`
            });
        } else {
            setRecommendation({
                type: 'success',
                msg: `Visible! Your order should be ready in ~${estReadyMinutes} mins.`
            });
        }
    };

    const placeOrder = async () => {
        if (recommendation?.type === 'warning') {
            if (!window.confirm("Time is tight. Order anyway?")) return;
        }

        try {
            await api.post('/orders', {
                items: cart.map(i => i.name),
                pickupTime,
                totalTime: totalPrepTime
            });
            setStatus('placed');
            setCart([]);
            setPickupTime('');
            setRecommendation(null);
            fetchOrders(); // update queue
        } catch (err) {
            alert('Order failed');
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* MENU */}
            <div className="lg:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ShoppingBag size={20} /> Menu
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {MENU_ITEMS.map(item => (
                        <div key={item.id} className="p-4 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-gray-800">{item.name}</h4>
                                <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                                    <Clock size={12} /> {item.time} mins prep
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-gray-900">₹{item.price}</span>
                                <button
                                    onClick={() => addToCart(item)}
                                    className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200"
                                >
                                    + Add
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CART & LOGIC */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 h-fit">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Your Tray</h3>
                <div className="space-y-2 mb-4">
                    {cart.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                            <span>{item.name}</span>
                            <button onClick={() => removeFromCart(idx)} className="text-red-500">x</button>
                        </div>
                    ))}
                    {cart.length === 0 && <p className="text-gray-400 text-sm">Tray is empty</p>}
                </div>

                <div className="my-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Avg. Queue Load</span>
                        <span className="text-sm font-bold text-purple-600">{queueLoad} mins</span>
                    </div>
                    <div className="flex justify-between mb-4">
                        <span className="text-sm text-gray-600">Your Prep Time</span>
                        <span className="text-sm font-bold text-gray-800">{totalPrepTime} mins</span>
                    </div>

                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Pickup Time</label>
                    <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full p-2 border rounded-lg mb-3"
                    />

                    <button
                        onClick={checkFeasibility}
                        disabled={cart.length === 0 || !pickupTime}
                        className="w-full py-2 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 mb-3"
                    >
                        Check Feasibility
                    </button>

                    {recommendation && (
                        <div className={`p-3 rounded-lg text-sm mb-3 ${recommendation.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            <div className="flex items-start gap-2">
                                {recommendation.type === 'warning' ? <AlertCircle size={16} className="mt-0.5" /> : <CheckCircle size={16} className="mt-0.5" />}
                                {recommendation.msg}
                            </div>
                        </div>
                    )}

                    <button
                        onClick={placeOrder}
                        disabled={!recommendation}
                        className="w-full py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 shadow-lg shadow-orange-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Confirm Order
                    </button>

                    {status === 'placed' && <p className="mt-2 text-center text-green-600 text-sm font-bold">Order Placed Successfully!</p>}
                </div>
            </div>
        </div>
    );
};

export default CanteenOrder;
