import { User, BadgeCheck, MessageCircle } from 'lucide-react';

const SkillCard = ({ user, isMatch, onRequestSwap }) => {
    return (
        <div className={`bg-slate-800 rounded-lg p-6 border ${isMatch ? 'border-indigo-500 shadow-indigo-500/20 shadow-lg' : 'border-slate-700'} transition-all hover:bg-slate-750`}>
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-slate-700 p-3 rounded-full">
                        <User className="w-6 h-6 text-slate-300" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white text-lg flex items-center gap-2">
                            {user.name}
                            {isMatch && <BadgeCheck className="w-4 h-4 text-indigo-400" />}
                        </h3>
                        <p className="text-slate-400 text-sm">{user.bio || 'No bio provided'}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Can Teach</p>
                    <div className="flex flex-wrap gap-2">
                        {user.skillsHave.map((skill, idx) => (
                            <span key={idx} className="bg-emerald-900/30 text-emerald-400 px-2 py-1 rounded text-xs border border-emerald-900/50">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Wants to Learn</p>
                    <div className="flex flex-wrap gap-2">
                        {user.skillsWant.map((skill, idx) => (
                            <span key={idx} className="bg-indigo-900/30 text-indigo-400 px-2 py-1 rounded text-xs border border-indigo-900/50">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <button
                onClick={() => onRequestSwap(user._id)}
                className="w-full mt-6 bg-slate-700 hover:bg-indigo-600 text-white py-2 rounded-md transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
                <MessageCircle className="w-4 h-4" />
                Request Swap
            </button>
        </div>
    );
};

export default SkillCard;
