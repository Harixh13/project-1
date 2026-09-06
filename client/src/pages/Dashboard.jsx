import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Calculator,
  Calendar,
  GraduationCap,
  Trophy,
  BookOpen,
  ArrowRight,
  X,
  Search,
  ExternalLink,
  Building,
  CheckCircle2,
  Clock,
  Landmark,
  Stethoscope
} from 'lucide-react';
import logo from '../assets/logo.png';

export default function Dashboard() {
  const { user } = useAuth();
  const [interests, setInterests] = useState({});
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedCalendarTab, setSelectedCalendarTab] = useState("All");
  const [calendarSearch, setCalendarSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('userInterests');
    if (saved) {
      try {
        setInterests(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const paths = [];
  if (interests.tnea) paths.push("Engineering");
  if (interests.tnpsc) paths.push("TN State Govt");
  if (interests.central) paths.push("Central Govt");

  const subtitle = paths.length > 0
    ? `Based on your quiz: ${paths.join(" + ")} path`
    : "Explore your career options below";

  const showEngineering = interests.tnea !== false || interests.skipped;

  // Complete, up-to-date 2026 Examination & Counselling Schedule
  const fullExamSchedule = [
    {
      id: 1,
      title: "JEE Main 2026 (Session 1)",
      date: "Jan 22 - Jan 31, 2026",
      shortDate: "Jan 22-31",
      category: "Engineering",
      body: "National Testing Agency (NTA)",
      stage: "Exam Conducted",
      color: "red",
      status: "Session 1 Complete",
      description: "For admission to NITs, IIITs, CFTIs and eligibility for JEE Advanced.",
      link: "https://jeemain.nta.nic.in/"
    },
    {
      id: 2,
      title: "JEE Main 2026 (Session 2)",
      date: "Apr 01 - Apr 10, 2026",
      shortDate: "Apr 01-10",
      category: "Engineering",
      body: "National Testing Agency (NTA)",
      stage: "Admit Card / Exam",
      color: "red",
      status: "Upcoming Exam",
      description: "Final session for JEE Main score calculation and AIR rank list.",
      link: "https://jeemain.nta.nic.in/"
    },
    {
      id: 3,
      title: "NEET UG 2026 Examination",
      date: "May 03, 2026 (Sunday)",
      shortDate: "May 03",
      category: "Medical",
      body: "National Testing Agency (NTA)",
      stage: "National Entrance",
      color: "emerald",
      status: "Crucial Medical Date",
      description: "Mandatory single window entrance for MBBS, BDS, AYUSH, and Veterinary seats across India.",
      link: "https://exams.nta.ac.in/NEET/"
    },
    {
      id: 4,
      title: "CUET UG 2026 (Central Universities)",
      date: "May 15 - May 31, 2026",
      shortDate: "May 15-31",
      category: "Central Govt",
      body: "NTA / UGC",
      stage: "Application & Exam",
      color: "orange",
      status: "Registrations Open",
      description: "Common admission test for Central Universities, Delhi University, BHU, and JNU degrees.",
      link: "https://cuetug.ntaonline.in/"
    },
    {
      id: 5,
      title: "TNEA 2026 Online Registration Window",
      date: "May 05 - Jun 06, 2026",
      shortDate: "May 05 - Jun 06",
      category: "Engineering",
      body: "Directorate of Technical Education (DOTE TN)",
      stage: "Single Window Portal",
      color: "blue",
      status: "Tamil Nadu Engineering",
      description: "Online application registration and certificate upload for 500+ Anna University affiliated colleges.",
      link: "https://www.tneaonline.org/"
    },
    {
      id: 6,
      title: "UPSC Civil Services Prelims 2026",
      date: "May 24, 2026 (Sunday)",
      shortDate: "May 24",
      category: "Central Govt",
      body: "Union Public Service Commission",
      stage: "Preliminary Exam",
      color: "orange",
      status: "National Service",
      description: "Recruitment test for IAS, IPS, IFS, IRS, and Group 'A' Central Civil Services.",
      link: "https://upsc.gov.in/"
    },
    {
      id: 7,
      title: "TNEA 2026 Random Number & Rank List",
      date: "Jun 12 - Jul 10, 2026",
      shortDate: "Jun 12 - Jul 10",
      category: "Engineering",
      body: "DOTE Tamil Nadu",
      stage: "Merit Rank List",
      color: "blue",
      status: "Cutoff Verification",
      description: "Release of overall rank, community rank, and 7.5% government school preferential quota ranks.",
      link: "https://www.tneaonline.org/"
    },
    {
      id: 8,
      title: "TNPSC Group 4 2026 Exam",
      date: "Jun 15, 2026 (Tentative)",
      shortDate: "Jun 15",
      category: "State Govt",
      body: "TN Public Service Commission",
      stage: "State Direct Recruitment",
      color: "purple",
      status: "10th/12th Eligibility",
      description: "Direct recruitment exam for VAO, Junior Assistant, Typist, and Bill Collector vacancies.",
      link: "https://www.tnpsc.gov.in/"
    },
    {
      id: 9,
      title: "SSC CGL 2026 Tier-1 Examination",
      date: "Jun - Jul 2026",
      shortDate: "Jun - Jul",
      category: "Central Govt",
      body: "Staff Selection Commission (SSC)",
      stage: "Tier-1 Computer Exam",
      color: "orange",
      status: "Central Govt Posts",
      description: "Combined Graduate Level exam for Assistant Section Officer, Income Tax Inspector, and Excise.",
      link: "https://ssc.gov.in/"
    },
    {
      id: 10,
      title: "TNEA 2026 General Counselling Rounds",
      date: "Jul 22 - Aug 30, 2026",
      shortDate: "Jul 22 - Aug 30",
      category: "Engineering",
      body: "TNEA Committee",
      stage: "Choice Filling & Seat Allotment",
      color: "blue",
      status: "Online Counselling",
      description: "Round 1 to Round 3 choice filling, tentative allotment, and college reporting.",
      link: "https://www.tneaonline.org/"
    },
    {
      id: 11,
      title: "TN Teacher Eligibility Test (TNTET)",
      date: "Jul 12, 2026",
      shortDate: "Jul 12",
      category: "State Govt",
      body: "Teachers Recruitment Board (TRB)",
      stage: "Eligibility Test",
      color: "purple",
      status: "Paper 1 & Paper 2",
      description: "Qualifying exam for Secondary Grade Teachers (1st-5th) and Graduate Teachers (6th-8th).",
      link: "https://trb.tn.gov.in/"
    },
    {
      id: 12,
      title: "TNPSC Group 2 & 2A Services (Prelims)",
      date: "Oct 18, 2026",
      shortDate: "Oct 18",
      category: "State Govt",
      body: "TNPSC",
      stage: "State Executive Posts",
      color: "purple",
      status: "Annual Planner",
      description: "Recruitment for Sub-Registrar, Municipal Commissioner, Revenue Inspector, and Assistants.",
      link: "https://www.tnpsc.gov.in/"
    }
  ];

  const calendarCategories = ["All", "Engineering", "Medical", "State Govt", "Central Govt"];

  const filteredCalendar = fullExamSchedule.filter(item => {
    const matchesCategory = selectedCalendarTab === "All" || item.category === selectedCalendarTab;
    const matchesSearch =
      item.title.toLowerCase().includes(calendarSearch.toLowerCase()) ||
      item.body.toLowerCase().includes(calendarSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(calendarSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayName = user?.name?.split(" ")[0] || "Demo";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 pb-24 md:pb-10 relative transition-colors duration-200">
      {/* Header Welcome Banner */}
      <header className="max-w-4xl mx-auto mb-8 pt-4 flex justify-between items-center md:items-center">
        <div className="flex-1 pr-4">
          <img src={logo} alt="EduNav" className="h-10 md:h-12 w-auto mb-2 object-contain" />
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Welcome, {displayName}! <span role="img" aria-label="wave">&#128075;</span>
          </h1>
          <p className="text-brand-600 dark:text-brand-400 font-medium bg-brand-50 dark:bg-brand-900/30 inline-block px-3 py-1 rounded-full text-xs md:text-sm mt-1">
            {subtitle}
          </p>
        </div>

        {user?.picture ? (
          <div className="block shrink-0">
            <img
              src={user.picture}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 md:border-4 border-white dark:border-slate-800 shadow-lg object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`;
              }}
            />
          </div>
        ) : (
          <div className="block shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full border-2 md:border-4 border-white dark:border-slate-800 shadow-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg md:text-xl">
            {displayName.charAt(0).toUpperCase()}
          </div>
        )}
      </header>

      {/* 4 Dashboard Cards Grid */}
      <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
        {/* Card 1: Cutoff Predictor */}
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-teal-700 dark:from-blue-700 dark:via-indigo-800 dark:to-teal-900 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-15 transform group-hover:scale-110 transition-transform">
            <Calculator size={100} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-semibold">
              <GraduationCap size={15} />
              <span>Engineering & NEET Medical</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">College Predictors</h2>
            <p className="text-blue-100 mb-5 text-sm">
              Predict eligible colleges and courses based on your entrance marks, ranks, and historical cutoff benchmarks.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/predictor?tab=engineering"
                className="inline-flex items-center gap-1.5 bg-white text-blue-700 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm hover:bg-blue-50 transition-colors shadow-sm"
              >
                <span>Engineering Predictor</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/predictor?tab=neet"
                className="inline-flex items-center gap-1.5 bg-teal-500/30 hover:bg-teal-500/40 text-white border border-white/30 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-colors"
              >
                <Stethoscope size={15} />
                <span>🩺 NEET Predictor</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2: Important Dates (Updated Active Schedule Preview) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 relative group hover:border-orange-200 dark:hover:border-orange-900 transition-colors">
          <div className="absolute top-4 right-4 text-orange-200 dark:text-orange-900/50 group-hover:text-orange-100 dark:group-hover:text-orange-800 transition-colors">
            <Calendar size={60} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-xl">
                <Calendar size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Important Dates</h2>
                <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                  2026 Exam Timeline
                </span>
              </div>
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-5 text-xs sm:text-sm">
              Stay on top of active registration windows and counselling deadlines for 2026.
            </p>

            {/* Quick Timeline Preview items */}
            <div className="space-y-2.5 mb-6">
              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>NEET UG (National)</span>
                </div>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400">May 03</span>
              </div>

              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>TNEA Reg (Anna Univ)</span>
                </div>
                <span className="font-extrabold text-blue-600 dark:text-blue-400">May 05 - Jun 06</span>
              </div>

              <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  <span>UPSC Civil Services</span>
                </div>
                <span className="font-extrabold text-orange-600 dark:text-orange-400">May 24</span>
              </div>
            </div>

            <button
              onClick={() => setCalendarOpen(true)}
              className="w-full py-3 rounded-xl border-2 border-orange-100 dark:border-orange-900/50 text-orange-600 dark:text-orange-400 font-bold hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors cursor-pointer text-sm flex items-center justify-center gap-1.5"
            >
              <span>View All 12+ Exam Schedules</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Card 3: Scholarships */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 bg-white/20 w-fit px-3 py-1 rounded-full text-sm font-medium">
              <Trophy size={16} />
              <span>Financial Aid & Schemes</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Scholarships</h2>
            <p className="text-emerald-100 mb-4 text-xs sm:text-sm">
              Check eligibility for TN First Graduate, Pudhumai Penn, 7.5% Quota, AICTE Pragati, and Post-Matric.
            </p>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 bg-white/10 px-4 py-2.5 rounded-xl backdrop-blur-sm text-white font-bold hover:bg-white/20 transition-colors text-sm"
            >
              Explore 10+ Schemes <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Card 4: Study Resources */}
        <Link
          to="/resources"
          className="bg-indigo-50 dark:bg-slate-900 rounded-3xl p-6 border-2 border-indigo-100 dark:border-indigo-900/30 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all group cursor-pointer block"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <BookOpen size={24} />
            </div>
            <ArrowRight className="text-indigo-300 dark:text-indigo-700 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Study Resources</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
            Access 12+ curated PDFs, syllabus guides, and Samacheer Kalvi notes.
          </p>
        </Link>

        {/* Card 5: Government Exams */}
        <Link
          to="/government-exams"
          className="bg-orange-50 dark:bg-slate-900 rounded-3xl p-6 border-2 border-orange-100 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-500/50 transition-all group cursor-pointer block md:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-xl">
                <Landmark size={24} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wide">2026 Recruitment</span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Government Exams</h2>
              </div>
            </div>
            <ArrowRight className="text-orange-300 dark:text-orange-700 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-4">
            Find government exams, check eligibility, important dates and apply — UPSC, SSC, TNPSC, Banking, Railways, Defence and more.
          </p>
          <div className="flex flex-wrap gap-2">
            {['🏛️ UPSC IAS', '📝 SSC CGL', '🎯 TNPSC', '🏦 IBPS PO', '🚂 RRB NTPC', '🪖 AFCAT'].map(tag => (
              <span key={tag} className="text-[11px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded-md">{tag}</span>
            ))}
          </div>
        </Link>
      </div>

      {/* 2026 Exam Calendar Interactive Modal */}
      {calendarOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-t-3xl md:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-300 border border-slate-200 dark:border-slate-800">
            {/* Modal Sticky Header */}
            <div className="sticky top-0 bg-white dark:bg-slate-900 z-20 p-5 md:p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider mb-0.5">
                  <Calendar size={13} /> Official Calendar & Deadlines
                </div>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">
                  2026 Entrance Exams & Counselling
                </h2>
              </div>
              <button
                onClick={() => setCalendarOpen(false)}
                className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <X size={20} className="text-slate-600 dark:text-slate-400" />
              </button>
            </div>

            <div className="p-5 md:p-6 space-y-5">
              {/* Search & Tabs */}
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search exam (NEET, TNEA, JEE, TNPSC, UPSC)..."
                    value={calendarSearch}
                    onChange={e => setCalendarSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-xs sm:text-sm outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {calendarCategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCalendarTab(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedCalendarTab === cat
                          ? "bg-orange-600 text-white shadow-sm"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline Items */}
              <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 space-y-6 pt-2">
                {filteredCalendar.map((item) => (
                  <div key={item.id} className="relative pl-7">
                    <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 ring-2 bg-white dark:bg-slate-900 ring-${item.color}-500`}>
                      <div className={`w-full h-full rounded-full bg-${item.color}-500 opacity-70`}></div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-[11px] font-extrabold uppercase tracking-wide text-${item.color}-600 dark:text-${item.color}-400 bg-${item.color}-50 dark:bg-${item.color}-900/20 px-2.5 py-0.5 rounded-full`}>
                          {item.date}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                          {item.stage}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-base">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                          <Building size={12} /> {item.body}
                        </p>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>

                      <div className="pt-1 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-medium">
                          Status: <strong className="text-slate-700 dark:text-slate-300">{item.status}</strong>
                        </span>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          Official Portal <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredCalendar.length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    <p className="text-sm font-bold">No exams found matching your filter.</p>
                  </div>
                )}
              </div>

              {/* Bottom Preparation Action */}
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                <div>
                  <h4 className="font-bold text-indigo-950 dark:text-white text-sm">Start Preparing Now</h4>
                  <p className="text-indigo-600 dark:text-indigo-300 text-xs">
                    Download official syllabus guides, previous papers, and study resources.
                  </p>
                </div>
                <Link
                  to="/resources"
                  onClick={() => setCalendarOpen(false)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors whitespace-nowrap text-xs sm:text-sm shadow-sm"
                >
                  View Study Resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}