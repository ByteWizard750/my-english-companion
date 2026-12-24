# My English Companion — Complete Educational Curriculum and Teaching System Blueprint (v4)

*20 Dec 2026 · supersedes the curriculum and teaching content of v3; v2/v3 technical architecture is kept except where §16–17 say otherwise · no application code*

**Evidence tags.** **\[R\]** research read this session (source linked) · **\[R-cited\]** reported inside a source I read, not read myself · **\[G\]** general professional knowledge, not verified here · **\[T\]** third-party description · **\[V\]** verified on Supernova’s official site (v3) · **\[D\]** our product or pedagogical decision · **\[U\]** unverified. **TE✱** marks Telugu that needs native-speaker review before use.

---

## 0. Scope, limits and how to use this document

**Why v4 exists.** The app has four levels, 24 units, 33 grammar topics and eight playable classes. That is a syllabus, not a course: a topic became one 15-minute chapter, units had no content, and there were no notes. v4 designs a **course**: 24 units whose size follows the content, about 140 lessons, a reference Notebook, authored example units and a content pipeline.

**Honest limits.**

- I cannot use Supernova, Speak, Praktika, ELSA, Duolingo, Busuu, Babbel or Hello English from here. For products I rely on official pages where fetchable and on third-party descriptions otherwise. **I did not research BBC Learning English, the Cambridge English Grammar Profile or Hello English in any depth \[U\]**; where they appear below it is as a pointer to check, not as a finding.
- Research is drawn from abstracts, open chapters and secondary summaries. Where I did not read a paper, I say so.
- There is one learner. Every threshold below is an **initial parameter**, not a validated standard. **No CEFR alignment is claimed**; CEFR bands are used only as rough orientation \[D\].
- All English examples and all Telugu in this document were written by me. The English needs teacher review; the Telugu (TE✱) needs native review.

**What Codex should treat as authoritative:** §4 (curriculum), §5 (grammar), §15 (authored units, the quality standard) and §16 (schemas). §1–3 explain why.

---

## 1. Research findings and citations

### 1.1 Products

| Product | What I could establish | Source and tag | Implication |
| --- | --- | --- | --- |
| **Supernova AI** | Rule-by-rule cycle: pattern card → many short translate/arrange items checked instantly → teacher questions that elicit the structure → free speaking with a structures-used report → spaced returns on days 1, 2, 4, 7, 14, 30. Explanations in Indian languages including Telugu are claimed. In-app screens, avatar behaviour, placement content, assessments and hesitation handling remain **unobserved** | \[V\]\[C\] official homepage: https://www.getsupernova.ai/ ; \[T\] listings (v3 §20) | Keep the loop’s logic; test its efficiency ourselves. Its efficacy figure is an unpublished claim |
| **British Council LearnEnglish** | Self-study Pathways: 8 modules from A0 to B2, **30–40 hours each, six themed units per module**, communicative and theme-based. Website grammar is organised A1–A2, B1–B2, C1, written as mini-lessons, with a separate grammar reference. A British Council–EAQUALS core inventory of general English exists | \[R\] https://www.britishcouncil.or.th/sites/default/files/learnenglish\_pathways\_eng\_corporate.pdf ; https://learnenglish.britishcouncil.org/sitemap | **Scale benchmark:** a unit is several hours, not 15 minutes. A separate reference grammar beside lessons is normal practice |
| **Babbel** | Guided course with clear paths, grammar tips in context, lessons tailored to the learner’s native language, A1–B2, review features | \[T\] https://babbel.com/compare-best-language-learning-apps | Short grammar tips inside conversation; native-language tailoring |
| **Duolingo** | Habit and short loops; reported as giving few grammar explanations | \[T\] same page | Borrow the visible path; do not rely on it for grammar |
| **Busuu** | Native-speaker corrections of learner output; grammar in context | \[T\] https://praktika.ai/blog/best-apps-to-learn-english (competitor source) | Human feedback is valuable; our analogue is optional teacher/family review |
| **Speak, Praktika, ELSA, Loora** | Speaking-first lessons; avatar tutors with memory; pronunciation analysis; English-only AI conversation | \[T\] v3 §3 | As v3: adopt guided-then-open speaking and persistent memory; treat pronunciation claims cautiously |
| **BBC Learning English, Cambridge English, Hello English** | **Not researched** | \[U\] | A teacher should compare our grammar sequence to Cambridge and British Council inventories before release |

### 1.2 Learning research

| Topic | Finding | Strength and caveats | Source |
| --- | --- | --- | --- |
| Explicit grammar instruction | A meta-analysis of 49 studies found focused instruction produces large gains, explicit more than implicit, with durable effects | \[R\] **Caveat:** most outcome measures favoured explicit knowledge; free-production measures showed a slight advantage for implicit instruction, and the meta-analysis has been criticised on method | https://www.deepdyve.com/lp/wiley/does-type-of-instruction-make-a-difference-substantive-findings-from-a-9dzVAhpcHv/ ; critique https://doaj.org/article/01b7af7b486a479da9c615ae8cb7c9a7 |
| Corrective feedback | A classroom meta-analysis (15 studies) found effects larger for **prompts** (cues that push the learner to self-correct) than **recasts** (teacher restates correctly), clearest on free-response measures; **younger learners benefited more than older** | \[R\] classroom studies, mostly not adults; effect depends on structure and setting | https://www.cambridge.org/core/product/4999EE1C8379B2BF026B148EAF373CA1 |
| Spacing | Distributed practice effect is robust across a large meta-analysis of recall tasks | \[R\] verbal recall tasks, mostly short texts and word lists | https://pubmed.ncbi.nlm.nih.gov/16719566/ |
| Spacing schedule | A meta-analysis of 29 studies found **no significant difference between expanding and uniform spacing** of retrieval | \[R\] so the exact interval pattern is not evidence-backed | https://link.springer.com/10.1007/s10648-020-09572-8 |
| Retrieval practice | Testing as learning is well supported; one L2 vocabulary dissertation found **massed** translation retrieval ineffective and benefits **conditional on successful retrieval** | \[R-cited\] testing effect; \[R\] single dissertation, weak evidence | https://d.lib.msu.edu/etd/48649/OBJ/download |
| Pronunciation goals | Accent and comprehensibility are different constructs; most adult L2 speech stays accented yet is intelligible; instruction improves comprehensibility more than nativelikeness | \[R\] https://discovery-pp.ucl.ac.uk/10125305/1/tesq.3027.pdf ; https://www.cambridge.org/core/product/identifier/9781108241564%23PTN-BP-1/type/BOOK\_PART |  |
| Segmental vs stress | Segmental errors hurt comprehensibility more than word-stress errors, and both together hurt most; pronunciation instruction improves segmental accuracy but its short-term effect on spontaneous intelligibility is less clear; perception training helps production | \[R\] thesis summary and book chapter | https://ora.ox.ac.uk/objects/uuid:d128ae62-35b8-4579-8c41-89e9e45ff260/files/std96k4022 ; https://www.cambridge.org/core/product/identifier/9781108241564%23PTN-BP-2/type/BOOK\_PART |
| Language anxiety | Foreign-language anxiety is a distinct construct, measured by the FLCAS, with speaking and fear of negative evaluation central; meta-analyses relate it negatively to achievement; anxiety correlates negatively with willingness to communicate | \[R\] correlational, not proof that reducing anxiety raises achievement | https://www.ling.ohio-state.edu/research/groups/lacqueys/readings/horowitz.pdf ; https://www.cambridge.org/core/journals/annual-review-of-applied-linguistics/article/inner-workings-of-anxiety-in-second-language-learning/AA9B151478239E2CE980EA78359EFD34 |
| Communicative and task-based teaching, comprehensible input, mastery learning, adult learning | Not researched this session | \[G\] I use them as design principles, flagged \[D\] | — |

