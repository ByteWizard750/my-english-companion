# Approved phase sequence
Stop for independent review and explicit approval at every boundary.

- 0 — Architecture and project foundation.
- 0.5 — AI and speech benchmarking per VALIDATION_PLAN. Compare candidates and recommend primary and fallback options before integration.
- 1 — Premium UI/UX and design system, including physical Android PWA review.
- 2 — Authentication and personalised onboarding with consent and owner isolation.
- 3 — AI tutor and voice conversations with basic Telugu assistance.
- 4 — Pronunciation Studio gated by human calibration.
- 5 — Expanded Telugu-English learning bridge.
- 6 — Interactive lessons and real-life scenarios.
- 7 — Adaptive learning and editable memory. Start with mastery tracking and simple revision scheduling. Evaluate FSRS later.
- 8 — Mature gamification and progress analytics. Optional XP, achievements, badges, missions, gentle streaks, milestones and personal recognition grounded in genuine learning. No missed-day penalties or default leaderboards.
- 9 — Production testing, optimisation and deployment.
- 10 — Real-world learner feedback and continuous improvement.

## Ownership (future Django modules)
accounts owns identity and sessions. learners owns profile, consent and editable memory. curriculum owns scenarios and activities. conversations owns turns and review. pronunciation owns measured attempts and conservative feedback. telugu_bridge owns reviewed bilingual content. adaptive schedules revision. gamification owns rewards and milestones. analytics aggregates events. ai_orchestration validates prompts, budgets and outputs. providers translates vendor protocols. jobs handles deferred execution. Pass IDs through service calls and keep writes in the owning module.
