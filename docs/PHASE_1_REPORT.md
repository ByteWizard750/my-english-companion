# Phase 1 · English teaching academy

**Educational foundation accepted for publication. Visual refinement remains open.** Local walkthrough available separately · [Browse browser captures](academy/) · [Launch instructions](../README.md)

## What changed

A learner can start Simple present from Home, hear a rule with an installed local English voice, compare tenses, request Telugu help, construct sentences, recover from mistakes, rehearse two guided answers and a free response, then take an eight-item check. Journey and Progress reflect the work completed. The first revision is due on the next local calendar day.

[Technical architecture v2](ARCHITECTURE.md) still governs React, TypeScript, Tailwind, Vite, the PWA, Django, DRF, PostgreSQL, privacy and service boundaries. [Education v3](EDUCATION_V3.md) was copied byte-for-byte and supersedes the older curriculum and learner experience. The latest request supersedes fixed drill counts. The previous six-level outline has been retired. Prior captures in screenshots/ are historical. Use academy/ for this version.

### Reference coverage

This comparison uses the supplied study’s evidence labels and the previously inspected public Supernova listing. Private account flows, exact lesson scripts, grading and effectiveness were not independently verified.

| Reference behaviour | Current implementation |
|---|---|
| Understand → build → guided talk → free talk → spaced return | All five stages run locally. A separate check closes the initial class. |
| Teacher, language bridge and grammar demonstration | Scripted Maya, three assistance modes, optional examples and voice replay, colour and text labels, comparisons and tense controls. |
| Drills with feedback | Typed, tile, choice, correction, matching, vocabulary, transformations and listening tasks. Finite accepted forms and rule-specific repairs are local design choices. |
| Open conversation, pronunciation and personalised correction | Scripted situations and explicitly self-confirmed speaking. No microphone access, speech analysis, live AI or claims of exact parity. |
| Later recall and progression | Configurable day offsets, overdue queue, separate completion and evidence. No placement, certification, tested retention model or automated test-out. |

## Curriculum and classroom

The [versioned map](../frontend/src/course.ts) contains four levels, 24 units, 33 distinct grammar topics, unit themes, vocabulary and sound targets, and the prerequisite graph. G24 recurs in a later unit. Six grammar chapters and two skill classes are playable. The other 27 grammar topics, capstones and expanded content are planned. The twelve-chapter target is a future milestone. All playable classes are reachable directly, including Level 2 for an intermediate learner.

| Class | Teaching focus | Practical application |
|---|---|---|
| [G5 · Simple present](academy/explanation-390.png) | Habit timeline and third-person endings | Compare two mornings |
| [G10 · Simple past](academy/G10-390.png) | Regular and irregular changes | Narrate a trip |
| [G4 · Articles](academy/G4-390.png) | First mention, known object and vowel sounds | Describe purchases |
| [G7 · In, on, at](academy/prepositions-390.png) | Position diagram and time scale | Arrange a meeting |
| [G9 · Questions](academy/G9-390.png) | Statement, helper and question order | Interview a neighbour |
| [G14 · Agreement](academy/G14-390.png) | Identify the head noun | Describe a group |
| [K1 · Kitchen](academy/K1-390.png) | Ten illustrated terms, bilingual cards, contextual answers and later picture recall | Explain meal preparation |
| [VW · /v/ and /w/](academy/VW-390.png) | Lip cues, eight paired listening choices, repetition and text fallback | Describe a village |

These are compact adaptations of the examples. Some proposed tasks use simpler equivalents, including selectable comparisons and individual picture prompts instead of full scene simulations, and self-review in place of a spoken rubric. Illustration and audio availability need learner testing. The listening choices require local playback or assisted practice. Only completed playback can contribute independent listening evidence. No conclusions are drawn about a learner’s accent.

### Director, remediation and evidence

The [Lesson Director](../frontend/src/director.ts) accepts typed events and an explicit local day. Its transitions determine the item, feedback branch, practice, assessment and due date. [The classroom](../frontend/src/Lesson.tsx) renders the stage, manages transient responses and speaking self-checks, and dispatches actions. [The board](../frontend/src/Board.tsx) separates visual explanations from checking. Display choices and lesson runs survive reload. A paused exercise resumes without retaining its unsubmitted answer.