### 1.3 Telugu and Indian-English transfer

| Finding | Tag and source |
| --- | --- |
| In the native Telugu vocabulary, the only word-final consonants are /m/ and /j/; other words end in vowels (description of one educated eastern-dialect speaker) | \[R\] https://www.cambridge.org/core/product/546440D379A9139BFBB590254E50ED6B/core-reader. **Implication:** final-consonant work and vowel insertion after final consonants are *plausible* targets, to verify on her speech |
| A data-driven study of Indian English across 18 L1s reports voiced/voiceless consonant interchange, linked to Dravidian speakers including Telugu, and tense vowels used in place of lax vowels | \[R\] https://arxiv.org/pdf/2212.09284 ; general Indian-English corpus, not Telugu-only |
| Indian English sound structure differs by L1 on some measures but not others; Hindi and Telugu speakers differed on vowels, some consonants and timing | \[R\] https://pmc.ncbi.nlm.nih.gov/articles/PMC4028080 |
| A SOAS thesis describes Telugu English phonology, including word accent and intonation, and distinguishes features carried over from Telugu from those kept distinct | \[R-abstract only\] https://eprints.soas.ac.uk/28493 |
| Telugu grammar transfer (verb-final order, no articles, postpositions, one non-past form, quotative reporting) | **\[G\] no study read this session.** Treated as hypotheses; the error log decides |

**What the evidence does not tell us.** It does not prove Supernova’s five steps are optimal, that any interval schedule is best, that Telugu translation drilling works better than alternatives, or which sounds *this* learner finds hard. v4 therefore builds in measurement and uses prompts, diagnostics and evidence over assumption.

---

## 2. Critical evaluation of v3

| Element in v3 | Verdict | Change in v4 |
| --- | --- | --- |
| 4 levels | **Revise.** Level 1 (A1–A2) is mostly redundant for her; Level 4 was never specified | 3 levels: Foundations Check (mostly test-out), Everyday Communication, Confident Communication. A fourth level is deferred until the first three are proven |
| 24 units | Number was arbitrary; units had one-chapter content | 24 units kept in count but **re-cut**: each unit is 6–9 lessons plus Notes, practice, speaking tasks and a check. Two dedicated pronunciation units are added; some v3 units merged |
| 33 grammar topics, one chapter each | **Wrong grain.** Tiny topics (nouns, pronouns, to be) were over-split; tenses, articles, questions and prepositions were under-covered | Re-cut into structure families taught as spirals (§5). Missing: auxiliary system, *there is/are*, imperatives, quantifiers, *have to*, *used to*, polite functions, phrasal verbs as chunks, *too/enough*, connectors |
| Five-stage cycle for every rule | **Keep the logic, drop uniformity.** Explicit teaching + output + guided and free speaking + spaced return is supported \[R\], but translation drilling is under-evidenced and one template cannot suit vocabulary, listening or pronunciation | Eight lesson types with different structures (§3.3); translation is one bounded technique |
| 100–300 drill lines per rule (Supernova) / 20–60 (v3) | Volume unsupported by research read | Mastery-based stopping and variety; bound translation blocks to ≤ 10 items \[D\] |
| Placement | Reasonable but grammar-heavy | Adds listening, vocabulary, a speaking sample and a pronunciation perception probe; results are hypotheses, re-placed at week 3 (§13) |
| Mastery thresholds (70/80/60%, 2 days, 7-day review) | Arbitrary, presented with more precision than warranted | Kept only as **initial parameters**, logged and calibrated; four distinct concepts separated (completion, short-term performance, retention, independent application) |
| Revision days 1, 2, 4, 7, 14, 30 | Spacing helps \[R\], but expanding vs uniform makes no significant difference \[R\]; Supernova’s schedule is a claim, not proof | **Keep the implemented schedule** to avoid churn, add day 60, make it a parameter, and add success-conditioned rules (§14) |
| Prerequisites | Too linear; hard prerequisites overstated | Graph with hard and soft prerequisites |
| Pronunciation | One ‘sounds block’ per level | Pronunciation lesson in every unit, two dedicated units, perception-graded tasks (§8) |
| Corrective feedback | Recast-first | Prompt-first hierarchy suited to adults (§3.2) |
| No notes, no reading, no vocabulary plan, no QA process | Missing | Notebook (§11), reading and listening strands (§9), vocabulary curriculum (§7), QA (§18) |
| Eight lessons, each one rule | Too thin to teach | Lesson count follows the unit blueprint, about 140 lessons ≈ 50 hours of lessons and about 100 hours with practice, notes and revision (benchmark: British Council modules of 30–40 hours \[R\]) |

---

## 3. Recommended educational methodology

### 3.1 Principles and the decisions they produce

| Principle | Decision \[D\] |
| --- | --- |
| Explicit instruction works, but must be tested with free production \[R\] | Every rule is explained; every unit check includes unscripted speaking, not only closed items |
| Output and feedback drive accuracy \[R\]\[G\] | Controlled → meaningful → free practice ladder |
| Prompts at least as good as recasts for adults \[R\] | Feedback hierarchy below |
| Spacing and retrieval \[R\] | Delayed, mixed review; retrieval made easy to succeed at first |
| Intelligibility over accent \[R\] | Pronunciation goals are comprehensibility; no accent scoring; Indian English is not a defect |
| Anxiety lowers willingness to communicate \[R\] | Private rehearsal before speaking, no timers, no public scores, ‘plan–practise–perform’ speaking tasks, teacher tone, easy first successes |
| One L1 can help or hinder \[G\] | Telugu is a scaffold with a fading plan (§9) |
| Adults bring knowledge and goals \[G\] | Real-life topics from her own life; choice of order; clear purposes |

### 3.2 Feedback hierarchy (adult learner)

1. **Prompt:** the teacher repeats her sentence up to the error with rising tone, or says ‘Try that again — what is the verb?’. She self-corrects.
2. **Recast:** if she cannot, the teacher says the correct sentence naturally and she repeats it.
3. **Explicit explanation:** if the same error occurs three times, a 20-second explanation with Telugu on tap.
4. **Delayed review:** every error is logged and returns in the Review step and in her personal mistake notebook.

In fluency tasks the teacher does **not** interrupt; feedback comes afterwards (max two points).

### 3.3 Eight lesson types (different structures on purpose)

| Type | Purpose | Structure |
| --- | --- | --- |
| **G-F** Grammar: form and meaning | Understand and form a pattern | Situation → notice (examples first) → rule card → contrast with Telugu on tap → build (tiles) → prompted production → mini-check |
| **G-U** Grammar in use | Use the pattern in conversation | Model dialogue → guided role-play with prompts → variation → free task → feedback → summary |
| **V** Vocabulary | Meaning, form, use | Picture/scene → chunks in sentences → recall without Telugu → context fill → say-it-your-way sentences |
| **P** Pronunciation | Perceive and produce | Listen and discriminate → noticing (mouth or stress visual) → imitate → controlled production → use in a short real sentence → self-compare |
| **L** Listening | Comprehension and strategies | Predict → listen for gist → listen for detail → listen again with script on tap → shadow a line |
| **S** Speaking task | Fluency, confidence | Plan (60 s) → rehearse privately → perform → hear model → repeat the task with a small change |
| **R** Review and consolidate | Retention | Mixed retrieval from earlier lessons, then the unit Notes page |
| **A** Assessment | Evidence | Unit check (§13) |

**Typical unit blueprint:** opener (what you will be able to do) → G-F → G-F or G-U (negatives, questions) → V → P → L → G-U → S → R + A. Units adjust the pattern; none is forced into it. A daily session is **20–25 minutes**, usually one lesson plus a review pack.

