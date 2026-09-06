import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calculator,
  Stethoscope,
  TrendingUp,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers
} from 'lucide-react';
import EngineeringPredictor from '../components/predictor/EngineeringPredictor';
import NeetPredictor from '../components/predictor/NeetPredictor';

export default function Predictor() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read active tab from URL query param ('engineering' | 'neet' | null)
  const tabParam = searchParams.get('tab');
  const activeTab = tabParam === 'engineering' || tabParam === 'neet' ? tabParam : null;

  const handleSelectTab = (tab) => {
    if (tab) {
      setSearchParams({ tab });
    } else {
      setSearchParams({});
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 pb-24 transition-colors duration-200">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation Breadcrumb / Back Link */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeTab ? (
              <button
                onClick={() => handleSelectTab(null)}
                className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft size={18} /> All Predictors
              </button>
            ) : (
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft size={18} /> Back to Dashboard
              </button>
            )}
          </div>

          {/* Quick Tab Switcher when inside a predictor */}
          {activeTab && (
            <div className="flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-2xl border border-slate-300/50 dark:border-slate-700 text-xs font-bold">
              <button
                onClick={() => handleSelectTab('engineering')}
                className={`px-3 sm:px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'engineering'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Calculator size={14} />
                <span className="hidden sm:inline">Engineering Predictor</span>
                <span className="sm:hidden">Engineering</span>
              </button>

              <button
                onClick={() => handleSelectTab('neet')}
                className={`px-3 sm:px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'neet'
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Stethoscope size={14} />
                <span className="hidden sm:inline">NEET Predictor</span>
                <span className="sm:hidden">NEET</span>
              </button>
            </div>
          )}
        </div>

        {/* =========================================================================
            1. PREDICTOR LANDING SELECTION VIEW (Section 1 & 11 Requirement)
           ========================================================================= */}
        {!activeTab ? (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Hero Header */}
            <div className="text-center py-6 sm:py-8 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800">
                <Sparkles size={14} /> EduNav College Predictors
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                Predict Your Future
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                Explore colleges based on your entrance results, quota preferences, and historical cutoff benchmarks.
              </p>
            </div>

            {/* Side-by-Side Dual Predictor Cards (Section 1, 11 & 12 Requirement) */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Engineering Predictor Card */}
              <div
                onClick={() => handleSelectTab('engineering')}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                      <Calculator size={28} />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      Engineering Admissions
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Engineering Predictor
                  </h2>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5 mb-3">
                    JEE / TNEA / Engineering admissions
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    Calculate your aggregate cutoff and explore top engineering institutions based on official historical TNEA cutoffs and choices.
                  </p>

                  <div className="space-y-2 mb-6 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-500" />
                      <span>Normalized cutoff matching (out of 200)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-500" />
                      <span>Community & preferred engineering branch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-500" />
                      <span>PDF report export & live top college links</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                    Launch Engineering Predictor <ArrowRight size={16} />
                  </span>
                </div>
              </div>

              {/* NEET College Predictor Card (Section 1 Requirement) */}
              <div
                onClick={() => handleSelectTab('neet')}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-500 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-teal-100 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                      <Stethoscope size={28} />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                      Medical Admissions
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors flex items-center gap-2">
                    <span>🩺 NEET College Predictor</span>
                  </h2>
                  <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 mt-0.5 mb-3">
                    MBBS / BDS / Medical admissions
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    Check medical colleges you may be eligible for based on your NEET rank, category and counselling preferences.
                  </p>

                  <div className="space-y-2 mb-6 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-teal-500" />
                      <span>AIR & Score-based qualitative evaluation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-teal-500" />
                      <span>15% AIQ & 85% State Quota distinction</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-teal-500" />
                      <span>Categorized High, Moderate & Low chance tiers</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform">
                    Predict My Colleges →
                  </span>
                </div>
              </div>
            </div>

            {/* Feature Highlights Banner */}
            <div className="bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-teal-500/10 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-teal-950/30 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    Transparent, Data-Driven Guidance
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Predictions use official historical cutoffs as realistic references without misleading admission guarantees.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 whitespace-nowrap">
                Zero Fees • Free for Students
              </span>
            </div>
          </div>
        ) : activeTab === 'engineering' ? (
          /* =========================================================================
             2. ACTIVE ENGINEERING PREDICTOR (100% Preserved)
             ========================================================================= */
          <div className="animate-in fade-in duration-300">
            <EngineeringPredictor />
          </div>
        ) : (
          /* =========================================================================
             3. ACTIVE NEET COLLEGE PREDICTOR (New Feature)
             ========================================================================= */
          <div className="animate-in fade-in duration-300">
            <NeetPredictor />
          </div>
        )}
      </div>
    </div>
  );
}
