# My English Companion — Educational System Blueprint (v3)

*Supernova parity study and teacher-led learning architecture · 20 Dec 2026 · extends the v2 architecture blueprint (technical foundation unchanged unless §16 says otherwise). No application code.*

**Evidence tags used everywhere:** **\[V\]** verified on Supernova’s official homepage, fetched today · **\[C\]** provider claim (marketing; outcome unverified) · **\[T\]** third-party report (store listings, review and comparison sites) · **\[I\]** my inference · **\[U\]** unverified or unavailable · **\[D\]** our proposed product decision.

---

## 0. Scope, access limits and what I need from you

**What I could not do.** I cannot install or operate the Supernova app, create an account, take the level test, record screens or watch videos in this environment. A screen-by-screen, lesson-by-lesson reverse-engineering is therefore **not possible from here**, and I will not fabricate one. What this document uses: Supernova’s official homepage (full text, including its ‘SuperFluency Method’ section and image descriptions), App Store and Google Play listing text, and third-party review and comparison pages. Everything about actual screens, lesson dialogue, the placement test’s content, avatar behaviour, gamification mechanics and how hesitant learners are handled is **\[U\]** unless tagged otherwise below.

**The most valuable thing you can do:** record these with a screen recorder (audio on) on a real account, ideally with a Telugu explanation language selected, and share them. Each closes a named gap.

| # | Recording or screenshots needed | Closes gap |
| --- | --- | --- |
| R1 | Install → onboarding → language choice → level test, start to finish | placement, level structure |
| R2 | Home screen and the full course/path map, scrolled end to end | course organisation, level names, chapter count |
| R3 | One complete rule lesson on a **tense** (start to end, all 5 steps) | the real lesson lifecycle |
| R4 | The same lesson with Telugu on, then off | when and how Telugu appears |
| R5 | Jumbles step: 20 consecutive items, including 5 deliberate mistakes | item format, instant check, correction behaviour |
| R6 | Nova Q&A step with wrong answers, silence and a mispronounced word | branching, hesitation handling |
| R7 | Free speaking step and the report afterwards | post-speech feedback |
| R8 | Lesson report screen, progress report, redo-chapter flow | progress display |
| R9 | A spaced-repetition review that returns a rule on day 1/2/4 | revision format |
| R10 | Chapter/level assessment if one exists | assessments |
| R11 | Avatar close-ups: idle, speaking, reacting to right and wrong answers | avatar appearance and animation |
| R12 | Streak, XP, any badge or leaderboard screens | gamification |
| R13 | A roleplay / voice conversation | conversation mode vs lessons |

**Originality boundary.** We reproduce the *teaching method and experience pattern* (rule → drills → guided speaking → free speaking → spaced return), which rests on public pedagogy. We do **not** copy Supernova’s name, the character ‘Nova’, artwork, copy, lesson text or course content. Our teacher, visuals, sentences and Telugu content are original.

**Decision change vs v2 \[D\].** v2 ruled out mascots and points. v3 allows an **adult illustrated teacher avatar** (calm, professional, not a cartoon) and gentle streak and progress points, because teacher-led delivery is now the core experience. Confetti-style rewards stay out. Superseded decisions are listed in §16.

---

## 1. Supernova AI functional research

### 1.1 Findings

| Question | Finding | Tag |
| --- | --- | --- |
| What is it? | Spoken-English app by a Bengaluru company for Indian-language speakers; AI tutor called Nova or ‘Miss Nova’ | \[V\]\[T\] |
| Core promise | ‘Practise speaking English with Nova, in a language you already know. An expert-crafted course, personalised by AI’; daily 20-minute personalised lessons; instant feedback on mistakes | \[V\] |
| Scale and ratings | Pages disagree (15M, 17M+ and 20M+ downloads; 4.8 rating) | \[C\]\[T\] |
| How a new learner starts | A **level test** places the learner, then short lessons; test content, length and scoring | \[T\] for existence, \[U\] for detail |
| Levels | ‘Adapts to your level’, personalised path, ‘skill levels’; level names, number and CEFR mapping | \[C\]\[T\], \[U\] detail |
| Course organisation | Grammar-rule-driven: **one rule at a time**, each taught by a fixed five-step cycle (below). Reviews mention chapters, tenses, a ‘redo the chapter’ option and an overall progress report | \[V\] cycle, \[T\] chapters/redo |
| Lesson length | 20 minutes daily (site), 30-minute daily lessons (store listing), 3–10 minute lessons (review site): inconsistent, plausibly a daily session made of short chunks | \[V\]\[C\]\[T\] \[I\] |
| Telugu and Indian languages | Explanations in Hindi, Tamil, Telugu, Malayalam, Kannada, Marathi, Bengali, Gujarati, Punjabi; ‘learn English through your native language’ | \[C\] |
| When Telugu is used | Automatic vs on-demand, how it fades | \[U\] |
| Avatar | Nova appears as an **illustrated character**: homepage has a looping greeting video, a face image and images of Nova holding up a rule card (‘subject + will + verb + at time’, example ‘I will study at 6 PM’). Whether in-lesson Nova has full-body animation, expressions, lip-sync or live video | \[V\] character exists, \[U\] behaviour |
| Voice | Speak aloud to Nova; feedback on pronunciation, grammar, fluency; roleplays (interviews, BPO, office, travel) | \[T\] |
| Pronunciation quality | One review site reports Nova sometimes accepts incorrect pronunciation or rejects correct ones | \[T\] single source |
| Lesson report | Shows lists of correct sentences and corrected mistakes | \[V\] (image description) |
| Progress | Overall progress report; dashboard ‘from grammar accuracy to speaking confidence’ | \[T\]\[C\] |
| Gamification | Streaks and XP | \[T\] single source; leagues, badges \[U\] |
| Free vs paid | Level test and basic lessons free; unlimited Nova conversations, all roleplays, study plans paid | \[T\] |
| Efficacy | ‘80.7% of learners showed improved proficiency when tested one week later’, ‘up to 3x faster’ | \[C\]; method and test unpublished \[U\] |
| Accessibility | A visually impaired reviewer reports navigation difficulty | \[T\] |
| Hesitant or struggling learners | Nothing public beyond ‘lessons slowly bit by bit’ and ‘pressure-free’ reviewer comments | \[T\], \[U\] |

### 1.2 The SuperFluency Method — the verified core (official homepage)

Every grammar rule goes through five steps. Supernova names a research basis for each (their citations, not my validation of effectiveness).

| Step | What the page says the learner does | Research cited by Supernova |
| --- | --- | --- |
| 1. Practise grammar rule | Sees how a sentence is built **before** saying it; the rule is split into parts with a real example; one rule at a time | Schmidt’s Noticing Hypothesis, Kumon |
| 2. Jumbles & Listening | Turns **100–300 short lines** from the learner’s language into English, all using that one rule; each line is checked instantly; image shows arranging jumbled words | Swain’s Output Hypothesis |
| 3. ‘Translation practise’ | Nova asks questions designed to elicit the new structure, staying within what was just learnt; if the learner slips, Nova corrects and keeps the chat moving (e.g. ‘What will you do tonight?’). The step title and body do not match; the body describes guided Q&A | Interactionist theory |
| 4. Free speaking | Open prompts (‘Describe your plans for today’), speak at length, no script; afterwards Nova shows which structures were used well and which to revisit | Vygotsky’s ZPD |
| 5. Spaced repetition | Each rule returns on **days 1, 2, 4, 7, 14 and 30**; reviews are short and get harder | Ebbinghaus forgetting curve |

**What this tells us:** the product is a *rule-centred mastery loop with heavy translation-based output drilling*, wrapped in a teacher character, not an open-ended chatbot. That shapes our architecture: the curriculum is the spine; AI conversation sits inside steps 3 and 4.

### 1.3 Reconstructed learner journey (partly inferred)

1. Install, choose Telugu (or another language) as the explanation language. \[T\]\[C\]
2. Level test places her on a path. \[T\] — format \[U\]
3. Home shows today’s lesson from a chapter of grammar rules. \[I\]
4. **Rule lesson:** Nova presents the rule card with a coloured breakdown and example (step 1). \[V\]
5. Drills: many short Telugu→English lines, assembled from word tiles or typed/spoken, each marked immediately (step 2). \[V\] with \[I\] on tile mechanics
6. Guided Q&A: Nova asks rule-eliciting questions aloud; she answers by voice; slips are corrected in-flow (step 3). \[V\]
7. Free speaking on a prompt, then a report of structures used well and to revisit (step 4). \[V\]
8. Lesson report lists correct and corrected sentences; XP/streak update. \[V\]\[T\]
9. The rule returns on days 1, 2, 4, 7, 14, 30 as short reviews. \[V\]
10. Chapter progress, overall report, redo option. \[T\] — assessments \[U\]

**Not reconstructable without recordings (R1–R13):** exact screens, animations, Nova’s scripted lines, how many items before a step ends, how errors change what follows, whether Telugu is spoken or only written, placement scoring, mastery rules, unlock rules.

---

## 2. Feature parity matrix

Complexity: S (days), M (1–2 weeks), L (3+ weeks), XL (experimental). ‘Acceptance’ is how we test our equivalent, not Supernova’s behaviour.