### 3.4 Time budget

24 units × 6–9 lessons ≈ 140 lessons. At one lesson a day plus review, that is about 6–7 months of lessons and a year with full revision and optional units. Because she is intermediate, placement and test-out should compress Level 1 sharply (§13).

---

## 4. Complete curriculum map

### 4.1 Levels

Band names are my own; CEFR terms are rough orientation only \[D\].

|  | **Level 1 Foundations Check** (≈ A2 orientation) | **Level 2 Everyday Communication** (≈ B1 orientation) | **Level 3 Confident Communication** (≈ B1+ orientation) |
| --- | --- | --- | --- |
| Entry | None; most of it is skippable by placement or test-out | Level 1 skills Reliable, or placement/test-out | Level 2 skills Reliable |
| Objectives | Reliable basic sentences, personal information, routines, past events, clear everyday sounds | Handle everyday situations; ask and answer across tenses; tell stories; give advice; describe | Give opinions, imagine, report, narrate with detail, speak at length on familiar topics |
| Expected abilities | Introduce self and family; describe a day; shop simply; talk about yesterday; spell and give numbers | Get information; narrate; talk about experiences; use modals for advice; compare; plan; use phone and polite language | Discuss and disagree politely; relate habits and changes; explain processes; report speech; tell detailed stories; 3-minute talk |
| Grammar | be, pronouns, possessives, a/an/the intro, present simple, there is/are, quantifiers, can/would like, present continuous, going to, past simple | Questions across tenses, past continuous, present perfect, modals, comparatives, futures, first conditional, relative clauses, articles in depth, polite requests, phrasal chunks | used to, present perfect continuous, verb patterns, second conditional, passive, reported speech, past perfect, connectors, tags |
| Vocabulary | \~180 items: personal, home, food, money, time, routines | \~140 more: health, travel, describing, services, phone | \~120 more: work, society, narrative, processes |
| Listening | 60–120 word dialogues, slower speech, familiar topics; gist and key details | 120–250 words; phone calls, announcements, voicemail; several accents including Indian, British, American | 250–400 words; discussions, short interviews, anecdotes; inference |
| Pronunciation | Sound inventory, final consonants, syllables, word stress basics, ‑s/‑ed endings | Sentence stress, rhythm, intonation, weak forms, connected speech, clusters | Emphasis, chunking, pace, stress shift, her personal focus sounds |
| Speaking | 3–5 connected sentences; simple role-plays | 1–2 minute talks; role-plays with unplanned turns | 2–3 minute talks; 5-minute conversation |
| Assessment criteria | Unit checks; level check shows independent use in two speaking tasks (§13) | Same, plus delayed retention of Level 1 skills | Same, plus a spontaneous conversation task |

### 4.2 Units (24)

Prerequisites are hard unless the unit says otherwise; recommended order is the numbering, except that **Clear Speech 1 (1.2) runs alongside 1.3–1.4** \[D\]. Each unit’s lessons are in §4.3–4.5.

| Unit | Practical objective: ‘I can…’ | Prereq | Grammar | Vocabulary and expressions | Pronunciation | Listening | Guided speaking and real-life use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1.1 Me and My Family** | introduce myself and my family and ask basic questions | — | *to be* (+ − ?), subject pronouns, possessives, a/an, plural nouns | family, jobs, languages, numbers 0–100, days/months; *Nice to meet you*, *How do you spell…?* | syllables intro, -s endings in names, 13/30 | introductions; phone-number dictation | introduce yourself and family; meet a neighbour |
| **1.2 Clear Speech: Sounds, Syllables and Stress** | say and hear the sounds and stress patterns that most affect being understood, and give personal details clearly | — | none new | spelling alphabet, numbers, addresses; *Could you repeat that?* | vowel length, /θ ð/, /v w/, voicing, final consonants, clusters, word stress | minimal pairs; dictation of names and numbers | spell my name, give an address, repair a misunderstanding; confirm a booking by phone |
| **1.3 Daily Life** | describe my day and ask about other people’s | 1.1 | present simple (+ − ?), *do/does*, third-person -s, frequency adverbs, at/on/in for time | daily verbs, time telling, household tasks; *What time do you…? How often…?* | -s/-es endings | someone’s routine | describe my day; schedules with a neighbour or clinic |
| **1.4 Home and Things Around Me** | say what there is in my home and where things are | 1.3 | *there is/are*, this/that/these/those, place prepositions, countable/uncountable with a/some/any, a vs the | rooms, furniture, kitchen; *next to, between* | /ð/ in this/that, plural endings | describing a home | describe my kitchen; showing a repair person around |
| **1.5 Food, Shopping and Money** | shop, ask prices and quantities and make polite requests | 1.4 | much/many/a lot of/a few/a little, how much/many, *can/could* requests, *would like* | food, quantities, money, clothes; *How much is…? Can I have…?* | numbers stress, /v/ in *vegetables* | market dialogue; prices | shopping role-play; ordering food |
| **1.6 Right Now and Plans** | say what is happening and make simple plans and invitations | 1.3 | present continuous, *going to*, *will* for offers (light) | activities, weather, weekend; *Shall we…?* | -ing endings, weak *to* | phone chat about plans | invite, accept, decline; arrange a visit |
| **1.7 Yesterday** | say what happened in the past | 1.3 | past simple: *was/were*, regular and about 30 irregular verbs, *did* + negative/question | past time expressions; *What did you do?* | -ed endings /t d ɪd/ | a weekend story | tell yesterday in 6 sentences; tell a doctor what happened |
| **2.1 Getting Information** | ask for information politely in any tense | 1.3, 1.6, 1.7 | question consolidation, subject/object questions, final prepositions, indirect questions | enquiry language; *Could you tell me…?* | question intonation | station and reception enquiries | service role-play; hospital reception |
| **2.2 Telling Stories** | tell a short story in order | 1.7 | past simple vs past continuous, *when/while/as*, sequencing linkers | events, feelings; *What happened next?* | sentence stress in stories | an anecdote | 1-minute story; telling family about an incident |
| **2.3 Experiences and Updates** | talk about experiences and recent news without confusing past and present | 1.7 | present perfect (experience, result, duration), *ever/never/just/already/yet/for/since*, vs past simple | travel, life experiences, \~30 participles; *Have you ever…?* | contractions *’ve/’s*, weak *have* | people sharing experiences | interview a friend; talking with relatives abroad |
| **2.4 Health and Services** | explain a problem, ask for and give advice, follow instructions | 1.5 | *should, must, have to, need to, can/could/may*, imperatives | body, symptoms, pharmacy; *I’ve got a pain in…* | stress in *medicine, appointment*, weak *to* | doctor’s instructions; medicine label | doctor–patient role-play (both roles); pharmacy |
| **2.5 Comparing and Choosing** | compare things and say which I prefer | 1.5 | comparatives, superlatives, *as…as, too/enough*, adverbs | products, transport, places; *I prefer…* | weak *than/as* | product comparison | choose between two options; buying a phone |
| **2.6 Plans and Possibilities** | talk about plans, predictions and conditions | 1.6, 2.4 | *will/going to/present continuous* contrasts, *might*, first conditional, *when/as soon as* | events, weather, careers; *If it rains…* | ’ll contractions, list intonation | forecast; invitation | plan a trip; organise a family function |
| **2.7 People, Places and Descriptions** | describe people and places and say which one I mean | 2.5 | relative clauses (*who/which/that/where*), articles in depth, determiners | appearance, character, places; *She’s the one who…* | chunking and pauses | identify a person from a description | describe a friend and a place; describe a lost item |
| **2.8 Phone Calls, Messages and Polite English** | handle calls, make polite requests and offers, write short messages | 2.1, 2.4 | *could/would/would you mind*, *shall I / I’ll*, phrasal verbs as chunks | phone language, appointments; *Can I take a message?* | politeness intonation | voicemail; automated messages | phone role-plays; booking; complaining politely |
| **2.9 Clear Speech in Conversation** | use stress, rhythm and intonation to make my meaning clear | 1.2, 2.1 | none new | markers *Well, Actually, I mean* | sentence stress, weak forms, linking, intonation, pace | connected-speech dictation | 90-second planned talk; retell so a listener understands |
| **3.1 Habits and Changes** | talk about past habits, change and what I have been doing | 2.3 | *used to/would*, present perfect continuous, state vs action verbs | lifestyle, change | *used to* /juːstə/ | an elder describing changes | then-and-now; childhood stories with grandchildren |
| **3.2 Work and Learning** | talk about work, skills and goals and explain purposes | 2.6 | gerund vs infinitive, purpose *to/for/so that*, *able to/manage to* | jobs, skills, courses | compound-noun stress | course enquiry; interview | describe work; explain a goal |
| **3.3 Opinions and Discussions** | give opinions, agree and disagree politely and check understanding | 2.8 | opinion phrases, *because/so/although/however*, question tags | society and news topics | tag intonation, emphasis | three-person discussion | 2-minute discussion; family or community talk |
| **3.4 Imagining and Advising** | talk about unreal situations, advise and express regret | 2.6 | second conditional, *wish* (light), *should have* | decisions, advice | *’d*, weak *have* | an advice programme | advise a friend |
| **3.5 How Things Are Done** | describe processes without naming who does them | 1.7, 2.3 | passive (present, past, light perfect), *by* | processes, notices | stress in passives | announcements; instructions | explain a recipe or process |
| **3.6 Reporting What People Said** | report messages, questions and requests accurately | 2.1, 2.8 | reported statements, questions, requests; backshift; *say/tell/ask* | communication verbs | rhythm and linking | voicemail then report | relay a conversation |
| **3.7 Stories with Detail** | tell longer stories with background, order and feelings | 2.2, 2.3 | past perfect, narrative tenses, *before/by the time* | narrative, feelings | pace, pausing, emphasis | a longer story | 2-minute story; sharing a memory |
| **3.8 Speak with Confidence** | hold a longer conversation and give a short talk on familiar topics | Level 3 | consolidation and her own error clinic | personal word list | her focus sounds, pace | near-natural dialogues | 3-minute talk + 5-minute conversation; level check |

