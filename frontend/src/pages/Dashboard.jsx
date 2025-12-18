import { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/AuthContext';
import API from '../services/api';
import { Plus, Users, Code, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [tests, setTests] = useState([]);
    const [roomCode, setRoomCode] = useState('');
    const [roomPassword, setRoomPassword] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role === 'creator') {
            fetchMyTests();
        }
    }, [user]);

    const fetchMyTests = async () => {
        try {
            const { data } = await API.get('/tests/my-tests');
            setTests(data);
        } catch (error) {
            console.error('Error fetching tests');
        }
    };

    const handleJoinRoom = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/rooms/join', { roomId: roomCode, password: roomPassword });
            navigate(`/room/${data.room.roomId}`, { state: { test: data.test, room: data.room } });
        } catch (error) {
            // AuthContext handles toast or we can add here
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white font-inter">
            {/* Navbar */}
            <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    VibeCode
                </h1>
                <div className="flex items-center gap-4">
                    <div className="text-sm text-slate-400 mr-4">
                        Hello, <span className="text-white font-medium">{user?.name}</span> ({user?.role})
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-8">
                {user?.role === 'creator' ? (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-3xl font-bold">Creator Dashboard</h2>
                            <button
                                onClick={() => navigate('/create-test')}
                                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
                            >
                                <Plus size={20} /> Create New Test
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tests.length > 0 ? tests.map((test) => (
                                <div key={test._id} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl hover:border-slate-500 transition-colors group">
                                    <h3 className="text-xl font-bold mb-2">{test.title}</h3>
                                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{test.description}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-mono bg-slate-700 px-2 py-1 rounded text-slate-300">
                                            {test.questions.length} Questions
                                        </span>
                                        <button
                                            onClick={() => navigate(`/create-room/${test._id}`)}
                                            className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                                        >
                                            Generate Room &rarr;
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                <div className="col-span-full py-20 text-center bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-700 text-slate-500">
                                    No tests created yet. Start by creating one!
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="max-w-2xl mx-auto py-20 text-center">
                        <h2 className="text-4xl font-bold mb-4">Join a Coding Test</h2>
                        <p className="text-slate-400 mb-12">Enter the Room ID and Password provided by your instructor.</p>

                        <form onSubmit={handleJoinRoom} className="space-y-4 bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                            <div className="text-left">
                                <label className="block text-sm font-medium text-slate-400 mb-2">Room ID</label>
                                <input
                                    type="text"
                                    value={roomCode}
                                    onChange={(e) => setRoomCode(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. ad12bc34"
                                    required
                                />
                            </div>
                            <div className="text-left">
                                <label className="block text-sm font-medium text-slate-400 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={roomPassword}
                                    onChange={(e) => setRoomPassword(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 py-4 rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] mt-4"
                            >
                                Join Room
                            </button>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