- Learners see the objective, a prerequisite refresher, a worked rule, examples and optional playback before drills. Four core prompts precede optional work. At least two unaided first-try successes allow skipping the remaining drills. Each lesson has five or six prompts and a bounded repair opportunity per core item. After two misses, an isolated contrast and prerequisite explanation are available. After three, the learner can review a model and advance without earning a correct answer. There is no punitive lockout.
- Checks normalise punctuation, case, spacing, common contractions and selected time-phrase orders. Authored alternatives include both “in a bank” and “at a bank”. Partial matches trigger a retry. Open-ended natural wording can fall outside the matcher. Its decision applies only to this exercise. Further language review and a larger equivalence bank are needed.
- Telugu-supported mode opens early assistance. Bilingual mode offers a Telugu-labelled control. English-focused mode uses English controls. The prompt ladder moves from full explanation to a shorter cue, targeted help and an English-only task with help still available. Assistance never deducts points or prevents completion. Explicit help distinguishes supported answers from first-try independent evidence.
- Each class has two guided rehearsals and one open speaking task. The simulated controls capture nothing. A turn counts as a self-confirmation only. The review interface explicitly identifies unavailable transcripts, grammar analysis and pronunciation assessment.
- Five learning states plus provisional mastery are derived from actual preview activity. Completion requires working through the check. Demonstrated understanding currently requires 7/8 independent grammar responses, 8/10 kitchen responses or 6/8 listening responses. Provisional grammar mastery additionally requires three successful independent scheduled reviews. These are uncalibrated product rules. No CEFR, vocabulary retention, confidence or speaking proficiency is inferred.
- Day zero is first completion according to the device’s local calendar. Reviews fall on days 1, 2, 4, 7, 14 and 30. The day number uses calendar components to avoid DST duration shifts. A late review advances one interval and sets the next due date to the later of the original target and tomorrow. A model-assisted return advances the schedule without independent evidence. Replays preserve the schedule. No reminders or server jobs run.

### Design, teacher and accessibility

The teal teaching surface, gold action, uncluttered daily entry and persistent class header replace the purple promotional layout. The original SVG teacher uses a new adult portrait, glasses and jacket. React maps eleven states to CSS poses and expressions, including correction, explanation, pause and recovery. This remains a stylised vector prototype. Expressions are discrete and several share movement. Motion is independent of audio. There is no realistic avatar or lip synchronisation.

SVG allows local control of facial layers without additional rig assets. Rive and Lottie remain candidates if an artist supplies a better rig. A 3D runtime would require additional GPU and device testing. Audio-driven and video options require speech events, consent and provider evaluation. The current Maya component can be replaced while keeping the mood interface. Diagram art is local. Lucide symbols use the package ISC licence. DM Sans and Noto Sans Telugu are bundled under SIL OFL. No third-party course material or character assets were copied.

## Review evidence

The 72.68-second local recording is a real 390 × 844 Chrome session. It shows the entire G5 class with an incorrect answer, hint, retry, drills, simulated oral turns, all eight checks, completion, Journey and Progress. It contains no audio or personal recordings. The video stays local under the existing Git ignore rule. Revision was tested separately by advancing the browser clock one day.

| Area | Actual application captures |
|---|---|
| Entry and map | [Home](academy/home-390.png) · [Desktop](academy/home-1366.png) · [Tablet](academy/home-820.png) · [Path](academy/journey-390.png) · [Level 1 list](academy/all-units-390.png) · [Level 2](academy/level-2-390.png) · [Level 3](academy/level-3-390.png) · [Level 4](academy/level-4-390.png) |
| Teaching | [Introduction](academy/classroom-390.png) · [Motion enabled](academy/motion-390.png) · [Timeline](academy/timeline-390.png) · [Telugu](academy/telugu-390.png) · [Large text](academy/large-lesson-360.png) |
| Practice | [Translation](academy/translation-390.png) · [Arrangement](academy/arrange-390.png) · [Feedback](academy/feedback-390.png) · [Repair](academy/targeted-390.png) · [Resume](academy/resumed-390.png) |
| Speaking | [Guided](academy/guided-390.png) · [Follow-up](academy/follow-up-390.png) · [Free](academy/free-390.png) · [Studio](academy/studio-390.png) · [Teacher](academy/conversation-390.png) |
| Outcomes | [Assessment](academy/assessment-390.png) · [Completion](academy/complete-390.png) · [Updated path](academy/updated-390.png) · [Progress](academy/evidence-390.png) · [Due](academy/due-390.png) · [Recall](academy/revision-390.png) · [Rescheduled](academy/rescheduled-390.png) |

### Verification