### 4.3 Components common to every unit (defined once)

- **Notes:** a Notebook page for every grammar concept, a vocabulary page, a pronunciation page and a ‘Say it naturally’ phrase page (§11), unlocked from the unit opener.
- **Unit assessment:** the unit check of §13 (closed items, one listening task, two speaking tasks, one Review of earlier units).
- **Revision:** every taught concept and word enters the scheduler (§14); a mixed review lesson (type R) sits at the end of every unit.
- **Completion:** all lessons finished **and** the unit check taken. **Mastery** of the unit’s skills is separate and accrues later (§13).
- **Real-life application:** each unit ends with a speaking task from the column above, performed with plan–practise–perform steps.

### 4.4 Lesson map — Level 1 Foundations Check (45 lessons)

**Reading the maps.** Required prior knowledge for every lesson = the earlier lessons of its unit plus the unit’s prerequisites (§4.2). Assessment codes: **Q** = 6–8 closed items at lesson end · **PD** = perception discrimination (graded deterministically) · **LC** = listening-comprehension items · **D** = dictation · **S** = spoken task judged against the rubric (§13) · **RT** = mixed retrieval · **U** = unit check. Minutes are estimates for teacher-led time, to be measured in pilot. Each lesson ends with a spoken application line unless it is a perception lesson.

**Unit 1.1 Me and My Family**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | I am, you are | Introduce yourself: *I am / you are*, I/you, name, job, country; examples first, rule card, tile building; say 4 sentences about yourself | Q | 20 |
| 2 | G-F | He, she, we, they | *is/are* for others; negatives and yes/no questions with *be*; short answers; guided pair practice with pictures | Q | 22 |
| 3 | V | Family and jobs | 14 words and chunks on a family-tree scene; numbers 0–100; recall without Telugu; say-it-your-way sentences | Q | 20 |
| 4 | G-F | My, your, his, her; a/an; plurals | Possessives, *a/an* by sound, regular plurals; sentence correction; describe three family members | Q | 22 |
| 5 | L | Meeting people | Two introductions: gist then detail; dictate phone numbers; shadow two lines | LC, D | 20 |
| 6 | S+A | Introduce yourself and your family | Plan–practise–perform; review of lessons 1–5; unit check | S, U | 25 |

**Unit 1.2 Clear Speech: Sounds, Syllables and Stress** *(pronunciation unit; sound choices adapt to her diagnostics, §8)*

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | P | The sounds of English | Which English sounds Telugu also has and which are new \[G, to validate\]; long/short vowels (*ship/sheep*, *full/fool*); listen and choose | PD | 20 |
| 2 | P | /θ ð/ and /v w/ | Mouth visuals; minimal pairs (*think/sink*, *vine/wine*); imitate; short sentences | PD | 22 |
| 3 | P | Ending your words | Final consonants (*cat, bed, desk*) without an added vowel; voiced/voiceless endings (*back/bag*) heard first | PD | 22 |
| 4 | P | Two or three consonants together | *school, street, spoon; desks, asked*; slow-down technique; record and compare | PD | 22 |
| 5 | P | Syllables and word stress | Count syllables; mark the strong syllable; 2–3 syllable words; 13/30, 15/50 | PD | 22 |
| 6 | V+L | Names, numbers, addresses | Spelling alphabet; dictation of names and numbers; repair phrases (*Could you repeat that?*) | D | 22 |
| 7 | S+A | Give your details clearly | Phone call to confirm a booking; unit check with perception items | S, U | 25 |

**Unit 1.3 Daily Life** *(authored in full, §15.1)*

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | I get up at six | Present simple affirmative; routine verbs; *at* + time | Q | 22 |
| 2 | G-F | He gets up at six | Third-person -s/-es, spelling and sound | Q | 22 |
| 3 | G-F | I don’t / Do you? | Negatives and questions; the *do/does* helper; short answers | Q | 24 |
| 4 | V | Times and routines | Telling time, frequency adverbs, 14 routine chunks | Q | 20 |
| 5 | L | A day in someone’s life | Gist and detail; order the day | LC | 20 |
| 6 | G-U+S | Ask and tell about your day | Interview role-play, plan–practise–perform | S | 24 |
| 7 | R+A | Review and unit check | Mixed retrieval, notes page, check | RT, U | 25 |

**Unit 1.4 Home and Things Around Me**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | There is, there are | *there is/are*, a/an/some/any; negatives and questions | Q | 22 |
| 2 | G-F | This, that, here, there | this/that/these/those; *in, on, next to, between, behind* | Q | 22 |
| 3 | V | Rooms and kitchen | 14 items on a hotspot scene; collocations (*switch on, turn off*) | Q | 20 |
| 4 | G-U | Where is it? | *a* vs *the* when describing a room; guided description with prompts | Q, S | 22 |
| 5 | L | Describing a home | Floor-plan listening: place the furniture | LC | 20 |
| 6 | S+A | Describe my home | Plan–practise–perform; unit check | S, U | 25 |

