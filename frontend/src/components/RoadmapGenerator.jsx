import React, { useState } from 'react';
import api from '../services/api';
import { Map, ChevronRight, CheckCircle2, Circle, Loader2 } from 'lucide-react';

const RoadmapGenerator = () => {
    const [goal, setGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const [roadmap, setRoadmap] = useState(null);

    const generate = async () => {
        if (!goal) return;
        setLoading(true);
        try {
            const resp = await api.post('/roadmap/generate', { goal });
            setRoadmap(resp.data.roadmap);
        } catch (err) {
            alert("Failed to generate roadmap");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                    <Map className="mr-2 text-purple-600" size={24} />
                    AI Career Roadmap Engine
                </h2>
                <p className="text-gray-600 mb-6">Describe your target role, and we'll build a personalized learning journey.</p>

                <div className="flex space-x-2">
                    <input
                        type="text"
                        placeholder="e.g. Machine Learning Engineer at a Top Tech Firm"
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                    />
                    <button
                        onClick={generate}
                        disabled={!goal || loading}
                        className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center"
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : "Generate"}
                    </button>
                </div>
            </div>

            {roadmap && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {roadmap.map((phase, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-6 relative overflow-hidden">
                            <div className="hidden md:flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold relative z-10">
                                    {idx + 1}
                                </div>
                                {idx !== roadmap.length - 1 && (
                                    <div className="w-0.5 h-full bg-purple-50 my-2"></div>
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{phase.phase}</h3>
                                        <span className="text-sm font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">{phase.timeline}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Key Topics</h4>
                                        <ul className="space-y-2">
                                            {phase.topics.map((topic, i) => (
                                                <li key={i} className="flex items-center text-gray-700 text-sm">
                                                    <CheckCircle2 className="text-green-500 mr-2" size={16} />
                                                    {topic}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Project Milestones</h4>
                                        <ul className="space-y-2">
                                            {phase.projects.map((proj, i) => (
                                                <li key={i} className="flex items-center text-gray-700 text-sm">
                                                    <Circle className="text-blue-500 mr-2" size={16} />
                                                    {proj}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                <ChevronRight size={120} className="text-purple-600" />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default RoadmapGenerator;
