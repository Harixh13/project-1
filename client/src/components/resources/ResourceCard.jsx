import React from 'react';
import { ExternalLink, Heart, CheckCircle } from 'lucide-react';
import ResourceBadge from './ResourceBadge';

export default function ResourceCard({ resource, saved = false, onToggleSave, compact = false }) {
  const {
    id, name, description, section, examFocus, sourceType,
    language, access, recommendation, official, url, icon,
    ctaText, verifiedDate, topPickLabel, sourceNote, source, type,
  } = resource;

  const isHighlyRec  = recommendation === 'Highly Recommended';
  const isRecommended = recommendation === 'Recommended';
  const isWhatsApp   = section === 'whatsapp';
  const isApp        = section === 'app';

  return (
    <div
      className={[
        'relative flex flex-col rounded-2xl border overflow-hidden',
        'bg-white dark:bg-slate-900 transition-all duration-200',
        'hover:shadow-lg hover:-translate-y-0.5',
        isHighlyRec
          ? 'border-amber-200/80 dark:border-amber-800/40 shadow-sm shadow-amber-100/60 dark:shadow-amber-900/20 hover:border-amber-300 dark:hover:border-amber-700'
          : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700',
      ].join(' ')}
    >
      {/* Accent top bar */}
      {isHighlyRec && (
        <div className="h-[3px] bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 shrink-0" />
      )}
      {!isHighlyRec && isRecommended && (
        <div className="h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 shrink-0" />
      )}

      {/* Top-pick ribbon */}
      {topPickLabel && (
        <div className="absolute top-3 right-3 z-10">
          <span className={`
            inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase
            ${isHighlyRec
              ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/30'
              : 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
            }
          `}>
            {isHighlyRec && '⭐ '}{topPickLabel}
          </span>
        </div>
      )}

      <div className={`flex flex-col flex-1 ${compact ? 'p-3' : 'p-4'}`}>

        {/* Header: icon + name + favorite */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`
            shrink-0 flex items-center justify-center rounded-xl text-xl
            ${compact ? 'w-9 h-9' : 'w-10 h-10'}
            bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60
          `}>
            {icon}
          </div>

          <div className="flex-1 min-w-0 pr-8">
            <h3 className={`font-bold text-slate-900 dark:text-white leading-snug ${compact ? 'text-xs' : 'text-sm'}`}>
              {name}
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              {source && (
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  Source: <strong className="font-semibold text-slate-700 dark:text-slate-300">{source}</strong>
                </span>
              )}
              {official && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                  <CheckCircle size={10} className="shrink-0" />
                  Official
                </span>
              )}
              {!official && sourceType && (
                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                  {source ? `• ${sourceType}` : (sourceType === 'Community' ? 'Community' : sourceType)}
                </span>
              )}
            </div>
          </div>

          {/* Favorite button */}
          {onToggleSave && (
            <button
              onClick={(e) => { e.preventDefault(); onToggleSave(id); }}
              aria-label={saved ? 'Remove from saved' : 'Save resource'}
              title={saved ? 'Remove from saved' : 'Save'}
              className={`
                absolute top-3.5 right-3.5 p-1.5 rounded-full transition-all duration-200 cursor-pointer
                ${topPickLabel ? 'top-8' : ''}
                ${saved
                  ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/60'
                  : 'text-slate-300 dark:text-slate-600 hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                }
              `}
            >
              <Heart size={13} className={saved ? 'fill-rose-500' : ''} />
            </button>
          )}
        </div>

        {/* Description */}
        {!compact && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-3">
            {description}
          </p>
        )}

        {/* Exam tags */}
        {examFocus && examFocus.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2.5">
            {examFocus.slice(0, 4).map(exam => (
              <span
                key={exam}
                className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/50 uppercase tracking-wide"
              >
                {exam}
              </span>
            ))}
          </div>
        )}

        {/* Attribute badges */}
        <div className="flex flex-wrap gap-1 mb-3">
          {type && <ResourceBadge variant={type} />}
          <ResourceBadge variant={language} />
          <ResourceBadge variant={access} />
          {isHighlyRec && <ResourceBadge variant="Highly Recommended" />}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        {isWhatsApp && !url ? (
          <div className="mt-auto">
            <div className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/40">
              💬 Search on WhatsApp
            </div>
            {sourceNote && (
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 text-center italic">
                {sourceNote}
              </p>
            )}
          </div>
        ) : url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'mt-auto w-full flex items-center justify-center gap-1.5',
              'px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50',
              isHighlyRec
                ? 'bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white shadow-sm shadow-amber-500/25'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-600',
            ].join(' ')}
          >
            {ctaText}
            {!ctaText?.includes('↗') && <ExternalLink size={11} />}
          </a>
        ) : null}

        {/* Verified */}
        {!compact && verifiedDate && (
          <p className="text-[10px] text-slate-400 dark:text-slate-600 mt-2 flex items-center gap-1">
            <span className="text-emerald-500 dark:text-emerald-600">✓</span>
            Verified {verifiedDate}
          </p>
        )}
      </div>
    </div>
  );
}
