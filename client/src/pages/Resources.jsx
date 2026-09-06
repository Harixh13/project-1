import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Heart, BookmarkX } from 'lucide-react';

import {
  studyResources,
  SECTION_DEFS,
  STAT_GROUPS,
  TYPE_FILTER_GROUPS,
  S,
} from '../data/resources';
import { RecommendedSection } from '../components/resources/RecommendedSection';
import ResourceFilters        from '../components/resources/ResourceFilters';
import ResourceSection        from '../components/resources/ResourceSection';
import ResourceCard           from '../components/resources/ResourceCard';

// ── Default filter state ───────────────────────────────────────
const DEFAULT_FILTERS = {
  search:   '',
  exam:     'All',
  type:     'All',
  language: 'All',
  access:   'All',
  source:   'All',
  rec:      'All',
};

// ── Recommendation sort order ──────────────────────────────────
const REC_ORDER = { 'Highly Recommended': 0, 'Recommended': 1, 'Useful': 2 };

// ── Matching logic ─────────────────────────────────────────────
function matchesFilters(r, f) {
  // Search (case-insensitive across name, description, examFocus, tags, source, sourceType, type, language)
  if (f.search) {
    const q = f.search.toLowerCase();
    const haystack = [
      r.name, r.description, ...(r.examFocus || []),
      ...(r.tags || []), r.source || '', r.sourceType || '', r.type || '', r.language || '',
    ].join(' ').toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  // Exam filter
  if (f.exam !== 'All' && !(r.examFocus || []).includes(f.exam)) return false;
  // Type/section filter — maps to section groups
  if (f.type !== 'All') {
    const group = TYPE_FILTER_GROUPS.find(g => g.id === f.type);
    if (group?.sections && !group.sections.includes(r.section)) return false;
  }
  // Language
  if (f.language !== 'All' && r.language !== f.language) return false;
  // Access
  if (f.access !== 'All' && r.access !== f.access) return false;
  // Source
  if (f.source !== 'All') {
    if (f.source === 'Private') {
      if (r.sourceType !== 'Private' && r.sourceType !== 'Private Educational Resource') return false;
    } else if (r.sourceType !== f.source) {
      return false;
    }
  }
  // Recommendation
  if (f.rec !== 'All' && r.recommendation !== f.rec) return false;

  return true;
}

// ── Sort ───────────────────────────────────────────────────────
function sortResources(arr, sortBy) {
  const copy = [...arr];
  if (sortBy === 'recommended') {
    copy.sort((a, b) => (REC_ORDER[a.recommendation] ?? 3) - (REC_ORDER[b.recommendation] ?? 3));
  } else if (sortBy === 'name') {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  return copy;
}

// ── Stat count for a group ─────────────────────────────────────
function countForStatGroup(group) {
  if (group.sections) {
    return studyResources.filter(r => group.sections.includes(r.section)).length;
  }
  const typeGroup = TYPE_FILTER_GROUPS.find(g => g.id === group.typeId);
  if (typeGroup?.sections) {
    return studyResources.filter(r => typeGroup.sections.includes(r.section)).length;
  }
  return 0;
}

// ── Empty state ───────────────────────────────────────────────
function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-4xl mb-4">
        🔍
      </div>
      <h3 className="text-lg font-black text-slate-800 dark:text-white mb-1">No resources found</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-xs leading-relaxed">
        Try a different search term or clear your active filters to browse all resources.
      </p>
      <button
        onClick={onClear}
        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer shadow-sm shadow-blue-600/25"
      >
        Clear All Filters
      </button>
    </div>
  );
}

