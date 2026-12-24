# My English Companion · Local academy review

## A. What changed

The signed-in learner can follow a course from Home, study a worked example, change sentence forms, listen to Maya, practise, return to saved notes, finish a unit and come back for scheduled recall. Four consecutive units have playable drafts. The original eight classes and their records remain separate.

**Curriculum blocker.** The supplied [v4 file](EDUCATION_V4.md) ends at §8 and references later sections including §§15–16. The local copy matches the supplied bytes. No companion curriculum export or fully authored example unit was available. The map follows the supplied rows. New dialogue, exercises, translations and completion behaviour are provisional implementation choices. No missing section has been reconstructed or treated as approved. Full educational acceptance needs the rest of the blueprint and human review.

Design review used the [earlier visual study](STUDIO_REVIEW.md) and public screens for [Busuu](https://uiland.design/screens/busuu/screens/6671f920-9d8a-434e-a2c4-f75f4e35f737/flows/Starting%20and%20completing%20lesson%20pack), [Babbel](https://www.digitaltrends.com/phones/i-use-all-the-popular-language-learning-apps-and-these-are-my-favorites-for-becoming-fluent/), [Speak](https://news.nate.com/view/20230118n34726) and [ELSA](https://ipa-mania.com/elsa-ai/). These informed checkpoints, short prompts and sound practice. No private competitor sessions were tested. A Supernova image was unavailable on recheck.

## B. Maya

[Watch with sound](academy-v4/Maya.mp4) · [Speaking](academy-v4/speaking.png) · [Paused](academy-v4/paused.png)

The browser renders an original studio portrait on a WebGL relief mesh. The mesh changes eyelids, gaze, eyebrows, mouth, jaw, head angle and shoulder position. The source is the earlier locally held generated Maya artwork in frontend/public/studio. Depth and movement are procedural. This is a limited frontal 2.5D performance. It cannot reveal new teeth or tongue geometry, sustain profile views or demonstrate precise articulation.

A user gesture starts local audio. Web Audio measures 512 waveform samples at a time. Smoothed amplitude drives jaw opening at the current playback speed. Pause holds the rendered pose. Stop, navigation and completion release playback. Motion preferences and unsupported graphics can show a still. Some ancillary screens use stills by design. The recording captured browser audio and video together with timing alignment. The pause check held the same frame at jaw value 0.44 and playback samples ranged from 0.11 to 1. This verifies an audio response only. Phoneme alignment and live dialogue are unavailable.

Technology decisions
* [LivePortrait](https://github.com/KwaiVGI/LivePortrait) uses driving motion and [MuseTalk](https://github.com/TMElyralab/MuseTalk) adds a model inference pipeline. Local rendering cost and separate model rights would need evaluation. [Wav2Lip](https://github.com/Rudrabha/Wav2Lip) restricts the public pretrained release to non-commercial use.
* [TalkingHead](https://github.com/met4citizen/TalkingHead) and Three.js with React Three Fiber would need a suitable rig. Rive would require new expressive artwork. [LiveAvatar](https://www.liveavatar.com/pricing) involves a metered service. Native WebGL allowed immediate playback controls without adding cloud processing or a model download. These were design comparisons, not comparative performance tests.
* 145 local MP3s comprise a welcome, 52 introductions and examples, 42 word models and 50 sound prompts. Generated offline using the [Piper runner](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) and [US LJSpeech medium voice](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD). The [dataset](https://keithito.com/LJ-Speech-Dataset/) is described as public domain in the US. The GPL runner and weights are outside the app. Confirm asset and model terms before external distribution. No learner voice was collected.

## C. Curriculum v4

The [full lesson map](../frontend/src/v4.json) includes identifiers, lesson titles, objectives, type, check and time estimates. [Home content](../frontend/src/home-v4.json) extends unit 1.4. The three levels contain 45, 63 and 49 lesson rows respectively. The table counts actual rows. A zero means planned only.

| Level | Unit | Mapped | Playable |
|---|---|---:|---:|
| Foundations Check | 1.1 Me and My Family | 6 | 6 |
| Foundations Check | 1.2 Clear Speech: Sounds, Syllables and Stress | 7 | 7 |
| Foundations Check | 1.3 Daily Life | 7 | 7 |
| Foundations Check | 1.4 Home and Things Around Me | 6 | 6 |
| Foundations Check | 1.5 Food, Shopping and Money | 6 | 0 |
| Foundations Check | 1.6 Right Now and Plans | 6 | 0 |
| Foundations Check | 1.7 Yesterday | 7 | 0 |
| Everyday Communication | 2.1 Getting Information | 7 | 0 |
| Everyday Communication | 2.2 Telling Stories | 7 | 0 |
| Everyday Communication | 2.3 Experiences and Updates | 8 | 0 |
| Everyday Communication | 2.4 Health and Services | 7 | 0 |
| Everyday Communication | 2.5 Comparing and Choosing | 6 | 0 |
| Everyday Communication | 2.6 Plans and Possibilities | 7 | 0 |
| Everyday Communication | 2.7 People, Places and Descriptions | 7 | 0 |
| Everyday Communication | 2.8 Phone Calls, Messages and Polite English | 7 | 0 |
| Everyday Communication | 2.9 Clear Speech in Conversation | 7 | 0 |
| Confident Communication | 3.1 Habits and Changes | 6 | 0 |
| Confident Communication | 3.2 Work and Learning | 6 | 0 |
| Confident Communication | 3.3 Opinions and Discussions | 7 | 0 |
| Confident Communication | 3.4 Imagining and Advising | 6 | 0 |
| Confident Communication | 3.5 How Things Are Done | 6 | 0 |
| Confident Communication | 3.6 Reporting What People Said | 6 | 0 |
| Confident Communication | 3.7 Stories with Detail | 6 | 0 |
| Confident Communication | 3.8 Speak with Confidence | 6 | 0 |

* **1.1** I am, you are · He, she, we, they · Family and jobs · My, your, his, her; a/an; plurals · Meeting people · Introduce yourself and your family
* **1.2** The sounds of English · /θ ð/ and /v w/ · Ending your words · Two or three consonants together · Syllables and word stress · Names, numbers, addresses · Give your details clearly
* **1.3** I get up at six · He gets up at six · I don’t / Do you? · Times and routines · A day in someone’s life · Ask and tell about your day · Review and unit check
* **1.4** There is, there are · This, that, here, there · Rooms and kitchen · Where is it? · Describing a home · Describe my home

## D. Coverage and confidence

| Measure | Local v4 implementation |
|---|---|
| Coverage | 3 mapped levels, 24 units, 157 lessons. 4 traversable unit drafts, 26 playable lessons. 20 units and 131 lessons have no player content. 0 fully reviewed units or levels. |
| Grammar | 10 grammar-led lessons across 8 form and 2 use lessons. Topics include be and pronouns, possessives and articles, plurals, routine verbs, third-person forms, negatives and questions, there is/are, demonstratives and location. Topics overlap. |
| Reference | 26 lesson notes, 42 lexical entries versus about 440 intended. These include 26 nouns, 11 verb phrases, 2 phrasal verbs and 3 time expressions. No additional standalone expression bank. |
| Activity slots | 260 across 26 sets. 52 guided, 156 scored check opportunities and 52 initial delayed recall slots. Sound contrasts repeat. Later reviews reuse items. These counts exclude free exploration and speaking. |
| Listening | 4 listening-tagged lessons including one combined vocabulary task. Four additional unit checks use the listening step. All 26 have example audio. |
| Speaking | 26 self-confirmed prompts including four speaking-tagged lessons. No verified spoken performances or live conversations. |
| Pronunciation | 5 focused lessons, 50 perception slots including recall. Production is rehearsal only. |
| Assessment and revision | 4 embedded unit checks, 0 level exams. Each of 26 lessons can schedule recall. Seven independent returns can retire a schedule. |

Each playable lesson has authored content and automated structural checks. Django traversed all 26. Chrome completed 1.1 and sampled the next three units. No professional English, Telugu, phonetics or instructional sign-off. The drafts cover fewer situations, distractors and practice variations than the objectives imply. In particular family dates and numbers, unscripted interactions, dictation and connected speech need expansion. Repeated sound choices need listener validation. A short exercise cannot establish the indicated curriculum time or transferable fluency.

## E. Notebook

Search across lesson and topic material, narrow by unit, or choose Grammar, Words, Expressions, Sounds, Review or Saved. Expressions currently selects speaking-tagged lessons. Change a sentence form, explore a room location, reveal Telugu help, play an explanation or model at 0.7× to 1.15×, check recall and open the related lesson. Word entries have a meaning, a common combination, three examples and reference audio. Signed-in learners can save pages and individual words. Reading earns no assessment credit. Personal word creation, an evidence-backed sound profile and complete reference coverage remain open.

## F. Engineering and learner records

React and TypeScript use the existing Django session and PostgreSQL transaction boundary. The new routes are [/course](http://localhost:5173/course), [/unit](http://localhost:5173/unit?id=1.1), [/class](http://localhost:5173/class?id=1.1.1) and [/notebook](http://localhost:5173/notebook). The [original path](http://localhost:5173/journey?classic=1) remains accessible. Home prioritises unfinished work and due reviews. After placement the course can continue within a later unit before filling gaps.

* Migration 0003 creates learner and curriculum scoped bookmarks and seeds curriculum 4. Migration 0004 adds six home lessons with a conflict guard. Migration 0002 and the version 3 catalogue remain intact. Preserve the seed JSON when publishing future revisions. Use a new migration for changes. Back up before upgrading other databases. Reverse data operations do not erase content and reversing the bookmark schema would lose saved references.
* POST /api/v1/academy accepts version 4, revision, requestId and an action payload. The server validates lesson, action, stage and allowed targets, locks the signed-in learner and handles duplicates and stale writes. Session snapshots add academy work, saved targets and latest lesson. No legacy completion is silently converted to v4 mastery. The earlier placement still uses legacy identifiers.
* A hint, error or model prevents independent credit on that item. After two errors the learner may inspect a model. Speaking is an acknowledgement. The final lesson requires the other lessons in that unit. Completion counts finishing even with assistance. The score counts first-try unaided answers out of six. There is no approved mastery threshold, formal test-out or cross-unit lock. Audio completion is enforced in the interface only.
* Provisional review targets are days 1, 2, 4, 7, 14, 30 and 60 from completion, at least a day apart. Supported recall returns the next day. Error indices and evidence are retained without storing the new raw text answers. Fixed accepted variants can reject valid alternatives. There is no general error classifier, automatic speech assessment or validated adaptive tutor.
* Existing CSRF, session expiry, ownership and revision checks remain. The academy sends no recordings, prompts or account data to model services. Browser playback, local content and deterministic evaluation are separate. No provider selected, key needed or paid call made.

## G. Verification and limitations

* All 20 Django tests passed in 222.6 seconds, including two Chrome journeys on disposable PostgreSQL. The first joint run exposed loss of migration-seeded rows when Django flushed between browser tests. Serialized rollback now restores test fixtures. Classic sign-in, restoration, isolation, due review, cache protection and expiry passed with 17 additional clean axe scans, bringing the three journeys to 72. Fresh migrations and the local upgrade passed. No destructive downgrade or production database rehearsal was attempted.
* 33 frontend tests passed across five suites, plus six benchmark harness tests. Lint, formatting, TypeScript, production bundling and generated worker checks passed. The placement continuation regression was added after starting the signed browser run. The recording uses the preceding build. The updated logic was checked separately by unit test.
* Chrome completed the first six lessons, including a wrong answer and hint, form changes, typed responses, word building, a speaking acknowledgement, the unit check, completion and delayed recall. It also exercised a sound contrast, the room scene, saving a word, and restoring a saved page and in-progress lesson in a fresh browser context. The second synthetic learner had an empty Saved shelf. The harness moved a test due date to exercise recall. This demonstrates scheduling mechanics only.
* The eight-class preview reported 24 axe scans with no violations. The academy reported 31. The separate keyboard script initially timed out while an audio fallback was loading. Waiting for the enabled control fixed the test and the rerun passed. Responsive checks included 360, 390, 412, 820 and 1366 CSS pixels. Full-page captures can show fixed navigation halfway down the image. Real mobile keyboards, screen readers, touch ergonomics, iOS audio and physical device performance remain unverified.
* A local desktop Chrome performance sample at 390 × 844 reported first paint at 152 ms, first contentful paint at 184 ms and first mesh draw at 1.10 s. Under simulated network throttling the mesh appeared at 2.30 s. During 4.5 seconds, frame callbacks averaged 60.2 Hz and mesh updates 30.0 Hz. Main-thread tasks occupied 1.52% of that interval. JS heap rose from 4.78 to 5.31 MB. These figures do not measure GPU usage, battery drain or long-session stability. Reduced-motion fallback passed.
* Gzipped main, academy and portrait scripts are about 111, 30 and 2 kB. The PWA precaches 21 shell and static resources totalling about 1,231 KiB. The 2.91 MB voice library loads on demand. Session data stays outside the worker cache. Signed-in study needs the server and listening tasks may block without audio. Offline installation, upgrades and recovery on real devices remain open.
* npm audit and pip-audit against pinned backend requirements reported no known vulnerabilities. Python used no dependency resolution. A pattern scan of changed text found no matching common private keys or provider tokens. This is limited coverage. No real accounts, recordings or credentials were used for evidence.

## H. Browser evidence

Recordings are local and excluded from Git. The MP4 includes the application audio. The browser journey WebMs are silent.

* [Maya greeting, pause, resume and explanation](academy-v4/Maya.mp4)
* [Full first unit, grammar lesson, Notebook, sign-out, isolation, recall and room](v4-course/unit.webm)
* [Authenticated classic learning, persistence and expiry](v4-sessions/session.webm)
* [Bookmark and answer restored in a separate context](v4-course/restored.png) · [Second account](v4-course/isolation.png)

| Area | Actual Chrome captures |
|---|---|
| Getting started | [Home](v4-course/home.png) · [Journey](v4-course/journey.png) · [Unit](v4-course/unit.png) |
| Teaching | [Classroom](v4-course/class.png) · [Speaking](academy-v4/speaking.png) · [Grammar board](v4-course/explain.png) · [Construction](v4-course/construct.png) · [Interactive room](v4-course/room.png) |
| Correction | [Incorrect](v4-course/retry.png) · [Hint](v4-course/help.png) · [Rehearsal](v4-course/speak.png) |
| Practice | [Vocabulary](v4-course/vocabulary.png) · [Pronunciation](v4-course/sounds.png) · [Perception](v4-course/perception.png) · [Listening](v4-course/listen.png) · [Conversation prompt](v4-course/conversation.png) · [Classic dialogue](v4-preview/conversation-390.png) |
| Reference | [Notebook](v4-course/notebook.png) · [Grammar and Telugu](v4-course/note.png) · [Saved word](v4-course/words.png) |
| Outcomes | [Lesson](v4-course/lesson-complete.png) · [Unit assessment](v4-course/unit-check.png) · [Result](v4-course/passed.png) · [Completion](v4-course/completed.png) |
| Returning | [Revision](v4-course/recall.png) · [Rescheduled](v4-course/rescheduled.png) · [Progress](v4-course/progress.png) · [Profile](v4-course/profile.png) |

## I. Local changes

Branch `feature/phase-2-personalised-learning` remains at `cd1b654`. The earlier studio redesign and this work are uncommitted. Nothing staged, committed, pushed or deployed during this task. Local migrations through learners 0004 are applied. No pending model changes were detected.

Changes include README, ignore rules, this report, v4 source and evidence, Django URL routing, learner models, academy director, views, two migrations and tests. Frontend changes include the app shell, account, lesson and session integration, Academy, course selection, RoomScene, Maya, portrait, Voice, teacher state, styling, curriculum JSON, local speech assets, Vite, PWA checks and browser scripts. See the [local inventory](ACADEMY_FILES.txt) for paths including earlier studio work. Keep private media outside the voice asset directory.

## J. Launch locally

Use PostgreSQL via Docker Desktop, Python 3.13, Node 22.24.0 and npm. Start from the repository root. On a fresh checkout run the following once. Skip setup.py if the root environment file exists.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.txt
python3 scripts/setup.py
(cd frontend && npm ci)
```

Then start the database and API. Omit createlearner for an existing account. The command accepts a password privately.

```sh
docker compose up -d --wait
.venv/bin/python backend/manage.py migrate
.venv/bin/python backend/manage.py createlearner learner
.venv/bin/python backend/manage.py runserver 127.0.0.1:8000
```

In a second terminal from the root run `cd frontend && npm run dev`. Open [the app](http://localhost:5173/). Sign in and choose Course map → Me and My Family. For read-only exploration choose Explore local preview and then open [the first lesson](http://localhost:5173/class?id=1.1.1) in that tab. Tap Greeting to hear Maya. See [README](../README.md) for verification commands.
