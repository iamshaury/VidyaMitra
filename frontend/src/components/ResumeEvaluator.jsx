import React, { useState } from 'react';
import api from '../services/api';
import { Upload, FileCheck, AlertCircle, Loader2 } from 'lucide-react';

const ResumeEvaluator = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file first.");
            return;
        }

        setLoading(true);
        setError(null);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await api.post('/resume/evaluate', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || "Failed to evaluate resume.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Upload className="mr-2 text-blue-600" size={24} />
                AI Resume Intelligence
            </h2>

            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center mb-8 hover:border-blue-400 transition-colors">
                <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload"
                    accept=".pdf,.docx,.txt"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                    <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600 font-medium">{file ? file.name : "Click to upload or drag and drop"}</p>
                    <p className="text-gray-400 text-sm mt-1">PDF, DOCX, or TXT (Max 5MB)</p>
                </label>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center">
                    <AlertCircle className="mr-2" size={20} />
                    {error}
                </div>
            )}

            <button
                onClick={handleUpload}
                disabled={loading || !file}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
                {loading ? (
                    <>
                        <Loader2 className="mr-2 animate-spin" size={20} />
                        Analyzing with AI...
                    </>
                ) : (
                    "Start AI Evaluation"
                )}
            </button>

            {result && (
                <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
                        <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center">
                            <FileCheck className="mr-2" size={20} />
                            Evaluation Summary
                        </h3>
                        <div className="flex items-center space-x-4">
                            <span className="text-4xl font-black text-blue-600">{result.match_percentage}%</span>
                            <p className="text-blue-800">{result.feedback}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-4">Current Skills Identified</h4>
                            <div className="flex flex-wrap gap-2">
                                {result.current_skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 mb-4">Key Skill Gaps</h4>
                            <div className="flex flex-wrap gap-2">
                                {result.skill_gaps.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResumeEvaluator;
