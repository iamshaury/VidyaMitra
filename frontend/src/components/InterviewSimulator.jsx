import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { MessageSquare, Send, User, Bot, Loader2, Award } from 'lucide-react';

const InterviewSimulator = () => {
    const [role, setRole] = useState('');
    const [sessionId, setSessionId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [evaluation, setEvaluation] = useState(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const startSession = async () => {
        if (!role) return;
        setLoading(true);
        try {
            const resp = await api.post('/interview/session', { role });
            setSessionId(resp.data.session_id);
            setMessages([{ type: 'bot', text: `Hello! I'm your AI interviewer for the ${role} position. Let's start. Tell me a bit about your experience with ${role}.` }]);
        } catch (err) {
            alert("Failed to start session");
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async () => {
        if (!input || !sessionId || loading) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
        setLoading(true);

        try {
            const resp = await api.post('/interview/respond', {
                session_id: sessionId,
                user_input: userMsg
            });
            setMessages(prev => [...prev, { type: 'bot', text: resp.data.next_question }]);
            setEvaluation(resp.data.evaluation);
        } catch (err) {
            alert("Failed to get response");
        } finally {
            setLoading(false);
        }
    };

    if (!sessionId) {
        return (
            <div className="max-w-2xl mx-auto p-12 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
                <MessageSquare className="mx-auto text-blue-500 mb-6" size={64} />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Mock Interview Simulator</h2>
                <p className="text-gray-600 mb-8">Choose a role and start your AI-powered technical interview.</p>
                <div className="flex space-x-2">
                    <input
                        type="text"
                        placeholder="e.g. Senior Frontend Developer"
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    />
                    <button
                        onClick={startSession}
                        disabled={!role || loading}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Start
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-[600px]">
                <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                    <span className="font-bold text-gray-700">Interviewing for: {role}</span>
                    <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">Session Active</span>
                </div>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] flex ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                                <div className={`p-2 rounded-full ${msg.type === 'user' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                                    {msg.type === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>
                                <div className={`p-4 rounded-2xl ${msg.type === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex justify-start">
                            <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-none flex items-center space-x-2">
                                <Loader2 className="animate-spin text-gray-400" size={16} />
                                <span className="text-gray-400 text-sm">Thinking...</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex space-x-2">
                        <input
                            type="text"
                            placeholder="Type your response..."
                            className="flex-1 p-3 border border-gray-200 rounded-lg outline-none"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            disabled={loading}
                            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <Award className="mr-2 text-yellow-500" size={20} />
                        Real-time Feedback
                    </h3>
                    {evaluation ? (
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Technical Accuracy</p>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(evaluation.technical_accuracy || 0) * 10}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Tone & Confidence</p>
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold capitalize">
                                    {evaluation.confidence} | {evaluation.tone}
                                </span>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase mb-1">AI Suggestion</p>
                                <p className="text-sm text-gray-600">{evaluation.feedback}</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 italic">Respond to get real-time feedback on your performance.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InterviewSimulator;
