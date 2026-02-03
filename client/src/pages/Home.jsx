import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Users, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)]">
            {/* Hero Section */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                    Exchange Skills.<br />Grow Together.
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl mb-10">
                    The peer-to-peer platform where you teach what you know and learn what you love.
                    Connect with developers, designers, and creators worldwide.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    {user ? (
                        <Link to="/marketplace" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                            Browse Marketplace <ArrowRight className="w-5 h-5" />
                        </Link>
                    ) : (
                        <>
                            <Link to="/register" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                                Get Started <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/login" className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all">
                                Sign In
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20 px-4 max-w-7xl mx-auto w-full">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <div className="w-12 h-12 bg-indigo-900/50 rounded-lg flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-indigo-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Smart Matching</h3>
                        <p className="text-slate-400">Our algorithm connects you with people who have the exact skills you're looking for.</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <div className="w-12 h-12 bg-emerald-900/50 rounded-lg flex items-center justify-center mb-4">
                            <Users className="w-6 h-6 text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Community Driven</h3>
                        <p className="text-slate-400">Join a vibrant community of lifelong learners committed to mutual growth.</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <div className="w-12 h-12 bg-cyan-900/50 rounded-lg flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6 text-cyan-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Verified Profiles</h3>
                        <p className="text-slate-400">Connect with confidence through detailed profiles and transparent skill listings.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