| # | Feature and Supernova evidence | Learner experience and educational purpose | Our implementation (frontend / backend / AI) | Cx | Acceptance |
| --- | --- | --- | --- | --- | --- |
| F1 | Level test places learner \[T\]; detail \[U\] | Skips known material, avoids frustration | FE: conversational test flow with progress bar. BE: placement item bank, adaptive stopping rule, writes skill states. AI: only to transcribe and rate open responses against a rubric | M | Places an intermediate learner at ≥ Unit 5 of Level 2 in ≤ 12 min; teacher-reviewed on 10 trial sessions |
| F2 | Personalised path \[C\] | She always sees one next lesson | BE: deterministic planner over prerequisites + mastery. No AI | M | Next lesson always resolvable; unit tests on 30 skill-state fixtures |
| F3 | Grammar-rule course, one rule at a time \[V\] | Small steps, clear goal | Curriculum DB: rule cycle per grammar topic (§5–6) | L | 12 rule cycles at launch each with authored content |
| F4 | Rule card with colour-split pattern and example \[V\] | Noticing before output | FE: RuleCard + SentenceBlocks components, animated block assembly. Content JSON | M | Every rule has blocks, 3 examples, 1 contrast with Telugu |
| F5 | Jumbles: translate many short lines, instant check \[V\] | Pushed output with immediate feedback | FE: TileBuilder (tap/drag), typed and spoken variants. BE: item bank, answer-set matcher (all accepted variants), error classifier. AI: none at runtime; variants authored or validated offline | L | ≥ 40 items per rule, accepted-variant coverage tested; check latency < 300 ms |
| F6 | Listening within step 2 \[V\] | Sound–meaning link | FE: audio item types (dictation tiles, choose meaning). TTS pre-rendered and cached | M | Audio plays offline from cache; items graded deterministically |
| F7 | Nova asks rule-eliciting questions, corrects in-flow \[V\] | Real exchange, safe scope | Lesson engine runs a **bounded dialogue**: question list per rule + AI judge returning structured verdict; avatar speaks | L | Stays on-rule in ≥ 95% of 200 simulated turns; corrections match error taxonomy |
| F8 | Free speaking then structures-used report \[V\] | Fluency, ZPD stretch | Open prompt; STT; analysis job tags structures used/avoided/error (rule ids); report card | L | Report lists only structures actually present in transcript (audited on 50 samples) |
| F9 | Spaced return on days 1, 2, 4, 7, 14, 30 \[V\] | Retention | Scheduler over rule-level states, short review packs (5–8 items) | M | Reviews fire on schedule (±1 day) under missed-day shifts; unit tests |
| F10 | Lesson report: correct and corrected sentences \[V\] | Reflection, error noticing | Report generated from logged attempts, not by AI summary | S | Every listed sentence exists in the attempt log |
| F11 | Native-language explanations incl. Telugu \[C\]; mechanics \[U\] | Comprehension at low level | Telugu tiers, assistance modes (§9) | L | Native reviewer approves 100% of shipped Telugu |
| F12 | Illustrated teacher Nova \[V\]; behaviour \[U\] | Teacher presence, warmth | Rive 2D avatar + state machine (§13) | L | Avatar states switch on lesson events; 60 fps on a mid-range Android |
| F13 | Voice conversations and roleplays \[T\] | Transfer to real use | Existing v2 speaking-turn engine, scenarios | M | v2 acceptance |
| F14 | Pronunciation feedback \[T\] (accuracy disputed) | Intelligibility | v2 §8 locale-validated assessment; no feedback beyond proven capability | L | v2 §8 criteria |
| F15 | Progress report and dashboard \[T\]\[C\] | Sense of progress | SQL aggregates (v2 §11) + mastery view | M | Every number reproducible by SQL |
| F16 | Streak and XP \[T\] | Habit | Gentle weekly rhythm, optional XP number inside reports only | S | No loss language; streak protection |
| F17 | Redo chapter \[T\] | Second attempt without shame | Re-open chapter with fresh item sampling | S | Attempts versioned; mastery not reduced by redo |
| F18 | Daily 20-minute plan \[V\] | Habit and focus | Planner composes 20 min from due reviews + new rule step + speaking | M | Plan 18–22 min estimate in 90% of cases |
| F19 | Vocabulary lessons: meaning and usage \[C\] | Words used in context | Context-based word sets per unit, shared review queue | M | 10 words/unit, each with 3 contexts |
| F20 | Video and ‘Read & Learn’ modules \[T weak\] | Alternate input modes | Optional short ‘Read & Learn’ cards (text + audio) | S | Reading comprehension item per card |
| F21 | Human coach calls and certificate \[T\] | Accountability | **Out of scope** (we claim no certification) | — | — |

---

## 3. Competitor comparison (secondary sources only)

I could not use these apps either. Evidence is from comparison and review pages, some written by competitors (the Praktika blog), so treat strengths and weaknesses as claims. Cake and Hello English were **not researched** \[U\].

| App | Strongest at | Weak at | Adopt / improve / avoid |
| --- | --- | --- | --- |
| **Babbel** | Structured course, grammar tips in context, lessons tailored to the learner’s native language, CEFR A1–B2 path, review cycles \[T\] | Less gamified; courses stop at B2; limited free speaking \[T\] | **Adopt** native-language-aware sequencing and short grammar tips; **improve** by adding spoken output at every step |
| **Duolingo** | Habit, short sequenced lessons, visible path, review; AI video call on top tier \[T\] | Little grammar explanation; trains recognition more than speaking \[T\] | **Adopt** the visible path and short loops; **avoid** streak pressure and treating points as fluency (a source says so explicitly \[T\]) |
| **Busuu** | Native-speaker corrections of learner output, grammar in context, study plan \[T\] | Ads on free tier; limited AI conversation \[T\] | **Adapt**: optional human review of a saved recording by a teacher/family member later |
| **Speak** | Speaking-centred lessons, guidance before open conversation, video lessons \[T\] | Fewer languages; unknown Telugu support \[T\]\[I\] | **Adopt** ‘guided first, open second’ (matches Supernova steps 3–4) |
| **Praktika** | AI avatar tutors with memory of goals and mistakes \[T\] | Features gated by plan \[T\] | **Adopt** persistent teacher with visible memory; **avoid** childish avatar styling |
| **ELSA Speak** | Pronunciation and intonation analysis \[T\] | Reported over-strictness \[T\] | **Adopt** phoneme drills only to the extent validated (v2 §8) |
| **Loora** | English-only AI conversation, role-plays, Read and Talk lessons, patient correction \[T, competitor source\] | No native-language bridge; short trial \[T\] | **Adopt** Read-and-Talk as an activity; **avoid** English-only for low-level moments |
| **Hello English; other Indian-language apps** | Not researched | — | \[U\] — next research task, ideally with recordings |
| **Supernova** | Rule-centred five-step cycle; Indian-language explanations; teacher character; spaced days 1/2/4/7/14/30 \[V\]\[C\] | Pronunciation judgement disputed \[T\]; accessibility complaint \[T\]; efficacy claim unpublished \[C\] | **Adopt** the whole cycle; **improve** with mastery-based stopping, validated pronunciation, a Telugu review pipeline, accessibility, honest metrics |

**Patterns to avoid:** scripted chatbots that cannot stay on a lesson objective; accepting or rejecting pronunciation without validation; points as proficiency evidence; locking the learner out behind long fixed drills.

---

## 4. Teaching methodology — research turned into behaviour

Principles below are standard second-language-acquisition ideas (general knowledge \[I\]); the mapping to behaviour is our design \[D\].

| Principle | Concrete app behaviour |
| --- | --- |
| Explicit grammar + noticing | Every rule starts with a **RuleCard**: sentence split into coloured blocks, one worked example, a contrast with Telugu order (Supernova step 1 \[V\]) |
| Pushed output | Drill step: Telugu/cue → she builds the English sentence. Item count is **mastery-based** (20 minimum, 60 maximum per session, stop at 8 consecutive-ish correct), not a fixed 100–300 \[D\] |
| Active recall / retrieval practice | She produces before seeing the answer; hints reveal progressively; no multiple choice once she is past recognition level |
| Spaced repetition | Rule-level returns on days 1, 2, 4, 7, 14, 30 (as Supernova states \[V\]) and item-level queue for words and sounds (FSRS later) |
| Communicative and task-based teaching | Each unit ends with a **capstone task** (e.g. ‘ask for directions and confirm’) completed by voice |
| Comprehensible input | Short listening and reading passages that recycle only known grammar and ≤ 5% new words; audio first, text on tap |
| Scaffolding and ZPD | **Prompt ladder**: Telugu sentence → English cue words → picture/situation → open question. Each rung removes support after success |
| Mastery learning | Chapter unlocks need **evidence**, not completion (§12); everything remains reachable (no hard locks) |
| Corrective feedback | Policy table below |
| Contextual vocabulary | Words taught inside example sentences and scenes; 3 contexts each before ‘Reliable’ |
| Pronunciation and intelligibility | Sounds tied to the unit’s words; feedback only within validated capability; Indian-English variation is not penalised |
| Gradual L1 reduction | Three assistance modes plus English-only trials (v2 §10, extended in §9) |

**Corrective-feedback policy \[D\]**

| Situation | Default technique |
| --- | --- |
| Drill slip (tile or typed) | Immediate: show the correct sentence, highlight the differing block, one-line reason; she retypes it |
| Slip in guided Q&A | **Recast** in the teacher’s reply while the exchange continues; log the error |
| Same error 3 times in a session | Pause: short explicit mini-explanation, then 2 targeted items |
| Free speaking | No interruption; structures-used report afterwards with 2 corrections maximum |
| Pronunciation | After the turn, one focus sound at most, only if validated (v2 §8) |
| Learner silent ≥ 8 s | Offer hint, then slower repeat, then easier rung of the prompt ladder |

**Honest caution on translation drilling.** Heavy Telugu-to-English translation trains accurate, L1-mediated production but may not build spontaneous speech by itself. That is why steps 3–4 (guided and free speaking) and the prompt ladder are mandatory parts of every cycle, and why Telugu prompts fade by level. Supernova’s own effectiveness data is unpublished \[U\]; we measure ours (§12, §18).

---

## 5. Curriculum map

**Frame.** Levels are *informally referenced* to CEFR bands and claim no certification \[D\]. The intended learner is intermediate, so Level 1 is a fast skip-through and most of her time is in Levels 2–3.

**Hierarchy:** Level → Unit (theme with a capstone task) → Chapter (one grammar rule cycle, or a skill block) → Lesson (one 5–8 minute stage of the cycle) → Activity. A daily plan is \~20 minutes: one lesson of a new chapter, one review pack, one speaking item.

