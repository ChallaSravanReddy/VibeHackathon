import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { toast } from 'react-hot-toast';
import { Shield, Key, Calendar, ArrowLeft } from 'lucide-react';

const CreateRoom = () => {
    const { testId } = useParams();
    const [password, setPassword] = useState('');
    const [roomDetails, setRoomDetails] = useState(null);
    const navigate = useNavigate();

    const handleCreateRoom = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/rooms', { testId, password });
            setRoomDetails(data);
            toast.success('Room activated!');
        } catch (error) {
            toast.error('Failed to create room');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-8">
            <div className="max-w-xl w-full">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 group"
                >
                    <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" /> Back to Dashboard
                </button>

                {!roomDetails ? (
                    <div className="bg-slate-800 p-10 rounded-3xl border border-slate-700 shadow-2xl">
                        <div className="mb-8">
                            <Shield size={48} className="text-blue-500 mb-4" />
                            <h2 className="text-3xl font-bold">Generate Room</h2>
                            <p className="text-slate-400">Set a password to secure this test session.</p>
                        </div>

                        <form onSubmit={handleCreateRoom} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Room Password</label>
                                <div className="relative">
                                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Set access password"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]"
                            >
                                Activate Live Room
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="bg-emerald-900/20 border border-emerald-500/50 p-10 rounded-3xl shadow-2xl text-center">
                        <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                            <Calendar size={40} className="text-white" />
                        </div>
                        <h2 className="text-3xl font-bold mb-2 text-emerald-400">Room is Live!</h2>
                        <p className="text-slate-400 mb-8 font-medium italic">Share these credentials with participants</p>

                        <div className="space-y-4 bg-slate-900/50 p-8 rounded-2xl border border-slate-700 mb-8">
                            <div>
                                <label className="text-xs text-slate-500 uppercase tracking-widest font-bold">Room ID</label>
                                <div className="text-3xl font-mono text-white mt-1 select-all">{roomDetails.roomId}</div>
                            </div>
                            <div className="pt-4 border-t border-slate-800">
                                <label className="text-xs text-slate-500 uppercase tracking-widest font-bold">Access Password</label>
                                <div className="text-xl font-mono text-emerald-400 mt-1">{password}</div>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/dashboard')}
                            className="text-slate-400 hover:text-white font-medium"
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateRoom;