**Unit 1.5 Food, Shopping and Money**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | How much, how many | countable/uncountable; *much/many/a lot of/a few/a little* | Q | 22 |
| 2 | G-F | Can I have…? I’d like… | *can/could/would like* for requests; polite shop language | Q | 22 |
| 3 | V | Food, quantities and money | 14 items; containers; prices; numbers to 1000 | Q | 20 |
| 4 | P+L | Numbers and prices | 13/30, 15/50, stress and dictation | D, PD | 20 |
| 5 | G-U | At the market | Both roles; prompts then free | S | 22 |
| 6 | S+A | Order and shop | Plan–practise–perform; unit check | S, U | 25 |

**Unit 1.6 Right Now and Plans**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | What are you doing? | Present continuous (+ − ?); spelling of -ing | Q | 22 |
| 2 | G-F | I’m going to… | *going to* for plans; *will* for offers and quick decisions | Q | 22 |
| 3 | V | Activities, weather, weekends | 14 chunks; *Shall we…?* | Q | 20 |
| 4 | L | A phone chat about plans | Gist and detail; weak *to* | LC | 20 |
| 5 | G-U | Invitations | Invite, accept, decline politely | S | 22 |
| 6 | S+A | Arrange a visit | Plan–practise–perform; unit check | S, U | 25 |

**Unit 1.7 Yesterday**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Was and were | Past of *be*; time expressions | Q | 20 |
| 2 | G-F | Worked, watched, visited | Regular past; -ed sounds /t d ɪd/ with listening | Q, PD | 22 |
| 3 | G-F | Went, ate, saw | 15 irregular verbs, grouped by pattern | Q | 22 |
| 4 | G-F | Did you…? I didn’t… | *did* for negatives and questions; verb returns to base form | Q | 24 |
| 5 | V | 15 more verbs and time chunks | Irregular set 2; *last night, two days ago* | Q | 20 |
| 6 | L | A weekend story | Order the events; detail | LC | 20 |
| 7 | S+A | Tell yesterday | 6-sentence account; tell a doctor what happened; unit check | S, U | 25 |

### 4.5 Lesson map — Level 2 Everyday Communication (63 lessons)

**Unit 2.1 Getting Information**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Questions in every tense | One pattern: wh-word + helper + subject + verb, across *do/did/is/have/will* | Q | 22 |
| 2 | G-F | Who called? Who did you call? | Subject vs object questions | Q | 22 |
| 3 | G-F | Who are you talking to? | Final prepositions in questions | Q | 20 |
| 4 | G-F | Could you tell me where…? | Polite indirect questions and word order | Q | 24 |
| 5 | P | Questions that sound polite | Rising and falling intonation | PD | 20 |
| 6 | L+V | At the station, at reception | Enquiry dialogues; service vocabulary | LC | 22 |
| 7 | S+A | Service role-play | Ask 6 questions to get what you need; unit check | S, U | 25 |

**Unit 2.2 Telling Stories**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | I was cooking when… | Past continuous for background | Q | 22 |
| 2 | G-F | When and while | Past simple vs past continuous in one story | Q | 24 |
| 3 | V | First, then, suddenly | Sequencing words; feelings and accidents | Q | 20 |
| 4 | P | Stress in a story | Sentence stress, emphasis, *-ed* review | PD | 20 |
| 5 | L | An anecdote | Sequence the events; infer feelings | LC | 20 |
| 6 | G-U | Retell from pictures | Picture sequence then retell with support | S | 22 |
| 7 | S+A | Tell a one-minute story | Plan–practise–perform; unit check | S, U | 25 |

**Unit 2.3 Experiences and Updates** *(authored in full, §15.2)*

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | I have visited… | Present perfect form, regular participles, the idea of ‘connected to now’ | Q | 24 |
| 2 | G-F | Done, seen, been | 30 irregular participles; negatives, questions, short answers | Q | 24 |
| 3 | G-F | Have you ever…? | Experience: *ever/never*, *been* vs *gone* | Q, S | 22 |
| 4 | G-F | Just, already, yet | Recent news and results | Q | 22 |
| 5 | G-F | Past simple or present perfect? | Finished time vs connection to now; *for/since* | Q | 25 |
| 6 | P+V | I’ve been to… | Contractions *’ve/’s*, weak *have*; travel chunks | PD, Q | 22 |
| 7 | L+G-U | People share experiences | Listen, then interview a friend (role-play) | LC, S | 24 |
| 8 | S+A | Talk about your experiences | Plan–practise–perform; unit check | S, U | 25 |

**Unit 2.4 Health and Services**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | You should… | *should/shouldn’t* for advice | Q | 20 |
| 2 | G-F | You must, you have to | *must/mustn’t/have to/don’t have to/need to* | Q | 24 |
| 3 | G-F | Can I? Could you? May I? | Ability, permission, requests | Q | 22 |
| 4 | V | Body, symptoms, pharmacy | 14 items; *I’ve got a pain in…* | Q | 20 |
| 5 | L | Doctor’s instructions | Listening and a short medicine-label reading | LC | 22 |
| 6 | G-U | Doctor and patient | Both roles; prompts then free | S | 24 |
| 7 | S+A | Describe a health problem | Explain, ask, confirm; unit check | S, U | 25 |

**Unit 2.5 Comparing and Choosing**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Bigger, more expensive | Adjectives and adverbs; comparatives | Q | 22 |
| 2 | G-F | The best, as good as | Superlatives; *as…as* | Q | 22 |
| 3 | G-F | Too, enough | *too/enough* with adjectives and nouns | Q | 20 |
| 4 | V+P | Describing products | Collocations; weak *than/as* | Q, PD | 22 |
| 5 | G-U | Which one? | Choose between two options in dialogue | S | 22 |
| 6 | S+A | Compare and choose | Buying a phone or planning a journey; unit check | S, U | 25 |

**Unit 2.6 Plans and Possibilities**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Will, going to or now? | Contrast three future forms by meaning | Q | 24 |
| 2 | G-F | It might rain | *might/may/probably* for predictions | Q | 20 |
| 3 | G-F | If it rains… | First conditional | Q | 22 |
| 4 | G-F | When, as soon as, unless | Time and condition clauses | Q | 22 |
| 5 | L | Forecast and invitation | Detail and inference | LC | 20 |
| 6 | G-U | Plan a trip together | Negotiate and decide | S | 24 |
| 7 | S+A | Organise an event | Plan–practise–perform; unit check | S, U | 25 |

**Unit 2.7 People, Places and Descriptions**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | The man who… | Relative clauses with *who/which/that* | Q | 22 |
| 2 | G-F | A place where… | *where/whose*; clauses that define | Q | 20 |
| 3 | G-F | A, the, no article | Articles in depth: specific vs general | Q | 24 |
| 4 | G-F | Every, each, some, any, no | Determiners; possessive ’s | Q | 20 |
| 5 | V | Looks, character, places | 14 items; describing collocations | Q | 20 |
| 6 | L+G-U | Which person? | Identify from a description, then describe | LC, S | 22 |
| 7 | S+A | Describe a friend and a place | Plan–practise–perform; unit check | S, U | 25 |

**Unit 2.8 Phone Calls, Messages and Polite English**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Could you…? Would you mind…? | Polite requests and replies | Q | 22 |
| 2 | G-F | Shall I…? I’ll… | Offers and suggestions | Q | 20 |
| 3 | V | On the phone | Phone and appointment chunks; phrasal verbs as chunks (*hold on, call back*) | Q | 22 |
| 4 | P | Clear on the phone | Politeness intonation; spelling and numbers by phone | PD | 20 |
| 5 | L | Voicemail and automated messages | Details and next action | LC | 20 |
| 6 | G-U | Phone role-plays; a short message | Book an appointment, complain politely, write a 3-line message | S | 24 |
| 7 | S+A | A phone task | Plan–practise–perform; unit check | S, U | 25 |

