import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ResumeEvaluator from './components/ResumeEvaluator';
import InterviewSimulator from './components/InterviewSimulator';
import RoadmapGenerator from './components/RoadmapGenerator';

function App() {
  return (
    <Router>
      <div className="app-container min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/resume" element={<div className="p-8"><ResumeEvaluator /></div>} />
          <Route path="/interview" element={<div className="p-8"><InterviewSimulator /></div>} />
          <Route path="/roadmap" element={<div className="p-8"><RoadmapGenerator /></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