| Level (CEFR reference) | Unit | Theme and capstone task | Grammar chapters (§6 ids) | Vocabulary domain | Sound focus |
| --- | --- | --- | --- | --- | --- |
| **1 Foundations** (A1–A2, skippable) | 1.1 | Introducing yourself | G1 G2 | family, jobs | /θ ð/, final consonants |
|  | 1.2 | My home and day | G3 G5 | household, time | s/z endings |
|  | 1.3 | Likes and routines | G6 | food, daily verbs | word stress basics |
|  | 1.4 | Around town | G7 G4 | places | vowel length |
|  | 1.5 | Right now | G8 | actions | /v/ vs /w/ |
|  | 1.6 | Capstone: a day in my life | review | mixed | rhythm |
| **2 Everyday Fluency** (A2+–B1) | 2.1 | Asking and finding out | G9 | questions, directions | question intonation |
|  | 2.2 | Yesterday and stories | G10 G11 | past events | -ed endings |
|  | 2.3 | Plans and invitations | G13 G12 | social plans | weak forms |
|  | 2.4 | People and agreement | G14 G15 | people, descriptions | linking |
|  | 2.5 | Comparing and choosing | G16 G17 | shopping, health | stress in compounds |
|  | 2.6 | Capstone: shop, clinic, travel roleplay | G18 G19 G20 | mixed | clusters (school, street) |
| **3 Confident Communication** (B1–B1+) | 3.1 | Life experience | G21 | experiences | contractions |
|  | 3.2 | Ongoing situations | G22 G28 | work, home | sentence stress |
|  | 3.3 | Wants, plans, advice | G23 G24 | goals | intonation in lists |
|  | 3.4 | Describing things and people | G25 | descriptions | chunking |
|  | 3.5 | How things are done | G26 | processes | stress shift |
|  | 3.6 | Capstone: report what happened | G27 | news, messages | reported-speech rhythm |
| **4 Expressing Ideas** (B1+–B2−) | 4.1 | Telling longer stories | G29 | narrative | pace and pause |
|  | 4.2 | Hypotheticals and regrets | G24 G30 | opinions | emphasis |
|  | 4.3 | Future in detail | G31 | work, plans | connected speech |
|  | 4.4 | Polite and indirect speech | G33 | requests | politeness intonation |
|  | 4.5 | Error clinic | G32 | her own errors | her focus sounds |
|  | 4.6 | Capstone: give a short talk | review | her interests | full intelligibility |

Each unit also contains: a listening block (2 passages), a reading block (1 passage), a vocabulary block (10 words × 3 contexts), a sounds block (listen-and-repeat), and a speaking capstone.

**Skill dependencies.** Grammar ids carry prerequisites (§6). Vocabulary domains are independent but order-recommended. Sound targets attach to units but are scheduled from her own diagnostics once available. Capstones require every chapter of the unit to be at least ‘Practising’.

**Placement and skipping \[D\].** (1) Placement test samples one probe per grammar topic and per vocabulary domain, adaptive: a wrong answer triggers two probes on prerequisites, a right one skips ahead; stops at stable evidence or 12 minutes. (2) Any chapter offers **‘Test out’**: 8 items plus 2 spoken; pass at ≥ 7/8 and 2/2 sensible spoken answers marks it Mastered-provisional and schedules it for spaced review (so skipping still gets revisited). (3) Placement results are hypotheses: the planner re-places her after the first 3 weeks using actual evidence.

**Completion vs mastery.** *Completed* = finished the lesson steps. *Mastered* = evidence criteria in §12 met on at least two different days. The path shows both; completion never claims proficiency.

---

## 6. Grammar syllabus and teaching sequence

**Template applied to every topic** (a topic row below lists only what differs): *Objective* → *Prerequisites* → *Explain* (RuleCard, coloured blocks, one worked example, Telugu contrast on tap) → *Guided practice* (TileBuilder with hints) → *Independent practice* (typed or spoken, prompt ladder rung 1–2) → *Speaking application* (rule-eliciting questions, then free prompt) → *Assessment* (8-item check + 2 spoken) → *Revision* (days 1, 2, 4, 7, 14, 30). Typical-mistake notes are **hypotheses ⚪** from linguistics and general teaching experience; they must be validated by a Telugu-English teacher and by her logged errors, and not every Telugu speaker will show them.

| ID | Topic | Prereq | Objective → speaking application | Visual and explanation | Telugu contrast and likely mistakes ⚪ |
| --- | --- | --- | --- | --- | --- |
| G1 | Sentence blocks: subject, verb, object | — | Build SVO sentences → describe what you do | Colour blocks snapping in order | Telugu is verb-final (SOV): verb moves to the middle in English |
| G2 | To be, subject pronouns | G1 | Introduce yourself and others | Pronoun-to-verb pairing chart | Telugu has no ‘to be’ in many sentences: ‘I student’ |
| G3 | Nouns: plural, countable/uncountable | G1 | Name and count things | Countable bins vs uncountable jug | ‘advices’, ‘informations’ |
| G4 | Articles a/an/the, intro | G3 | Mention vs re-mention | Spotlight: first mention a/an, then the | No articles in Telugu: omission, overuse of ‘the’ |
| G5 | Simple present, 3rd person -s | G2 G3 | Routines and facts | Habit timeline loop | Verb endings differ: ‘he go’ |
| G6 | Simple present negative and questions (do/does) | G5 | Likes, dislikes, asking routines | Helper-verb block slides in | Telugu negative is a verb ending: ‘I not like’ |
| G7 | Prepositions of place and time (in/on/at) | G3 | Where and when | Zoom-in diagram: in → on → at | Postpositions map to several prepositions |
| G8 | Present continuous | G2 | Now and around now | Animated now-line | Telugu uses one verb form for several English forms |
| G9 | Question formation: wh- and yes/no | G6 G8 | Ask for information | Helper verb jumps before subject | Wh-word kept in place: ‘You are going where?’ |
| G10 | Simple past, regular and irregular | G5 | Tell yesterday | Past timeline + irregular cards | Irregular list is memory-heavy |
| G11 | Past negative and questions (did) | G10 G9 | Ask and deny about the past | ‘did’ absorbs the tense | ‘Did you went’ |
| G12 | Past continuous vs simple past | G10 G8 | Set scene vs event | Long bar with short interruption | Aspect distinction new |
| G13 | Future: will, going to, plans | G8 | Plans, promises | Three-future decision tree | Non-past form covers present and future: ‘I go tomorrow’ |
| G14 | Subject–verb agreement | G5 | Agree with he/she/they/everyone | Subject–verb magnets | ‘Everybody are’, ‘The news are’ |
| G15 | Pronouns and possessives | G2 | Whose is it | Owner arrows | Gender and respect forms differ |
| G16 | Adjectives, adverbs, comparatives, superlatives | G3 | Compare options | Growing bars | ‘more better’ |
| G17 | Modals: can, could, should, must, may | G6 | Ability, advice, permission | Strength meter | Telugu uses suffixes, not auxiliaries |
| G18 | Linking: and, but, because, so, although | G1 | Longer sentences | Block bridges | Over-short sentences |
| G19 | Articles, full (generic, zero, specific) | G4 | Speak about things in general | Decision flow | Overuse ‘the’ before generics |
| G20 | Prepositions of movement; common phrasal verbs | G7 | Directions, requests | Route animation | Literal choice of preposition |
| G21 | Present perfect vs simple past | G10 | Experience and results | Bridge from past to now | ‘I am living here since 2010’ pattern; no direct equivalent |
| G22 | Present perfect continuous | G21 G8 | Duration | Ongoing arrow | Same as above |
| G23 | Gerunds and infinitives | G17 | Verb patterns | Pattern sorter | ‘enjoy to go’ |
| G24 | Conditionals 0, 1, 2 | G13 G17 | If-plans, advice | If/then block pair | Clause order reversed |
| G25 | Relative clauses (who, which, that) | G18 | Describe and identify | Clause clip-on | Telugu pre-modifies with participles |
| G26 | Passive (present, past) | G10 G21 | Processes, reports | Object-to-front flip | Passive rare in Telugu |
| G27 | Reported speech | G10 G11 | Report messages | Tense step-back stairs | Quotative keeps original tense: no backshift |
| G28 | Quantifiers: some, any, much, many, few | G3 | Shopping, amounts | Jug vs bins | Mixing much/many |
| G29 | Past perfect and narrative tenses | G21 | Order of events | Two-point timeline | Sequence by adverb only |
| G30 | Conditional 3, mixed, wish | G24 | Regrets, hypotheticals | Branching what-if tree | Tense transfer |
| G31 | Future perfect and continuous (light) | G21 | Deadlines | Future timeline | — |
| G32 | Error clinic | any | Fix her own recurring errors | Her own sentences, before/after | Data-driven from her log |
| G33 | Indirect questions, tag questions | G9 | Polite asking | Polite-wrapper blocks | Tags like ‘isn’t it?’ used for everything |

---

## 7. AI teacher-led lesson architecture

**One chapter = one Rule Cycle** (our version of Supernova’s five steps \[V\], with our changes \[D\]): **L1 Learn** (greeting, recap, objective, RuleCard, examples) → **L2 Build** (guided then independent drills with prompt ladder) → **L3 Guided talk** (rule-eliciting questions) → **L4 Free speak** (open prompt, structures-used report) → **L5 Return** (spaced reviews at days 1, 2, 4, 7, 14, 30). L1–L4 are completed in one to three daily sessions; L5 arrives automatically.

**Lesson lifecycle state machine** (covers your 15-step lifecycle):

