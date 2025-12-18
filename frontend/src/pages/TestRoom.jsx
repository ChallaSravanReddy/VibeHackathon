import { useState, useEffect, useContext } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import API from '../services/api';
import AuthContext from '../context/AuthContext';
import { Play, Send, CheckCircle, XCircle, Clock, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

const TestRoom = () => {
    const { state } = useLocation();
    const { roomId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    // Fallback if state is missing (e.g. reload) - normally fetch from API
    const [test, setTest] = useState(state?.test || null);
    const [activeQuestion, setActiveQuestion] = useState(0);
    const [code, setCode] = useState('# write your code here\nprint("Hello World")');
    const [language, setLanguage] = useState('python');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [customInput, setCustomInput] = useState('');
    const [results, setResults] = useState(null);

    useEffect(() => {
        if (!test) {
            // Fetch test if not in state
            toast.error("Invalid session. Join from dashboard.");
            navigate('/dashboard');
        }
    }, [test]);

    const handleRun = async () => {
        setIsRunning(true);
        setOutput('Executing code...');
        try {
            const { data } = await API.post('/execute/run', {
                language,
                code,
                input: customInput
            });
            setOutput(data.output || data.error || 'No output');
        } catch (error) {
            setOutput('Execution failed: ' + (error.response?.data?.message || error.message));
        } finally {
            setIsRunning(false);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const { data } = await API.post('/execute/submit', {
                testId: test._id,
                questionId: test.questions[activeQuestion]._id,
                code,
                language
            });
            setResults(data);
            if (data.status === 'Accepted') {
                toast.success('Successfully passed all test cases!');
            } else {
                toast.error(`Solution: ${data.status}`);
            }
        } catch (error) {
            toast.error('Submission failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!test) return null;

    const currentQ = test.questions[activeQuestion];

    return (
        <div className="h-screen bg-slate-950 flex flex-col text-white overflow-hidden">
            {/* Header */}
            <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-4">
                    <span className="bg-blue-600 px-3 py-1 rounded-md font-bold text-xs uppercase tracking-tighter">Live Test</span>
                    <h1 className="font-bold text-lg truncate max-w-md">{test.title}</h1>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-slate-400">
                        <Clock size={16} />
                        <span className="font-mono text-sm">Ends at: {new Date(state?.room?.endDateTime || Date.now() + 3600000).toLocaleTimeString()}</span>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-sm font-medium text-slate-400 hover:text-white"
                    >
                        Quit
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex overflow-hidden">
                {/* Left Panel: Question */}
                <div className="w-1/3 border-r border-slate-800 flex flex-col overflow-hidden bg-slate-900/30">
                    <div className="p-6 border-b border-slate-800 flex justify-between items-center shrink-0">
                        <span className="text-slate-400 font-medium text-sm">Question {activeQuestion + 1} of {test.questions.length}</span>
                        <div className="flex gap-1">
                            {test.questions.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveQuestion(i)}
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${activeQuestion === i ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-800 text-slate-500 hover:bg-slate-700'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        <h2 className="text-2xl font-bold text-white">{currentQ.title}</h2>
                        <div className="prose prose-invert prose-blue max-w-none text-slate-300 whitespace-pre-wrap">
                            {currentQ.description}
                        </div>

                        {currentQ.sampleInput && (
                            <div className="space-y-4 pt-4 border-t border-slate-800">
                                <div>
                                    <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Sample Input</h4>
                                    <pre className="bg-black/50 p-4 rounded-xl border border-slate-800 font-mono text-sm">{currentQ.sampleInput}</pre>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Sample Output</h4>
                                    <pre className="bg-black/50 p-4 rounded-xl border border-slate-800 font-mono text-sm">{currentQ.sampleOutput}</pre>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Panel: Editor & Output */}
                <div className="flex-1 flex flex-col bg-slate-950">
                    <div className="h-14 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 bg-slate-900/50">
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="bg-slate-800 border-none rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="python">Python 3</option>
                            <option value="javascript">JavaScript (Node.js)</option>
                        </select>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleRun}
                                disabled={isRunning}
                                className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors text-sm font-semibold"
                            >
                                <Play size={16} /> Run Code
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-colors text-sm font-bold shadow-lg shadow-blue-500/20"
                            >
                                <Send size={16} /> Submit Solution
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 relative">
                        <Editor
                            height="100%"
                            theme="vs-dark"
                            defaultLanguage="python"
                            language={language}
                            value={code}
                            onChange={(value) => setCode(value)}
                            options={{
                                fontSize: 16,
                                minimap: { enabled: false },
                                scrollBeyondLastLine: false,
                                automaticLayout: true,
                                padding: { top: 20 }
                            }}
                        />
                    </div>

                    {/* Console/Output Area */}
                    <div className="h-48 border-t border-slate-800 bg-slate-900 flex flex-col shrink-0">
                        <div className="h-10 border-b border-slate-800 flex items-center px-4 gap-4 bg-slate-800/20">
                            <h4 className="text-xs font-bold uppercase text-slate-500">Output Console</h4>
                            {results && (
                                <div className="flex items-center gap-2 text-xs">
                                    <span className="text-slate-500">|</span>
                                    <span className={results.status === 'Accepted' ? 'text-emerald-400' : 'text-red-400'}>
                                        {results.status} ({results.passedTestCases}/{results.totalTestCases} Cases)
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="flex-1 overflow-auto p-4 font-mono text-sm text-slate-300">
                            <pre className="whitespace-pre-wrap">{output}</pre>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TestRoom;
