# My English Companion · Teaching experience review

Local frontend work based on `feature/phase-2-personalised-learning` at `cd1b654`. That Phase 2 commit already existed on the remote before this redesign. No changes to history, deployment, backend, schema, content grading or scheduling. No commercial provider calls or real student records.

## Review the experience

Open [the app](http://localhost:5173/) and use **Explore local preview** for a quick look. Choose Continue learning, Begin class, then open the three-scene story. Change the speaker at breakfast and move the timeline to Past. Try a wrong translation, open a hint, then reconstruct the sentence. Sign in separately for persisted onboarding and review dates. The simulated voice flow never requests microphone access.

[Teaching recording](studio-lesson.webm) · [Private learner journey](studio-journey.webm) · [Classroom and responsive captures](studio-preview/) · [Account captures](studio/)

These are actual local Chrome sessions with authored examples and temporary synthetic accounts. The recordings are silent browser captures. Browser tests accelerate typing, simulate a due date and expire sessions in the isolated test database. The teaching recording uses the separate demonstration mode. The signed-in recording shows the real server-backed progression. WebM files stay local.

| Start and learn | Practise and review |
|---|---|
| [Sign in](studio/signin.png) · [Welcome](studio/welcome.png) · [Goals](studio/goals.png) · [Daily rhythm](studio/daily.png) | [Placement](studio/placement.png) · [Recommendation](studio/recommended.png) · [Personalised Home](studio/home.png) |
| [Journey](studio-preview/journey-390.png) · [List](studio-preview/all-units-390.png) · [Level 4](studio-preview/level-4-390.png) | [Rule](studio-preview/explanation-390.png) · [Timeline](studio-preview/timeline-390.png) · [Story](studio-preview/story-390.png) |
| [Translation](studio-preview/translation-390.png) · [Correction](studio-preview/feedback-390.png) · [Telugu](studio-preview/telugu-390.png) | [Construction](studio-preview/arrange-390.png) · [Remediation](studio-preview/targeted-390.png) · [Resume](studio/resume.png) |
| [Guided speaking](studio-preview/guided-390.png) · [Free speaking](studio-preview/free-390.png) · [Assessment](studio-preview/assessment-390.png) | [Conversation](studio-preview/conversation-390.png) · [Listening](studio-preview/listening-390.png) · [Speaking](studio-preview/speaking-390.png) · [Studio](studio-preview/studio-390.png) |
| [Completion](studio/completion.png) · [Progress](studio/progress.png) · [Review due](studio/due.png) | [Recall](studio/recall.png) · [Rescheduled](studio/reviewed.png) · [Profile](studio/profile-360.png) · [Edit](studio/profile-edit.png) |

## Research and design decisions

I viewed public imagery in Chrome. These are visual comparisons. They do not establish how other apps grade answers or which software powers their characters.

- [Supernova](https://mwm.ai/apps/supernova-ai-spoken-english/6447939054) was the main reference. I inspected the teacher greeting and choice screen, a worked correction thread and a voice-turn example with replay. The classroom couples each teacher turn to the current task. The separate chat keeps sample corrections and transcript available on demand. The v3 educational sequence remains authoritative.
- [Praktika quick chat](https://praktika.it.malavida.com/android/) showed a prominent human character and a short path to speaking. [Headspace](https://www.theappfuel.com/examples/headspace_navigation) used expansive art and a single start action. [Duolingo’s review path](https://blog.duolingo.com/how-to-review-lessons-on-duolingo/) showed spatial sequencing. Here chapter nodes link to units and a list remains available. [Apple Fitness+](https://www.apple.com/ca/newsroom/2020/12/apple-fitness-plus-the-next-era-of-fitness-is-here-and-everyones-invited/) framed activity around instructors. I also viewed [Apple’s homepage](https://www.apple.com/) and [Loora’s introduction](https://www.loora.com/).
- I viewed small public previews of [ELSA coverage](https://www.techtudo.com.br/listas/2023/07/curte-inteligencia-artificial-veja-7-apps-que-voce-deveria-baixar-agora-edapps.ghtml), [Loora coverage](https://cellphones.com.vn/sforum/loora-ai), [Dribbble English layouts](https://dribbble.com/tags/english-app), [Behance Splash](https://www.behance.net/gallery/173213365/Splash-English-Learning-App), [Rive tooling](https://www.linkedin.com/posts/dave-kiehl-2523a1b_motiondesign-rive-characteranimation-activity-7226709732000944128-f0-X) and [LottieFiles voice animation](https://lottiefiles.com/). The last informed the illustrative waveform. No reference assets ship in this app.
- Limitations include unavailable direct Speak, ELSA, Supernova and Awwwards pages in the browser attempt. A similarly named chat app was excluded as evidence for Speak. Figma Community blocked search access. A Mobbin homepage thumbnail did not expose its flow library. I did not sign into private products, verify their live interactions or inspect proprietary rigs. The public imagery and supplied v3 study were the basis for comparison.

## Visual system and interactions

The design pairs a travel journal with a personal teaching studio. Warm paper, aubergine ink, plum actions and apricot highlights link a morning hillside, coastal town, forest and night skyline. Georgia headings give longer prompts a slower rhythm. DM Sans handles controls and local Noto Sans Telugu handles Telugu. Lucide line icons, 8–24 px spacing, broad touch surfaces, shallow shadows and ruled rows replace repeated panels. The deep dotted teaching board separates examples from prose. Entrance, selection and feedback transitions are short. Breathing and listening loops are slow. System and saved reduced motion suppress animation.

- **Home and Journey.** Actual name, daily time, level, objective, resume state, reviews and recent evidence come from the existing plan. The image and teacher share a scene. Each of the four illustrated chapters has six connected unit anchors with available, current, planned, completed or due states. The detailed syllabus remains underneath for the 33 grammar topics, prerequisites, checks and eight playable classes. A planned capstone never blocks an available class.
- **Classroom.** Stage and feedback drive Maya's pose, prompts and backdrop. The rule board sequences labelled blocks. The tense rail moves between three sentence forms. An optional story changes the speaker or time across waking, tea and travel. It never awards credit. Existing vocabulary drawings, listening choices, drag-free word construction, self-confirmed speech, assessment and revision remain available. Correction highlights differences by token position across accepted forms. This is a visual hint, not grammatical parsing. A shifted or differently punctuated alternative can highlight extra words.
- **Conversation and pronunciation.** Scripted scenarios and lesson-linked prompts offer replay, speed, sample replies, Telugu help, correction, transcript and pause. Voice state examples explicitly simulate recording, processing, permission and connection problems. Studio separates model words, stress, sound contrasts and sentences. The mystery-word exercise enables choices after local playback completes. Comparison uses a typed sample with an articulation cue. No microphone, score, live speech, waveform measurement, open-ended reasoning or pronunciation diagnosis is present.
- **Onboarding, Profile and Progress.** Maya leads the existing three saved checkpoints. Name, goals and daily practice are the primary prompts. Language, experience and confidence defaults remain editable in disclosure sections. Daily time and interests share a step to preserve the resume contract. Placement scoring is unchanged. Profile hides the full identity editor until requested. Language assistance, speed, accessibility, privacy and sign-out retain their original effects. The progress ring counts completed playable classes. Attempt details expand separately. History, next review and independent answers represent exercises only.

## Maya, assets and future integration

Four original transparent poses and four landscape strips were created with the built-in image generation tool for this project, then sliced and WebP-encoded locally with FFmpeg. Files are under `frontend/public/studio/`. No real learner image, third-party character, downloaded motion pack or reference screenshot was used as application artwork. Generated assets are subject to applicable generation-service terms. No separate stock licence or exclusivity assurance is claimed. Existing bundled fonts and icons retain the licences supplied by their packages. Georgia uses the device font when available.

The replacement is a stateful 2D portrait renderer. It uses a greeting, explaining, attentive and delighted pose, animated entrances, simulated breathing, nods and reaction motion. Twelve controller moods reuse poses. Paused and recovery cues have subdued styling. Local speech synthesis start, completion, cancellation and error events control the speaking state. This is playback-state synchronisation only. No natural eye rig, independent blink, facial blend shapes, amplitude-driven mouth or timed lip movement has been achieved. The closed-eye smile is a separate pose. The result lacks the continuous performance of a real-time character or filmed instructor.

| Option considered | Decision for this review |
|---|---|
| Three.js, React Three Fiber, Drei and GLB | A skeletal rig plus calibrated facial blend shapes could animate a licensed human model. No suitable rig was validated. Avoid a GPU requirement and permanent render loop for now. |
| Rive and Lottie | Useful with purpose-authored rigs or motion assets. Neither supplies the required original human performance on its own. |
| Motion and GSAP | CSS transitions, keyframes and native events cover the current finite poses. No second animation runtime. |
| Web Audio | An analyser could drive approximate amplitude with a real audio buffer. Device speech events do not provide that buffer here. |
| Radix, shadcn, Recharts and Lucide | Native disclosure and existing dialogs, Lucide graphics and labelled CSS charts avoided another component stack. |
| Future video renderer | Keep provider cost, consent, offline fallback, identity rights and latency under review before streaming. |

[Teacher contracts](../frontend/src/teacher.ts) define scoped lesson context, transcript uncertainty, response, correction, visual instructions, Telugu, follow-up, availability, speech phases, cancellation and timed cues. [Maya](../frontend/src/Maya.tsx) responds to emotion and playback events. Viseme timelines are typed but unrendered. The adapter is a frontend boundary, with no credentials, transport or permissions. Implement and test an adapter, consent and interruption handling before real AI. Authenticated attempts still pass through the existing Django Director. No provider can grant progress through this interface.

## Measured verification

| Check | Observed result |
|---|---|
| Vitest | 28 passed including subject agreement, irregular verbs, playback and pause precedence |
| Django with MEC_BROWSER=1 | 16 passed including the signed-in Chrome journey, CSRF, invalid writes, ownership, persistence, duplicate handling, placement and review |
| Benchmark harness | Six tests passed. No provider benchmark calls |
| Production | TypeScript, lint, formatting, Vite and PWA assertions passed |
| Browser | All eight preview classes completed. 24 preview and 17 authenticated axe scans with zero reported violations. Separate keyboard, skip, speaking, motion, time and playback fallback checks passed |
| Layout | 360, 390, 412, 820 and 1366 CSS pixels, large-text examples at 360, Telugu support, visible focus and reduced motion. Tested [denied simulation](studio-preview/permission-360.png) and reset |
| Session | Reload, independent Chrome context, second account, sign-out and return, scheduled recall and forced expiry passed. API cache checks and offline preview navigation passed |
| Security | No matches in targeted secret-pattern scan. npm audit and pip-audit reported no known vulnerabilities. Python audit used pinned requirements with --no-deps and warned about missing complete hashes |

The review caught unstable hover movement, accessible name mismatches, a hard portrait edge, a narrow story column and two 24 px icon buttons. The [corrected story at 360 px](studio-preview/story-360.png) has a 211 px text column. The story test checks available width. I changed the icon minimum after the full journeys and rechecked the 360 px board. All visible buttons, links and summaries there measured at least 44 × 44 px. The final build, keyboard run and performance sample include that last adjustment. The account walkthrough predates the optional story layout fix. Full-page screenshots can position fixed navigation partway down the image. The videos show actual viewport behaviour.

The 390 × 844 teaching video lasts 92.56 seconds. The private session video lasts 109.72 seconds. There are 91 preview and 25 signed-in PNGs. The signed-in run uses two disposable identities. No persistent account was created.

### Performance and constraints

On local desktop Chrome at a 390 × 844 viewport, the final production preview measured first paint at 124 ms and first contentful paint at 328 ms. Across 120 animation frames on the teaching board, the harness measured 60.3 fps with 16.7 ms p95 frame time. Five running animations fell to zero with reduced motion. The decoded 480 px greeting portrait used 47,888 encoded bytes and a 2.6 ms local resource interval. Network and machine load matter. An earlier run measured a 66.9 ms interval.

The initial JS was 337.25 kB (109.21 gzip), lazy Session 34.26 kB (12.44 gzip) and CSS 36.83 kB (10.87 gzip). Eight WebPs total 661,418 bytes. The PWA precaches 18 entries, 1,121.54 KiB. Image elements use lazy loading and the visible pose only. Offline installation still downloads all eight assets. There is no WebGL dependency. Failed portraits have a text fallback.

No installed local English voice was exposed to test Chrome. The unavailable-voice path worked. Real speech audio, listening discrimination with audible playback, speech synchronisation, physical Android installation, mobile keyboard behaviour, full screen reader navigation, Telugu linguistic review and long-session device performance need further validation. Automated scans do not certify accessibility. The visual reference products' live interaction quality has not been demonstrated here.

## Files and reproduction

- Frontend source changes cover Maya, teacher contracts, Board, Lesson, Pages, Session, account, ui, main, studio CSS and studio tests. Assets live in frontend/public/studio.
- Tooling changes cover vite.config.ts, check-pwa.mjs and the accounts, interaction, perf and review browser scripts. README and this report document local usage. Original blueprints are intact. Earlier untracked screenshots and Scene.tsx were left alone.
- Local working tree only, nothing staged, committed or pushed for the redesign. No additional package dependencies.

Follow [README](../README.md) for initial environment configuration. With Node 22.24.0, the configured Python 3.13 virtual environment and Docker running, start Compose with `docker compose up -d --wait`, run `.venv/bin/python backend/manage.py migrate`, then `.venv/bin/python backend/manage.py runserver 127.0.0.1:8000`. In a second terminal run `cd frontend && npm run dev`. The page, session and database health routes returned HTTP 200 through localhost. Use an existing private account or the interactive createlearner command in README.

From frontend run `npm run lint && npm test && npm run build`, then `npm run review`, `npm run review -- --record`, `node e2e/interaction.mjs` and `node e2e/perf.mjs`. From backend run `MEC_BROWSER=1 ../.venv/bin/python manage.py test` with Chrome and disposable database privileges. The browser scripts refresh local captures. No deployment or AI backend is required.
