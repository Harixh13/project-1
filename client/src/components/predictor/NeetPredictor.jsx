import React, { useState, useId } from 'react';
import {
  Stethoscope,
  ChevronDown,
  AlertCircle,
  Building,
  ExternalLink,
  Download,
  CheckCircle2,
  Sparkles,
  Info,
  SlidersHorizontal,
  HelpCircle,
  MapPin,
  Award,
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { ALL_STATES, NEET_DEMO_DATA_NOTICE } from '../../data/neetCutoffs';
import { predictNeetColleges, estimateAirFromScore } from '../../utils/neetPredictor';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function NeetPredictor() {
  const scoreInputId = useId();
  const airInputId = useId();
  const categorySelectId = useId();
  const stateSelectId = useId();
  const genderSelectId = useId();

  // Form State
  const [score, setScore] = useState("");
  const [air, setAir] = useState("");
  const [category, setCategory] = useState("General");
  const [state, setState] = useState("Tamil Nadu");
  const [gender, setGender] = useState("All");
  const [counsellingType, setCounsellingType] = useState("AIQ");
  const [course, setCourse] = useState("MBBS");

  // Output & UI State
  const [rawResults, setRawResults] = useState([]);
  const [submittedQuery, setSubmittedQuery] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filters and Sorting
  const [selectedChanceFilter, setSelectedChanceFilter] = useState("All");
  const [filterCourse, setFilterCourse] = useState("All");
  const [filterCollegeType, setFilterCollegeType] = useState("All");
  const [filterQuota, setFilterQuota] = useState("All");
  const [filterState, setFilterState] = useState("All");
  const [sortBy, setSortBy] = useState("best-chance");

  const categories = [
    { value: "General", label: "General (UR)" },
    { value: "OBC", label: "OBC (OBC-NCL)" },
    { value: "SC", label: "SC" },
    { value: "ST", label: "ST" },
    { value: "EWS", label: "EWS" },
    { value: "Other", label: "Other / PwD" }
  ];

  // Auto-estimate rank if score is entered and rank is empty
  const handleScoreChange = (val) => {
    setScore(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= 100 && parsed <= 720 && (!air || air === "")) {
      const estimated = estimateAirFromScore(parsed);
      if (estimated) {
        setAir(estimated.toString());
      }
    }
  };

  const handleEstimateRankClick = () => {
    const parsed = parseFloat(score);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 720) {
      const estimated = estimateAirFromScore(parsed);
      if (estimated) {
        setAir(estimated.toString());
      }
    } else {
      alert("Please enter a valid NEET score between 0 and 720 to estimate your rank.");
    }
  };

  const handlePredict = () => {
    setError(null);

    // Validation
    const parsedAir = parseInt(air, 10);
    if (!parsedAir || parsedAir <= 0 || parsedAir > 2500000) {
      setError("Please enter a valid All India Rank (AIR) between 1 and 2,500,000.");
      return;
    }

    if (score !== "") {
      const parsedScore = parseFloat(score);
      if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 720) {
        setError("NEET UG score must be between 0 and 720.");
        return;
      }
    }

    if (counsellingType === "State" && !state) {
      setError("Please select your Domicile State to view State Quota colleges.");
      return;
    }

    setLoading(true);
    setSearched(false);

    // Simulate clean realistic processing
    setTimeout(() => {
      try {
        const results = predictNeetColleges({
          score,
          air: parsedAir,
          category,
          state,
          gender,
          counsellingType,
          course
        });

        setRawResults(results);
        setSubmittedQuery({
          score: score ? `${score} / 720` : "Not Provided",
          air: parsedAir.toLocaleString(),
          category,
          state,
          gender: gender === "Female" ? "Female" : "Gender-Neutral",
          counsellingType: counsellingType === "AIQ" ? "All India Quota (AIQ 15%)" : `State Quota (${state})`,
          course
        });
        setSearched(true);
        // Reset interactive chance filter
        setSelectedChanceFilter("All");
        setFilterCourse(course);
        setFilterQuota("All");
        setFilterCollegeType("All");
        setFilterState("All");
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to generate NEET predictions.");
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  // Filter and Sort results
  const filteredResults = rawResults
    .filter(item => {
      // Interactive chance filter pill
      if (selectedChanceFilter !== "All" && item.chance !== selectedChanceFilter) {
        return false;
      }
      // Course filter
      if (filterCourse !== "All" && item.course.toUpperCase() !== filterCourse.toUpperCase()) {
        return false;
      }
      // College Type filter
      if (filterCollegeType !== "All" && item.collegeType.toLowerCase() !== filterCollegeType.toLowerCase()) {
        return false;
      }
      // Quota filter
      if (filterQuota !== "All" && item.counsellingType.toLowerCase() !== filterQuota.toLowerCase()) {
        return false;
      }
      // State filter
      if (filterState !== "All" && item.state.toLowerCase() !== filterState.toLowerCase()) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "best-chance") {
        const rankMap = { "High Chance": 1, "Moderate Chance": 2, "Low Chance": 3, "Very Competitive": 4 };
        if (rankMap[a.chance] !== rankMap[b.chance]) {
          return rankMap[a.chance] - rankMap[b.chance];
        }
        return a.historicalClosingRank - b.historicalClosingRank;
      } else if (sortBy === "closing-rank-asc") {
        return a.historicalClosingRank - b.historicalClosingRank;
      } else if (sortBy === "closing-rank-desc") {
        return b.historicalClosingRank - a.historicalClosingRank;
      } else if (sortBy === "name") {
        return a.collegeName.localeCompare(b.collegeName);
      } else if (sortBy === "govt-first") {
        const isGovtA = a.collegeType === "Government" || a.collegeType === "Central";
        const isGovtB = b.collegeType === "Government" || b.collegeType === "Central";
        if (isGovtA && !isGovtB) return -1;
        if (!isGovtA && isGovtB) return 1;
        return a.historicalClosingRank - b.historicalClosingRank;
      }
      return 0;
    });

  // Summary counts for interactive pills
  const counts = {
    high: rawResults.filter(r => r.chance === "High Chance").length,
    moderate: rawResults.filter(r => r.chance === "Moderate Chance").length,
    low: rawResults.filter(r => r.chance === "Low Chance").length,
    competitive: rawResults.filter(r => r.chance === "Very Competitive").length
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("NEET College Predictor Report — EduNav", 14, 15);
    doc.setFontSize(10);
    doc.text(
      `AIR: ${submittedQuery.air} | Category: ${submittedQuery.category} | Course: ${submittedQuery.course} | Quota: ${submittedQuery.counsellingType}`,
      14,
      22
    );
    doc.text("Disclaimer: Predictions are estimates based on historical closing-rank references and not admission guarantees.", 14, 27);

    const tableData = filteredResults.map(p => [
      p.collegeName,
      `${p.city}, ${p.state}`,
      p.course,
      p.collegeType,
      p.counsellingType,
      p.historicalClosingRank.toLocaleString(),
      p.chance
    ]);

    doc.autoTable({
      head: [["College", "Location", "Course", "Type", "Quota", "Closing Rank Ref", "Match Status"]],
      body: tableData,
      startY: 32,
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [13, 148, 136] }
    });

    doc.save(`edunav-neet-prediction-${air}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Notice (Section 6 Requirement) */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-2xl p-4 flex items-start sm:items-center justify-between gap-3 text-amber-800 dark:text-amber-300 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <Info size={18} className="shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            <strong className="font-semibold">Notice:</strong> {NEET_DEMO_DATA_NOTICE}
          </span>
        </div>
        <span className="shrink-0 bg-amber-200/60 dark:bg-amber-900/50 px-2 py-0.5 rounded text-[11px] font-bold">
          Ref: 2025/2026
        </span>
      </div>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800 flex items-center gap-1.5">
            <Stethoscope size={14} /> Medical & Dental Admissions
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mt-2">
          NEET College Predictor
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Check medical and dental colleges you may be eligible for based on your NEET rank, category, and counselling preferences.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* NEET Score */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={scoreInputId} className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                1. NEET UG Score (out of 720)
              </label>
              <button
                type="button"
                onClick={handleEstimateRankClick}
                className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
                title="Calculate estimated rank from your score"
              >
                <Sparkles size={12} /> Estimate AIR
              </button>
            </div>
            <input
              id={scoreInputId}
              type="number"
              min="0"
              max="720"
              value={score}
              onChange={e => handleScoreChange(e.target.value)}
              placeholder="e.g. 640"
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 outline-none font-bold text-lg"
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
              Optional but helps estimate rank range.
            </span>
          </div>

          {/* NEET AIR */}
          <div>
            <label htmlFor={airInputId} className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              2. NEET All India Rank (AIR) <span className="text-red-500">*</span>
            </label>
            <input
              id={airInputId}
              type="number"
              min="1"
              value={air}
              onChange={e => setAir(e.target.value)}
              placeholder="e.g. 12500"
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 outline-none font-bold text-lg"
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
              Primary metric used by MCC and State Authorities for seat allocation.
            </span>
          </div>

          {/* Category */}
          <div>
            <label htmlFor={categorySelectId} className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              3. Category
            </label>
            <div className="relative">
              <select
                id={categorySelectId}
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full p-4 appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 outline-none font-semibold text-base cursor-pointer"
              >
                {categories.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>

          {/* State / Domicile */}
          <div>
            <label htmlFor={stateSelectId} className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              4. State / Domicile
            </label>
            <div className="relative">
              <select
                id={stateSelectId}
                value={state}
                onChange={e => setState(e.target.value)}
                className="w-full p-4 appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 outline-none font-semibold text-base cursor-pointer"
              >
                {ALL_STATES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>

          {/* Gender */}
          <div>
            <label htmlFor={genderSelectId} className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              5. Gender
            </label>
            <div className="relative">
              <select
                id={genderSelectId}
                value={gender}
                onChange={e => setGender(e.target.value)}
                className="w-full p-4 appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 outline-none font-semibold text-base cursor-pointer"
              >
                <option value="All">All / Gender-Neutral</option>
                <option value="Female">Female (Includes Women-only colleges like LHMC)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>

          {/* Course */}
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              6. Course
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCourse("MBBS")}
                className={`p-3.5 rounded-xl font-bold text-sm border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  course === "MBBS"
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <Award size={16} /> MBBS
              </button>
              <button
                type="button"
                onClick={() => setCourse("BDS")}
                className={`p-3.5 rounded-xl font-bold text-sm border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  course === "BDS"
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <Award size={16} /> BDS (Dental)
              </button>
            </div>
          </div>
        </div>

        {/* Counselling Type (Section 2 - AIQ vs State Quota) */}
        <div className="mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
            7. Counselling Type
          </label>
          <div className="grid sm:grid-cols-2 gap-4">
            <div
              onClick={() => setCounsellingType("AIQ")}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                counsellingType === "AIQ"
                  ? "border-teal-500 bg-teal-50/50 dark:bg-teal-950/30"
                  : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  All India Quota (AIQ)
                </span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  counsellingType === "AIQ" ? "border-teal-600 bg-teal-600 text-white" : "border-slate-300"
                }`}>
                  {counsellingType === "AIQ" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                15% seats in all Government Medical Colleges nationwide, 100% seats in AIIMS, JIPMER, Central & Deemed Universities through MCC.
              </p>
            </div>

            <div
              onClick={() => setCounsellingType("State")}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                counsellingType === "State"
                  ? "border-teal-500 bg-teal-50/50 dark:bg-teal-950/30"
                  : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  State Quota (85%)
                </span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  counsellingType === "State" ? "border-teal-600 bg-teal-600 text-white" : "border-slate-300"
                }`}>
                  {counsellingType === "State" && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                85% institutional quota reserved for candidates holding domicile in <strong>{state || "your state"}</strong> and private state quota seats.
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handlePredict}
          disabled={loading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-teal-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg cursor-pointer"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Analyzing Cutoff Database...</span>
            </div>
          ) : (
            <>
              <span>Predict My Colleges</span>
              <ArrowRight size={20} />
            </>
          )}
        </button>

        {/* Inline Error */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-3 text-sm border border-red-200 dark:border-red-900">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* =========================================================================
          PREDICTION RESULTS SECTION (Section 3, 4, 8, 9)
         ========================================================================= */}
      {searched && (
        <div className="space-y-6 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Summary Header Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                  Analysis Complete
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  Your NEET Prediction
                </h3>
              </div>
              <button
                onClick={exportPDF}
                className="px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download size={16} /> Export NEET Report (PDF)
              </button>
            </div>

            {/* Student Query Tags */}
            {submittedQuery && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-4 text-xs">
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">All India Rank</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {submittedQuery.air}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">NEET Score</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {submittedQuery.score}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">Category</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {submittedQuery.category}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">Domicile State</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm truncate block" title={submittedQuery.state}>
                    {submittedQuery.state}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">Course</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {submittedQuery.course}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 font-medium block">Counselling</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm truncate block" title={submittedQuery.counsellingType}>
                    {counsellingType}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Result Summary Bar with Clickable Filter Pills (Section 9 Requirement) */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white text-base">
                  {rawResults.length} colleges found
                </span>
                {selectedChanceFilter !== "All" && (
                  <span className="text-xs bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 px-2 py-0.5 rounded-full font-medium">
                    Showing: {selectedChanceFilter}
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-400">Click a category pill below to filter</span>
            </div>

            {/* Clickable Chance Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedChanceFilter(selectedChanceFilter === "High Chance" ? "All" : "High Chance")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedChanceFilter === "High Chance"
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md scale-[1.02]"
                    : "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> HIGH CHANCE
                  </span>
                  <span className="font-black text-lg">{counts.high}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedChanceFilter(selectedChanceFilter === "Moderate Chance" ? "All" : "Moderate Chance")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedChanceFilter === "Moderate Chance"
                    ? "bg-amber-500 text-white border-amber-500 shadow-md scale-[1.02]"
                    : "bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60 hover:border-amber-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> MODERATE
                  </span>
                  <span className="font-black text-lg">{counts.moderate}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedChanceFilter(selectedChanceFilter === "Low Chance" ? "All" : "Low Chance")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedChanceFilter === "Low Chance"
                    ? "bg-orange-500 text-white border-orange-500 shadow-md scale-[1.02]"
                    : "bg-orange-50 dark:bg-orange-950/30 text-orange-800 dark:text-orange-300 border-orange-200 dark:border-orange-800/60 hover:border-orange-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> LOW CHANCE
                  </span>
                  <span className="font-black text-lg">{counts.low}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedChanceFilter(selectedChanceFilter === "Very Competitive" ? "All" : "Very Competitive")}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedChanceFilter === "Very Competitive"
                    ? "bg-rose-600 text-white border-rose-600 shadow-md scale-[1.02]"
                    : "bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800/60 hover:border-rose-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> COMPETITIVE
                  </span>
                  <span className="font-black text-lg">{counts.competitive}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Filter & Sort Bar (Section 8 Requirement) */}
          <div className="bg-slate-100 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <SlidersHorizontal size={14} /> Refine Results & Sorting
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
              {/* Filter: Course */}
              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Course</label>
                <select
                  value={filterCourse}
                  onChange={e => setFilterCourse(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium cursor-pointer"
                >
                  <option value="All">All Courses</option>
                  <option value="MBBS">MBBS</option>
                  <option value="BDS">BDS</option>
                </select>
              </div>

              {/* Filter: College Type */}
              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-400 mb-1 block">College Type</label>
                <select
                  value={filterCollegeType}
                  onChange={e => setFilterCollegeType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="Government">Government</option>
                  <option value="Central">Central / AIIMS</option>
                  <option value="Deemed">Deemed</option>
                  <option value="Private">Private</option>
                </select>
              </div>

              {/* Filter: Quota */}
              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Quota</label>
                <select
                  value={filterQuota}
                  onChange={e => setFilterQuota(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium cursor-pointer"
                >
                  <option value="All">All Quotas</option>
                  <option value="AIQ">All India Quota (AIQ)</option>
                  <option value="State">State Quota</option>
                </select>
              </div>

              {/* Filter: State */}
              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Location</label>
                <select
                  value={filterState}
                  onChange={e => setFilterState(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium cursor-pointer"
                >
                  <option value="All">All States</option>
                  {ALL_STATES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="col-span-2 sm:col-span-1">
                <label className="font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Sort By</label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold cursor-pointer"
                >
                  <option value="best-chance">Best Chance First</option>
                  <option value="closing-rank-asc">Closing Rank (Low to High)</option>
                  <option value="closing-rank-desc">Closing Rank (High to Low)</option>
                  <option value="govt-first">Government Colleges First</option>
                  <option value="name">College Name (A-Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* =========================================================================
              COLLEGE RESULT CARDS GRID (Section 4 Requirement)
             ========================================================================= */}
          <div className="space-y-4">
            {filteredResults.map(item => {
              const isHigh = item.chance === "High Chance";
              const isModerate = item.chance === "Moderate Chance";
              const isLow = item.chance === "Low Chance";

              const borderAccentColor = isHigh
                ? "bg-emerald-500"
                : isModerate
                ? "bg-amber-500"
                : isLow
                ? "bg-orange-500"
                : "bg-rose-500";

              return (
                <div
                  key={`${item.id}-${item.counsellingType}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 relative overflow-hidden group"
                >
                  {/* Left Chance Accent Strip */}
                  <div className={`absolute left-0 top-0 bottom-0 w-2 ${borderAccentColor}`} />

                  <div className="pl-3 sm:pl-4">
                    {/* Header Row: Badges & Chance Indicator */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {/* Course badge */}
                        <span className="bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-black px-2.5 py-0.5 rounded-md uppercase">
                          {item.course}
                        </span>
                        {/* College Type badge */}
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                          {item.collegeType}
                        </span>
                        {/* Quota badge */}
                        <span className="bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-[11px] font-semibold px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                          {item.counsellingType === "AIQ" ? "All India Quota (AIQ)" : "State Quota"}
                        </span>
                        {/* Location */}
                        <span className="text-slate-500 dark:text-slate-400 text-xs flex items-center gap-1 ml-1">
                          <MapPin size={12} /> {item.city}, {item.state}
                        </span>
                      </div>

                      {/* Chance Badge */}
                      <div>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${item.chanceBadge}`}>
                          <span className={`w-2 h-2 rounded-full ${borderAccentColor}`} />
                          {item.chance}
                        </span>
                      </div>
                    </div>

                    {/* College Name */}
                    <h4 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {item.collegeName}
                    </h4>

                    {/* Explanation Sentence (Section 3 & 4 Requirement: Transparent, No Guarantees) */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {item.chanceExplanation}
                    </p>

                    {/* Footer Metrics & CTA Row */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-6 text-xs">
                        <div>
                          <span className="text-slate-400 block font-medium">Historical Closing Rank</span>
                          <span className="font-bold text-slate-900 dark:text-white text-base">
                            AIR {item.historicalClosingRank.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-slate-400 ml-1">({item.round}, {item.year})</span>
                        </div>

                        {item.historicalCutoffScore && (
                          <div>
                            <span className="text-slate-400 block font-medium">Ref Cutoff Score</span>
                            <span className="font-bold text-slate-900 dark:text-white text-base">
                              {item.historicalCutoffScore} / 720
                            </span>
                          </div>
                        )}

                        <div>
                          <span className="text-slate-400 block font-medium">Your AIR</span>
                          <span className="font-bold text-teal-600 dark:text-teal-400 text-base">
                            AIR {item.studentAir.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* View College Official CTA */}
                      {item.sourceUrl && (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-900/50 px-3.5 py-2 rounded-xl transition-all border border-teal-200 dark:border-teal-800"
                        >
                          <span>View Official Portal</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Empty Results State */}
            {filteredResults.length === 0 && (
              <div className="text-center py-14 px-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                  <RotateCcw size={24} />
                </div>
                <h4 className="font-bold text-lg text-slate-800 dark:text-white">
                  No colleges matched the active filters
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Try clearing the category chance filter, switching between AIQ and State Quota, or expanding to both MBBS and BDS.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChanceFilter("All");
                    setFilterCourse("All");
                    setFilterCollegeType("All");
                    setFilterQuota("All");
                    setFilterState("All");
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

          {/* =========================================================================
              EXPLANATION SECTION (Section 7 Requirement)
             ========================================================================= */}
          <div className="bg-slate-100 dark:bg-slate-900/60 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-bold text-base md:text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="text-teal-600 dark:text-teal-400" size={20} />
              How this prediction works
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Your prediction is based on historical cutoff patterns. Actual admission depends on the current year's counselling, vacancies, category, quota, and competition.
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong className="text-slate-900 dark:text-white block mb-1">Annual Cutoff Shifts</strong>
                Closing ranks fluctuate each year based on exam paper difficulty, candidate scores, and newly approved medical seats.
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong className="text-slate-900 dark:text-white block mb-1">Quota & Domicile Impact</strong>
                15% All India Quota (AIQ) opens seats across all states, whereas 85% State Quota requires valid state domicile.
              </div>

              <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700">
                <strong className="text-slate-900 dark:text-white block mb-1">Round-Wise Progression</strong>
                Cutoffs expand from Round 1 to Round 2, Round 3, and stray vacancy rounds as higher-ranked students finalize seats.
              </div>
            </div>
          </div>

          {/* =========================================================================
              EDUCATIONAL DISCLAIMER (Section 13 Requirement)
             ========================================================================= */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
              <strong>Disclaimer:</strong> EduNav predictions are estimates based on historical cutoff references and should not be treated as admission guarantees. Always verify current counselling rules, seat availability, and official cutoff information through the relevant official counselling authority (e.g., MCC at mcc.nic.in or state selection committees).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
