import { useState, useEffect } from 'react';
import axios from 'axios';
import SkillCard from '../components/SkillCard';
import { useAuth } from '../context/AuthContext';
import { Search, Info, Loader2 } from 'lucide-react';

const Marketplace = () => {
    const [users, setUsers] = useState([]);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { user } = useAuth();
    const [requestStatus, setRequestStatus] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const [usersRes, matchesRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/users', config),
                    axios.get('http://localhost:5000/api/users/matches', config)
                ]);

                setUsers(usersRes.data);
                setMatches(matchesRes.data.map(u => u._id));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleRequestSwap = async (receiverId) => {
        try {
            const token = localStorage.getItem('token');
            await axios.post(
                'http://localhost:5000/api/swaps',
                { receiverId, message: "Let's swap skills!" },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setRequestStatus({ type: 'success', message: 'Request sent successfully!' });
            setTimeout(() => setRequestStatus(null), 3000);
        } catch (error) {
            setRequestStatus({ type: 'error', message: error.response?.data?.message || 'Failed to send request' });
            setTimeout(() => setRequestStatus(null), 3000);
        }
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.skillsHave.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="py-8 px-4 max-w-7xl mx-auto">
            <div className="mb-8 p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Marketplace</h1>
                        <p className="text-slate-400">Discover people to swap skills with.</p>
                    </div>
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search by name or skill..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                </div>

                {matches.length > 0 && (
                    <div className="bg-indigo-900/20 border border-indigo-900/50 p-4 rounded-lg flex items-start gap-3">
                        <Info className="w-5 h-5 text-indigo-400 mt-0.5" />
                        <div>
                            <p className="text-indigo-200 font-medium">Smart Matches Found!</p>
                            <p className="text-indigo-300/80 text-sm">We've highlighted users who have the skills you're looking for.</p>
                        </div>
                    </div>
                )}
            </div>

            {requestStatus && (
                <div className={`fixed bottom-8 right-8 px-6 py-4 rounded-lg shadow-lg text-white font-medium ${requestStatus.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
                    }`}>
                    {requestStatus.message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <SkillCard
                            key={user._id}
                            user={user}
                            isMatch={matches.includes(user._id)}
                            onRequestSwap={handleRequestSwap}
                        />
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center text-slate-500">
                        No users found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
