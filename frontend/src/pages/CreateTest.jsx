import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { toast } from 'react-hot-toast';
import { Trash2, PlusCircle, Save } from 'lucide-react';

const CreateTest = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([
        { title: '', description: '', testCases: [{ input: '', output: '', isHidden: false }] }
    ]);
    const navigate = useNavigate();

    const addQuestion = () => {
        setQuestions([...questions, { title: '', description: '', testCases: [{ input: '', output: '', isHidden: false }] }]);
    };

    const removeQuestion = (index) => {
        setQuestions(questions.filter((_, i) => i !== index));
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const addTestCase = (qIndex) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].testCases.push({ input: '', output: '', isHidden: false });
        setQuestions(newQuestions);
    };

    const updateTestCase = (qIndex, tcIndex, field, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].testCases[tcIndex][field] = value;
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/tests', { title, description, questions });
            toast.success('Test created successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error('Failed to create test');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h2 className="text-4xl font-bold">New Coding Test</h2>
                    <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-white">Cancel</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    {/* Test Metadata */}
                    <section className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Test Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Elite Coding Challenge 2025"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                                placeholder="Briefly describe the purpose of this test..."
                                required
                            />
                        </div>
                    </section>

                    {/* Questions */}
                    <section className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-2xl font-semibold">Questions</h3>
                            <button
                                type="button"
                                onClick={addQuestion}
                                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium"
                            >
                                <PlusCircle size={20} /> Add Question
                            </button>
                        </div>

                        {questions.map((q, qIndex) => (
                            <div key={qIndex} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl relative animate-in fade-in slide-in-from-bottom-4">
                                <button
                                    type="button"
                                    onClick={() => removeQuestion(qIndex)}
                                    className="absolute top-6 right-6 text-slate-500 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={24} />
                                </button>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Problem Title</label>
                                        <input
                                            type="text"
                                            value={q.title}
                                            onChange={(e) => updateQuestion(qIndex, 'title', e.target.value)}
                                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="e.g. Reverse a String"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Problem Description (Markdown supported)</label>
                                        <textarea
                                            value={q.description}
                                            onChange={(e) => updateQuestion(qIndex, 'description', e.target.value)}
                                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none min-h-[150px] font-mono"
                                            placeholder="Describe the logic, constraints, and requirements..."
                                            required
                                        />
                                    </div>

                                    {/* Test Cases */}
                                    <div className="mt-8 space-y-4">
                                        <div className="flex justify-between items-center">
                                            <h4 className="text-lg font-medium text-slate-300">Test Cases</h4>
                                            <button
                                                type="button"
                                                onClick={() => addTestCase(qIndex)}
                                                className="text-xs text-blue-400 hover:text-blue-300 uppercase tracking-wider font-bold"
                                            >
                                                + Add Case
                                            </button>
                                        </div>
                                        {q.testCases.map((tc, tcIndex) => (
                                            <div key={tcIndex} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start p-4 bg-slate-900/50 rounded-2xl border border-slate-700">
                                                <div>
                                                    <label className="text-xs text-slate-500 mb-1 block uppercase">Input</label>
                                                    <textarea
                                                        value={tc.input}
                                                        onChange={(e) => updateTestCase(qIndex, tcIndex, 'input', e.target.value)}
                                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm outline-none"
                                                        placeholder="Input..."
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-xs text-slate-500 mb-1 block uppercase">Expected Output</label>
                                                    <textarea
                                                        value={tc.output}
                                                        onChange={(e) => updateTestCase(qIndex, tcIndex, 'output', e.target.value)}
                                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm outline-none"
                                                        placeholder="Output..."
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>

                    <div className="pt-8 pb-20">
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 transition-all active:scale-95"
                        >
                            <Save size={24} /> Finalize & Create Test
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTest;
