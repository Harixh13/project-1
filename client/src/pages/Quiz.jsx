import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChevronRight } from 'lucide-react';
import axios from 'axios';

const questions = [
  { id: "completed12th", text: "Have you completed your 12th?", options: ["Yes", "No"] },
  { id: "tnea", text: "Interested in Engineering (TNEA Counselling)?", options: ["Yes", "No"] },
  { id: "tnpsc", text: "Aiming for TN State Govt (TNPSC/TET)?", options: ["Yes", "No"] },
  { id: "central", text: "Aiming for Central Govt (UPSC/SSC)?", options: ["Yes", "No"] }
];

export default function Quiz() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleSelect = (val) => {
    const isYes = val === "Yes";
    const currentQId = questions[currentIdx].id;
    const updated = { ...answers, [currentQId]: isYes };
    setAnswers(updated);

    if (currentIdx < questions.length - 1) {
      setTimeout(() => setCurrentIdx(currentIdx + 1), 200);
    } else {
      finishQuiz(updated);
    }
  };

  const finishQuiz = async (finalAnswers) => {
    localStorage.setItem('userInterests', JSON.stringify(finalAnswers));
    if (user && user.email) {
      try {
        await axios.post('/api/user/interests', { email: user.email, interests: finalAnswers });
      } catch (err) {
        console.error('Failed to sync interests', err);
      }
    }
    navigate('/dashboard');
  };

  const handleSkip = () => {
    localStorage.setItem('userInterests', JSON.stringify({ skipped: true }));
    navigate('/dashboard');
  };

  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1 bg-slate-100 dark:bg-slate-800 w-full">
          <div
            className="h-full bg-brand-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="flex justify-between items-center mb-6 mt-2">
          <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">
            Question {currentIdx + 1} of {questions.length}
          </span>
          <button
            onClick={handleSkip}
            className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-sm font-medium flex items-center gap-1 cursor-pointer"
          >
            Skip <ChevronRight size={14} />
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-8 text-slate-800 dark:text-white leading-tight">
          {questions[currentIdx].text}
        </h2>

        <div className="space-y-4">
          {questions[currentIdx].options.map((option) => (
            <label
              key={option}
              onClick={() => handleSelect(option)}
              className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all group ${
                answers[questions[currentIdx].id] === (option === "Yes")
                  ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 shadow-sm"
                  : "border-slate-100 dark:border-slate-700 hover:border-brand-200 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <input
                type="radio"
                name={`q-${currentIdx}`}
                value={option}
                checked={answers[questions[currentIdx].id] === (option === "Yes")}
                onChange={() => handleSelect(option)}
                className="w-5 h-5 text-brand-600 border-slate-300 focus:ring-brand-500 cursor-pointer"
              />
              <span
                className={`ml-3 font-semibold text-lg ${
                  answers[questions[currentIdx].id] === (option === "Yes")
                    ? "text-brand-700 dark:text-brand-400"
                    : "text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white"
                }`}
              >
                {option}
              </span>
            </label>
          ))}
        </div>
      </div>
      <p className="mt-8 text-slate-400 dark:text-slate-500 text-sm">
        Edu Nav â€¢ Career Personalization
      </p>
    </div>
  );
}