```mermaid
stateDiagram-v2
  [*] --> Greeting
  Greeting --> Recap
  Recap --> Objective
  Objective --> Explain
  Explain --> Demonstrate
  Demonstrate --> Examples
  Examples --> Interact
  Interact --> GuidedPractice
  GuidedPractice --> Feedback
  Feedback --> GuidedPractice: more items
  Feedback --> Remediate: incorrect
  Remediate --> GuidedPractice: hint ladder then retry
  Remediate --> MiniExplain: same error 3 times
  MiniExplain --> GuidedPractice
  Feedback --> IndependentPractice: mastery gate met
  IndependentPractice --> SpeakingApplication
  SpeakingApplication --> UnderstandingCheck
  UnderstandingCheck --> Summary: pass
  UnderstandingCheck --> Explain: fail, alternative explanation
  Summary --> ProgressUpdate
  ProgressUpdate --> RevisionPlan
  RevisionPlan --> [*]
```

**Teacher modality rules \[D\].** The teacher *speaks* to open and close steps, give examples and recast. She *listens* only after an explicit visual ‘your turn’ cue with the microphone open. She *shows* the RuleCard or timeline while speaking, never after. She asks no more than one question at a time. She offers a hint after 8 s of silence, a slower repeat after 15 s, and an easier prompt after 25 s. Telugu appears per the assistance mode (§9).

| Learner event | Teacher behaviour | Logged |
| --- | --- | --- |
| Correct | One short acknowledgement naming what was right (‘Yes: *goes*, with -s’), next item | attempt, rule id, correct |
| Incorrect | Show the correct sentence, highlight the differing block, one-line reason; she retries | attempt, error type, rule id |
| Repeated mistake (×3) | Pause; 20-second mini-explanation with a new example; 2 targeted items | repeat-error flag |
| Silence | Hint → slower repeat → easier prompt rung; never a failure message | silence event, rung used |
| Unclear speech / empty transcript | ‘I didn’t catch that. Try once more’; after two failures offer typing | stt\_empty, retries |
| ‘Explain in Telugu’ tap | Show Tier A Telugu for this rule (or labelled generated Telugu), read aloud if enabled | telugu\_help\_used |
| ‘Repeat’ | Replay the teacher line at 0.85× | replay count |
| Fast learner (≥ 90% in first 10 items) | Skip to independent practice, raise prompt rung | fast\_track |
| Struggling (< 50% over 10 items) | Return to a worked example, reduce item difficulty, offer Telugu, shorten session; never block | support\_mode |

**Keeping the teacher on the objective \[D\].**

1. A lesson is a **versioned Lesson Script** (JSON): ordered steps, the objective id, allowed rule ids, allowed vocabulary list, item bank, accepted answer variants, scripted teacher lines.
2. A **deterministic Lesson Director** owns the state machine and decides every transition from logged evidence. AI cannot change step order, mark completion, or add content.
3. AI is used only in **bounded slots**: (a) judge an open spoken or typed answer and return a verdict object; (b) phrase a recast or encouragement inside templates; (c) ask a rule-eliciting follow-up question drawn from the allowed vocabulary.
4. Every AI output passes validators: JSON schema; `objective_id` matches; only allowed rule and vocabulary ids; length limit; no new grammar rule introduced. Failure → one repair attempt → scripted fallback line.
5. Core teacher lines are pre-authored and pre-rendered as audio (cheap, consistent, reviewable). AI-generated lines are the exception.
6. Lesson completion and mastery are computed by the rules engine from the attempt log (§12).

---

## 8. Eight complete example lessons

**Conventions.** *Teacher* lines are spoken aloud and shown as captions. **TE✱** marks Telugu text that **needs native-speaker review before use**; I wrote it as an illustration. The teacher is an adult illustrated avatar (§13). ‘Tiles’ means the TileBuilder component (§10). All expected answers list the main variant; the item bank stores all accepted variants. Each lesson takes about 15–20 minutes across L1–L4.

### Lesson 1 — Simple present (G5), Unit 1.2

**Objective:** talk about daily routines using the base verb, adding -s for he/she/it. **Prereq:** G2, G3.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Teacher greeting, objective card ‘Today: talk about your daily routine’ | ‘Good morning. Last time we used *I am* and *you are*. Today we talk about things we do every day.’ TE✱ (on tap): ఈ రోజు మనం ప్రతిరోజూ చేసే పనుల గురించి మాట్లాడదాం. | Taps ‘Start’ | — |
| 2 | Recap: two-choice tile ‘She \_\_\_ a teacher’ | ‘Quick check from last time.’ | Taps *is* | Wrong → ‘With *she* we use *is*’ and add G2 to today’s review |
| 3 | RuleCard: blocks \[I\] \[drink\] \[tea\] \[every morning\]; blocks animate into order | ‘See how the sentence is built. Who, what they do, what, when.’ | Watches; taps blocks to hear each | TE✱ caption on tap: నేను రోజూ ఉదయం టీ తాగుతాను. |
| 4 | Contrast: \[She\] \[drink**s**\] with an -s tag attaching | ‘With *he*, *she* or *it*, the verb takes an -s: *she drinks*.’ | Taps ‘Got it’ or ‘Show again’ | Telugu note TE✱: ఇంగ్లీష్‌లో ‘he/she/it’ తో మాత్రమే క్రియకు -s చేరుతుంది. |
| 5 | Guided: Telugu prompt ‘ఆమె రోజూ పాఠశాలకు వెళ్తుంది.’ TE✱ with tiles *She, goes, to, school, every day, go* | ‘Build the sentence.’ | Orders tiles → **She goes to school every day.** | Correct: ‘Yes: *goes*.’ Wrong form ‘She go…’ → *go* tile highlights; ‘With *she*, add -s: *goes*.’ Retry; 2nd miss → hint shows the -s tag |
| 6 | Item set (12): see list below | — | Mixed tiles / typing | Mastery gate: 8 correct with at most 2 repeats of the same error, else Remediate |
| 7 | Independent: English cue ‘he / work / bank’ | ‘Say or type the sentence.’ | **He works in a bank.** | Accept ‘at a bank’; flag missing -s |
| 8 | Speaking: mic card, prompt ‘What do you do every morning?’ | ‘Tell me three things.’ | e.g. ‘I wake up at six. I make tea. I read the news.’ | Judge verdict: `rule_ok`, errors. Recast: ‘You said *I wakes up*. Say: *I wake up*.’ Max 2 corrections |
| 9 | Understanding check (8 items) | ‘Let’s see what stuck.’ | ≥ 7/8 | Fail → alternative explanation (picture-based habit loop), retry tomorrow |
| 10 | Summary: rule card, ‘Sentences you said well’, ‘Sentences we improved’ (from log) | ‘Today you described your morning. Tomorrow we will revisit it.’ | — | Progress node turns ‘Practising’; reviews booked days 1, 2, 4, 7, 14, 30 |

**Items (sample):** *They \_\_\_ (drink) tea.* → drink; *My mother \_\_\_ (cook) every day.* → cooks; Telugu prompts TE✱: నేను రోజూ నడుస్తాను (I walk every day) → **I walk every day.**; అతను బ్యాంకులో పని చేస్తాడు (He works in a bank); మేము ఆదివారం గుడికి వెళ్తాము (We go to the temple on Sunday). **Common errors checked:** missing -s, -s on I/you/they, ‘do/does’ confusion (taught in G6, not here). **Assessment:** 8 items ≥ 7 and speaking turn with ≥ 2 correct third-person-free sentences. **Completion:** steps 1–10 done. **Mastery:** §12.

### Lesson 2 — Simple past (G10), Unit 2.2

**Objective:** tell what happened yesterday using regular (-ed) and common irregular verbs. **Prereq:** G5.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Recap: simple present chips | ‘We talked about what you do every day. Now: what you did yesterday.’ | — | — |
| 2 | Timeline: a bar with ‘yesterday’ highlighted; verb tile slides left and changes colour | ‘When the action is finished, the verb changes.’ | Watches | — |
| 3 | RuleCard: \[I\] \[cooked\] \[rice\] \[yesterday\]; irregular row: go → went, eat → ate, see → saw | ‘Regular verbs add -ed. Some verbs change completely.’ | Taps verbs to hear them | TE✱: నేను నిన్న అన్నం వండాను. |
| 4 | Guided: Telugu prompt TE✱ ‘నేను నిన్న మార్కెట్‌కి వెళ్లాను.’ tiles *I, went, to, the market, yesterday, go* | ‘Build it.’ | **I went to the market yesterday.** | ‘I goed’ → irregular card opens: ‘*Go* is irregular: *went*.’; *goed* added to her irregular review queue |
| 5 | Typed cues (10): cook, watch, visit, eat, see, buy | — | cooked, watched, visited, ate, saw, bought | Spelling slip (‘visitted’) → soft spelling hint, not a grammar error |
| 6 | Speaking: ‘What did you do yesterday?’ (statement form only; questions are G11) | ‘Tell me about your yesterday.’ | ‘I cooked lunch. I went to the temple.’ | Present form used → recast with past form; logged `G10.tense` |
| 7 | Check (8) and summary | — | ≥ 7/8 | Reviews booked; ‘Irregular verbs’ deck created |

**Items:** *She \_\_\_ (watch) TV last night.* → watched; Telugu TE✱: ఆమె నిన్న అన్నం వండింది → **She cooked rice yesterday.**; మేము ఆదివారం స్నేహితులను కలిశాము → **We met friends on Sunday.** **Common errors:** *goed/eated*, present form after *yesterday*, ‘-ed’ pronounced wrongly (/t/ /d/ /ɪd/ — pointer to sounds block). **Assessment:** 8 items ≥ 7; speaking: ≥ 3 past forms correct.

### Lesson 3 — Articles a/an/the (G4), Unit 1.4

