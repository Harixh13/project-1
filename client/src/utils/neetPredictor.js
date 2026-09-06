import { neetCutoffs } from '../data/neetCutoffs.js';

/**
 * Approximate score to estimated All India Rank (AIR) reference table.
 * Helpful for students who know their raw marks out of 720 and need an estimated rank.
 */
export function estimateAirFromScore(score) {
  const s = parseFloat(score);
  if (isNaN(s) || s < 0) return null;
  if (s >= 715) return 60;
  if (s >= 710) return 200;
  if (s >= 700) return 650;
  if (s >= 690) return 1500;
  if (s >= 680) return 2800;
  if (s >= 670) return 4500;
  if (s >= 655) return 8200;
  if (s >= 640) return 13500;
  if (s >= 625) return 21000;
  if (s >= 610) return 29500;
  if (s >= 595) return 40000;
  if (s >= 575) return 55000;
  if (s >= 550) return 75000;
  if (s >= 520) return 102000;
  if (s >= 480) return 142000;
  if (s >= 440) return 195000;
  if (s >= 400) return 260000;
  if (s >= 350) return 360000;
  if (s >= 300) return 490000;
  if (s >= 250) return 650000;
  if (s >= 200) return 850000;
  if (s >= 150) return 1100000;
  return 1450000;
}

/**
 * Category relaxation multipliers for colleges that only have a General cutoff in reference data.
 * This ensures that SC/ST/OBC students receive realistic qualitative predictions.
 */
const CATEGORY_MULTIPLIERS = {
  General: 1.0,
  EWS: 1.15,
  OBC: 1.25,
  SC: 3.2,
  ST: 4.5,
  Other: 1.5
};

/**
 * Predicts realistic medical / dental college options based on student NEET inputs.
 * 
 * IMPORTANT: Predictions are strictly qualitative estimates based on historical references.
 * Never promises "Guaranteed Admission" or "100% Chance".
 * 
 * @param {Object} params
 * @param {number|string} params.score - NEET UG score (0 - 720)
 * @param {number|string} params.air - NEET All India Rank
 * @param {string} params.category - "General" | "OBC" | "SC" | "ST" | "EWS" | "Other"
 * @param {string} params.state - Domicile State
 * @param {string} params.gender - "All" | "Female"
 * @param {string} params.counsellingType - "AIQ" | "State"
 * @param {string} params.course - "MBBS" | "BDS" | "All"
 * 
 * @returns {Array<Object>} List of evaluated college matches with chance tier, explanation, and details.
 */
