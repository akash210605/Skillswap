import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Loader2, ArrowUpRight, ArrowDownLeft, Check, X, Clock, User } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [swaps, setSwaps] = useState({ sent: [], received: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSwaps();
    }, []);

    const fetchSwaps = async () => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get('http://localhost:5000/api/swaps', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSwaps(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(
                `http://localhost:5000/api/swaps/${id}`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchSwaps();
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="py-8 px-4 max-w-7xl mx-auto">
            {/* Profile Section */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8">
                <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-full">
                        <User className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                        <p className="text-slate-400 mb-4">{user.bio}</p>
                        <div className="flex flex-wrap gap-x-8 gap-y-4">
                            <div>
                                <span className="text-sm font-semibold text-slate-500 uppercase block mb-1">Has Skills</span>
                                <div className="flex gap-2">
                                    {user.skillsHave.map((s, i) => (
                                        <span key={i} className="text-emerald-400 bg-emerald-900/30 px-2 py-0.5 rounded text-sm">{s}</span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <span className="text-sm font-semibold text-slate-500 uppercase block mb-1">Wants Skills</span>
                                <div className="flex gap-2">
                                    {user.skillsWant.map((s, i) => (
                                        <span key={i} className="text-indigo-400 bg-indigo-900/30 px-2 py-0.5 rounded text-sm">{s}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Received Requests */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <ArrowDownLeft className="text-emerald-400" /> Received Requests
                    </h3>
                    <div className="space-y-4">
                        {swaps.received.length > 0 ? (
                            swaps.received.map(req => (
                                <div key={req._id} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-semibold text-white">{req.sender.name}</h4>
                                        <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${req.status === 'accepted' ? 'bg-emerald-900/30 text-emerald-400' :
                                                req.status === 'rejected' ? 'bg-red-900/30 text-red-400' :
                                                    'bg-amber-900/30 text-amber-400'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm mb-4">"{req.message}"</p>
                                    {req.status === 'pending' && (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleStatusUpdate(req._id, 'accepted')}
                                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded text-sm flex items-center justify-center gap-1"
                                            >
                                                <Check className="w-4 h-4" /> Accept
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(req._id, 'rejected')}
                                                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-1.5 rounded text-sm flex items-center justify-center gap-1"
                                            >
                                                <X className="w-4 h-4" /> Decline
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 italic">No received requests yet.</p>
                        )}
                    </div>
                </div>

                {/* Sent Requests */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <ArrowUpRight className="text-indigo-400" /> Sent Requests
                    </h3>
                    <div className="space-y-4">
                        {swaps.sent.length > 0 ? (
                            swaps.sent.map(req => (
                                <div key={req._id} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-semibold text-white">To: {req.receiver.name}</h4>
                                        <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${req.status === 'accepted' ? 'bg-emerald-900/30 text-emerald-400' :
                                                req.status === 'rejected' ? 'bg-red-900/30 text-red-400' :
                                                    'bg-amber-900/30 text-amber-400'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {new Date(req.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 italic">No sent requests yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
