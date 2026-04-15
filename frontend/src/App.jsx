import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ConfigureAnalysis from './components/ConfigureAnalysis';
import BatchRanking from './pages/BatchRanking';
import Settings from './pages/Settings';
import EvaluationResults from './pages/EvaluationResults';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-baseBg text-textBright font-sans selection:bg-primaryBlue selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<ConfigureAnalysis />} />
          <Route path="/evaluate" element={<EvaluationResults />} />
          <Route path="/batch-ranking" element={<BatchRanking />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