**Unit 2.9 Clear Speech in Conversation** *(pronunciation unit)*

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | P | The important words | Sentence stress: content vs function words | PD | 22 |
| 2 | P | Weak forms and rhythm | *to, of, and, can* weak; the beat of English | PD | 22 |
| 3 | P | Words that join | Linking and common reductions (recognition first) | PD, D | 22 |
| 4 | P | Up and down | Intonation: questions, lists, surprise, politeness | PD | 22 |
| 5 | P | Chunks and pace | Thought groups, pausing, comfortable pace | S | 22 |
| 6 | L | Connected speech | Dictation of natural speech | D | 20 |
| 7 | S+A | A 90-second planned talk | Apply stress, chunks, pace; unit check | S, U | 25 |

### 4.6 Lesson map — Level 3 Confident Communication (49 lessons)

**Unit 3.1 Habits and Changes**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | I used to… | *used to* for past habits and states; negatives and questions | Q | 22 |
| 2 | G-F | I would… | *would* for repeated past actions vs *used to* | Q | 20 |
| 3 | G-F | I’ve been working | Present perfect continuous: duration and recent activity | Q | 24 |
| 4 | G-F | Know or knowing? | State vs action verbs | Q | 20 |
| 5 | L+V | Then and now | An elder describes change; lifestyle vocabulary | LC | 22 |
| 6 | S+A | Then and now | Compare past and present; unit check | S, U | 25 |

**Unit 3.2 Work and Learning**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | Enjoy doing, want to do | Verb + gerund or infinitive, set A (high-frequency verbs) | Q | 22 |
| 2 | G-F | Stop, remember, try | Verbs that change meaning; set B | Q | 22 |
| 3 | G-F | To, for, so that | Purpose clauses; *able to / manage to* | Q | 20 |
| 4 | V+P | Jobs, skills, courses | 14 items; compound-noun stress | Q, PD | 22 |
| 5 | L | An interview, a course enquiry | Detail and inference | LC | 22 |
| 6 | S+A | Talk about work and goals | Plan–practise–perform; unit check | S, U | 25 |

**Unit 3.3 Opinions and Discussions**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | V+G-U | I think, I agree, I’m not sure | Opinion, agreement, polite disagreement chunks | Q | 20 |
| 2 | G-F | Because, so, although, however | Connectors for reasons and contrast | Q | 22 |
| 3 | G-F | It’s hot, isn’t it? | Question tags: form and meaning | Q | 22 |
| 4 | P | Tags that ask, tags that check | Tag intonation, emphasis | PD | 20 |
| 5 | L | Three people discuss | Who thinks what; infer attitude | LC | 22 |
| 6 | G-U | Take turns | Discussion with turn-taking prompts | S | 24 |
| 7 | S+A | A two-minute discussion | Plan–practise–perform; unit check | S, U | 25 |

**Unit 3.4 Imagining and Advising**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | If I had…, I would… | Second conditional | Q | 24 |
| 2 | G-F | If I were you | Advice with *if I were you*; light *wish* | Q | 20 |
| 3 | G-F | I should have… | *should/shouldn’t have* for regret and criticism | Q | 22 |
| 4 | V+P | Decisions and advice | 14 items; ’d and weak *have* | Q, PD | 22 |
| 5 | G-U | Advise a friend | Guided advice conversation | S | 22 |
| 6 | S+A | What would you do? | Plan–practise–perform; unit check | S, U | 25 |

**Unit 3.5 How Things Are Done**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | It is made in… | Passive, present simple | Q | 22 |
| 2 | G-F | It was built in… | Passive, past simple; light present perfect passive | Q | 22 |
| 3 | G-F | By whom? | *by* + agent, or no agent; when to use the passive | Q | 20 |
| 4 | V | Processes and notices | 14 items; reading short notices and instructions | Q | 22 |
| 5 | L | Announcements and instructions | Detail and sequence | LC | 20 |
| 6 | S+A | Explain how to… | Explain a recipe or process; unit check | S, U | 25 |

**Unit 3.6 Reporting What People Said**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | She said she was… | Reported statements; backshift; *say/tell* | Q | 24 |
| 2 | G-F | He asked where… | Reported questions; word order | Q | 24 |
| 3 | G-F | She told me to… | Reported requests and commands; *ask/tell + to* | Q | 22 |
| 4 | L | Voicemail, then report | Listen, then relay accurately | LC, S | 22 |
| 5 | G-U | Relay a conversation | Guided relay of a three-turn conversation | S | 22 |
| 6 | S+A | Pass on a message | Plan–practise–perform; unit check | S, U | 25 |

**Unit 3.7 Stories with Detail**

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | G-F | By then, I had… | Past perfect for earlier events | Q | 24 |
| 2 | G-F | One story, four tenses | Past simple, continuous, perfect and *used to* in one narrative | Q | 24 |
| 3 | G-F | Before, by the time, as soon as | Time linkers for order | Q | 20 |
| 4 | V+P | Telling it well | Feeling and narrative vocabulary; pace, pause, emphasis | Q, S | 22 |
| 5 | L | A longer story | Sequence, feelings, inference | LC | 22 |
| 6 | S+A | A two-minute story | Plan–practise–perform; unit check | S, U | 25 |

**Unit 3.8 Speak with Confidence** *(consolidation; content is personalised from her logs)*

| # | Type | Lesson | Objective, concepts and activities | Assess | Min |
| --- | --- | --- | --- | --- | --- |
| 1 | R | Error clinic 1 | Her top three recurring grammar errors: explain, contrast, targeted drills (G-F style, items from her log) | RT, S | 24 |
| 2 | R+P | Error clinic 2: sounds | Her confirmed focus sounds and stress patterns (v2 §8 rules) | PD | 22 |
| 3 | V | My words | Consolidate her personal word list across 3 contexts | Q | 20 |
| 4 | S | A three-minute talk | Choose topic, plan, rehearse, perform, repeat with one change | S | 28 |
| 5 | S | A five-minute conversation | Unplanned follow-ups with the teacher | S | 25 |
| 6 | A | Level check | Mixed items, listening, two spoken tasks, delayed retention of Level 1–2 skills | U | 30 |

---

## 5. Grammar teaching architecture

### 5.1 Principles \[D unless marked\]

1. **Grammar serves speaking.** Every concept ends in a spoken application. Terms are minimal: colour-coded roles (*who/what does*, *action*, *thing*, *describing word*), with the names *noun, verb, adjective* introduced lightly in 1.1 and used only when they help.
2. **Form, meaning and use** for every concept \[G\]: how it is built, what it says, when we choose it.
3. **Examples before rules** where context makes the pattern visible, then an explicit rule always (explicit instruction is supported \[R\], with the caveat that free-production tests matter).
4. **One new idea per lesson;** contrast lessons come after both sides are known (e.g. 2.3 lesson 5).
5. **Chunks first** for high-frequency patterns (*I’d like…*, *How long does it take?*).
6. **Spiral, not a list:** the auxiliary system, articles and prepositions return in several units with new depth.
7. **Error-driven revisits:** her log can reopen a concept at any time (Error clinic, §14).

### 5.2 Structure families and where they spiral

