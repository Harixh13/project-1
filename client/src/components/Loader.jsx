import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(prev + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="relative mb-8 animate-bounce-slight">
        <div className="bg-blue-600 p-6 rounded-3xl shadow-2xl shadow-blue-600/30 transform transition-transform hover:scale-105 duration-300">
          <BookOpen className="w-16 h-16 text-white animate-pulse" strokeWidth={1.5} />
        </div>
      </div>

      <div className="text-center space-y-2 mb-12">
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
          Edu Nav
        </h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide text-sm uppercase">
          Your Future, Guided.
        </p>
      </div>

      <div className="w-64 md:w-80 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
        <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/30 animate-shimmer"></div>
      </div>
    </div>
  );
}
