import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Workspace from './components/Workspace';
import Overview from './pages/Overview';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import Predictor from './pages/Predictor';
import Scholarships from './pages/Scholarships';
import Resources from './pages/Resources';
import GovernmentExams from './pages/GovernmentExams';
import SignIn from './pages/SignIn';
import Mentor from './pages/Mentor';
import './workspace.css';

function App() {
  return (
    <Workspace>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Overview />} />
        <Route path="/exam-calendar" element={<Dashboard />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/predictor" element={<Predictor />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/government-exams" element={<GovernmentExams />} />
        <Route path="/mentor" element={<Mentor />} />
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </Workspace>
  );
}

export default App;