- Frontend 19 tests, Django 6 tests and offline benchmark 6 tests passed. Lint, formatting, strict TypeScript, production build, Django checks and migration drift checks passed. npm audit and pip-audit found no known vulnerabilities. pip check found no broken requirements. Common token and private-key pattern scanning found no matches among candidate text files.
- Production Chrome tests exercise all eight lessons, explanations, Telugu, mistakes, targeted practice, independent answers, reload, pause, speaking self-checks, assessments, a next-day review, profile reset and offline navigation. The keyboard test separately exercises typed submission, tile construction, skipping optional work, speaking controls and listening fallback. The browser tests use supplied answer keys for positive paths. They verify execution, not pedagogical validity.
- Responsive checks cover 360, 390, 412, 820 and 1366 px. Enlarged text with Telugu assistance was checked on five routes at 360 px. Twenty-three axe scans at 390 px found no violations in the tested states. No full WCAG conformance claim. Safe-area CSS is present. Physical Android, TalkBack, keyboard occlusion, real voice quality, installation and updates need manual validation.
- One unthrottled desktop Chrome sample at 390 × 844 measured first contentful paint at 276 ms and 60.1 fps across 120 frames while opening the teaching board. The p95 frame interval was 16.8 ms. Reduced motion left zero active animations. These are desktop measurements. Production gzip sizes were 103.30 kB initial JS, 10.92 kB session JS and 8.27 kB CSS. Workbox precached 10 entries totalling 438.66 KiB.

## Contracts for later phases

The client contract in director.ts includes lesson version, item identity, stage, objective, prompt, assistance, ephemeral learner input, teacher intent, explanations, hints, Telugu, speaking prompts, expression and playback rate. Speech recognition, synthesis and validated assessment have separate interfaces. These are preparation only. A future adapter must validate generated teaching text against the active objective and fall back to authored text on invalid output. It must never write the verdict, next stage, curriculum, or mastery. Only the Director should apply evidence. The provisional provider decisions and privacy gates from [Phase 0.5](research/PHASE_0_5_REPORT.md) still apply.

**Proposed Django and PostgreSQL boundaries**

| Domain | Proposed records and constraints |
|---|---|
| Curriculum | Immutable curriculum version → ordered level → unit → chapter → lesson script. Link a skill graph with explicit prerequisites, versioned items, acceptable alternatives, examples, Telugu review status, media licences and rule cards. An assessment references an ordered set of versioned items and a rubric. |
| Learner state | Owner-scoped language and playback preferences, chapter progress, active lesson run, state token, version, cursor and pause state. Unique learner and skill evidence records reference attempts, modality, help, independence and date. |
| Attempts and reviews | Append minimal outcomes with owner, run, item, event ID and idempotency key. Apply completion, skill update and review schedule in one transaction. Persist calendar timezone, origin date, interval version, due date and completed returns. |
| Teacher and speech | Separate consent-scoped interaction events, instruction version, provider, validation outcome and fallback reason. Avoid raw audio and transcripts by default. Require explicit retention, deletion, access isolation and provider clearance before any storage. |

Proposed authenticated routes under /api/v1 include GET curriculum/path, today/plan, review/due and progress/skills. POST lesson-runs starts or resumes a pinned script. Answer, event and complete actions accept an idempotency key and expected state token. The server returns verdict, feedback timeline, next state, evidence change and a new token. Later review answers, placement, test-out and offline reconciliation should use the same ownership and replay protections. No routes, auth, migrations or provider SDKs were added.

**Migration strategy.** The local key companion.demo.3 stores a sanitised cursor, counters, flags and review dates. No learner answer strings or audio are persisted. Preferences remain separate. Earlier six-level demo data is isolated and reset removes it. Do not silently merge shared-device activity into an account. With explicit future consent, import only portable preferences and compatible cursors after server validation. Preserve preview outcomes as unverified or discard them, then collect fresh evidence. Use version-specific item IDs and a reviewed crosswalk when content is reordered. Fail closed on incompatible versions.

## Delivery and next decision

The original v2 file is unchanged. Changes from the previous local preview include README, DECISIONS, this report, EDUCATION_V3, academy captures, frontend/src/{App,App.test,Board,Lesson,Maya,Pages,Session,preview,ui}.tsx, course.ts, director.ts, main.tsx, academy.css, the manifest/theme configuration and e2e scripts. Existing Phase 1 changes to the package files, PWA checks, welcome, fixtures and shared CSS remain in the working tree. Backend, benchmark and Git history are unchanged. The Phase 1 publication checkpoint is v0.3.0, based on fac123c.

Launch from the prepared frontend directory using Node 22.13+ on the 22 line and npm run dev. Open http://localhost:5173/ or the printed URL. See README for initial setup and the optional Django connection check. Reproduce the review with Google Chrome and Playwright FFmpeg after building.

```sh
npm run lint
npm test
npm run build
npm run review
node e2e/interaction.mjs
node e2e/perf.mjs
npm run review -- --record
```

**Readiness.** Educational architecture accepted as the starting point for Phase 2. Before authenticated progress, approve the visual experience and schema, have a native Telugu reviewer check all copy, have an English educator vet drills and equivalent answers, validate sound examples across Indian-English voices, calibrate thresholds and intervals with learners, and complete physical-device tests. No provider calls or deployment.