// ── Saved resources view ──────────────────────────────────────
function SavedView({ savedIds, onToggleSave, onClose }) {
  const saved = studyResources.filter(r => savedIds.includes(r.id));
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Heart size={16} className="text-rose-500 fill-rose-500" />
          <h2 className="text-base font-black text-slate-900 dark:text-white">
            Saved Resources
          </h2>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400">
            {saved.length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-semibold cursor-pointer"
        >
          ← Back to all
        </button>
      </div>
      {saved.length === 0 ? (
        <div className="py-12 text-center">
          <BookmarkX size={40} className="text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No saved resources yet. Click the ♡ on any card to save.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {saved.map(r => (
            <ResourceCard key={r.id} resource={r} saved onToggleSave={onToggleSave} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────
export default function Resources() {
  const navigate = useNavigate();

  // Saved resources (localStorage)
  const [savedIds, setSavedIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('edunav_saved_resources') || '[]'); }
    catch { return []; }
  });
  const [showSaved, setShowSaved] = useState(false);

  // Filters + sort
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortBy,  setSortBy]  = useState('recommended');

  // Persist saved to localStorage
  useEffect(() => {
    localStorage.setItem('edunav_saved_resources', JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSave = useCallback((id) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  const clearAll = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  // ── Derived: filtered + sorted list ─────────────────────────
  const filtered = useMemo(
    () => sortResources(studyResources.filter(r => matchesFilters(r, filters)), sortBy),
    [filters, sortBy]
  );

  // ── Grouped by section (for section view) ──────────────────
  const grouped = useMemo(() => {
    const map = {};
    for (const r of filtered) {
      if (!map[r.section]) map[r.section] = [];
      map[r.section].push(r);
    }
    return map;
  }, [filtered]);

  // ── Featured resources ──────────────────────────────────────
  const featured = useMemo(() => studyResources.filter(r => r.featured), []);

  // ── Is any filter active? ───────────────────────────────────
  const isFiltering = filters.search || filters.exam !== 'All' || filters.type !== 'All' ||
    filters.language !== 'All' || filters.access !== 'All' ||
    filters.source !== 'All' || filters.rec !== 'All';

  // ── Stat group counts (computed once) ───────────────────────
  const statCounts = useMemo(() => STAT_GROUPS.map(g => ({
    ...g,
    count: countForStatGroup(g),
  })), []);

  const handleStatClick = (group) => {
    setFilters({ ...DEFAULT_FILTERS, type: group.typeId === 'community' ? 'telegram' : group.typeId });
    setShowSaved(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4">

        {/* ══════════════════════════════════════════════════════
            HERO / PAGE HEADER
        ══════════════════════════════════════════════════════ */}
        <div className="pt-6 pb-5">
          <div className="flex items-start gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="mt-1 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              aria-label="Go back"
            >
              <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
            </button>

            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-[11px] font-bold mb-2 border border-blue-200/60 dark:border-blue-800/40">
                <ShieldCheck size={11} />
                Curated for Tamil Nadu Students
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Study Resources
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed max-w-xl">
                Everything you need to prepare smarter — official portals, study materials, mock tests, classes and trusted communities.
              </p>

              {/* Resource count + saved toggle */}
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="text-blue-600 dark:text-blue-400 text-sm">{studyResources.length}+</span> trusted resources
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                <button
                  onClick={() => setShowSaved(!showSaved)}
                  className={`flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    showSaved
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400'
                  }`}
                >
                  <Heart size={12} className={showSaved ? 'fill-rose-600 dark:fill-rose-400' : ''} />
                  {savedIds.length > 0 ? `${savedIds.length} Saved` : 'Save Resources'}
                </button>
              </div>
            </div>
          </div>

          {/* ── Stats strip ─────────────────────────────────── */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar -mx-0.5 px-0.5">
            {statCounts.map(g => (
              <button
                key={g.typeId}
                onClick={() => handleStatClick(g)}
                title={g.desc}
                className={`
                  shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer
                  bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                  hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-sm
                  ${filters.type !== 'All' && (g.typeId === filters.type || (g.typeId === 'community' && (filters.type === 'telegram' || filters.type === 'whatsapp')))
                    ? 'border-blue-500 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-300'
                  }
                `}
              >
                <span className="text-base leading-none">{g.emoji}</span>
                <span>{g.label}</span>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-black bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  {g.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            SAVED RESOURCES VIEW
        ══════════════════════════════════════════════════════ */}
        {showSaved && (
          <SavedView
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onClose={() => setShowSaved(false)}
          />
        )}

        {!showSaved && (
          <>
            {/* ══════════════════════════════════════════════════
                RECOMMENDED FOR YOU (hidden when filtering)
            ══════════════════════════════════════════════════ */}
            {!isFiltering && (
              <RecommendedSection
                resources={featured}
                savedIds={savedIds}
                onToggleSave={toggleSave}
              />
            )}

            {/* ══════════════════════════════════════════════════
                FILTERS CARD
            ══════════════════════════════════════════════════ */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 md:p-5 mb-4">
              <ResourceFilters
                filters={filters}
                onFiltersChange={setFilters}
                sortBy={sortBy}
                onSortChange={setSortBy}
                totalCount={studyResources.length}
                filteredCount={filtered.length}
                onClearAll={clearAll}
              />
            </div>

            {/* ══════════════════════════════════════════════════
                RESOURCE DIRECTORY
            ══════════════════════════════════════════════════ */}
            {filtered.length === 0 ? (
              <EmptyState onClear={clearAll} />

            ) : isFiltering ? (
              /* ── Flat grid when filtering ── */
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
                  Showing{' '}
                  <span className="font-bold text-slate-800 dark:text-slate-200">{filtered.length}</span>
                  {' '}resource{filtered.length !== 1 ? 's' : ''}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filtered.map(r => (
                    <ResourceCard
                      key={r.id}
                      resource={r}
                      saved={savedIds.includes(r.id)}
                      onToggleSave={toggleSave}
                    />
                  ))}
                </div>
              </div>

            ) : (
              /* ── Sectioned view when not filtering ── */
              <div className="space-y-8">
                {SECTION_DEFS.map(section => {
                  const sectionResources = grouped[section.key];
                  if (!sectionResources || sectionResources.length === 0) return null;
                  return (
                    <div
                      key={section.key}
                      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 md:p-5"
                    >
                      <ResourceSection
                        section={section}
                        resources={sectionResources}
                        savedIds={savedIds}
                        onToggleSave={toggleSave}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* ══════════════════════════════════════════════════
                SAFETY / TRUST NOTE
            ══════════════════════════════════════════════════ */}
            <div className="mt-8 flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <ShieldCheck size={18} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">
                  EduNav Resource Safety
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  EduNav links to external resources for convenience. Always verify exam dates, eligibility
                  and application details from the{' '}
                  <strong className="text-slate-700 dark:text-slate-300 font-bold">official government notification</strong>.
                  We do not endorse exam-leak channels, pirated PDFs, suspicious APKs or
                  guaranteed-selection claims.
                </p>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
