import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { Trophy, Medal, Timer, CheckCircle, ArrowLeft } from 'lucide-react';

const Leaderboard = () => {
    const { roomId } = useParams();
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchResults();
    }, [roomId]);

    const fetchResults = async () => {
        try {
            // we need an endpoint for this - let's assume one is added or results are fetched via participants
            const { data } = await API.get(`/rooms/${roomId}/results`);
            setSubmissions(data.sort((a, b) => b.score - a.score || a.executionTime - b.executionTime));
        } catch (error) {
            console.error('Error fetching results');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-5xl mx-auto">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 group"
                >
                    <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" /> Back to Dashboard
                </button>

                <div className="flex items-center gap-4 mb-12">
                    <div className="p-3 bg-yellow-500/20 rounded-2xl border border-yellow-500/50 text-yellow-500">
                        <Trophy size={32} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold italic tracking-tight">Leaderboard</h2>
                        <p className="text-slate-400 font-medium font-mono text-sm uppercase tracking-widest mt-1">Live Results for Room: {roomId}</p>
                    </div>
                </div>

                <div className="bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 border-b border-slate-700">
                            <tr>
                                <th className="px-8 py-5 text-slate-400 font-bold text-xs uppercase tracking-widest">Rank</th>
                                <th className="px-8 py-5 text-slate-400 font-bold text-xs uppercase tracking-widest">Participant</th>
                                <th className="px-8 py-5 text-slate-400 font-bold text-xs uppercase tracking-widest text-center">Score</th>
                                <th className="px-8 py-5 text-slate-400 font-bold text-xs uppercase tracking-widest text-center">Solved</th>
                                <th className="px-8 py-5 text-slate-400 font-bold text-xs uppercase tracking-widest text-right">Avg Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {submissions.map((sub, index) => (
                                <tr key={sub.id} className={`group hover:bg-slate-700/30 transition-colors ${index === 0 ? 'bg-yellow-500/5 text-yellow-50' : ''}`}>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            {index === 0 ? <Medal className="text-yellow-500" size={20} /> : index + 1}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-bold text-lg">{sub.userName}</td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="bg-slate-900 px-4 py-1 rounded-full text-blue-400 font-mono font-bold border border-blue-500/30">
                                            {sub.score}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold">
                                            <CheckCircle size={16} /> {sub.passedTestCases}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right font-mono text-slate-400">
                                        <div className="flex items-center justify-end gap-2">
                                            <Timer size={14} /> {sub.executionTime.toFixed(0)} ms
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {submissions.length === 0 && !loading && (
                        <div className="py-20 text-center text-slate-500 italic">
                            No submissions recorded yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
