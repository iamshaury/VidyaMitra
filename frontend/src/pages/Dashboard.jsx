import React from 'react';
import { Link } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import {
    FileText,
    MessageSquare,
    Map as MapIcon,
    TrendingUp,
    Award,
    Users
} from 'lucide-react';

const skillGapData = [
    { name: 'Python', current: 80, required: 90 },
    { name: 'FastAPI', current: 60, required: 85 },
    { name: 'React', current: 70, required: 85 },
    { name: 'ML/AI', current: 40, required: 80 },
    { name: 'Cloud', current: 30, required: 70 },
];

const stats = [
    { label: 'Resume Score', value: '78/100', icon: FileText, color: 'text-blue-600' },
    { label: 'Interview Readiness', value: 'High', icon: MessageSquare, color: 'text-green-600' },
    { label: 'Roadmap Progress', value: '45%', icon: MapIcon, color: 'text-purple-600' },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">VidyaMitra Dashboard</h1>
                <p className="text-gray-600">Empowering your career with AI intelligence.</p>
            </header>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                        <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Skill Gap Analysis */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center">
                            <TrendingUp className="mr-2 text-blue-600" size={20} />
                            Skill Gap Analysis
                        </h2>
                        <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-700 rounded-full">Industry Standard: Senior SE</span>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={skillGapData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="current" name="Your Level" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="required" name="Required Level" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Future Market Trends or Career Roadmap Progress */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <Award className="mr-2 text-purple-600" size={20} />
                        Top Skill Matches
                    </h2>
                    <div className="space-y-6">
                        {skillGapData.slice(0, 3).map((skill, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                                    <span className="text-sm font-bold text-blue-600">{Math.round((skill.current / skill.required) * 100)}% Match</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5">
                                    <div
                                        className="bg-blue-600 h-2.5 rounded-full"
                                        style={{ width: `${(skill.current / skill.required) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                        <div className="pt-4 mt-4 border-t border-gray-100">
                            <button className="w-full py-3 px-4 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                                Generate Full Roadmap
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Link to="/resume" className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all group">
                    <FileText className="text-blue-500 mb-3 group-hover:scale-110 transition-transform" size={32} />
                    <span className="font-semibold text-gray-900">Upload Resume</span>
                </Link>
                <Link to="/interview" className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-green-200 transition-all group">
                    <MessageSquare className="text-green-500 mb-3 group-hover:scale-110 transition-transform" size={32} />
                    <span className="font-semibold text-gray-900">Start Interview</span>
                </Link>
                <Link to="/roadmap" className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-purple-200 transition-all group">
                    <MapIcon className="text-purple-500 mb-3 group-hover:scale-110 transition-transform" size={32} />
                    <span className="font-semibold text-gray-900">View Roadmap</span>
                </Link>
                <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-orange-200 transition-all group cursor-not-allowed grayscale">
                    <Users className="text-orange-500 mb-3" size={32} />
                    <span className="font-semibold text-gray-900">Community (Coming Soon)</span>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