| Family | Contents | Taught in | Revisited |
| --- | --- | --- | --- |
| **Auxiliary spine** | sentence blocks, *be, do, have*, modals | 1.1, 1.3, 1.7, 2.3, 2.4 | 2.1 (consolidation), 3.3 (tags) |
| **Time** | present simple/continuous, past simple/continuous, present perfect, futures, perfect continuous, past perfect, *used to* | 1.3, 1.6, 1.7, 2.2, 2.3, 2.6, 3.1, 3.7 | one shared timeline visual across all; contrasts at 2.2.2, 2.3.5, 2.6.1, 3.7.2 |
| **Noun phrase** | pronouns, possessives, plurals, a/an/the/zero, countable/uncountable, quantifiers, determiners | 1.1, 1.4, 1.5, 2.7 | Error clinic |
| **Questions and negatives** | taught inside each tense | every tense unit | 2.1, 2.8 (indirect), 3.3 (tags), 3.6 (reported) |
| **Linking** | conjunctions, relative clauses, conditionals, reported speech, passive | 2.2, 2.6, 2.7, 3.3, 3.4, 3.5, 3.6 | 3.8 |
| **Prepositions and phrasal chunks** | time, place, movement, final prepositions, dependent prepositions, phrasal verbs | 1.3, 1.4, 2.1, 2.8 | taught as chunks inside vocabulary lessons |
| **Functions** | requests, advice, offers, opinions, politeness | 1.5, 2.4, 2.8, 3.3, 3.4 | ‘Say it naturally’ Notebook pages |

### 5.3 What changed from the v3 topic list

- **Combined:** G1–G3 (blocks, *be*, nouns) into Unit 1.1; present continuous with plans in 1.6.
- **Separated:** questions (G9) become a spiral inside every tense plus one consolidation unit (2.1); articles are split in three stages (1.1 basic, 1.4 *a* vs *the* in description, 2.7 full system); prepositions split by kind.
- **Added:** *there is/are*, quantifiers, imperatives (in 2.4), *have to/need to*, *used to*, *too/enough*, polite requests and offers, phrasal verbs as chunks, connectors, question tags, indirect questions.
- **Deferred:** future perfect/continuous (v3 G31), third and mixed conditionals (G30), advanced narrative forms; *wish* only in a light form (3.4).
- **Kept:** present perfect after past simple and after experience-vocabulary exists; passive and reported speech late (Level 3).

### 5.4 Major concepts: sequence, misconceptions, examples, assessment

Misconception lists mix well-known learner errors \[G\] with **Telugu-transfer hypotheses ⚪** to verify on her own logs.

| Concept | Ideal teaching sequence | Common misconceptions and errors | Practical examples | Assessment |
| --- | --- | --- | --- | --- |
| Present simple | routine situation → affirmative → third-person -s → negatives and questions with *do/does* → frequency adverbs | ‘simple present means now’; missing -s; ‘does he goes’; ‘I am go’ | *She works in a bank. Do you cook every day?* | form items, meaning (habit or now?), spoken routine |
| Past simple | finished-time scene → *be* → regular → irregular by pattern → *did* | *goed*; ‘did you went’; present form after *yesterday* ⚪ | *I went to the market yesterday.* | elicited retelling of a real event |
| Articles | first/second mention → *a/an* by sound → *the* for shared knowledge → zero article for general plurals/uncountables | omission; *the* before everything; ‘a hour’; none exist in Telugu ⚪ | *I have a book. The book is good. I like tea.* | cloze, description task scored for article use in obligatory contexts |
| Present perfect | ‘connected to now’ situations → form → *ever/never* → *just/already/yet* → contrast with past simple → *for/since* | use with finished time (‘I have seen him yesterday’); ‘I am living here since 2010’ \[G, common in Indian English\]; no direct Telugu equivalent ⚪ | *I have been to Chennai. I haven’t eaten yet.* | choose past vs perfect from context, then a spoken experiences interview |
| Questions | statement → add helper → move helper → wh-word first → subject questions → indirect | no inversion (‘Where you are going?’); *do* missing or doubled; wh-word left in place ⚪ | *Where do you live? Could you tell me where it is?* | rebuild jumbled questions; ask-the-right-question tasks |
| Prepositions | situations and images, then chunks, never lists of rules | literal choice from Telugu postpositions ⚪; ‘discuss about’ | *at six, on Monday, in June; interested in* | gap-fill in contexts; spoken description of a room |
| Modals | function first (advice, obligation, permission) → form (base verb) → negatives with different meanings | ‘can able to’; ‘should to go’; *mustn’t* vs *don’t have to* | *You should rest. You don’t have to come.* | role-play where the choice of modal matters |
| Subject–verb agreement | find the real subject → special nouns → compound subjects | ‘everyone are’; ‘the news are’; agreeing with the nearest noun | *Everyone is here. My brother and sister live in…* | error spotting; family description |
| Comparatives | adjective → *-er/more* → superlative → *as…as* → *too/enough* | ‘more better’; ‘most easiest’; missing *than* | *It’s cheaper than that one.* | choose-and-justify task |
| Conditionals | real future situations first (type 1) → unreal present (type 2) → regret (*should have*) | *will* after *if*; mixing types | *If it rains, I’ll stay. If I had time, I’d…* | complete-the-chain items, advice speaking |
| Passive | when the doer is unknown or unimportant → present → past | overuse; ‘is happened’; wrong participle | *Rice is grown here.* | transform items plus ‘explain a process’ |
| Reported speech | message in a real context → statements → questions → requests | no backshift (Telugu quotative keeps the original tense ⚪); question word order kept (‘He asked where was I’) | *She said she would call.* | listen-and-report task |
| Relative clauses | identify a thing/person → *who/which/that* → *where/whose* | doubled pronoun (‘the man who he came’) | *She’s the teacher who helped me.* | identify-from-description task |
| Gerund vs infinitive | high-frequency verbs as chunks → patterns → meaning-changing verbs | *enjoy to go*; *look forward to meet* | *I enjoy cooking. I want to learn.* | sorting, completion, speaking about goals |

---

## 6. The interactive class: what happens from opening a lesson to finishing it

The **Lesson Director** (server-authoritative, deterministic) runs every lesson; the teacher avatar performs it (v3 §7, §13–14 still apply). The flow below is the default for a G-F lesson; other types vary as in §3.3.

| Phase | Learner sees | Teacher does | AI role | Director rule |
| --- | --- | --- | --- | --- |
| 0 Open | Lesson card: title, ‘I can…’ statement, time, Start; downloaded-for-offline tick | — | none | lesson script version pinned |
| 1 Warm-up (≤ 90 s) | Two recall questions from earlier lessons or due reviews | Greets by name; asks, hints, confirms | judge open answers only | due items first; no new content yet |
| 2 Why | Real-life picture and ‘I can…’ | Explains purpose in one sentence | none | — |
| 3 Notice | 3–4 colour-coded example sentences with audio | ‘What do you notice?’ tap choices | none | skipped for patterns discovery cannot show (irregular forms) |
| 4 Explain | RuleCard, animation, Telugu per mode | ≤ 30 s per chunk, worked example | none (scripted) | assistance mode decides Telugu |
| 5 Concept check | 2–3 quick questions on meaning | Confirms or re-explains differently | none | fail twice → alternative explanation |
| 6 Guided practice | Tiles/cloze with hints | Hint ladder: (1) highlight where, (2) show first block, (3) answer with reason | none (closed items) | stop when gate met or 16 items; never repeat identical items |
| 7 Translation block (optional) | Telugu or cue → English, ≤ 10 items | Short confirmations | none | only in Telugu-supported/bilingual; ladder rung rises with success |
| 8 Meaningful practice | Picture/info-gap prompts, spoken or typed | Prompt-first feedback (§3.2) | judges open answers | extra set if accuracy below parameter |
| 9 Speaking application | Plan 60 s → private rehearsal → perform | Listens, no interruption in fluency tasks; max 2 points after | structures-used report | task rubric |
| 10 Understanding check | 6–8 items + 1 spoken | Neutral tone | none | evidence logged |
| 11 Decide | Summary or ‘let’s practise a little more’ | Explains next step plainly | none | **pass:** summary. **borderline:** one extra set of 6 fresh items. **fail:** alternative explanation and ‘continue tomorrow’ |
| 12 Wrap-up | What you learnt; sentences you said well and improved (from log); Notebook page; reviews booked | Brief encouragement | none | completion recorded; mastery untouched |

