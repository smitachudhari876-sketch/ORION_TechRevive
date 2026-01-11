import React, { useState } from 'react';
import { X, User, Lock, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const LoginModal = ({ isOpen, onClose, role }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { login, signUp } = useApp();

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            let loginEmail = email;
            if (!email.includes('@')) {
                loginEmail = `${email}@orion.edu`;
            }

            if (isSignUp) {
                await signUp(loginEmail, password, role, name || email);
            } else {
                await login(loginEmail, password);
            }
            onClose();
        } catch (err) {
            console.error("Auth action failed", err);
            setError(err.message || "Authentication failed. Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-900/5 transition-all">

                <div className={`relative h-32 px-6 py-8 ${role === 'student' ? 'bg-gradient-to-r from-indigo-500 to-blue-500' :
                    role === 'authority' ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                        'bg-gradient-to-r from-orange-500 to-amber-500'
                    }`}>
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 rounded-full bg-white/20 p-1 text-white hover:bg-white/40 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                    <h2 className="text-3xl font-bold text-white tracking-tight capitalize">{isSignUp ? 'Create' : role} {isSignUp ? 'Account' : 'Login'}</h2>
                    <p className="mt-2 text-indigo-100/90 font-medium">
                        {isSignUp ? `Join the ORION ${role} portal` : 'Welcome back to E-SIGN+'}
                    </p>

                    <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
                </div>

                <div className="px-8 py-8">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-500 border border-red-100">
                                {error}
                            </div>
                        )}

                        {isSignUp && (
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input
                                        type="text"
                                        required
                                        className="glass-input w-full rounded-xl py-3 pl-10 pr-4 text-gray-800"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Email or Campus ID</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    required
                                    className="glass-input w-full rounded-xl py-3 pl-10 pr-4 text-gray-800"
                                    placeholder="2024001 or email@orion.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="password"
                                    required
                                    className="glass-input w-full rounded-xl py-3 pl-10 pr-4 text-gray-800"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-3 mt-4 rounded-xl text-white font-bold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex justify-center items-center gap-2
                                ${role === 'student' ? 'bg-indigo-600 hover:bg-indigo-700' :
                                    role === 'authority' ? 'bg-emerald-600 hover:bg-emerald-700' :
                                        'bg-orange-600 hover:bg-orange-700'
                                }
                            `}
                        >
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (isSignUp ? "Sign Up" : "Sign In")}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-sm text-indigo-600 font-medium hover:underline"
                        >
                            {isSignUp ? "Already have an account? Sign In" : "Need an account? Create one"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
