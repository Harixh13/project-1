# Proposed logical database design (not a migration)
PostgreSQL + Prisma; UUID/CUID identifiers, UTC timestamps, explicit foreign keys. Existing User, College, Branch, CommunityCutoff remain unchanged in this phase.
| Entity | Key fields / constraints |
|---|---|
| User | id, googleSub unique, email, role, createdAt |
| Session | id, userId FK, tokenHash unique, expiresAt, revokedAt |
| StudentProfile | userId unique FK, educationStage, interests JSON, consentVersion |
| College | id, authority, officialCode, name, district, state, type; unique authority+code |
| Program | id, authority, code, name, degree; unique authority+code |
| CounsellingRound | id, authority, year, roundCode; unique authority+year+roundCode |
| AdmissionCutoff | collegeId, programId, roundId, category, quota, eligibilityGroup, metricType, closingValue, sourceId, importId; unique combination within dataset version |
| DataSource | id, authority, URL, retrievedAt, checksum, licenseNote |
| ImportHistory | id, sourceId, datasetVersion, status, rowCounts, reviewedBy, reviewedAt |
| Career | id, title, description, taxonomyVersion |
| Skill | id, canonicalName unique |
| CareerSkill | careerId, skillId, weight; composite key |
| Assessment | id, version, rubric JSON |
| AssessmentResult | id, userId, assessmentId, answers JSON, scores JSON |
| Roadmap | id, userId, careerId, version |
| StudentProgress | id, roadmapId, taskKey, status; unique roadmapId+taskKey |
| Exam | id, authority, cycle, application dates, status, sourceId |
| Scholarship | id, eligibility JSON, deadline, sourceId |
| Resource | id, title, URL, sourceId, verifiedAt |
| ResumeAnalysis | id, userId, targetCareerId, extractedSkills JSON, expiresAt |
| PlacementAssessment | id, userId, rubricVersion, scores JSON |
Admission metric: TNEA marks 0–200, NEET AIR positive integer; do not mix metrics. Category/quota/round codes authority-specific; unknown is explicit, not General. Index authority/year/round/category/quota/program and college. Preserve original source row and version; approved imports immutable. No synthetic rows in production.
Migration plan: inspect SQLite locally, backup, map official identifiers, create staging migration, import sanitized users only if lawful, reconcile row counts and duplicates, test rollback; no migration executed. Avoid retaining raw resumes; delete derived records on user request. Restrict access to category data and avoid collecting it in profiles unless necessary.