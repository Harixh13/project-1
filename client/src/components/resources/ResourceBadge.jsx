import React from 'react';

const BADGE_CONFIG = {
  // Recommendation
  'Highly Recommended': {
    cls: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50',
    icon: '⭐',
  },
  'Recommended': {
    cls: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50',
    icon: '✓',
  },
  'Useful': {
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
    icon: null,
  },
  // Access
  'Free': {
    cls: 'bg-green-50 dark:bg-green-950/60 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800/50',
    icon: null,
  },
  'Free + Paid': {
    cls: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/50',
    icon: null,
  },
  'Paid': {
    cls: 'bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/50',
    icon: null,
  },
  // Language
  'Tamil': {
    cls: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50',
    icon: null,
    label: 'த Tamil',
  },
  'Bilingual': {
    cls: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/50',
    icon: null,
    label: 'T/த',
  },
  'English': {
    cls: 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/50',
    icon: null,
  },
  // Source type
  'Official': {
    cls: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50',
    icon: '✓',
    label: 'Official Source',
  },
  'Private': {
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
    icon: null,
    label: 'Educational Resource',
  },
  'Community': {
    cls: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/50',
    icon: null,
    label: 'Community',
  },
  // Resource type
  'Study Materials': {
    cls: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50',
    icon: '📚',
    label: 'Study Materials',
  },
  'Private Educational Resource': {
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
    icon: null,
    label: 'Private Educational Resource',
  },
};

const FALLBACK = {
  cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700',
  icon: null,
};

export default function ResourceBadge({ variant, className = '' }) {
  const config = BADGE_CONFIG[variant] || FALLBACK;
  const displayLabel = config.label || variant;

  return (
    <span
      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold leading-none whitespace-nowrap ${config.cls} ${className}`}
    >
      {config.icon && <span className="text-[9px]">{config.icon}</span>}
      {displayLabel}
    </span>
  );
}