**Objective:** use *a/an* for something new and *the* for something already known. **Prereq:** G3.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Picture: kitchen with one stove | ‘Look: *There is a stove.*’ then spotlight on it: ‘*The stove is new.*’ | Watches | — |
| 2 | RuleCard: unknown thing → **a/an**; known thing → **the**; spotlight icon | ‘First mention: *a*. After that: *the*.’ | — | Telugu TE✱: తెలుగులో ‘a/the’ ఉండవు. ‘ఒక’ అనేది ‘a’ లాంటిది; ‘ఆ’ అనేది ‘the’ లాంటిది. |
| 3 | *a* vs *an*: audio of *apple, egg, umbrella, hour, university* | ‘*An* before a vowel **sound**.’ | Sorts 8 words into a/an bins | ‘a hour’ → ‘*Hour* starts with a vowel sound: *an hour*.’ |
| 4 | Guided fill: ‘I have \_\_\_ book. \_\_\_ book is good.’ | ‘Choose.’ | a / The | ‘the book’ first → ‘New thing: *a book*.’ |
| 5 | Scene story (3 pictures) tiles | — | **There is a girl. The girl has a bag. The bag is red.** | Partial credit per article |
| 6 | Speaking: ‘Describe your kitchen.’ | ‘Tell me what is in it.’ | ‘There is a fridge. The fridge is white.’ | Missing article → recast; not a penalty for a single omission in free speech; logged |
| 7 | Check (8), summary | — | ≥ 7/8 | Zero article and generic *the* deferred to G19 — teacher says so explicitly |

**Common errors:** omitted article, ‘a’ before vowel sound, *the* on every noun. **Assessment:** 8 items ≥ 7; speaking: first-mention/second-mention pair correct at least once.

### Lesson 4 — Prepositions in/on/at (G7), Unit 1.4

**Objective:** choose *in/on/at* for place and time. **Prereq:** G3.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Zoom animation: map → city → house → table → point | ‘*In* is inside a space. *On* is a surface. *At* is a point.’ | Watches | — |
| 2 | RuleCard with three columns: place / time; examples *in the kitchen, on the table, at the door; in June, on Monday, at 6 o’clock* | ‘Time works the same: big period *in*, day *on*, exact time *at*.’ | Taps each | Telugu TE✱: బల్ల మీద (on the table), ఇంట్లో (in the house), ఆరు గంటలకు (at six): తెలుగులో ఒకే ప్రత్యయం ఇంగ్లీష్‌లో వేరు పదాలు అవుతాయి. |
| 3 | Drag word into sentence (10): keys / table; wake up / 6; birthday / June | — | on; at; in | ‘in 6 o’clock’ → ‘Exact times use *at*.’ |
| 4 | Picture-based: phone on a shelf | ‘Where is it?’ | ‘It is on the shelf.’ (spoken) | Wrong preposition → spatial animation replay |
| 5 | Speaking: ‘Where is your phone? When do you wake up?’ | — | ‘It is on the table. I wake up at six.’ | Recast; log by preposition |
| 6 | Check (8), summary | — | ≥ 7/8 | Idioms such as ‘at night’, ‘in the morning’ flagged as chunks to learn whole |

**Common errors:** *in/on/at* with days and times, ‘in the bus’ vs ‘on the bus’. **Assessment:** 8 items ≥ 7; 2 correct prepositions in speech.

### Lesson 5 — Asking questions (G9), Unit 2.1

**Objective:** form *wh-* and yes/no questions with a helper verb before the subject. **Prereq:** G6, G8.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Statement blocks \[You\] \[live\] \[in Nellore\] | ‘Let’s turn this into a question.’ | Watches: \[do\] jumps to the front, \[Where\] arrives first | — |
| 2 | RuleCard: **Wh-word + helper + subject + verb**; example *Where do you live?* | ‘Question word, helper, who, action.’ | — | TE✱: మీరు ఎక్కడ ఉంటారు? — ఇంగ్లీష్‌లో ‘ఎక్కడ’ (where) వాక్యం మొదట్లో వస్తుంది, సహాయక క్రియ (do) దాని వెనుక. |
| 3 | Reorder tiles (8 items): *you, where, do, live* | — | **Where do you live?** | ‘Where you live?’ → the missing *do* tile pulses: ‘English needs a helper verb here.’ |
| 4 | Convert statements typed: ‘She likes tea.’ | — | **Does she like tea?** | ‘Does she likes’ → ‘*Does* already carries the -s; the verb goes back to *like*.’ |
| 5 | Roleplay card: Teacher shows a picture of her own day; she must ask 3 questions | ‘I will answer. Ask me about my day.’ | ‘What time do you wake up?’ etc. | Teacher answers from a scripted pool; judge checks only question form |
| 6 | Check (8), summary | — | ≥ 7/8 | Wh-in-place (‘You are going where?’) logged as a transfer pattern |

**Common errors:** missing helper, double -s, statement word order. **Assessment:** 8 items ≥ 7; 3 spoken questions with ≥ 2 well-formed.

### Lesson 6 — Subject–verb agreement (G14), Unit 2.4

**Objective:** make the verb match the subject, including *everyone, the news, family nouns*. **Prereq:** G5.

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Magnet animation: subject magnet pulls verb into singular or plural form | ‘The verb follows the subject, not the word next to it.’ | Watches | — |
| 2 | RuleCard: *The box of apples **is** heavy.* — subject *box*, not *apples* | ‘Find the real subject first.’ | Taps the subject | Wrong tap → subject underlined with arrow |
| 3 | Special set: *everyone, nobody, news, people, family* | ‘*Everyone* is singular: *Everyone is here.*’ | Sorts into singular/plural | TE✱ note: తెలుగులో ‘అందరూ’ బహువచనంలా అనిపించినా ఇంగ్లీష్‌లో ‘everyone’ ఒకటిగా పరిగణిస్తారు. |
| 4 | Choose/type (12): *Everyone \_\_\_ ready.* → is; *My brother and sister \_\_\_ here.* → are | — |  | ‘Everyone are’ → magnet replay with *everyone = one group* |
| 5 | Speaking: ‘Tell me about your family.’ | — | ‘My son lives in Hyderabad. My daughters work in a school.’ | Verb mismatch → recast; one correction max |
| 6 | Check (8), summary | — | ≥ 7/8 | Prereq link to G5 shown if third-person -s errors recur |

**Common errors:** *everyone are*, agreement with the nearest noun, *-s* on plural verbs. **Assessment:** 8 items ≥ 7; speech: ≥ 3 agreeing verbs.

### Lesson 7 — Everyday vocabulary: kitchen and cooking, Unit 1.2

**Objective:** learn and use 10 kitchen words in sentences. **Prereq:** none. **All Telugu meanings are TE✱.**

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Illustrated kitchen with 10 hotspots | ‘Tap each thing to hear its name.’ | Taps all 10 | Each: English word + sentence (*Put the pot on the stove.*); Telugu on tap: స్టవ్, గిన్నె, చెంచా, కత్తి, పళ్లెం, ఫ్రిజ్, జాడీ, బుట్ట, కుళాయి, పెనం |
| 2 | Listen and choose picture (10) | ‘Which one is the *spoon*?’ | Taps spoon | Wrong → hotspot pulse, repeat word |
| 3 | Word matching: English word ↔ picture | — |  | Matched pairs lock in; errors reshuffle |
| 4 | Fill-in (context sentence): *Cut the onion with a \_\_\_.* | — | knife | ‘Spoon’ → ‘A spoon cannot cut. Think about the action.’ |
| 5 | Say it: shows picture only | ‘What is this? Say a sentence.’ | ‘This is a pan.’ | Speech graded for word identity only (not pronunciation) |
| 6 | Speaking: ‘Describe your kitchen.’ (uses G3/G4 if learnt) | — | ‘I have a big pot and two spoons.’ | Words used are written to her word list; each needs 3 contexts to reach ‘Reliable’ |
| 7 | Summary | — | — | Words enter the review queue (day 1, 2, 4, 7, 14, 30) |

**Assessment (next day):** 10 words recalled from picture without Telugu: ≥ 8. **Common errors:** *pot/pan*, *plate/dish*, pronunciation of *knife* (silent k) flagged in sounds block.

### Lesson 8 — Pronunciation and speaking: /v/ and /w/, Unit 1.5

**Objective:** hear and say the difference between *v* and *w* in everyday words. **Prereq:** none. The choice of sound is a **hypothesis ⚪** (Telugu speakers may blur the two); in the real product the focus sound comes from her validated diagnostics (v2 §8). **Capability-dependent steps are marked (cap).**

| # | On screen | Teacher says | Learner does → expected | Feedback and branches |
| --- | --- | --- | --- | --- |
| 1 | Mouth diagrams side by side: *v* (upper teeth touch lower lip), *w* (lips rounded, no teeth) | ‘For *v*, teeth on lip. For *w*, round your lips.’ | Watches 3-second animations | TE✱: ‘v’ కి పై పళ్ళు కింది పెదవిని తాకాలి; ‘w’ కి పెదవులు గుండ్రంగా ఉండాలి. |
| 2 | Listening discrimination: audio *vine / wine* | ‘Which word did you hear?’ | Taps the word | **Graded deterministically** (no pronunciation scoring). 8 pairs; ≥ 6/8 moves on, else slower audio + exaggerated video |
| 3 | Listen and repeat: *very, wine, west, vest, voice, water* | ‘Listen, then say it.’ | Records each | (cap: phoneme scores available) flag at most 1 sound, only if validated; (no cap) side-by-side playback and ‘which sounded closer?’ self-judgement |
| 4 | Sentence: *Visit the village in winter.* | ‘Say the whole sentence slowly.’ | Records | Pace shown as soft guide; no score |
| 5 | Speaking: ‘Tell me about a village you know.’ | — | free answer | Teacher reacts to content first; pronunciation note afterwards, max one |
| 6 | Summary and ‘sounds to practise’ card | ‘You heard the difference in 7 of 8 pairs.’ | — | Number is a measured count, not a score of speech |

**Indian-English variation is not penalised:** only contrasts that threaten understanding appear on the allow-list (v2 §8). **Assessment:** discrimination ≥ 6/8; repeat-and-compare completed; no production pass/fail unless validated.

---

## 9. Telugu-first assistance strategy

