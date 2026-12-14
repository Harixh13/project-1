# Implementation roadmap
16-week proposal; estimates depend on dataset access and team capacity. Phase 2 is documentation only.
| Weeks | Work | Acceptance gate |
|---|---|---|
| 1–2 | Baseline build/lint, dependency scan, auth and authorization fixes | Reproducible build; invalid tokens and cross-user writes rejected |
| 2–5 | API integration, PostgreSQL staging, profile persistence | Migration rehearsal; session and ownership tests pass |
| 2–6 | Official TNEA/MCC/TN data acquisition and review | Provenance, schema checks, duplicate checks; no demo rows |
| 4–7 | Responsive UI, accessibility, existing routes preserved | Regression tests and keyboard navigation |
| 6–10 | Historical matching, cutoff model, career recommender | Time-split evaluation, baseline comparison, explanations |
| 10–13 | Placement skill gaps; optional RAG | Rubric and grounded-answer tests |
| 12–15 | QA, privacy, performance, pilot with consent | No unresolved critical defects; measured results |
| 15–16 | Report, viva, approved release | Explicit owner approval before merge or deploy |
P0 backlog: A01–A05, verify database exposure A08, baseline tests. P1: A06–A11, verified imports, profile, admission API. P2: career assessment, dashboard, placement analysis. Stretch: RAG, adaptive tests, voice interviews, mobile app.
Definition of done: reviewed code, tests, documentation, no secret exposure, source provenance, accessible UI, reproducible results. Each feature gets its own commit/PR to edunav-v2; main merge requires separate approval. No issues or PRs created during this phase.