**Rules that apply everywhere \[D, parameters unvalidated\].** Teacher utterances ≤ 2 sentences and ≤ 25 words; one question at a time; new material at 0.85× speed; praise names what was right; the word ‘wrong’ is never used; a lesson stops by 25 minutes and resumes later; she can always replay, slow down, ask for Telugu or leave and return. **Extra practice** is triggered by first-attempt accuracy below 60% or three repeats of one error in guided practice; **fast-tracking** by ≥ 90% on the first eight items. Each extra set comes from the bank with new items.

**Lesson types other than G-F.** Vocabulary: scene tap → hear → recall without Telugu → context cloze → own sentence. Pronunciation: discriminate → imitate → produce → use. Listening: predict → gist → detail → script on tap → shadow. Conversation (G-U/S): model → guided role-play → variation → free → feedback.

---

## 7. Vocabulary curriculum

**Principles \[D\].** High-frequency and personally relevant words first; **chunks** (‘Could you tell me…’, ‘pick up’) as units; three different contexts before an item counts as Reliable; productive recall (picture or situation → word) rather than only recognition; Telugu meaning on tap from reviewed Tier A content; collocations; spaced review; plus a personal **My words** list from her conversations and from words she looks up. Words that are common in Indian English but may not be understood elsewhere (‘prepone’, ‘timepass’) are taught as *recognition with a note*, not as errors \[G\].

**Size.** About 440 curated items (180 + 140 + 120 across levels) plus personal words. This is modest; commonly cited conversational vocabulary needs are in the thousands \[G\], so reading and listening input and My words carry the rest. **Coverage check \[U\]:** before release, a teacher should compare items against established frequency lists and the British Council–EAQUALS core inventory (not read here; check licences). We author our own items; we do not copy list text.

**Item standard:** word or chunk, part of speech, a clear *teaching* meaning in English, a Telugu meaning (TE✱), pronunciation audio, three example sentences in different contexts, one collocation, one common error if known, a picture where one helps.

| Unit | Domain and sample items |
| --- | --- |
| 1.1 | family and jobs: *husband, daughter, uncle, teacher, farmer*; numbers 0–100 |
| 1.2 | spelling alphabet, numbers, addresses: *street, door number, area code* |
| 1.3 | routines: *wake up, have breakfast, go to work, get home*; telling time |
| 1.4 | home: *sofa, cupboard, stove, switch on, turn off* |
| 1.5 | food and money: *a kilo of, a packet of, cost, change, discount* |
| 1.6 | activities and weather: *cooking, raining, visit, hot, cloudy* |
| 1.7 | past time: *last week, ago, yesterday*; 30 irregular verbs |
| 2.1 | services: *enquiry, platform, counter, appointment, ticket* |
| 2.2 | stories: *suddenly, then, fell, scared, luckily* |
| 2.3 | experiences: *abroad, ever, trip, never been, travel* |
| 2.4 | health: *fever, headache, prescription, dose, allergic* |
| 2.5 | comparing: *cheaper, comfortable, reliable, similar, different* |
| 2.6 | plans: *forecast, invite, arrange, probably, postpone* |
| 2.7 | describing: *tall, friendly, nearby, crowded, quiet* |
| 2.8 | phone: *hold on, call back, leave a message, available, book* |
| 2.9 | markers: *well, actually, I mean, by the way* |
| 3.1 | change: *used to, these days, grow up, moved, improve* |
| 3.2 | work: *job, skill, experience, course, apply for* |
| 3.3 | discussion: *opinion, agree, disagree, depends, for example* |
| 3.4 | advice: *advice, regret, chance, decision, if I were you* |
| 3.5 | processes: *produce, ingredient, mix, boil, packed* |
| 3.6 | reporting: *say, tell, ask, explain, promise* |
| 3.7 | narrative: *by then, realise, in the end, relieved* |
| 3.8 | her own list |

**Assessment.** Day-1 and day-7 recall from a picture or situation without Telugu; context cloze; a spoken use in a task. Reliable = recalled and used correctly in three contexts on two or more days (parameter).

---

## 8. Pronunciation curriculum

**Principles.** Intelligibility, not accent, is the goal: adult accents persist and remain intelligible \[R\], and instruction improves comprehensibility more than nativelikeness \[R\]. Indian English is a legitimate variety, not a defect. **Perception before production** \[R\], priority by effect on understanding, and pronunciation is a lesson inside every unit, not only a separate studio.

**Candidate targets for a Telugu-speaking learner.** These are hypotheses from documented patterns and general teaching knowledge, not diagnoses. Her own recordings (v2 evaluation S2) and listener checks decide.

| Area | Basis | Teaching focus | Taught in |
| --- | --- | --- | --- |
| Vowel length and quality | Indian-English data shows tense vowels used for lax ones \[R, general Indian English\] | *ship/sheep, full/fool* perception first | 1.2.1, 2.9 |
| /θ ð/ | commonly realised as dental stops in Indian English \[G\] | think/sink, this/dis contrasts; mouth visuals | 1.2.2, 1.4 |
| /v/ and /w/ | commonly blurred in Indian English \[G\] | *vine/wine*; teeth-on-lip vs rounded lips | 1.2.2, 1.5 |
| Voicing contrasts | voiced/voiceless interchange reported for Dravidian speakers \[R\] | *back/bag, bet/bed*, final voicing | 1.2.3 |
| Final consonants | native Telugu words end in vowels except /m/ and /j/ \[R\], so added final vowels are plausible ⚪ | *desk, asked, bed* without an extra vowel | 1.2.3, 1.3.2 (-s), 1.7.2 (-ed) |
| Consonant clusters | initial and final clusters \[G\] | *school, street, spoon; desks* | 1.2.4 |
| Word stress | Telugu English word accent has been described \[R-abstract\]; stress errors lower comprehensibility, especially with segmental errors \[R\] | strong syllable, 2–3 syllable words, compound nouns | 1.2.5, 3.2.4 |
| Sentence stress and rhythm | Indian English speakers produced more pitch accents per utterance than typical in American/British English \[R\] | content vs function words, weak forms | 2.9.1–2, 2.2.4 |
| Intonation | L1-related differences in rising vs falling pitch accents \[R\] | question and list intonation, politeness, tags | 2.1.5, 2.9.4, 3.3.4 |
| Connected speech | \[G\] | linking, reductions (recognition first) | 2.9.3 |
| Pace and chunking | speech rate relates to comprehensibility \[R-cited\] | thought groups, comfortable pace | 2.9.5, 3.7.4 |

**Teaching sequence for any target:** listen and notice → **discriminate** (graded deterministically) → imitate slowly with reference audio → controlled production in words → phrases and short sentences → use in a speaking task → delayed re-check days later.

**Assessment without inventing scores**

1. **Perception tests** (choose the word you heard): deterministic, valid, and a prerequisite for production.
2. **Production:** machine feedback only through the v2 §8 capability flags and only after validation on her recordings. Until then, ‘listen, repeat, compare’ and self-judgement.
3. **Human-listener check:** a family member or teacher listens to short recorded clips and picks which word they heard; the proportion understood measures intelligibility directly \[G\]. The app supports saving and sharing a clip **with her consent**.
4. **Pace** from word timings as a soft guide, never a score.
5. **No accent score exists.**

**Sound-focus personalisation.** After the 1.2 diagnostics and later recordings, the Notebook’s ‘My sounds’ page lists at most two focus sounds backed by repeated evidence (v2 §8 rules), and the daily plan adds a 3-minute warm-up for them.