Tiers, review workflow, golden-set evaluation and typography are as in v2 §10; v3 adds the lesson-level behaviour below.

| Mode | RuleCard | Drill prompts | Feedback reason | Teacher speech | Typical stage |
| --- | --- | --- | --- | --- | --- |
| **Telugu-supported** | Telugu explanation shown automatically beside the English card | Telugu sentence → English | Telugu first, English second | English, slow, Telugu caption toggle on | Level 1, first weeks |
| **Bilingual** | English first; Telugu line appears for a **new** concept and after a first error | Telugu or English cue, alternating | English with Telugu on tap | English, normal pace | Levels 1–2 |
| **English-focused** | English only; Telugu on tap | English cue words, pictures, situations | English; Telugu offered after two repeated errors | English | Levels 3–4 |

**Automatic vs on-demand \[D\].** Automatic: first exposure to a rule (Supernova-style native-language teaching \[C\]), instructions in week 1, safety, privacy and consent text, and the mini-explanation after a repeated error in Telugu-supported mode. Everything else is on demand.

**Contrast notes the teacher can draw on (hypotheses ⚪, validate with a teacher and with her logs):** word order (Telugu verb-final, English SVO), articles (none in Telugu), prepositions versus postpositions, one non-past form covering present and future, the quotative that keeps original tense in reported speech, wh-word position in questions, and possible /v/–/w/, dental sounds and cluster difficulties. **Not every Telugu speaker has these**; her own error log decides which cards she sees.

**Transition to English.** The **prompt ladder** (§4) removes Telugu prompts rung by rung per rule; English-only trials and level suggestions follow v2 §10 (suggest, never force; she can return). A rule is ‘Telugu-independent’ when she masters it at rung 3 (picture/situation) without Telugu taps on two different days.

**Telugu in audio.** Optional and off by default; pre-rendered Tier A only; the voice is chosen by listening test (v2 §10).

---

## 10. Interactive visual teaching system

Rule: each visual must teach something the text cannot (order, change over time, contrast). Decoration is excluded.

| Activity | Educational purpose | Flow and feedback | Implementation |
| --- | --- | --- | --- |
| RuleCard / SentenceBlocks | Noticing sentence structure | Colour-coded blocks (subject, verb, object, time) animate into order; tap a block to hear it; Telugu contrast on tap | React + Framer Motion; content JSON with block roles |
| TileBuilder (jumbles) | Pushed output with instant check | Prompt (Telugu or cue) → tap tiles in order (drag optional) → instant check against accepted variants → diff-highlight the wrong block | React, tap-to-place first (accessible), drag via a library later; answer matcher on the server and mirrored offline |
| Tense timeline | Meaning of tenses | Animated line (past/now/future) with the action bar placed; learner drags the bar for ‘When?’ items | SVG + Framer Motion |
| Word transformation | Morphology (-s, -ed, irregulars) | Verb tile morphs; irregular cards flip | SVG/CSS animation, audio sprites |
| Listen and choose / dictation | Sound–meaning link | Audio → choose word/picture or assemble heard sentence | Pre-rendered TTS audio, Web Audio |
| Listen and repeat | Pronunciation habit | Reference audio → record → compare playback; feedback only within validated capability | v2 assessment adapter with capability flags |
| Mouth-position diagram | Articulation awareness | 2D side-view animation of lips/teeth/tongue; slow loop | SVG/Rive; **reviewed by a phonetician** |
| Scene hotspots | Vocabulary in context | Tap object → word + sentence + optional Telugu | Illustration with hotspot map |
| Flashcards | Retrieval | Prompt → she answers (spoken or typed) → flip to confirm | Review queue component |
| Word matching | Form–meaning links | Pair English word with picture or meaning | Tap pairs, shuffle on error |
| Fill-in-the-blank | Grammar in sentence context | Choose or type; context sentence stays visible | Variant matcher |
| Sentence correction | Error detection | Find and fix the error in a sentence taken from common learner errors | Tap word, type fix |
| Speaking challenge | Spontaneous output | Prompt card, mic, transcript, structures-used report | v2 speaking-turn engine |
| Story-based learning (after v1) | Narrative tenses, retelling | 3–5 picture sequence → tell the story → compare | Illustration sequence, speaking engine |

**Accessibility for every activity:** tap alternative to drag, captions for audio, text scales to 200%, no time limits, screen-reader order of blocks, reduce-motion static versions.

---

## 11. Learning journey design

```mermaid
flowchart LR
  P[Placement] --> D[Daily plan, about 20 min]
  D --> C[Chapter: Rule Cycle L1-L4]
  C --> K[Chapter check: 8 items + 2 spoken]
  K --> U[Unit capstone task]
  U --> V[Level check, optional]
  C -.-> R[Return reviews: days 1 2 4 7 14 30]
  R -.-> D
  K -->|needs practice| X[Extra practice]
  X --> K
```

**Screens**

- **Path map:** vertical path, one Unit at a time, nodes per chapter. Each node shows the chapter name and a one-line *why* (‘So you can ask for information in shops’). The current node is large with a single Continue button.
- **Node states:** Not started · In progress · Completed · Practising · Reliable · Mastered, plus an amber ‘Needs practice’ tag when reviews show weakness. Completion is a tick; mastery is a filled ring. The two are never merged.
- **Chapter introduction:** purpose, what she will do (5 lines), time, capstone preview, ‘I already know this’ (test out).
- **Daily plan card:** \~20 minutes: today’s lesson step, a review pack, a speaking item; ‘Quick 5 minutes’ variant.
- **Skills strip:** grammar, vocabulary, sounds, listening, speaking, each with a measured state; the weakest is labelled ‘Needs practice’ with a one-tap extra-practice set.
- **Revision:** a tab showing what returns today and why (‘Present simple: day 4 review’).
- **Milestones and weekly report:** as in v2 §11 and §16; figures are measured.

**She always knows:** what she is learning (chapter title), why (purpose line), what is done (ticks), what is next (one button), what needs work (amber tags), how she is progressing (rings and weekly report).

**Unlocking \[D\].** The next chapter opens when the current one reaches **Practising** (completed, check ≥ 6/8). Mastery cannot gate progress because it needs days of spaced evidence. Any chapter can be opened early (‘Open anyway’) with a two-minute prerequisite refresher offered if the prerequisite is weak. A capstone needs its chapters at Practising. After two failed checks she is offered an alternative explanation and the choice to move on and return later. No daily caps, no timers.

---

## 12. Assessment and mastery architecture

**What counts as learning evidence.** Correct, unprompted production on a **later day**, without hints, in a **new context**. **Not** evidence: lesson completion, minutes, streaks, XP, or AI statements about confidence.

| Assessment | Format | When |
| --- | --- | --- |
| Placement | Adaptive probes, ≤ 12 min (§5) | first run, re-placement at week 3 |
| Lesson understanding check | 8 items inside the lesson | end of each chapter’s L2/L3 |
| Chapter check | 8 items + 2 spoken answers; passing = Practising | end of chapter |
| Unit capstone | One spoken task scored against a rubric | end of unit |
| Level assessment | 30 mixed items + 2 spoken tasks, \~25 min, retakeable, optional | end of level |
| Vocabulary retention | Picture/situation recall without Telugu | day 1 and day 7 after learning |
| Periodic check-up | 20 items sampled from Reliable skills | monthly |
| Speaking assessment | Task rubric: task completion, control of target structures, intelligibility, pace and pauses, vocabulary range | capstones |

**Skill-state model** (skills: grammar rule, word, sound target, listening skill, speaking task). Thresholds are my starting proposals ⚪, to be calibrated on her data:

| State | Entry criterion |
| --- | --- |
| New | not yet attempted |
| Seen | finished the Learn step |
| Practising | ≥ 8 attempts, ≥ 70% correct, ≥ 5 without hints |
| Reliable | ≥ 80% of last 10 hint-free attempts, on ≥ 2 days, including a production item at prompt rung ≥ 2 (no Telugu cue) |
| Mastered | Reliable + a delayed review (≥ 7 days) ≥ 80% + correct use in free speech or a capstone |
| Regression | Mastered → Reliable after two consecutive wrong reviews; Reliable → Practising below 60% over last 5 |

**How wrong answers change the future.** Each error is logged against a rule id. It triggers (1) immediate remediation, (2) extra items in the next daily plan weighted by recency, (3) a **prerequisite refresh** when the error is explained by a prerequisite (‘does she likes’ → G6, G5), (4) promotion of the matching Telugu card, (5) inclusion in the Error Clinic (G32).

**Model comparison and recommendation**

| Approach | Strength | Problem for us | Verdict |
| --- | --- | --- | --- |
| Evidence-ladder thresholds (above) | Transparent, explainable, no training data | Thresholds need calibration | **Use now** |
| Fixed review schedule (days 1, 2, 4, 7, 14, 30) | Matches Supernova’s stated schedule \[V\]; simple | Not adaptive to forgetting speed | **Use for rule-level returns now** |
| FSRS | Adaptive per item, open source | Needs review-event history | **Add in v1.0 for words and sounds** |
| Bayesian knowledge tracing | Principled probabilistic mastery | Needs fitted guess/slip/learn parameters per skill; one learner gives too little data; hard to explain | **Do not use now** |
| IRT / Elo item difficulty | Calibrates items | Needs many learners | Revisit with scale |

**Measured indicators:** hint-free first-attempt accuracy per rule; delayed-recall accuracy; error recurrence per rule across weeks; share of target structures used correctly in free speech; spoken words per minute and pause ratio; retries per item; Telugu-help taps per session (dependency); time per drill item. **Accent:** no accent score exists; Indian-English variation is not an error and intelligibility is the criterion (v2 §8). AI-assisted speaking ratings are rubric-bound suggestions audited against a teacher’s ratings and are never shown as a number.

---

## 13. AI tutor and avatar architecture

