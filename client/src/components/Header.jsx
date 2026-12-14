import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Sun, Moon, LogOut, Menu, X } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches));
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const isDarkMode = isDark;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return next;
    });
  };

  const navClass = (path) =>
    location.pathname === path
      ? "text-blue-600 dark:text-blue-400 font-semibold"
      : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400";

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Edu Nav
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {user && (
              <nav className="hidden md:flex items-center gap-6 mr-2">
                <Link to="/dashboard" className={navClass('/dashboard')}>Dashboard</Link>
                <Link to="/quiz" className={navClass('/quiz')}>Quiz</Link>
                <Link to="/predictor" className={navClass('/predictor')}>Predictor</Link>
                <Link to="/mentor" className={navClass('/mentor')}>AI Mentor</Link>
                <Link to="/scholarships" className={navClass('/scholarships')}>Scholarships</Link>
                <Link to="/government-exams" className={navClass('/government-exams')}>Govt Exams</Link>
              </nav>
            )}

            <Link to="/mentor" className="text-blue-600 font-semibold text-sm">AI Mentor</Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="hidden md:block p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
                <button
                  className="md:hidden p-2 text-slate-600 dark:text-slate-300"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </>
            ) : (
              location.pathname !== '/signin' && (
                <Link
                  to="/signin"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-bold text-sm transition-colors shadow-lg shadow-blue-600/20"
                >
                  Sign In
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {isMenuOpen && user && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 p-4 shadow-lg">
          <nav className="flex flex-col gap-4">
            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className={navClass('/dashboard')}>Dashboard</Link>
            <Link to="/quiz" onClick={() => setIsMenuOpen(false)} className={navClass('/quiz')}>Quiz</Link>
            <Link to="/predictor" onClick={() => setIsMenuOpen(false)} className={navClass('/predictor')}>Predictor</Link>
            <Link to="/scholarships" onClick={() => setIsMenuOpen(false)} className={navClass('/scholarships')}>Scholarships</Link>
            <Link to="/government-exams" onClick={() => setIsMenuOpen(false)} className={navClass('/government-exams')}>Govt Exams</Link>
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />} Theme
              </button>
              <button
                onClick={() => { logout(); navigate('/'); setIsMenuOpen(false); }}
                className="flex items-center gap-2 text-red-600 font-medium"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
