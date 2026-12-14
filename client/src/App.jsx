import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import Predictor from './pages/Predictor';
import Scholarships from './pages/Scholarships';
import Resources from './pages/Resources';
import GovernmentExams from './pages/GovernmentExams';
import SignIn from './pages/SignIn';
import Mentor from './pages/Mentor';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/predictor" element={<Predictor />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/government-exams" element={<GovernmentExams />} />
        <Route path="/mentor" element={<Mentor />} />
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </div>
  );
}

export default App;
