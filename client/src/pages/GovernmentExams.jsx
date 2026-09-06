import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Search, Globe, X, ExternalLink, Calendar,
  ChevronDown, AlertCircle, CheckCircle2, Building, Clock,
  BookOpen, Users, FileText, Info, Sparkles, Filter, Check,
  ChevronRight, Award, Shield, Briefcase, MapPin, Zap
} from 'lucide-react';
import {
  governmentExams,
  previousCycles,
  examCategories,
  tamilNaduBoards,
  centralBoards,
  qualificationFilters,
  levelFilters,
  statusFilters,
  sortOptions,
  computeExamStatus,
} from '../data/governmentExams';

// ─── Status Badge Component ──────────────────────────────────────────────────
function StatusBadge({ statusMeta, isTamil }) {
  if (!statusMeta) return null;

  const colorClasses = {
    amber:   'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60',
    emerald: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/60',
    blue:    'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-700/60',
    purple:  'bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 border border-purple-300 dark:border-purple-700/60',
    slate:   'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700',
  };

  const style = colorClasses[statusMeta.color] || colorClasses.slate;
  const isUrgent = statusMeta.code === 'CLOSING_SOON';

  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold tracking-wide px-2.5 py-0.5 rounded-full ${style} ${isUrgent ? 'animate-pulse' : ''}`}>
      {isUrgent && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />}
      {isTamil ? (statusMeta.badgeTextTa || statusMeta.labelTa) : (statusMeta.badgeText || statusMeta.label)}
    </span>
  );
}

// ─── Compact Exam Card ──────────────────────────────────────────────────────
function ExamCard({ exam, onViewDetails, isTamil }) {
  const statusMeta = computeExamStatus(exam);
  const isClosingSoon = statusMeta.code === 'CLOSING_SOON';
  const isOpen = statusMeta.code === 'APPLICATION_OPEN' || isClosingSoon;
  const isTamilNadu = exam.region === 'Tamil Nadu' || exam.state === 'Tamil Nadu';

  return (
    <div
      className={`group bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-200 flex flex-col justify-between hover:shadow-lg ${
        isClosingSoon
          ? 'border-amber-300 dark:border-amber-700/80 shadow-sm bg-gradient-to-b from-amber-50/20 to-transparent dark:from-amber-950/10'
          : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600'
      }`}
    >
      <div className="p-4 sm:p-5 space-y-3">
        {/* Top Header Row: Status + Region */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <StatusBadge statusMeta={statusMeta} isTamil={isTamil} />
            {isTamilNadu ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40">
                ⭐ {isTamil ? 'தமிழ்நாடு' : 'Tamil Nadu'}
              </span>
            ) : exam.level === 'Central' ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/40">
                🇮🇳 {isTamil ? 'மத்திய அரசு' : 'Central Govt'}
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {exam.state}
              </span>
            )}
          </div>

          {exam.isTentative && (
            <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
              <AlertCircle size={11} /> {isTamil ? 'தற்காலிகமானது' : 'Tentative'}
            </span>
          )}
        </div>

        {/* Exam Title & Organisation */}
        <div>
          <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {exam.shortName ? `${exam.shortName} — ` : ''}{exam.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
            <Building size={12} className="shrink-0 text-slate-400" />
            <span className="truncate">{exam.organisation}</span>
          </p>
        </div>

        {/* Structured 3-Box Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          {/* Eligibility */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              {isTamil ? 'தகுதி' : 'Eligibility'}
            </p>
            <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 line-clamp-2 leading-tight">
              {exam.qualification || exam.qualifications?.join(', ') || '—'}
            </p>
          </div>

          {/* Age Limit */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              {isTamil ? 'வயது வரம்பு' : 'Age Limit'}
            </p>
            <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 truncate leading-tight">
              {exam.ageEligibility?.split(';')[0]?.trim() || '—'}
            </p>
          </div>

          {/* Key Timeline / Deadline */}
          <div className={`rounded-xl p-2.5 border ${
            isClosingSoon
              ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60'
              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800'
          }`}>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              {isOpen
                ? (isTamil ? 'விண்ணப்ப முடிவு' : 'App Deadline')
                : (isTamil ? 'தேர்வு காலம்' : 'Exam Schedule')}
            </p>
            <p className={`font-bold text-xs leading-tight ${
              isClosingSoon ? 'text-amber-700 dark:text-amber-400' : 'text-slate-800 dark:text-slate-200'
            }`}>
              {isOpen && exam.applicationEnd
                ? `${new Date(exam.applicationEnd).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} (${statusMeta.daysLeft}d left)`
                : (exam.examDate
                  ? new Date(exam.examDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
                  : exam.examPeriod?.split('|')[0]?.trim() || 'Dates TBA')}
            </p>
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="px-4 sm:px-5 py-3 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800/80 rounded-b-2xl flex items-center justify-between gap-2">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
          <CheckCircle2 size={11} className="text-emerald-500" />
          {isTamil ? `சரிபார்க்கப்பட்டது: ${exam.lastVerified}` : `Verified ${exam.lastVerified}`}
        </span>

        <div className="flex items-center gap-2">
          {isOpen && exam.officialApplyUrl && (
            <a
              href={exam.officialApplyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1 cursor-pointer shadow-sm"
              onClick={e => e.stopPropagation()}
            >
              <span>{isTamil ? 'விண்ணப்பி ↗' : 'Apply ↗'}</span>
            </a>
          )}
          <button
            onClick={() => onViewDetails(exam)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1 cursor-pointer shadow-sm"
          >
            <span>{isTamil ? 'விவரங்கள் →' : 'View Details →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Details Modal ─────────────────────────────────────────────────────────
function ExamDetailModal({ exam, onClose, isTamil }) {
  if (!exam) return null;
  const statusMeta = computeExamStatus(exam);
  const isOpen = statusMeta.code === 'APPLICATION_OPEN' || statusMeta.code === 'CLOSING_SOON';

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-slate-900/70 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-t-3xl md:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-20 p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <StatusBadge statusMeta={statusMeta} isTamil={isTamil} />
              {exam.isTentative && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  ⚠️ {isTamil ? 'தற்காலிக அட்டவணை' : 'Tentative Programme'}
                </span>
              )}
              {exam.cycleYear && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  Cycle {exam.cycleYear}
                </span>
              )}
            </div>
            <h2 className="font-black text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
              {exam.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-1">
              <Building size={13} className="text-blue-500" />
              <span>{exam.organisation}</span>
              <span>•</span>
              <span>{exam.level === 'State' ? (exam.state || 'State Govt') : 'Central Government'}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X size={18} className="text-slate-600 dark:text-slate-400" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 flex-1 text-slate-700 dark:text-slate-300">

          {/* 1. Quick Facts Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              {isTamil ? 'முக்கிய குறிப்புகள்' : 'Quick Facts'}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'கல்வித் தகுதி' : 'Qualification'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{exam.qualification}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'வயது வரம்பு' : 'Age Limit'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{exam.ageEligibility}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'காலியிடங்கள்' : 'Vacancies'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{exam.vacancies || 'Refer Notification'}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'விண்ணப்ப காலம்' : 'Application Window'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {exam.applicationStart && exam.applicationEnd
                    ? `${new Date(exam.applicationStart).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} – ${new Date(exam.applicationEnd).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`
                    : 'To be notified'}
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'தேர்வு தேதி' : 'Exam Date'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {exam.examDate
                    ? new Date(exam.examDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
                    : exam.examPeriod || 'To be announced'}
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] text-slate-400 font-bold uppercase">{isTamil ? 'அமைவிடம் / எல்லை' : 'Scope'}</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{exam.state || 'All India'}</p>
              </div>
            </div>
          </div>

          {/* 2. About the Exam & Purpose */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isTamil ? 'தேர்வு பற்றி' : 'About the Exam & Posts'}
            </h4>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {exam.description}
            </p>
            {exam.purpose && (
              <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-xs text-blue-900 dark:text-blue-200">
                <span className="font-bold">{isTamil ? 'பதவிகள்: ' : 'Recruited Cadres: '}</span>
                {exam.purpose}
              </div>
            )}
          </div>

          {/* 3. Detailed Eligibility */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isTamil ? 'முழு தகுதி விவரங்கள்' : 'Eligibility Criteria'}
            </h4>

            {/* Mandatory Post-Specific Disclaimer */}
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 rounded-xl flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
              <Info size={16} className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              <p>
                {isTamil
                  ? 'பதவி மற்றும் பிரிவுக்கு ஏற்ப கல்வித் தகுதி மாறுபடலாம். விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அறிவிப்பை சரிபார்க்கவும்.'
                  : 'Eligibility can vary by post/category. Check the official notification before applying.'}
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{isTamil ? 'கல்வித் தகுதி' : 'Educational Qualification'}:</p>
                <p className="mt-0.5 text-slate-800 dark:text-slate-200">{exam.educationEligibility}</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{isTamil ? 'வயது வரம்பு மற்றும் தளர்வு' : 'Age Criteria & Relaxation'}:</p>
                <p className="mt-0.5 text-slate-800 dark:text-slate-200">{exam.ageRelaxation || exam.ageEligibility}</p>
              </div>

              {exam.nationality && (
                <div>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{isTamil ? 'தேசியத் தகுதி & மொழி' : 'Nationality & Language'}:</p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200">{exam.nationality}</p>
                </div>
              )}

              {exam.attempts && (
                <div>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{isTamil ? 'முயற்சிகள் வரம்பு' : 'Attempt Limits'}:</p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200">{exam.attempts}</p>
                </div>
              )}
            </div>
          </div>

          {/* 4. Selection Process */}
          {exam.selectionProcess && exam.selectionProcess.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {isTamil ? 'தேர்வு செயல்முறை' : 'Selection Process Stages'}
              </h4>
              <ol className="space-y-1.5 list-none">
                {exam.selectionProcess.map((stage, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{stage}</span>
                  </li>
                ))}
              </ol>
              {exam.examPattern && (
                <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800 mt-2">
                  <span className="font-bold">{isTamil ? 'தேர்வு முறை: ' : 'Pattern: '}</span>
                  {exam.examPattern}
                </p>
              )}
            </div>
          )}

          {/* 5. Competition & Vacancy Statistics */}
          <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isTamil ? 'போட்டி மற்றும் தேர்வு புள்ளிவிவரங்கள்' : 'Competition / Selection Statistics'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {exam.competitionStatistics}
            </p>
            {exam.vacancyInfo && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span className="font-bold">{isTamil ? 'காலியிட விவரம்: ' : 'Vacancy Details: '}</span>
                {exam.vacancyInfo}
              </p>
            )}
          </div>

          {/* 6. Official Application & Links */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isTamil ? 'அதிகாரப்பூர்வ விண்ணப்பம் & இணைப்புகள்' : 'Official Application & Portals'}
            </h4>

            <div className="flex flex-col sm:flex-row gap-2.5">
              {isOpen && exam.officialApplyUrl ? (
                <a
                  href={exam.officialApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-center font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25"
                >
                  <span>{isTamil ? 'அதிகாரப்பூர்வ இணையதளத்தில் விண்ணப்பிக்கவும் ↗' : 'Apply on Official Portal ↗'}</span>
                  <ExternalLink size={16} />
                </a>
              ) : (
                <div className="flex-1 p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-center text-xs font-bold text-slate-500 dark:text-slate-400">
                  {isTamil ? 'விண்ணப்ப சாளரம் தற்போது மூடப்பட்டுள்ளது' : 'Application Window Currently Closed'}
                </div>
              )}

              {exam.officialNotificationUrl && (
                <a
                  href={exam.officialNotificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <FileText size={15} />
                  <span>{isTamil ? 'அறிவிப்பு PDF ↗' : 'Official Notification PDF ↗'}</span>
                </a>
              )}

              <a
                href={exam.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <ExternalLink size={15} />
                <span>{isTamil ? 'முகப்பு ↗' : 'Commission Portal ↗'}</span>
              </a>
            </div>
          </div>

          {/* 7. Verification & Official Source Telemetry */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
              <CheckCircle2 size={12} className="text-emerald-500" />
              <span>
                {exam.source
                  ? `Source: ${exam.source.organisation} (${exam.source.sourceType}) • Verified: ${exam.lastVerified}`
                  : `Verified from official commission portal on ${exam.lastVerified}`}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function GovernmentExams() {
  const navigate = useNavigate();
  const [isTamil, setIsTamil] = useState(false);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('live'); // 'live' | 'archived'
  const [selectedRegion, setSelectedRegion] = useState('all'); // 'all' | 'Tamil Nadu' | 'Central' | 'Other States'
  const [selectedBoard, setSelectedBoard] = useState('all-tn');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedQual, setSelectedQual] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('urgency');
  const [selectedExam, setSelectedExam] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showForMeModal, setShowForMeModal] = useState(false);

  // Active dataset based on tab
  const baseDataset = activeTab === 'live' ? governmentExams : previousCycles;

  // Filtered and sorted exams
  const filteredExams = useMemo(() => {
    let result = baseDataset.filter(exam => {
      const statusMeta = computeExamStatus(exam);

      // Search
      if (search.trim()) {
        const q = search.toLowerCase();
        const match = [
          exam.name,
          exam.shortName,
          exam.organisation,
          exam.state,
          exam.qualification,
          ...(exam.qualifications || []),
          ...(exam.tags || []),
        ].some(f => f && f.toLowerCase().includes(q));
        if (!match) return false;
      }

      // Region Filter
      if (selectedRegion !== 'all') {
        if (selectedRegion === 'Tamil Nadu') {
          if (exam.region !== 'Tamil Nadu' && exam.state !== 'Tamil Nadu') return false;
        } else if (selectedRegion === 'Central') {
          if (exam.level !== 'Central') return false;
        } else if (selectedRegion === 'Other States') {
          if (exam.level === 'Central' || exam.state === 'Tamil Nadu' || exam.region === 'Tamil Nadu') return false;
        }
      }

      // Specific Board Filter (TN / Central)
      if (selectedBoard !== 'all-tn' && selectedBoard !== 'all-central' && selectedBoard !== 'all') {
        if (exam.boardId !== selectedBoard && !exam.tags?.includes(selectedBoard)) return false;
      }

      // Category
      if (selectedCategory !== 'all' && exam.category !== selectedCategory) {
        return false;
      }

      // Qualification
      if (selectedQual !== 'all') {
        if (!exam.qualifications || !exam.qualifications.includes(selectedQual)) return false;
      }

      // Status
      if (selectedStatus !== 'all') {
        if (statusMeta.code !== selectedStatus) return false;
      }

      return true;
    });

    // Sorting
    result = [...result].sort((a, b) => {
      const stA = computeExamStatus(a);
      const stB = computeExamStatus(b);

      if (sortBy === 'urgency') {
        const weight = {
          CLOSING_SOON: 1,
          APPLICATION_OPEN: 2,
          OPENING_SOON: 3,
          EXAM_UPCOMING: 4,
          NOTIFICATION_EXPECTED: 5,
          TENTATIVE: 6,
          EXAM_COMPLETED: 7,
          APPLICATION_CLOSED: 8,
          PREVIOUS_CYCLE: 9,
        };
        const diff = (weight[stA.code] || 9) - (weight[stB.code] || 9);
        if (diff !== 0) return diff;
        // Sub-sort by nearest deadline or nearest exam date
        if (stA.daysLeft && stB.daysLeft) return stA.daysLeft - stB.daysLeft;
        if (stA.daysToExam && stB.daysToExam) return stA.daysToExam - stB.daysToExam;
        return a.name.localeCompare(b.name);
      }

      if (sortBy === 'deadline') {
        if (!a.applicationEnd && !b.applicationEnd) return 0;
        if (!a.applicationEnd) return 1;
        if (!b.applicationEnd) return -1;
        return new Date(a.applicationEnd) - new Date(b.applicationEnd);
      }

      if (sortBy === 'examDate') {
        if (!a.examDate && !b.examDate) return 0;
        if (!a.examDate) return 1;
        if (!b.examDate) return -1;
        return new Date(a.examDate) - new Date(b.examDate);
      }

      return a.name.localeCompare(b.name);
    });

    return result;
  }, [baseDataset, search, selectedRegion, selectedBoard, selectedCategory, selectedQual, selectedStatus, sortBy]);

  const hasActiveFilters = search || selectedRegion !== 'all' || selectedCategory !== 'all' || selectedQual !== 'all' || selectedStatus !== 'all';

  const clearAllFilters = () => {
    setSearch('');
    setSelectedRegion('all');
    setSelectedBoard('all');
    setSelectedCategory('all');
    setSelectedQual('all');
    setSelectedStatus('all');
    setSortBy('urgency');
  };

  // Quick Action triggers
  const setQuickFilter = type => {
    clearAllFilters();
    if (type === 'closing-soon') {
      setSelectedStatus('CLOSING_SOON');
    } else if (type === 'upcoming-exam') {
      setSelectedStatus('EXAM_UPCOMING');
    } else if (type === 'tn-priority') {
      setSelectedRegion('Tamil Nadu');
      setSelectedBoard('all-tn');
    } else if (type === 'central') {
      setSelectedRegion('Central');
      setSelectedBoard('all-central');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-3 sm:p-6 pb-28 transition-colors duration-200">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* ── 1. Page Header ── */}
        <div className="flex justify-between items-start gap-4">
          <div className="flex items-start gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer mt-1 shrink-0"
              aria-label="Back"
            >
              <ArrowLeft size={22} className="text-slate-600 dark:text-slate-400" />
            </button>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-100/70 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-extrabold mb-1 border border-orange-200 dark:border-orange-800/40">
                🏛️ {isTamil ? 'அரசுப் பணிகள் 2026' : 'Government Recruitment 2026'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {isTamil ? 'அரசு தேர்வுகள்' : 'Government Exams'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 max-w-xl">
                {isTamil
                  ? 'உங்கள் தகுதி, மாநிலம் மற்றும் விருப்பங்களுக்கு ஏற்ப அரசு வேலைவாய்ப்புகளை கண்டறியவும்.'
                  : 'Find government career opportunities based on your qualification, state and interests.'}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-500" />
                {isTamil
                  ? 'தேதிகள் மற்றும் தகுதிகள் அதிகாரப்பூர்வ அறிவிப்புகளுடன் சரிபார்க்கப்படுகின்றன.'
                  : 'Dates and eligibility are checked against official recruiting commission sources.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsTamil(!isTamil)}
            className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-blue-100 transition-colors cursor-pointer shrink-0 border border-blue-200 dark:border-blue-800/40"
          >
            <Globe size={13} />
            <span>{isTamil ? 'English' : 'தமிழ்'}</span>
          </button>
        </div>

        {/* ── 2. Quick Action Area (Part 9) ── */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={() => setShowForMeModal(true)}
            className="px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md shadow-blue-500/20 cursor-pointer transition-all"
          >
            <Sparkles size={14} />
            <span>{isTamil ? 'எனக்கான தேர்வுகள்' : 'Find exams for me'}</span>
          </button>

          <button
            onClick={() => setQuickFilter('closing-soon')}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedStatus === 'CLOSING_SOON'
                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-400'
            }`}
          >
            <Clock size={13} className="text-amber-500" />
            <span>{isTamil ? 'விரைவில் முடிபவை' : 'Closing soon'}</span>
          </button>

          <button
            onClick={() => setQuickFilter('upcoming-exam')}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedStatus === 'EXAM_UPCOMING'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-purple-400'
            }`}
          >
            <Calendar size={13} className="text-purple-500" />
            <span>{isTamil ? 'வரவிருக்கும் தேர்வுகள்' : 'Upcoming exams'}</span>
          </button>

          <button
            onClick={() => setQuickFilter('tn-priority')}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedRegion === 'Tamil Nadu'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-purple-400'
            }`}
          >
            <span>⭐ {isTamil ? 'தமிழ்நாடு' : 'Tamil Nadu'}</span>
          </button>

          <button
            onClick={() => setQuickFilter('central')}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedRegion === 'Central'
                ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-orange-400'
            }`}
          >
            <span>🇮🇳 {isTamil ? 'அகில இந்தியா' : 'All India'}</span>
          </button>

          {/* Archived / Previous Cycles Switcher (Part 18) */}
          <button
            onClick={() => {
              setActiveTab(activeTab === 'live' ? 'archived' : 'live');
              clearAllFilters();
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ml-auto border ${
              activeTab === 'archived'
                ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100'
            }`}
          >
            <span>{activeTab === 'archived' ? (isTamil ? '← நேரலை 2026' : '← Live 2026') : (isTamil ? 'முந்தைய சுழற்சிகள்' : 'Previous Cycles')}</span>
            <span className="text-[10px] bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded-md">
              {activeTab === 'archived' ? governmentExams.length : previousCycles.length}
            </span>
          </button>
        </div>

        {/* ── 3. TAMIL NADU PRIORITY SECTION (Part 4 & 5) ── */}
        {activeTab === 'live' && (
          <div className="bg-gradient-to-r from-purple-50 via-indigo-50/40 to-blue-50 dark:from-purple-950/20 dark:via-indigo-950/10 dark:to-blue-950/20 rounded-3xl p-4 sm:p-5 border border-purple-200/70 dark:border-purple-900/40 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <span className="text-xl">⭐</span>
                <div>
                  <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                    {isTamil ? 'தமிழ்நாடு அரசு தேர்வுகள்' : 'Tamil Nadu Government Exams'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isTamil
                      ? 'முக்கிய தமிழ்நாடு ஆட்சேர்ப்பு மற்றும் தகுதித் தேர்வுகளுடன் தொடங்குங்கள்.'
                      : 'Start with major Tamil Nadu recruitment and eligibility pathways.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Horizontal Board Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {tamilNaduBoards.map(board => {
                const isActive = selectedRegion === 'Tamil Nadu' && (selectedBoard === board.id || (board.id === 'all-tn' && selectedBoard === 'all-tn'));
                return (
                  <button
                    key={board.id}
                    onClick={() => {
                      setSelectedRegion('Tamil Nadu');
                      setSelectedBoard(board.id);
                      setSelectedCategory('all');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                      isActive
                        ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-purple-100 dark:border-purple-900/30 hover:border-purple-300'
                    }`}
                  >
                    <span>{board.icon}</span>
                    <span>{isTamil ? board.labelTa : board.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── 4. ALL INDIA OPPORTUNITIES SECTION (Part 9) ── */}
        {activeTab === 'live' && (
          <div className="bg-white dark:bg-slate-900/70 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-base">🇮🇳</span>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isTamil ? 'அகில இந்திய / மத்திய அரசு வாய்ப்புகள்' : 'All India / Central Government Opportunities'}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {centralBoards.map(board => {
                const isActive = selectedRegion === 'Central' && selectedBoard === board.id;
                return (
                  <button
                    key={board.id}
                    onClick={() => {
                      setSelectedRegion('Central');
                      setSelectedBoard(board.id);
                      setSelectedCategory('all');
                    }}
                    className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer border ${
                      isActive
                        ? 'bg-orange-600 text-white border-orange-600 shadow-sm font-bold'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-orange-300'
                    }`}
                  >
                    <span>{board.icon}</span>
                    <span>{isTamil ? board.labelTa : board.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── 5. Search Bar ── */}
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={
                  isTamil
                    ? 'TNPSC, Group II, SSC, RRB, SI, ஆசிரியர், 10th... தேடுக'
                    : 'Search exams, organisations, posts (e.g. TNPSC Group II, RRB JE, SSC CGL)...'
                }
                className="w-full pl-11 pr-10 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm text-sm"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-3 rounded-2xl border font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                hasActiveFilters
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
              }`}
            >
              <Filter size={15} />
              <span>{isTamil ? 'வடிகட்டு' : 'Filter'}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* ── Collapsible Filters Bar ── */}
          {showFilters && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 shadow-sm animate-in fade-in duration-150">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Qualification Filter */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {isTamil ? 'கல்வித் தகுதி' : 'Qualification'}
                  </label>
                  <select
                    value={selectedQual}
                    onChange={e => setSelectedQual(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold outline-none"
                  >
                    {qualificationFilters.map(q => (
                      <option key={q.id} value={q.id}>{isTamil ? q.labelTa : q.label}</option>
                    ))}
                  </select>
                </div>

                {/* Region / Level */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {isTamil ? 'பகுதி / நிலை' : 'Region / Level'}
                  </label>
                  <select
                    value={selectedRegion}
                    onChange={e => {
                      setSelectedRegion(e.target.value);
                      setSelectedBoard('all');
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold outline-none"
                  >
                    {levelFilters.map(l => (
                      <option key={l.id} value={l.id}>{isTamil ? l.labelTa : l.label}</option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {isTamil ? 'விண்ணப்ப நிலை' : 'Application Status'}
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={e => setSelectedStatus(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold outline-none"
                  >
                    {statusFilters.map(s => (
                      <option key={s.id} value={s.id}>{isTamil ? s.labelTa : s.label}</option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {isTamil ? 'வரிசைப்படுத்து' : 'Sort By'}
                  </label>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold outline-none"
                  >
                    {sortOptions.map(s => (
                      <option key={s.id} value={s.id}>{isTamil ? s.labelTa : s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs text-slate-500">
                    {isTamil ? `${filteredExams.length} தேர்வுகள் பொருத்தப்பட்டுள்ளன` : `Found ${filteredExams.length} matching exams`}
                  </span>
                  <button
                    onClick={clearAllFilters}
                    className="text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer"
                  >
                    {isTamil ? 'வடிகட்டிகளை மீட்டமை' : 'Reset all filters'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── 6. Results Header & Count ── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
              {activeTab === 'live'
                ? (isTamil ? 'நேரலை தேர்வுகள்' : 'Current Opportunities')
                : (isTamil ? 'முந்தைய சுழற்சி காப்பகம்' : 'Previous Cycles Archive')}
            </h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {filteredExams.length}
            </span>
          </div>

          {sortBy === 'urgency' && activeTab === 'live' && (
            <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
              <Zap size={12} className="text-amber-500" />
              {isTamil ? 'அவசர காலக்கெடு முதலில் காட்டப்படுகிறது' : 'Urgent deadlines prioritized'}
            </span>
          )}
        </div>

        {/* ── 7. Exam Cards Grid (Part 10) ── */}
        {filteredExams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredExams.map(exam => (
              <ExamCard
                key={exam.id}
                exam={exam}
                onViewDetails={setSelectedExam}
                isTamil={isTamil}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
              <Search size={22} />
            </div>
            <h3 className="font-bold text-slate-800 dark:text-white text-base">
              {isTamil ? 'தேர்வுகள் எதுவும் கிடைக்கவில்லை' : 'No government exams match your filters'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              {isTamil
                ? 'உங்கள் தேடல் வார்த்தையை மாற்றவும் அல்லது வடிகட்டிகளை மீட்டமைக்கவும்.'
                : 'Try adjusting your search terms, clearing specific filters, or switching region.'}
            </p>
            <button
              onClick={clearAllFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              {isTamil ? 'அனைத்து தேர்வுகளையும் காட்டு' : 'Show all exams'}
            </button>
          </div>
        )}

      </div>

      {/* ── 8. Detailed Exam Modal (Part 12 & 13) ── */}
      {selectedExam && (
        <ExamDetailModal
          exam={selectedExam}
          onClose={() => setSelectedExam(null)}
          isTamil={isTamil}
        />
      )}

      {/* ── 9. "Find Exams For Me" Quick Questionnaire Modal ── */}
      {showForMeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="text-blue-500" size={20} />
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {isTamil ? 'உங்கள் கல்வித் தகுதியைத் தேர்ந்தெடுக்கவும்' : 'What is your highest qualification?'}
                </h3>
              </div>
              <button
                onClick={() => setShowForMeModal(false)}
                className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isTamil
                ? 'நாங்கள் உங்களுக்கு தகுதியான தமிழ்நாடு மற்றும் மத்திய அரசு தேர்வுகளை உடனடியாக வடிகட்டுவோம்.'
                : 'We will immediately filter suitable Tamil Nadu and Central government exams matching your qualification.'}
            </p>

            <div className="space-y-2">
              {[
                { id: '10th', label: '10th Pass (SSLC)', desc: 'TNPSC Group 4, TN Police Constable, RRB Group D' },
                { id: '12th', label: '12th Pass (Higher Secondary)', desc: 'SSC CHSL, NDA, TNFUSRC Forest Guard, TNTET Paper I' },
                { id: 'Diploma', label: 'Diploma / ITI', desc: 'TNPSC Combined Technical, RRB JE, RRB ALP' },
                { id: 'Graduate', label: 'Any Bachelor’s Degree', desc: 'TNPSC Group 1, Group 2, TN Police SI, SSC CGL, IBPS PO, UPSC' },
                { id: 'Professional degree', label: 'Engineering / Medical / Law', desc: 'TNPSC CTS Degree, Assistant Surgeon, ESE, State Judiciary' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    clearAllFilters();
                    setSelectedQual(item.id);
                    setShowForMeModal(false);
                  }}
                  className="w-full text-left p-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all cursor-pointer group"
                >
                  <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
