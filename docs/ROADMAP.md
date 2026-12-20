# Approved phase sequence
Use one comprehensive prompt per major phase, handle subtasks autonomously and report once for independent review before publication.

- 0 — Architecture and project foundation.
- 0.5 — AI technology research, evaluation and provisional selection. Live checks gate affected features, not unrelated UI.
- 1 — Premium UI/UX, mobile experience and design system, including physical Android PWA review.
- 2 — Authentication and personalised onboarding with consent and owner isolation.
- 3 — AI tutor and voice conversations with basic Telugu assistance.
- 4 — Pronunciation Studio gated by human calibration.
- 5 — Expanded Telugu-English learning bridge. Interactive lessons and real-life scenarios.
- 6 — Adaptive learning and editable learner memory. Start with mastery tracking and simple revision scheduling. Evaluate FSRS later.
- 7 — Mature gamification and progress analytics. Optional XP, achievements, badges, missions, gentle streaks, milestones and personal recognition grounded in genuine learning. No missed-day penalties or default leaderboards.
- 8 — Production testing, optimisation and deployment.
- 9 — Real-world learner feedback and continuous improvements.

## Ownership (future Django modules)
accounts owns identity and sessions. learners owns profile, consent and editable memory. curriculum owns scenarios and activities. conversations owns turns and review. pronunciation owns measured attempts and conservative feedback. telugu_bridge owns reviewed bilingual content. adaptive schedules revision. gamification owns rewards and milestones. analytics aggregates events. ai_orchestration validates prompts, budgets and outputs. providers translates vendor protocols. jobs handles deferred execution. Pass IDs through service calls and keep writes in the owning module.
