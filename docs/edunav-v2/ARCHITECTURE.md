# Proposed architecture
Retain React 19/Vite/Tailwind and Node/Express/Prisma. Migrate SQLite to PostgreSQL only after approval; provider undecided. Add Python ML service only when data and baseline justify it. Keep Netlify frontend; backend hosting undecided.
```mermaid
flowchart TD
 U[Student or guest] --> F[React frontend]
 A[Admin] --> F
 F --> E[Express API]
 E --> P[(PostgreSQL)]
 E --> M[Optional Python ML service]
 E --> R[Optional grounded AI mentor]
 I[Reviewed data imports] --> P
 M --> P
 R --> P
```
Modules: auth/profile; admission matching; career assessment; exams/resources/scholarships; placement skill gaps; admin data review. RAG and mock interviews are stretch goals.
API proposal: POST /api/v1/auth/google, POST /api/v1/auth/logout, GET/PATCH /api/v1/me, POST /api/v1/admissions/matches, POST /api/v1/assessments, GET /api/v1/careers/recommendations, GET /api/v1/exams, GET /api/v1/resources, POST /api/v1/resume/analysis, POST /api/v1/admin/imports. Validate payloads; pagination; consistent errors; versioned responses with source and model version. No endpoints implemented.
Security: verify Google ID token server-side, use opaque revocable session with HttpOnly Secure cookie; CSRF protection for writes, exact origin allowlist, role checks and ownership checks; no credentials in browser storage or logs. Prefer same-origin API proxy after hosting review. Guest mode never writes to another user's data. Minimize student data; consent, export/delete, retention policy; no sensitive profile data to LLM by default. For minors, review applicable consent requirements before pilot.
ADR: retain stack to reduce rewrite risk; PostgreSQL for relational constraints; historical matching first, ML only if evaluated; verified sources before RAG. Separate development/staging/production credentials. No deployment in Phase 2.