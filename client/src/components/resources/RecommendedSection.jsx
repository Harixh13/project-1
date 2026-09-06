import React from 'react';
import { ExternalLink, Star, ChevronRight } from 'lucide-react';

function FeaturedCard({ resource, saved, onToggleSave }) {
  const { id, name, description, examFocus, icon, url, official, access, topPickLabel, recommendation } = resource;
  const isHighlyRec = recommendation === 'Highly Recommended';

  return (
    <div className={[
      'group relative flex flex-col rounded-2xl border overflow-hidden',
      'bg-white dark:bg-slate-900 transition-all duration-200',
      'hover:shadow-xl hover:-translate-y-1',
      isHighlyRec
        ? 'border-amber-200/70 dark:border-amber-800/40'
        : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700',
    ].join(' ')}>
      {/* Accent line */}
      {isHighlyRec && (
        <div className="h-[3px] bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 shrink-0" />
      )}

      <div className="flex flex-col flex-1 p-4">
        {/* Label chip */}
        {topPickLabel && (
          <div className="mb-3">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black tracking-wide uppercase ${
              isHighlyRec
                ? 'bg-amber-500 text-white'
                : 'bg-blue-600 text-white'
            }`}>
              {isHighlyRec && <Star size={8} className="fill-white" />}
              {topPickLabel}
            </span>
          </div>
        )}

        {/* Icon + name */}
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 shrink-0 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 flex items-center justify-center text-xl">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug line-clamp-1">
              {name}
            </h3>
            {official && (
              <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400">✓ Official</p>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 flex-1 mb-3">
          {description}
        </p>

        {/* Footer: exams + access */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {examFocus?.slice(0, 2).map(e => (
            <span key={e} className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/50 uppercase">
              {e}
            </span>
          ))}
          {examFocus?.length > 2 && (
            <span className="text-[10px] text-slate-400">+{examFocus.length - 2}</span>
          )}
          <span className={`ml-auto text-[10px] font-bold ${
            access === 'Free' ? 'text-green-600 dark:text-green-400' : 'text-teal-600 dark:text-teal-400'
          }`}>
            {access}
          </span>
        </div>
      </div>

      {/* Clickable overlay link */}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${name}`}
          className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-inset"
        >
          <span className="sr-only">Open {name}</span>
        </a>
      )}

      {/* External link icon (appears on hover) */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="w-6 h-6 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center">
          <ExternalLink size={11} className="text-slate-500 dark:text-slate-300" />
        </div>
      </div>
    </div>
  );
}

export function RecommendedSection({ resources, savedIds = [], onToggleSave }) {
  if (!resources || resources.length === 0) return null;

  return (
    <section className="mb-6">
      {/* Section header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50">
            <Star size={13} className="text-amber-500 fill-amber-400 shrink-0" />
            <span className="text-xs font-black text-amber-700 dark:text-amber-300 tracking-tight">
              Recommended for You
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Top picks for Tamil Nadu exam aspirants
          </p>
        </div>
        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium shrink-0">
          {resources.length} resources
        </span>
      </div>

      {/* Grid — 2 on mobile, 3 on sm, up to 4 on xl */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        {resources.map(r => (
          <FeaturedCard
            key={r.id}
            resource={r}
            saved={savedIds.includes(r.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  );
}
