import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import ResourceCard from './ResourceCard';

const INITIAL_VISIBLE = 6;

export default function ResourceSection({ section, resources, savedIds = [], onToggleSave }) {
  const [expanded, setExpanded] = useState(false);

  if (!resources || resources.length === 0) return null;

  const displayed  = expanded ? resources : resources.slice(0, INITIAL_VISIBLE);
  const hiddenCount = resources.length - INITIAL_VISIBLE;
  const hasMore    = resources.length > INITIAL_VISIBLE;

  // Community sections use a narrower 2-col grid; apps use compact 2/3-col
  const isApp       = section.key === 'app';
  const isCommunity = section.key === 'telegram' || section.key === 'whatsapp';

  const gridCls = isApp
    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3'
    : isCommunity
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="scroll-mt-20" id={`section-${section.key}`}>

      {/* Section header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl leading-none" aria-hidden="true">{section.emoji}</span>
            <h2 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
              {section.label}
            </h2>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              {resources.length}
            </span>
          </div>
          {section.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 ml-8">
              {section.description}
            </p>
          )}
        </div>
      </div>

      {/* Telegram safety note */}
      {section.key === 'telegram' && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 mb-4">
          <span className="text-base leading-none shrink-0">⚠️</span>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            <strong className="font-bold">EduNav recommends verified communities only.</strong>{' '}
            Always verify exam dates, eligibility and fees from the official notification. Do not trust exam leak or guaranteed-selection channels.
          </p>
        </div>
      )}

      {/* WhatsApp note */}
      {section.key === 'whatsapp' && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800/40 mb-4">
          <span className="text-base leading-none shrink-0">💬</span>
          <p className="text-xs text-green-800 dark:text-green-300 leading-relaxed">
            <strong className="font-bold">WhatsApp Channel links change frequently.</strong>{' '}
            Search the channel name inside WhatsApp {'>'} Channels tab to find and follow.
          </p>
        </div>
      )}

      {/* Grid */}
      <div className={`grid gap-3 ${gridCls}`}>
        {displayed.map(r => (
          <ResourceCard
            key={r.id}
            resource={r}
            compact={isApp}
            saved={savedIds.includes(r.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>

      {/* Show more / less */}
      {hasMore && (
        <div className="mt-4 flex items-center gap-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/40 hover:bg-blue-100 dark:hover:bg-blue-950/60 transition-colors cursor-pointer"
          >
            {expanded ? (
              <><ChevronUp size={13} /> Show less</>
            ) : (
              <><ChevronDown size={13} /> Show {hiddenCount} more</>
            )}
          </button>
          {!expanded && (
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              {hiddenCount} more resource{hiddenCount !== 1 ? 's' : ''} in this section
            </span>
          )}
        </div>
      )}
    </section>
  );
}