| Option | Natural | Visual quality | Teaching value | Latency | Mobile performance | Telugu | Privacy | Cost | Maintainability | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **2D vector avatar (Rive-style state machine)** | Medium, stylised | High, controllable | High: points at cards, reacts | Adds none (local) | Good ⚪, validate | Depends on audio | Local | One-off illustration and animation | Good: states are data | **Build first** |
| Lottie clips | Low | Medium | Low (not interactive) | None | Good | Same | Local | Low | OK | Only for celebrations |
| 3D avatar (three.js) | Medium | Medium; uncanny risk | Medium | None | Risky on mid-range Android | Same | Local | High asset cost | Hard | Defer |
| Realistic cloud video avatar | High | High | Medium | Seconds if live; fine if pre-rendered | Video decode heavy | Lip-sync for Telugu unverified \[U\] | Face and voice sent to vendor | Per-minute fees | Vendor lock-in | Only pre-rendered intro clips, later |
| Audio-driven facial animation (ML) | Medium–high | Varies | Medium | GPU server | Server-side | Unverified | Audio to server | GPU cost | Complex | Not now |
| Real-time speech-to-speech | High fluidity | n/a | **Weak for controlled lessons**: no structured output in Gemini Live \[v2 ✅\], session limits | Lowest | Light | Telugu listed \[v2 ✅\] | Audio to vendor | Moderate | Medium | **Experiment for Free speak only** |
| Turn-based pipeline | Good | n/a | **High: deterministic control** | \~3–4 s target | Light | per STT/TTS | Controlled | Moderate | Good | **Use** |

**Avatar design \[D\].** An original adult illustrated teacher (name chosen by the family), calm and professional, not a cartoon and not ‘Nova’; 5–6 expressions (warm, encouraging, thinking, attentive, gentle-concern), hand gestures that point at on-screen blocks.

**Coordination: the Teaching Timeline.** Each teacher utterance is a data object the client plays in sync: `{audio_url, captions, mouth_track, cues:[{t, action: highlight|point|show|hide, target_id}], expression}`. The client avatar state machine has inputs *idle, listening, thinking, speaking(expression), reacting(correct|retry), pointing(target)*. Visual explanations and avatar gestures are therefore authored with the lesson, not improvised by the AI.

**Lip sync.** Pre-rendered audio gets a mouth track at render time (viseme timing from the TTS provider if it supplies one 🟡; otherwise amplitude-driven mouth opening). Telugu audio defaults to amplitude-driven. Live AI lines use the same fallback.

**Capabilities that need experimental validation:** (1) avatar animation performance on her phone; (2) acceptability of amplitude-driven lip sync with her; (3) whether the chosen TTS provides viseme data and for which voices; (4) Telugu voice naturalness (v2 S3); (5) Gemini Live inside Free speak; (6) whether she finds the avatar adult and welcoming.

---

## 14. Curriculum-aware AI architecture

```mermaid
flowchart TD
  CUR[(Curriculum content: rules, items, scripts, Telugu tiers)] --> DIR[Lesson Director - deterministic]
  PLAN[Daily Planner - deterministic] --> DIR
  DIR --> EX[Exercise engine: tiles, items, matcher]
  DIR --> TL[Teaching Timeline builder]
  TL --> AV[Avatar and visual player on client]
  DIR --> AI[AI tutor adapter - bounded slots]
  AI --> VAL[Validators and fallbacks]
  VAL --> DIR
  LEARNER((Learner)) --> STT[STT / pronunciation adapter]
  STT --> DIR
  EX --> LOG[(Attempt log)]
  DIR --> LOG
  LOG --> MAS[Mastery engine]
  MAS --> REV[Revision scheduler]
  MAS --> PLAN
  REV --> PLAN
  PROF[(Profile and memory)] --> PLAN
  PROF --> AI
  LOG --> ANA[Analytics: SQL aggregates]
```

| Component | Deterministic or AI |
| --- | --- |
| Curriculum, prerequisites, unlock rules, item banks, accepted variants | Deterministic data authored by humans (AI may draft offline, humans approve) |
| Planner, Lesson Director, exercise grading for closed items, mastery, revision scheduling, progress and reports | Deterministic |
| Judging open spoken or typed answers | AI, inside a contract, with validators |
| Recasts, encouragement, rule-eliciting follow-up questions | AI inside templates and an allowed-vocabulary list; scripted fallback |
| Free-speak structures report | AI tags structures, validators check every example exists in the transcript |
| Tier B Telugu | AI, labelled, feedback-tracked |
| Completion, mastery, unlocking | Never AI |

**AI response contracts (structured JSON, validated)**

- `ResponseJudgement`: `objective_id`, `rule_ids_checked[]`, `verdict` (correct, partial, incorrect, off\_topic, unintelligible), `errors[{rule_id, span, corrected, severity}]`, `recast_text` (≤ 20 words). A confidence field may exist for internal sampling but is never shown.
- `TeacherUtterance`: `kind` (question, recast, encouragement, hint), `text`, `rule_ids[]`, `vocab_ids[]`; validator enforces max words and allowed vocabulary.
- `FreeSpeakReport`: `structures_used[{rule_id, count, correct_count, example_spans[]}]`, `structures_to_revisit[]`, `new_vocabulary[]`, at most 2 notes; every span must be a substring of the transcript.
- `TeluguExplanation` (Tier B): `rule_id`, `text_te`, `text_en`, `tier`, flagged ‘auto-generated’.

Validators: schema, all ids exist, spans exist in transcript, word limits, no new grammar rule, no unsafe content. Failure → one repair attempt → scripted fallback. **Consistency:** a versioned prompt registry and persona bible; a golden set of 200 simulated learner turns per level run on every prompt or model change; a weekly 5% human audit of AI-judged turns during the first months; disagreements adjust prompts, not thresholds, until stable.

```mermaid
sequenceDiagram
  participant P as Planner
  participant D as Lesson Director
  participant C as Client (avatar and visuals)
  participant L as Learner
  participant S as STT adapter
  participant A as AI judge
  participant V as Validators
  participant G as Attempt log
  P->>D: next lesson step with objective and items
  D->>C: Teaching Timeline (scripted line, cues)
  C->>L: teacher speaks, prompt appears
  L->>S: spoken answer
  S->>D: transcript
  D->>A: judge in bounded slot
  A->>V: ResponseJudgement
  V->>D: validated or fallback
  D->>G: attempt, errors, rule ids
  D->>C: feedback timeline and next state
```

---

## 15. Database and API design (extends v2 §12–13)

```mermaid
erDiagram
  LEVEL ||--o{ UNIT : has
  UNIT ||--o{ CHAPTER : has
  CHAPTER }o--|| SKILL : teaches
  SKILL ||--o{ SKILL : prerequisite_of
  SKILL ||--o{ ITEM : practised_by
  SKILL ||--o| RULE_CARD : explained_by
  CHAPTER ||--o{ LESSON_SCRIPT : scripted_by
  LEARNER ||--o{ LEARNER_SKILL_STATE : has
  LEARNER ||--o{ CHAPTER_PROGRESS : has
  LEARNER ||--o{ LESSON_RUN : starts
  LESSON_RUN ||--o{ ATTEMPT : records
  ATTEMPT ||--o| AI_JUDGEMENT_LOG : judged_by
  LEARNER_SKILL_STATE ||--o{ REVIEW_SCHEDULE : schedules
```

**New content tables:** `level`, `unit`, `chapter(kind, skill_id, title, purpose_line, est_minutes, order, status[draft|reviewed|published], version)`, `skill(kind[grammar|vocab|sound|listening|speaking], code e.g. G5, prerequisites M2M)`, `rule_card(skill_id, blocks JSONB, examples JSONB, telugu_content_key)`, `lesson_script(chapter_id, step[L1..L4], script JSONB, version, status)`, `item(skill_id, type[tile|typed|choice|match|listen|speak], prompt JSONB, accepted_answers JSONB, rung, difficulty, status)`, `rule_taxonomy(rule_id, label, prerequisite_ids)`.

**New learner tables:** `learner_skill_state(learner_id, skill_id, state, evidence JSONB, review_stage, next_review_at)`, `chapter_progress(learner_id, chapter_id, status, steps_done, check_result)`, `lesson_run(id, learner_id, chapter_id, step, state JSONB, script_version, started_at, ended_at)`, `attempt(id, lesson_run_id, item_id, rung, response, correct, error_rule_ids[], hints_used, telugu_help_used, duration_ms, created_at, idempotency_key UNIQUE)`, `review_schedule(learner_id, skill_id, due_on, stage_index)`, `placement_run`, `assessment_run`, `ai_judgement_log(attempt_id, contract JSONB, validator_result, fallback_used, prompt_version)`, `avatar_asset(version, rive_file, expression_map)`.

**Kept from v2:** `session`, `turn`, `error_event`, `learner_item_state` (words and sounds), `focus_sound`, `milestone`, `weekly_report`, Telugu tables, `job`. **Replaced:** generic `curriculum_item` becomes `skill` + `item` + `rule_card`; `plan_step.kind` now references lesson steps and review packs.

| Area | Endpoint | Purpose |
| --- | --- | --- |
| Path | `GET /curriculum/path` | levels, units, chapters with her states |
| Chapter | `GET /chapters/{id}`, `POST /chapters/{id}/start`, `POST /chapters/{id}/test-out` | intro, start, skip check |
| Lesson run | `POST /lesson-runs` (start or resume), `POST /lesson-runs/{id}/answer`, `/event` (silence, hint, telugu\_tap, repeat), `/complete` | the Lesson Director loop |
| Content | `GET /rule-cards/{skill}`, `GET /timelines/{utterance}` | cached teaching timelines |
| Plan and review | `GET /today/plan`, `GET /review/due`, `POST /review/{skill}/answer` | daily plan, spaced returns |
| Assessment | `POST /placement/start`, `/placement/{id}/answer`, `POST /assessments/{kind}/start` | placement and checks |
| Progress | `GET /progress/skills`, `GET /progress/chapters/{id}` | skills strip, node states |
| Offline | `GET /packs/{chapter}` (script, items, audio manifest), `POST /sync/attempts` | cache and sync |

