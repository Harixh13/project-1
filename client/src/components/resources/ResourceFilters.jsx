import React, { useState } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { EXAM_FILTERS, TYPE_FILTER_GROUPS } from '../../data/resources';

// ── Filter pill button ─────────────────────────────────────────
function Pill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap',
        active
          ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25 border border-blue-600'
          : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

// ── Mini pill (for secondary filters) ─────────────────────────
function MiniPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap',
        active
          ? 'bg-indigo-600 text-white border border-indigo-600'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

const LANGUAGE_OPTIONS  = ['All', 'Tamil', 'English', 'Bilingual'];
const ACCESS_OPTIONS    = ['All', 'Free', 'Free + Paid'];
const SOURCE_OPTIONS    = ['All', 'Official', 'Private', 'Community'];
const REC_OPTIONS       = ['All', 'Highly Recommended', 'Recommended', 'Useful'];
const SORT_OPTIONS      = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'name',        label: 'Name A–Z' },
];

export default function ResourceFilters({
  filters, onFiltersChange,
  sortBy, onSortChange,
  totalCount, filteredCount,
  onClearAll,
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { search, exam, type, language, access, source, rec } = filters;

  const set = (key, val) => onFiltersChange({ ...filters, [key]: val });

  const hasActiveFilters = search || exam !== 'All' || type !== 'All' ||
    language !== 'All' || access !== 'All' || source !== 'All' || rec !== 'All';

  // Active filter chips for display
  const activeChips = [];
  if (exam !== 'All')     activeChips.push({ label: exam,     key: 'exam',     reset: 'All' });
  if (type !== 'All')     activeChips.push({ label: TYPE_FILTER_GROUPS.find(g => g.id === type)?.label || type, key: 'type', reset: 'All' });
  if (language !== 'All') activeChips.push({ label: language, key: 'language', reset: 'All' });
  if (access !== 'All')   activeChips.push({ label: access,   key: 'access',   reset: 'All' });
  if (source !== 'All')   activeChips.push({ label: source,   key: 'source',   reset: 'All' });
  if (rec !== 'All')      activeChips.push({ label: rec,      key: 'rec',      reset: 'All' });

  const isFiltering = hasActiveFilters;

  return (
    <div className="space-y-4">

      {/* ── Search bar ────────────────────────────────────────── */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <input
          type="search"
          value={search}
          onChange={e => set('search', e.target.value)}
          placeholder="Search TNPSC, TET, UPSC, mock tests, study materials…"
          aria-label="Search study resources"
          className="
            w-full pl-10 pr-10 py-2.5 rounded-xl
            bg-white dark:bg-slate-800/60
            border border-slate-200 dark:border-slate-700
            text-sm text-slate-800 dark:text-slate-200
            placeholder-slate-400 dark:placeholder-slate-500
            focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 dark:focus:border-blue-500
            transition-all
          "
        />
        {search && (
          <button
            onClick={() => set('search', '')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer rounded"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* ── Result count + sort row ───────────────────────────── */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {isFiltering ? (
            <>
              <span className="font-bold text-slate-800 dark:text-slate-200">{filteredCount}</span>
              {' '}of{' '}
              <span>{totalCount}</span> resources
            </>
          ) : (
            <><span className="font-bold text-slate-800 dark:text-slate-200">{totalCount}</span> trusted resources</>
          )}
        </p>

        {/* Sort control */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:block">Sort:</span>
          <div className="flex gap-1">
            {SORT_OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => onSortChange(opt.id)}
                className={[
                  'px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer',
                  sortBy === opt.id
                    ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Exam tabs ─────────────────────────────────────────── */}
      <div>
        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
          Browse by Exam
        </p>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar -mx-0.5 px-0.5">
          {EXAM_FILTERS.map(f => (
            <Pill
              key={f.id}
              label={f.label}
              active={exam === f.id}
              onClick={() => set('exam', f.id)}
            />
          ))}
        </div>
      </div>

      {/* ── Type tabs ─────────────────────────────────────────── */}
      <div>
        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">
          Resource Type
        </p>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar -mx-0.5 px-0.5">
          {TYPE_FILTER_GROUPS.map(g => (
            <Pill
              key={g.id}
              label={g.label}
              active={type === g.id}
              onClick={() => set('type', g.id)}
            />
          ))}
        </div>
      </div>

      {/* ── Advanced filters toggle ────────────────────────────── */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer select-none"
        aria-expanded={showAdvanced}
      >
        <SlidersHorizontal size={13} />
        Advanced Filters
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`}
        />
        {(language !== 'All' || access !== 'All' || source !== 'All' || rec !== 'All') && (
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] font-black">
            {[language, access, source, rec].filter(v => v !== 'All').length}
          </span>
        )}
      </button>

      {/* Advanced filters panel */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700/60">
          <div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Language</p>
            <div className="flex flex-wrap gap-1">
              {LANGUAGE_OPTIONS.map(opt => (
                <MiniPill key={opt} label={opt} active={language === opt} onClick={() => set('language', opt)} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Access</p>
            <div className="flex flex-wrap gap-1">
              {ACCESS_OPTIONS.map(opt => (
                <MiniPill key={opt} label={opt} active={access === opt} onClick={() => set('access', opt)} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Source</p>
            <div className="flex flex-wrap gap-1">
              {SOURCE_OPTIONS.map(opt => (
                <MiniPill key={opt} label={opt} active={source === opt} onClick={() => set('source', opt)} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Recommendation</p>
            <div className="flex flex-wrap gap-1">
              {REC_OPTIONS.map(opt => (
                <MiniPill key={opt} label={opt === 'All' ? opt : opt.replace('Highly Recommended', 'Top Picks')} active={rec === opt} onClick={() => set('rec', opt)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Active filter chips ───────────────────────────────── */}
      {(activeChips.length > 0 || search) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active:</span>
          {search && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900">
              "{search}"
              <button
                onClick={() => set('search', '')}
                aria-label="Remove search filter"
                className="hover:opacity-70 cursor-pointer"
              >
                <X size={11} />
              </button>
            </span>
          )}
          {activeChips.map(chip => (
            <span
              key={chip.key}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white"
            >
              {chip.label}
              <button
                onClick={() => set(chip.key, chip.reset)}
                aria-label={`Remove ${chip.label} filter`}
                className="hover:opacity-70 cursor-pointer"
              >
                <X size={11} />
              </button>
            </span>
          ))}
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
