# Static audit findings
Baseline: 7c6c4b9bac3680e9906e4117f894ab665f9f0828. Findings from Phase 1 core source inspection; not a penetration test or exhaustive review.
| ID | Priority | Evidence | Remediation / acceptance |
|---|---|---|---|
| A01 | P0 | server/index.js: interests endpoint accepts email without authentication | Session-derived identity; cross-user write denied |
| A02 | P0 | AuthContext.jsx decodes ID token locally; server expects access token | Verify signature, issuer, audience, expiry server-side; reject invalid tokens |
| A03 | P0 | EngineeringPredictor.jsx filters branch and cutoff but not community | Exact category matching; missing category returns insufficient data |
| A04 | P0 | server/prisma/seed.js generates BC cutoff as OC minus 1.5 | Isolate synthetic fixtures; never publish |
| A05 | P0 | neetCutoffs.js explicitly demo; neetPredictor.js uses category multipliers and static AIR mapping | Verified year/category/quota/round records; no fabricated fallback |
| A06 | P1 | governmentExams.js defaults status date to 2026-09-05 | Current clock, IST date boundaries and deterministic tests |
| A07 | P1 | AuthContext.jsx stores tokens and shared interests in localStorage | Secure session cookies, per-user persistence and guest isolation |
| A08 | P1 | server/prisma/dev.db tracked | Inspect locally for personal data; approved remediation including history if necessary |
| A09 | P1 | server/index.js unrestricted CORS, limited validation | Allowlist, schema validation, rate limits, safe logs |
| A10 | P1 | Quiz.jsx relative API; vite.config.js dev-only proxy | Explicit production routing; sync failures visible |
| A11 | P1 | server predictor hardcodes 2025; schema lacks round/quota | Versioned datasets and consistent API |
| A12 | P2 | Quiz.jsx four yes/no questions; static resources and deadlines | Structured assessment and admin-reviewed updates |
| A13 | P2 | SignIn.jsx placeholder privacy/terms; demo account | Real privacy notice, consent and isolated guest |
| A14 | P2 | package scripts lack working automated test suite | Build, lint, unit, integration and E2E gates |
Engineering dataset: 84 records, 26 unique codes, 2025 only. NEET: 71 reference records, 2025 labels. Counts from prior static inspection; source accuracy not independently verified.
Pending: full file review, dependency audit, DB contents, runtime/build, live browser, production configuration, external source validation. Public OAuth client ID is not itself a secret. No exploit testing performed.