**Answer response contract:** `{verdict, feedback_timeline, next_state, mastery_delta, state_token}`. Scripts are versioned; a run keeps the script version it started with. All writes carry idempotency keys. Offline: a chapter pack (JSON plus audio) is cached; closed items are graded locally with the same matcher; attempts queue and sync; open spoken answers need the network.

---

## 16. Integration with the existing project

**Retain unchanged:** React/TypeScript/Vite/Tailwind PWA shell and design tokens; Django/DRF/PostgreSQL modular monolith; provider adapter layer; Postgres job worker; offline evaluation framework (extended to curriculum items, answer matchers and the AI judge); memory and Telugu tier tables. **No technology change is justified by this study**; the Rive runtime is a front-end dependency whose licence and bundle size must be checked ⚪.

**Redesign:** Today screen becomes the Planner’s output (lesson step + review pack + speaking item); navigation becomes Today · Path · Progress · Me, with free conversation under Path as ‘Extra practice’; v2 conversation and sound screens become L3/L4 and the sounds block inside chapters; feedback components follow the correction policy (§4).

**New modules.** Backend: `curriculum` (content, importer, review states), `lessons` (Director, exercise engine, timeline builder), `mastery`, `revision`, `placement`. Frontend: `TeacherStage` (avatar, captions, timeline player), `RuleCard`, `TileBuilder`, `TimelineViz`, `SceneHotspots`, `MicCard`, `FeedbackSheet`, `PathMap`, `ChapterIntro`, `SkillStrip`, `ReviewPack`, `TeluguHelpSheet`. Tooling: content importer (JSON/CSV), reviewer admin screens for Telugu and curriculum, offline pack builder.

**v2 decisions superseded by v3**

| v2 | v3 |
| --- | --- |
| D1/§16: no mascots | Adult illustrated teacher avatar allowed; no cartoon styling |
| D2: four-step daily plan | Daily plan composed of a lesson step, review pack and speaking item (\~20 min) |
| D14: fixed 1/3/7/14 revisit, FSRS v1.0 | Rule returns on days 1, 2, 4, 7, 14, 30 from the start; FSRS for words and sounds later |
| D15: no XP | Streak/XP allowed as a quiet secondary element; never the progress measure |
| §4: speaking-turn engine as the core | Speaking engine now lives inside L3/L4 of each chapter |
| §17 roadmap | Replaced by §17 below |

---

## 17. Consolidated implementation roadmap

Four comprehensive phases plus a continuous human-review stream. Phases need not wait for each other’s full completion where noted.

| Phase | Needs | Scope | Acceptance |
| --- | --- | --- | --- |
| **A. With the current frontend redesign** | No auth, no commercial AI | Curriculum schema and importer; PathMap, ChapterIntro, RuleCard, TileBuilder, closed-item exercises with deterministic grading; TeacherStage with Rive avatar and scripted, **pre-rendered** audio (generated offline as a build step); Lesson Director running locally; interim progress in IndexedDB; **2 chapters fully authored (G5, G10)** with Tier A Telugu pending review | She completes both chapters’ L1–L2 unaided; same answers always give the same transitions; avatar ≥ 50 fps on her phone; usability: she knows the next step every time (5/5 observed) |
| **B. With authentication and persistent progress** | Auth, database | Server lesson runs, attempts, skill states, chapter progress, review scheduler (days 1, 2, 4, 7, 14, 30), daily planner, deterministic placement and test-out, chapter checks, weekly report, reviewer admin, offline packs and sync, migration of local progress | Reviews fire on time (±1 day) in simulated 60-day runs; no lost attempts after offline use; placement lands a trial intermediate learner at a sensible unit |
| **C. Commercial AI integration** | STT/LLM/TTS providers, spend caps | Spoken answers, `ResponseJudgement`, rule-eliciting L3, L4 Free-speak report, live recasts, Tier B Telugu (gated), validators, golden set, audit tooling | ≥ 90% agreement with teacher on 100 audited turns; false-correction rate ≤ 5% on correct sentences; validators block 100% of invalid contracts in tests; cost per session within budget |
| **D. Validated pronunciation and adaptive learning** | v2 S2 spike result | Sounds blocks with capability flags, FSRS for words and sounds, adaptive recommender, Error Clinic, monthly check-ups, speaking rubric validated against a teacher, level assessments, optional Gemini Live in Free speak | Meets v2 §8 criteria on her recordings; recommender choices judged sensible by a teacher on 20 cases |
| **Continuous human review** | People | English-teacher review of curriculum; native Telugu review of all Tier A; phonetician review of mouth diagrams; illustration and animation | Nothing unreviewed is published |

**Initial curriculum release (quality over quantity):** 12 rule cycles — G4, G5, G6, G7, G9, G10, G11, G13, G14, G17, G21, G24 — with \~40–60 items each, 4 vocabulary domains (kitchen, market, health, travel) and 3 sound blocks. Authoring plus review effort is roughly 2–3 days per chapter ⚪, so budget about 5–7 weeks of content work running in parallel with Phases A–C. Levels 1 and 4 and G1–G3, G8, G12, G15–G16, G18, G20, G22–G23, G25–G33 follow after the first pilot.

**Deferred:** picture-based speaking, interactive storytelling, realistic video avatar, voice diary, multi-learner accounts, human coach calls, any CEFR certification claim.

---

## 18. Educational and technical acceptance criteria

**Educational (pilot with her; n = 1, so these are indicators, not proof)**

1. Every shipped chapter has all L1–L5 content, a RuleCard, ≥ 40 items with accepted variants, and approved Telugu.
2. After 4 weeks: delayed (day-7) recall of chapters at Practising ≥ 70% (target ⚪).
3. Recurrence of a targeted error falls by ≥ 30% against her baseline week (target ⚪).
4. In usability sessions she states what to do next without prompting on every screen.
5. Telugu-help taps per session trend down over weeks in Bilingual mode.
6. No lesson reaches ‘Mastered’ from completion alone (audit of state transitions).

**Technical**

1. Determinism: identical answers produce identical transitions (replay tests).
2. Closed-item feedback < 300 ms; spoken-turn latency per v2 targets.
3. Offline: a cached chapter runs with no network except spoken open answers.
4. All AI outputs pass contract validation or fall back; fallback rate monitored.
5. Avatar ≥ 50 fps and stays under an agreed memory ceiling on her phone.
6. Accessibility: WCAG 2.2 AA, 200% text, tap alternatives to drag, captions on all audio.
7. Every dashboard number reproducible from the attempt log.

---

## 19. Risks and unresolved questions

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Supernova details unverified; I could not use the app | Parity claims about screens and behaviour may be wrong | Recordings R1–R13; mark every parity row \[V\]/\[U\]; re-run §1–2 once received |
| Translation drilling builds L1-mediated speech | Accurate but hesitant speaking | Prompt ladder, mandatory L3/L4, Telugu fade |
| Telugu prompts or explanations wrong | Wrong answers, lost trust | 100% native review of shipped Tier A; Tier B gated |
| 100–300-line drills exhaust an adult learner | Drop-off | Mastery-based stopping (20–60), adjustable session length |
| AI judge false corrections | Discouragement | Contracts, validators, audit, teacher agreement threshold |
| Authoring volume | Late curriculum | 12-chapter first release, importer tooling, parallel content stream |
| Avatar uncanny, slow or childish | Rejection | Stylised 2D, validate on her phone, family-led design review |
| Pronunciation validity | False pronunciation advice | Capability flags, v2 S2 evaluation |
| Thresholds uncalibrated | Wrong mastery states | Calibrate on her data; audit transitions |
| IP closeness to Supernova | Legal and brand risk | Original name, character, assets, content; method only |
| Accessibility gaps (one Supernova reviewer reported them \[T\]) | Exclusion | Accessibility floor in §10 and §18 |
| Cost of live AI per session | Budget | Pre-rendered audio, validators, spend caps (v2 §20) |

**Open questions for you:** the recordings R1–R13; who will be the native Telugu reviewer and the English-teacher reviewer; her phone model; the teacher’s name and look; whether streak/XP should be visible at all; budget for illustration and animation; whether to publish any CEFR mapping; Hello English and other Indian-language apps still need research.

---

## 20. References (retrieved 20 Dec 2026; page-stated dates where visible)

- Supernova official homepage with the SuperFluency Method, retrieved in full: https://www.getsupernova.ai/
- Supernova on the App Store (listing and reviews): https://apps.apple.com/in/app/supernova-ai-spoken-english/id6447939054 · https://apps.apple.com/om/app/supernova-ai-spoken-english/id6447939054
- Supernova on Google Play (listing and reviews): https://play.google.com/store/apps/details?id=live.gosupernova.app&hl=en\_IN
- Supernova review sites (third party): https://swadeshiapps.com/blog/supernova-ai-review · https://swadeshiapps.com/education/supernova-ai · https://yofluent.com/compare/supernova-ai-review (prices checked 10 Nov 2026, per the page) · https://www.laukika.com/blogs/ai-powered-spoken-english-practice/ · https://aipure.ai/products/supernova
- Competitor comparisons (third party; some by competitors): https://babbel.com/compare-best-language-learning-apps · https://www.unite.ai/best-ai-language-learning-apps/ · https://praktika.ai/blog/best-apps-to-learn-english · https://www.hellotalk.com/blog/best-english-learning-apps-product-comparison-guide · https://migaku.com/blog/language-fun/language-learning-apps-comparison · https://reviewed.com/lifestyle/best-right-now/best-language-learning-apps
- Pronunciation, speech and cost references: see v2 §24.
- Not consulted: Supernova app itself, YouTube walkthroughs, Hello English, Cake, Loora’s own site, any peer-reviewed second-language-acquisition literature (principles in §4 are general knowledge and should be checked with a qualified teacher).
