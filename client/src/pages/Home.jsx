import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      const timer = setTimeout(() => {
        const interests = localStorage.getItem('userInterests');
        navigate(interests ? '/dashboard' : '/quiz');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">Setting up your profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <div className="text-center mb-10 space-y-4">
        <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Edu Nav
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
          Your personalized career guidance companion.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100 dark:border-slate-800">
        <div className="bg-green-50 dark:bg-green-900/30 border border-green-100 dark:border-green-800 rounded-xl p-4 mb-8 flex items-center justify-center gap-2 text-green-700 dark:text-green-400 font-semibold text-sm">
          <ShieldCheck className="w-5 h-5" />
          <span>No personal data stored. Safe & Private.</span>
        </div>

        <Link
          to="/signin"
          className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all hover:bg-slate-50 dark:hover:bg-slate-700 group no-underline"
        >
          <div className="w-6 h-6 bg-red-500 rounded-full text-white flex items-center justify-center text-xs font-bold">
            G
          </div>
          <span className="text-lg">Get Started</span>
        </Link>
      </div>
    </div>
  );
}
