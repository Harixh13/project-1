import React, { useState, useEffect } from 'react';
import { TrendingUp, ChevronDown, AlertCircle, Building, ExternalLink, Download } from 'lucide-react';
import { tneaCutoffs } from '../../data/tneaCutoffs';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function EngineeringPredictor() {
  const [cutoff, setCutoff] = useState("");
  const [branch, setBranch] = useState("");
  const [community, setCommunity] = useState("OC");
  const [predictions, setPredictions] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [branches, setBranches] = useState([]);
  const [govtOnly, setGovtOnly] = useState(false);
  const [sortBy, setSortBy] = useState("cutoff");

  const communities = ["OC", "BC", "BCM", "MBC", "SC", "SCA", "ST"];

  useEffect(() => {
    const uniqueBranches = [...new Set(tneaCutoffs.map(b => b.branch))]
      .sort()
      .map(b => ({ code: b, name: b }));
    if (uniqueBranches.length > 0) {
      setBranches(uniqueBranches);
      setBranch(uniqueBranches[0].code);
    }
  }, []);

  const handlePredict = async () => {
    const val = parseFloat(cutoff);
    if (!val || val < 70 || val > 200) {
      alert("Please enter a valid cutoff between 70 and 200");
      return;
    }
    setLoading(true);
    setError(null);
    setSearched(false);

    setTimeout(() => {
      try {
        let matches = tneaCutoffs.filter(c => c.branch === branch && c.community === community && c.verified === true);
        if (!matches.length) { setPredictions([]); setError("No verified cutoff records for this branch and community. Consult official TNEA counselling data."); return; }
        matches = matches.filter(c => c.cutoff <= val + 5);

        let results = matches.map(c => {
          let label = "Safe";
          const diff = c.cutoff - val;
          if (diff > 2) label = "Reach";
          else if (diff > 0) label = "Ambitious";
          else if (diff > -2) label = "Match";
          else label = "Safe";

          return {
            id: c.id,
            cutoff: c.cutoff,
            community: community,
            college: {
              name: c.college,
              district: c.region,
              type: c.type,
              code: c.code
            },
            branch: { name: c.branch },
            label: label
          };
        });

        if (govtOnly) {
          results = results.filter(r => r.college.type === "Govt" || r.college.type === "Govt Aided");
        }

        if (sortBy === "region") {
          results.sort((a, b) => a.college.district.localeCompare(b.college.district) || b.cutoff - a.cutoff);
        } else {
          results.sort((a, b) => b.cutoff - a.cutoff);
        }

        setPredictions(results);
        setSearched(true);
      } catch (err) {
        console.error(err);
        setError("Failed to generate predictions.");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text(`TNEA Prediction Report for Cutoff: ${cutoff} (${community})`, 14, 15);
    const tableData = predictions.map(p => [
      p.college.name,
      p.college.district,
      p.branch.name,
      p.cutoff,
      p.college.type,
      p.label
    ]);
    doc.autoTable({
      head: [["College", "District", "Branch", "Cutoff 2025", "Type", "Status"]],
      body: tableData,
      startY: 20
    });
    doc.save("my-college-matches.pdf");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
            Engineering & TNEA
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mt-2">
            <TrendingUp className="text-blue-500" />
            Engineering Cutoff Predictor 3.0
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Calculate your aggregate and discover top engineering colleges when verified category-specific TNEA records are available.
          </p>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">
              Normalized Cutoff (out of 200)
            </label>
            <input
              type="number"
              value={cutoff}
              onChange={e => setCutoff(e.target.value)}
              placeholder="e.g. 190"
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 outline-none font-bold text-xl"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">
              Community
            </label>
            <div className="relative">
              <select
                value={community}
                onChange={e => setCommunity(e.target.value)}
                className="w-full p-4 appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 outline-none font-bold text-lg cursor-pointer"
              >
                {communities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">
              Preferred Branch
            </label>
            <div className="relative">
              <select
                value={branch}
                onChange={e => setBranch(e.target.value)}
                className="w-full p-4 appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 outline-none font-bold text-lg cursor-pointer"
              >
                {branches.length > 0 ? (
                  branches.map(b => (
                    <option key={b.code} value={b.code}>{b.name}</option>
                  ))
                ) : (
                  <option>Loading...</option>
                )}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handlePredict}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? "Searching Database..." : "Predict Applicable Colleges"}
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-2 text-sm">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Explore Top Colleges (Live Data) */}
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <TrendingUp size={20} className="text-green-500" />
          Explore Top Colleges (Live Data)
        </h2>

        <div className="grid gap-4">
          <a
            href="https://pickmycollege.co.in/rank/chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:scale-[1.02] hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                <Building size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Top Colleges in Chennai</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Based on student's choices in TNEA 2024 counselling.
                </p>
              </div>
            </div>
            <ExternalLink className="text-slate-400 group-hover:text-blue-500 transition-colors" />
          </a>

          <a
            href="https://pickmycollege.co.in/rank/coimbatore"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:scale-[1.02] hover:shadow-lg hover:border-orange-200 dark:hover:border-orange-800 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                <Building size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Top Colleges in Coimbatore</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Based on student's choices in TNEA 2024 counselling.
                </p>
              </div>
            </div>
            <ExternalLink className="text-slate-400 group-hover:text-orange-500 transition-colors" />
          </a>

          <a
            href="https://pickmycollege.co.in/rank/tamilnadu"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:scale-[1.02] hover:shadow-lg hover:border-green-200 dark:hover:border-green-800 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                <Building size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Top Colleges in Tamil Nadu</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Based on student's choices in TNEA 2024 counselling.
                </p>
              </div>
            </div>
            <ExternalLink className="text-slate-400 group-hover:text-green-500 transition-colors" />
          </a>
        </div>
      </div>

      {/* Prediction Results */}
      {searched && (
        <div className="space-y-4 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100 dark:bg-slate-900 p-3 rounded-2xl gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => setGovtOnly(!govtOnly)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                  govtOnly
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                }`}
              >
                Govt Colleges Only
              </button>

              <button
                onClick={exportPDF}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 cursor-pointer"
              >
                <Download size={16} /> Export PDF
              </button>
            </div>

            <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">
              Found {predictions.length} Colleges
            </span>
          </div>

          <div className="space-y-4">
            {predictions.map(item => {
              const isSafe = item.label === "Safe" || item.label === "Match";
              const badgeColor =
                item.label === "Safe"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : item.label === "Match"
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  : item.label === "Ambitious"
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

              return (
                <div
                  key={`${item.college.code}-${item.branch.name}`}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${isSafe ? "bg-green-500" : "bg-orange-500"}`}></div>
                  <div className="flex justify-between items-start pl-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border border-slate-200 dark:border-slate-700">
                          Code: {item.college.code}
                        </span>
                        <span className="bg-slate-50 dark:bg-slate-800 text-slate-500 text-[10px] px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                          {item.college.type}
                        </span>
                        <span className="bg-slate-50 dark:bg-slate-800 text-slate-500 text-[10px] px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                          {item.college.district}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-slate-800 dark:text-white leading-tight">
                        {item.college.name}
                      </h3>
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                        {item.branch.name}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold mb-1 px-2 py-1 rounded-full ${badgeColor}`}>
                        {item.label}
                      </span>
                      <div className="text-2xl font-black text-slate-800 dark:text-white mt-1">
                        {item.cutoff}
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">2025 Cutoff</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {predictions.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p className="font-bold text-lg">No colleges found matching your criteria.</p>
                <p className="text-sm">Try adjusting your cutoff or checking other branches.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
