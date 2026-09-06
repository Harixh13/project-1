import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  Trophy,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Calendar,
  ExternalLink,
  Building,
  GraduationCap
} from 'lucide-react';
import { scholarships } from '../data/scholarships';

export default function Scholarships() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openSchemeId, setOpenSchemeId] = useState(1); // Default open first one

  const categories = ["All", "TN State Govt", "Central / AICTE", "Private / Foundation"];

  const toggleScheme = (id) => {
    setOpenSchemeId(openSchemeId === id ? null : id);
  };

  const filtered = scholarships.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.eligibility.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 pb-20 transition-colors duration-200">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <ArrowLeft size={22} className="text-slate-600 dark:text-slate-400" />
          </button>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-1 border border-emerald-200 dark:border-emerald-800/40">
              <Trophy size={14} /> Financial Aid & Government Schemes 2026
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Scholarships & Fee Waivers
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              Discover fee concessions, monthly allowances, and merit scholarships for 12th passed students.
            </p>
          </div>
        </div>

        {/* Search and Category Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by scholarship name, government department, or eligibility..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all shadow-sm text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* List of Scholarships */}
        <div className="space-y-4">
          {filtered.map(item => {
            const isOpen = openSchemeId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all hover:shadow-md"
              >
                <div
                  onClick={() => toggleScheme(item.id)}
                  className="p-5 flex items-start justify-between cursor-pointer bg-white dark:bg-slate-900 active:bg-slate-50 dark:active:bg-slate-800/60"
                >
                  <div className="flex gap-4">
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl h-fit shrink-0">
                      <Trophy size={24} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                          {item.category}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Calendar size={12} /> {item.deadline}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Building size={13} /> {item.provider}
                      </p>
                      <div className="pt-1">
                        <span className="inline-block bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs px-2.5 py-1 rounded-lg font-extrabold">
                          {item.amount}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-slate-400 mt-2 shrink-0">
                    {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                  </div>
                </div>

                {isOpen && (
                  <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/20 space-y-4">
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-2 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" /> Eligibility Criteria
                      </h4>
                      <ul className="space-y-1.5 pl-1">
                        {item.eligibility.map((crit, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <span className="text-emerald-500 font-bold mt-0.5">â€¢</span>
                            <span>{crit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.documents && item.documents.length > 0 && (
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-2 flex items-center gap-2">
                          <FileText size={16} className="text-blue-500" /> Key Required Documents
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {item.documents.map((doc, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700"
                            >
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <strong className="text-slate-700 dark:text-slate-300">Application Timeline:</strong> {item.deadline}
                      </div>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        Apply on Official Portal <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
              <GraduationCap size={40} className="mx-auto mb-2 opacity-40" />
              <p className="font-bold text-base text-slate-700 dark:text-slate-300">No scholarships found</p>
              <p className="text-xs text-slate-400 mt-1">Try resetting the category filter or searching different terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}