export function predictNeetColleges({
  score,
  air,
  category = "General",
  state = "",
  gender = "All",
  counsellingType = "AIQ",
  course = "MBBS"
}) {
  const studentAir = parseInt(air, 10);
  if (!studentAir || studentAir <= 0) {
    throw new Error("A valid All India Rank (AIR) greater than 0 is required.");
  }

  const studentScore = parseFloat(score) || null;

  // Filter base candidates matching course, gender, quota, and state eligibility
  const eligibleColleges = neetCutoffs.filter(item => {
    // Course match
    if (course && course !== "All" && item.course.toUpperCase() !== course.toUpperCase()) {
      return false;
    }

    // Gender eligibility (e.g. Lady Hardinge is female-only)
    if (item.gender === "Female" && gender !== "Female") {
      return false;
    }

    // Counselling Type & State matching
    if (counsellingType === "AIQ") {
      if (item.counsellingType !== "AIQ") return false;
    } else if (counsellingType === "State") {
      if (item.counsellingType !== "State") return false;
      if (state && item.state.toLowerCase() !== state.toLowerCase()) return false;
    }

    return true;
  });

  // Group by college + course + counselling to avoid duplicate lines and pick the most relevant category entry
  const processed = [];
  const seenKeys = new Set();

  for (const college of eligibleColleges) {
    const key = `${college.collegeName}-${college.course}-${college.counsellingType}`;
    if (seenKeys.has(key)) continue;

    // Find if an exact category record exists for this college
    const exactCategoryMatch = eligibleColleges.find(
      c => c.collegeName === college.collegeName &&
           c.course === college.course &&
           c.counsellingType === college.counsellingType &&
           c.category.toLowerCase() === category.toLowerCase()
    );

    const ref = exactCategoryMatch || college;
    seenKeys.add(key);

    // Compute effective historical closing rank
    let effectiveClosingRank = ref.closingRank;
    if (!exactCategoryMatch && ref.category === "General" && category !== "General") {
      const mult = CATEGORY_MULTIPLIERS[category] || 1.0;
      effectiveClosingRank = Math.round(ref.closingRank * mult);
    }

    // Calculate ratio = studentAir / effectiveClosingRank
    const ratio = studentAir / effectiveClosingRank;
    const rankDiff = effectiveClosingRank - studentAir; // positive = student rank is better

    let chance = "Moderate Chance";
    let chanceBadge = "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800";
    let chanceColor = "amber";
    let chanceExplanation = "";

    if (ratio <= 0.90) {
      chance = "High Chance";
      chanceBadge = "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
      chanceColor = "emerald";
      chanceExplanation = `Your AIR (${studentAir.toLocaleString()}) is comfortably within the previous closing rank (${effectiveClosingRank.toLocaleString()}). Strong eligibility based on historical trends.`;
    } else if (ratio <= 1.08) {
      chance = "Moderate Chance";
      chanceBadge = "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800";
      chanceColor = "amber";
      chanceExplanation = `Your AIR (${studentAir.toLocaleString()}) is very close to the historical closing rank (${effectiveClosingRank.toLocaleString()}). Favorable opportunity in Round 2 or Round 3 counselling.`;
    } else if (ratio <= 1.25) {
      chance = "Low Chance";
      chanceBadge = "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800";
      chanceColor = "orange";
      chanceExplanation = `Your AIR (${studentAir.toLocaleString()}) is slightly beyond the previous closing rank (${effectiveClosingRank.toLocaleString()}). Seat availability will depend on vacancy shifts and mop-up rounds.`;
    } else {
      chance = "Very Competitive";
      chanceBadge = "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200 dark:border-rose-800";
      chanceColor = "rose";
      chanceExplanation = `Historical closing rank (${effectiveClosingRank.toLocaleString()}) was significantly more competitive. Admission is highly ambitious based on past cutoff trends.`;
    }

    processed.push({
      id: ref.id,
      collegeName: ref.collegeName,
      city: ref.city,
      state: ref.state,
      course: ref.course,
      collegeType: ref.collegeType,
      counsellingType: ref.counsellingType,
      quota: ref.quota,
      category: exactCategoryMatch ? ref.category : `${category} (Ref)`,
      year: ref.year,
      round: ref.round,
      historicalClosingRank: effectiveClosingRank,
      historicalCutoffScore: ref.cutoffScore,
      studentAir: studentAir,
      studentScore: studentScore,
      rankDiff: rankDiff,
      ratio: ratio,
      chance: chance,
      chanceBadge: chanceBadge,
      chanceColor: chanceColor,
      chanceExplanation: chanceExplanation,
      sourceUrl: ref.sourceUrl,
      verifiedDate: ref.verifiedDate
    });
  }

  // Default sorting: High Chance -> Moderate -> Low -> Very Competitive, then closing rank
  const chancePriority = {
    "High Chance": 1,
    "Moderate Chance": 2,
    "Low Chance": 3,
    "Very Competitive": 4
  };

  processed.sort((a, b) => {
    if (chancePriority[a.chance] !== chancePriority[b.chance]) {
      return chancePriority[a.chance] - chancePriority[b.chance];
    }
    return a.historicalClosingRank - b.historicalClosingRank;
  });

  return processed;
}
