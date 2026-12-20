# Phase 0.5A · Provider research and shortlist

20 December 2026 · Independent review requested · No provider selected

## Foundation
Clean develop and annotated v0.1.0 resolved to 5d196b72b16d73af2205f49db6ad10a0f2855b25. GitHub API returned completed/success for [main](https://github.com/ByteWizard750/my-english-companion/actions/runs/50603745114), [develop](https://github.com/ByteWizard750/my-english-companion/actions/runs/50603758732) and [tag](https://github.com/ByteWizard750/my-english-companion/actions/runs/50603754483). Created local feature/ai-benchmarking from develop. Reviewed AGENTS, Revision 2, decisions, validation plan, roadmap and Phase 0 report. Documentation changes only.

## Recommendation for review
Start with a learner who can stop, think and retry without being interrupted. Keep the current PWA and a single tutor behind a turn-based pipeline as controls. Evaluate Indian English intelligibility before choosing a scorer. A vendor listing en-IN does not establish valid phone feedback. The fallback is a useful listening and repetition exercise without a score.

|Question|Evidence and decision impact|
|---|---|
|Can the tutor safely point to a specific sound?|[Locale matrix](PRONUNCIATION_CAPABILITY_MATRIX.md) separates names, scores, stress, fluency and prosody. Test en-IN against en-US and blinded listener judgements. Speechace is conditional on rights and retention.|
|Will it preserve a learner’s words?|[Provider matrix](PROVIDER_CAPABILITY_MATRIX.md) covers five tutor families, regional speech, synthesis and translation. Test verbatim and code-mixed modes separately. Do not generate grammar corrections from rewritten text.|
|Would live speech improve learning?|[Architecture comparison](VOICE_ARCHITECTURE_COMPARISON.md) distinguishes early audio from a complete helpful answer. Native and streaming alternatives must preserve the ability to inspect evidence.|
|Can a phone deliver it?|[Mobile feasibility](MOBILE_AUDIO_FEASIBILITY.md) identifies route changes, interruption, codec and lifecycle gates. No migration without a reproduced failure.|
|May personal data leave the device?|[Privacy matrix](PROVIDER_PRIVACY_MATRIX.md) identifies retention, opt-out, processing and contract gaps. No provider is cleared for learner data.|
|What could one month cost?|[Estimates](OPERATING_COST_ESTIMATES.md) use one learner, 30 days and explicit paid meters. At 20 minutes/day the reference variable estimate is $5.83 / ₹538 including a hypothetical assessment rate, before hosting and taxes.|
|What makes the product useful?|[Competitor review](COMPETITOR_ANALYSIS.md) suggests pairing voluntary Telugu help with an intelligibility-focused retry and delayed transfer to a different situation. No outcome claims.|

## Research boundary and handoff
The [evidence register](RESEARCH_SOURCES.md) distinguishes documented capabilities and provider assertions from human validation. No live measurements, comparative quality scores, data collection, API calls to candidate services, SDK installations, infrastructure changes or deployment. Public catalogue review cannot settle tenant availability, commercial permissions, accent fairness, regional speech quality, real latency or phone compatibility.

The [shortlist and proposed protocol](BENCHMARK_SHORTLIST.md) define the next review. Before Phase 0.5B, approve trial scope, spend cap, permitted data, reviewers, acceptance thresholds and publication permissions. No trials authorised by this report.
