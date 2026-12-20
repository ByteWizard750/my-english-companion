export const version = 3;
export const levels = [
  "Foundations",
  "Everyday Fluency",
  "Confident Communication",
  "Expressing Ideas",
];
export const units = [
  {
    id: "1.1",
    title: "Introducing yourself",
    grammar: ["G1", "G2"],
    domain: "family, jobs",
    sound: "/θ ð/, final consonants",
  },
  {
    id: "1.2",
    title: "My home and day",
    grammar: ["G3", "G5"],
    domain: "household, time",
    sound: "s/z endings",
  },
  {
    id: "1.3",
    title: "Likes and routines",
    grammar: ["G6"],
    domain: "food, daily verbs",
    sound: "word stress basics",
  },
  {
    id: "1.4",
    title: "Around town",
    grammar: ["G7", "G4"],
    domain: "places",
    sound: "vowel length",
  },
  {
    id: "1.5",
    title: "Right now",
    grammar: ["G8"],
    domain: "actions",
    sound: "/v/ vs /w/",
  },
  {
    id: "1.6",
    title: "Capstone: a day in my life",
    grammar: [],
    domain: "mixed",
    sound: "rhythm",
  },
  {
    id: "2.1",
    title: "Asking and finding out",
    grammar: ["G9"],
    domain: "questions, directions",
    sound: "question intonation",
  },
  {
    id: "2.2",
    title: "Yesterday and stories",
    grammar: ["G10", "G11"],
    domain: "past events",
    sound: "-ed endings",
  },
  {
    id: "2.3",
    title: "Plans and invitations",
    grammar: ["G13", "G12"],
    domain: "social plans",
    sound: "weak forms",
  },
  {
    id: "2.4",
    title: "People and agreement",
    grammar: ["G14", "G15"],
    domain: "people, descriptions",
    sound: "linking",
  },
  {
    id: "2.5",
    title: "Comparing and choosing",
    grammar: ["G16", "G17"],
    domain: "shopping, health",
    sound: "stress in compounds",
  },
  {
    id: "2.6",
    title: "Capstone: shop, clinic, travel roleplay",
    grammar: ["G18", "G19", "G20"],
    domain: "mixed",
    sound: "clusters (school, street)",
  },
  {
    id: "3.1",
    title: "Life experience",
    grammar: ["G21"],
    domain: "experiences",
    sound: "contractions",
  },
  {
    id: "3.2",
    title: "Ongoing situations",
    grammar: ["G22", "G28"],
    domain: "work, home",
    sound: "sentence stress",
  },
  {
    id: "3.3",
    title: "Wants, plans, advice",
    grammar: ["G23", "G24"],
    domain: "goals",
    sound: "intonation in lists",
  },
  {
    id: "3.4",
    title: "Describing things and people",
    grammar: ["G25"],
    domain: "descriptions",
    sound: "chunking",
  },
  {
    id: "3.5",
    title: "How things are done",
    grammar: ["G26"],
    domain: "processes",
    sound: "stress shift",
  },
  {
    id: "3.6",
    title: "Capstone: report what happened",
    grammar: ["G27"],
    domain: "news, messages",
    sound: "reported-speech rhythm",
  },
  {
    id: "4.1",
    title: "Telling longer stories",
    grammar: ["G29"],
    domain: "narrative",
    sound: "pace and pause",
  },
  {
    id: "4.2",
    title: "Hypotheticals and regrets",
    grammar: ["G24", "G30"],
    domain: "opinions",
    sound: "emphasis",
  },
  {
    id: "4.3",
    title: "Future in detail",
    grammar: ["G31"],
    domain: "work, plans",
    sound: "connected speech",
  },
  {
    id: "4.4",
    title: "Polite and indirect speech",
    grammar: ["G33"],
    domain: "requests",
    sound: "politeness intonation",
  },
  {
    id: "4.5",
    title: "Error clinic",
    grammar: ["G32"],
    domain: "her own errors",
    sound: "her focus sounds",
  },
  {
    id: "4.6",
    title: "Capstone: give a short talk",
    grammar: [],
    domain: "her interests",
    sound: "full intelligibility",
  },
];
export const topics = [
  {
    id: "G1",
    title: "Sentence blocks: subject, verb, object",
    requires: [],
    objective: "Build SVO sentences → describe what you do",
  },
  {
    id: "G2",
    title: "To be, subject pronouns",
    requires: ["G1"],
    objective: "Introduce yourself and others",
  },
  {
    id: "G3",
    title: "Nouns: plural, countable/uncountable",
    requires: ["G1"],
    objective: "Name and count things",
  },
  {
    id: "G4",
    title: "Articles a/an/the, intro",
    requires: ["G3"],
    objective: "Mention vs re-mention",
  },
  {
    id: "G5",
    title: "Simple present, 3rd person -s",
    requires: ["G2", "G3"],
    objective: "Routines and facts",
  },
  {
    id: "G6",
    title: "Simple present negative and questions (do/does)",
    requires: ["G5"],
    objective: "Likes, dislikes, asking routines",
  },
  {
    id: "G7",
    title: "Prepositions of place and time (in/on/at)",
    requires: ["G3"],
    objective: "Where and when",
  },
  {
    id: "G8",
    title: "Present continuous",
    requires: ["G2"],
    objective: "Now and around now",
  },
  {
    id: "G9",
    title: "Question formation: wh- and yes/no",
    requires: ["G6", "G8"],
    objective: "Ask for information",
  },
  {
    id: "G10",
    title: "Simple past, regular and irregular",
    requires: ["G5"],
    objective: "Tell yesterday",
  },
  {
    id: "G11",
    title: "Past negative and questions (did)",
    requires: ["G10", "G9"],
    objective: "Ask and deny about the past",
  },
  {
    id: "G12",
    title: "Past continuous vs simple past",
    requires: ["G10", "G8"],
    objective: "Set scene vs event",
  },
  {
    id: "G13",
    title: "Future: will, going to, plans",
    requires: ["G8"],
    objective: "Plans, promises",
  },
  {
    id: "G14",
    title: "Subject–verb agreement",
    requires: ["G5"],
    objective: "Agree with he/she/they/everyone",
  },
  {
    id: "G15",
    title: "Pronouns and possessives",
    requires: ["G2"],
    objective: "Whose is it",
  },
  {
    id: "G16",
    title: "Adjectives, adverbs, comparatives, superlatives",
    requires: ["G3"],
    objective: "Compare options",
  },
  {
    id: "G17",
    title: "Modals: can, could, should, must, may",
    requires: ["G6"],
    objective: "Ability, advice, permission",
  },
  {
    id: "G18",
    title: "Linking: and, but, because, so, although",
    requires: ["G1"],
    objective: "Longer sentences",
  },
  {
    id: "G19",
    title: "Articles, full (generic, zero, specific)",
    requires: ["G4"],
    objective: "Speak about things in general",
  },
  {
    id: "G20",
    title: "Prepositions of movement; common phrasal verbs",
    requires: ["G7"],
    objective: "Directions, requests",
  },
  {
    id: "G21",
    title: "Present perfect vs simple past",
    requires: ["G10"],
    objective: "Experience and results",
  },
  {
    id: "G22",
    title: "Present perfect continuous",
    requires: ["G21", "G8"],
    objective: "Duration",
  },
  {
    id: "G23",
    title: "Gerunds and infinitives",
    requires: ["G17"],
    objective: "Verb patterns",
  },
  {
    id: "G24",
    title: "Conditionals 0, 1, 2",
    requires: ["G13", "G17"],
    objective: "If-plans, advice",
  },
  {
    id: "G25",
    title: "Relative clauses (who, which, that)",
    requires: ["G18"],
    objective: "Describe and identify",
  },
  {
    id: "G26",
    title: "Passive (present, past)",
    requires: ["G10", "G21"],
    objective: "Processes, reports",
  },
  {
    id: "G27",
    title: "Reported speech",
    requires: ["G10", "G11"],
    objective: "Report messages",
  },
  {
    id: "G28",
    title: "Quantifiers: some, any, much, many, few",
    requires: ["G3"],
    objective: "Shopping, amounts",
  },
  {
    id: "G29",
    title: "Past perfect and narrative tenses",
    requires: ["G21"],
    objective: "Order of events",
  },
  {
    id: "G30",
    title: "Conditional 3, mixed, wish",
    requires: ["G24"],
    objective: "Regrets, hypotheticals",
  },
  {
    id: "G31",
    title: "Future perfect and continuous (light)",
    requires: ["G21"],
    objective: "Deadlines",
  },
  {
    id: "G32",
    title: "Error clinic",
    requires: [],
    objective: "Fix her own recurring errors",
  },
  {
    id: "G33",
    title: "Indirect questions, tag questions",
    requires: ["G9"],
    objective: "Polite asking",
  },
];
export type Exercise = {
  kind:
    | "Translate"
    | "Arrange"
    | "Complete"
    | "Correct"
    | "Build"
    | "Choose"
    | "Transform"
    | "Listen"
    | "Match"
    | "Recall";
  prompt: string;
  accept: string[];
  choices?: string[];
  audio?: string;
  picture?: number;
};
export type Lesson = {
  id: string;
  unit: string;
  title: string;
  objective: string;
  rule: string;
  te: string;
  hint: string;
  blocks: string[];
  labels: string[];
  examples: string[];
  drills: Exercise[];
  questions: string[];
  model: string;
  free: string;
  check: Exercise[];
  returns: Exercise[];
};
function ex(
  kind: Exercise["kind"],
  prompt: string,
  answer: string,
  choices?: string[],
  audio?: string,
): Exercise {
  return { kind, prompt, accept: answer.split("|"), choices, audio };
}
const fill = (p: string, a: string) => ex("Complete", p, a);
const quiz = (pairs: string[]) =>
  pairs.map((s) => {
    const [p, a] = s.split("=");
    return fill(p, a);
  });
const pick = (prompt: string, a: string, b: string) =>
  ex("Choose", prompt, a, [b, a]);
const arrange = (a: string) =>
  ex("Arrange", "Build the sentence from the words.", a);
const translate = (p: string, a: string) => ex("Translate", p, a);
const correct = (p: string, a: string) =>
  ex(
    "Correct",
    "Correct the verb or missing word. Keep the other words. “" + p + "”",
    a,
  );
const build = (p: string, a: string) =>
  ex("Build", "Write a sentence using these cues in order. " + p, a);
const recall = (s: string[]) =>
  quiz(s).map((x) => ({ ...x, kind: "Recall" as const }));
const svo = ["Who", "Action", "What", "When"];
export const kitchen = [
  ["stove", "స్టవ్", "Heat the milk on the stove."],
  ["pot", "గిన్నె", "Boil water in a deep pot."],
  ["spoon", "చెంచా", "Stir the soup with a spoon."],
  ["knife", "కత్తి", "Cut a tomato with a knife."],
  ["plate", "పళ్లెం", "Put the toast on a plate."],
  ["fridge", "ఫ్రిజ్", "Keep milk cold in the fridge."],
  ["jar", "జాడీ", "Store tea in a jar."],
  ["basket", "బుట్ట", "Carry fruit in a basket."],
  ["tap", "కుళాయి", "Turn off the tap."],
  ["pan", "పెనం", "Fry an egg in a shallow pan."],
];
const sounds = [
  "vine wine",
  "west vest",
  "veil whale",
  "wet vet",
  "worse verse",
  "vow wow",
  "vent went",
  "wail veil",
].map((s, i) => {
  const words = s.split(" ");
  const a = words[[0, 1, 1, 0, 1, 0, 0, 1][i]];
  return ex("Listen", "Which word did you hear?", a, words, a);
});
export const lessons: Lesson[] = [
  {
    id: "G5",
    unit: "1.2",
    title: "Simple present",
    objective: "Describe your morning and someone else’s routine.",
    rule: "Use the base verb for I, you, we and they. With he, she or it, add -s or -es. Listen to the change from drink to drinks.",
    te: "రోజూ చేసే పనులకు సాధారణ వర్తమాన కాలం వాడతాం. he, she, it తో క్రియకు సాధారణంగా s లేదా es చేరుతుంది.",
    hint: "One person described as she, he or it needs the extra ending.",
    blocks: ["I", "drink", "tea", "every morning"],
    labels: svo,
    examples: [
      "She drinks tea every morning.",
      "They cook dinner together.",
      "My sister goes to work at nine.",
    ],
    drills: [
      translate(
        "ఆమె రోజూ పాఠశాలకు వెళ్తుంది.",
        "She goes to school every day|Every day she goes to school|She goes to school daily",
      ),
      arrange("They drink tea"),
      fill("My mother ___ every day. (cook)", "cooks"),
      correct("He go to work.", "He goes to work"),
      build("He / work / a bank", "He works at a bank|He works in a bank"),
      pick(
        "Choose the everyday habit.",
        "She walks daily.",
        "She is walking now.",
      ),
    ],
    questions: [
      "What do you do each morning?",
      "What does a friend do before work?",
    ],
    model: "I make tea. My friend reads the news.",
    free: "Compare two morning routines. Include a shared habit and one difference.",
    check: quiz([
      "She ___ to school. (walk)=walks",
      "We ___ together. (study)=study",
      "My brother ___ lunch. (make)=makes",
      "They ___ at six. (leave)=leave",
      "I ___ to work. (go)=go",
      "He ___ the dishes. (wash)=washes",
      "You ___ early. (wake)=wake",
      "The bus ___ here. (stop)=stops",
    ]),
    returns: recall([
      "My aunt ___ in Kochi. (live)=lives",
      "I ___ bread. (bake)=bake",
      "He ___ Hindi. (teach)=teaches",
      "We ___ on Sundays. (meet)=meet",
      "She ___ fruit. (buy)=buys",
      "My son ___ music. (study)=studies",
    ]),
  },
  {
    id: "G10",
    unit: "2.2",
    title: "Simple past",
    objective: "Tell a short story about yesterday.",
    rule: "A finished action needs a past verb. Regular verbs often add -ed. Learn irregular changes as pairs, like go → went and eat → ate.",
    te: "నిన్న పూర్తయిన పని చెప్పేటప్పుడు భూతకాలం వాడాలి. go కి went, eat కి ate వస్తాయి.",
    hint: "Use one past form. Go changes completely, so don’t add -ed.",
    blocks: ["I", "cooked", "rice", "yesterday"],
    labels: svo,
    examples: [
      "She visited us last night.",
      "I went to the market.",
      "We ate lunch together.",
    ],
    drills: [
      translate(
        "నేను నిన్న మార్కెట్‌కి వెళ్లాను.",
        "I went to the market yesterday|Yesterday I went to the market|I went to market yesterday|Yesterday I went to market",
      ),
      arrange("We bought fresh fruit"),
      ex("Transform", "Change visit to the past tense.", "visited"),
      correct("I eated rice.", "I ate rice"),
      build(
        "She / watch / TV / last night",
        "She watched TV last night|She watched television last night",
      ),
      pick("Which happened yesterday?", "I saw a friend.", "I see a friend."),
    ],
    questions: [
      "What did you do yesterday morning?",
      "Who did you meet and what did you say?",
    ],
    model: "I walked to the market and saw a friend.",
    free: "Tell me about your last trip. Use three completed actions, including an irregular verb.",
    check: quiz([
      "I ___ lunch yesterday. (cook)=cooked",
      "She ___ a mango. (eat)=ate",
      "We ___ a film. (see)=saw",
      "They ___ home. (go)=went",
      "He ___ tea. (buy)=bought",
      "Mira ___ a friend. (meet)=met",
      "I ___ late. (arrive)=arrived",
      "We ___ chess. (play)=played",
    ]),
    returns: recall([
      "Last week I ___ to Goa. (go)=went",
      "Yesterday I ___ a sari. (buy)=bought",
      "They ___ early. (leave)=left",
      "We ___ our cousins. (visit)=visited",
      "I ___ my keys. (find)=found",
      "She ___ a letter. (write)=wrote",
    ]),
  },
  {
    id: "G4",
    unit: "1.4",
    title: "Articles • a, an, the",
    objective: "Introduce an object and refer to it again.",
    rule: "Use a or an for one new countable thing. Use an before a vowel sound, even in hour. Use the when both people know which thing.",
    te: "మొదటిసారి ఒక వస్తువు గురించి చెప్పేటప్పుడు a లేదా an వాడాలి. అదే వస్తువును మళ్లీ చెప్పేటప్పుడు the వాడాలి.",
    hint: "Say the next word aloud. An hour starts with a vowel sound, a university with a y sound.",
    blocks: ["I saw", "a", "stove.", "The", "stove was new."],
    labels: ["Intro", "New", "Thing", "Known", "Detail"],
    examples: [
      "I bought an apple. The apple was sweet.",
      "Wait an hour.",
      "She works at a university.",
    ],
    drills: [
      pick("A new object • ___ egg", "an", "a"),
      arrange("I found an umbrella"),
      fill("I have a book. ___ book is good.", "the"),
      build(
        "I / buy (past) / one new orange. Use an article.",
        "I bought an orange",
      ),
      pick("Which starts with a consonant sound?", "university", "hour"),
    ],
    questions: [
      "Introduce an item in your kitchen.",
      "Now tell me its colour. Which article changed?",
    ],
    model: "There’s a fridge. The fridge is white.",
    free: "Describe two things you bought and then explain why you chose one.",
    check: quiz([
      "New • ___ apple=an",
      "New • ___ coat=a",
      "We bought a lamp. ___ lamp is blue.=the",
      "New • ___ hour=an",
      "New • ___ unit=a",
      "New • ___ onion=an",
      "I saw a cat. ___ cat ran.=the",
      "New • ___ useful tool=a",
    ]),
    returns: recall([
      "New • ___ honest person=an",
      "New • ___ bag=a",
      "I saw a kite. ___ kite fell.=the",
      "New • ___ ear=an",
      "New • ___ European city=a",
      "New • ___ empty jar=an",
    ]),
  },
  {
    id: "G7",
    unit: "1.4",
    title: "In, on and at",
    objective: "Say where something is and when to meet.",
    rule: "In marks a space or longer period. On marks a surface or day. At marks a point or exact time. Learn exceptions like at night as a phrase.",
    te: "గదిలో అంటే in the room, బల్ల మీద అంటే on the table, ఆరు గంటలకు అంటే at six.",
    hint: "Zoom from a month to a day to a specific time. In June → on Monday → at six.",
    blocks: ["In", "June", "on", "Monday", "at", "six"],
    labels: ["Period", "Month", "Day", "Name", "Point", "Time"],
    examples: [
      "The phone is on the shelf.",
      "I live in Hyderabad.",
      "Meet me at the door.",
    ],
    drills: [
      fill("My keys rest ___ the table. Choose in, on or at.", "on"),
      arrange("I wake up at six"),
      pick("My birthday is ___ June.", "in", "at"),
      build(
        "We / meet / Monday",
        "We meet on Monday|We will meet on Monday|We’ll meet on Monday",
      ),
      fill("We sleep ___ night.", "at"),
    ],
    questions: ["Where is your phone?", "When do you normally leave home?"],
    model: "It’s on my desk. I leave at eight.",
    free: "Arrange a meeting with a friend. Include the city, the day and a precise time.",
    check: quiz([
      "___ July=in",
      "___ Friday=on",
      "___ noon=at",
      "___ the morning=in",
      "___ Sunday morning=on",
      "___ 9 pm=at",
      "___ 2020=in",
      "___ the surface=on",
    ]),
    returns: recall([
      "___ midnight=at",
      "___ Tuesday=on",
      "___ April=in",
      "___ 3 pm=at",
      "___ the afternoon=in",
      "___ Saturday evening=on",
    ]),
  },
  {
    id: "G9",
    unit: "2.1",
    title: "Asking questions",
    objective: "Ask for details using do and does.",
    rule: "Put do or does before the subject. For more detail put a question word first. Does carries the ending, so use the base verb after it.",
    te: "ఎక్కడ అనే ప్రశ్నకు Where ముందుగా వస్తుంది. తర్వాత do లేదా does, కర్త, క్రియ వస్తాయి.",
    hint: "She likes tea → Does she like tea? Move the ending onto does.",
    blocks: ["Where", "do", "you", "live?"],
    labels: ["Detail", "Helper", "Who", "Verb"],
    examples: [
      "Do you work here?",
      "Does he teach English?",
      "When does the train leave?",
    ],
    drills: [
      translate(
        "మీరు ఎక్కడ ఉంటారు?",
        "Where do you live|Where do you stay|Where are you staying",
      ),
      arrange("What do you enjoy"),
      correct("Does she likes tea?", "Does she like tea"),
      ex(
        "Transform",
        "Turn this into a yes/no question. He works here.",
        "Does he work here",
      ),
      pick("___ you read daily?", "Do", "Does"),
    ],
    questions: ["Ask me when I get up.", "Ask whether my sister works here."],
    model: "What time do you get up? Does your sister work here?",
    free: "Interview a new neighbour. Ask a yes/no question and two follow-up questions.",
    check: quiz([
      "___ he work here? (do/does)=does",
      "Where ___ you study? (do/does)=do",
      "Does she ___? (drive)=drive",
      "___ they play? (do/does)=do",
      "When ___ he leave? (do/does)=does",
      "Does it ___? (rain)=rain",
      "___ we agree? (do/does)=do",
      "Does Ravi ___ tea? (like)=like",
    ]),
    returns: recall([
      "Does he ___? (swim)=swim",
      "___ they travel? (do/does)=do",
      "Where ___ she live? (do/does)=does",
      "Does she ___ music? (teach)=teach",
      "___ I turn here? (do/does)=do",
      "Does it ___? (work)=work",
    ]),
  },
  {
    id: "G14",
    unit: "2.4",
    title: "Subject–verb agreement",
    objective: "Choose the verb that matches the real subject.",
    rule: "Find the main noun before choosing is or are. The words after of can distract you. Everyone, nobody and news take singular verbs. People takes a plural verb.",
    te: "అందరూ అని అనిపించినా everyone ఇంగ్లీష్‌లో ఏకవచనం. ముఖ్యమైన కర్తను బట్టి క్రియను ఎంచుకోండి.",
    hint: "Cover the phrase of apples. One box is heavy. Two boxes are heavy.",
    blocks: ["The box", "of apples", "is", "heavy."],
    labels: ["Subject", "Detail", "Verb", "Quality"],
    examples: [
      "Everyone is ready.",
      "The news is good.",
      "People are waiting.",
    ],
    drills: [
      pick("The box of apples is heavy. Find the main noun.", "box", "apples"),
      arrange("Everyone is here"),
      fill("My brother and sister ___ here. (be, present)", "are"),
      correct("Nobody are home.", "Nobody is home"),
      build("The news / be (present) / good", "The news is good"),
    ],
    questions: [
      "What does one member of your family do?",
      "What do two of them enjoy together?",
    ],
    model: "My sister teaches. My cousins work together.",
    free: "Describe three members of a group. Finish with a sentence starting with everyone.",
    check: quiz([
      "Everyone ___ here. (is/are)=is",
      "People ___ outside. (is/are)=are",
      "The basket of mangoes ___ full. (is/are)=is",
      "The news ___ encouraging. (is/are)=is",
      "The two sisters ___ teachers. (is/are)=are",
      "Nobody ___ late. (is/are)=is",
      "My friends ___ nearby. (live)=live",
      "The list of names ___ long. (is/are)=is",
    ]),
    returns: recall([
      "Everyone ___ music. (like)=likes",
      "The keys to the car ___ lost. (is/are)=are",
      "The news ___ surprising. (is/are)=is",
      "People ___ ready. (is/are)=are",
      "The jar of nuts ___ open. (is/are)=is",
      "Nobody ___ here. (work)=works",
    ]),
  },
  {
    id: "K1",
    unit: "1.2",
    title: "In the kitchen",
    objective: "Use ten kitchen words while describing a meal.",
    rule: "Name the tool by what you use it for. A pot is deep enough for soup. A pan can be shallow for frying.",
    te: "వంటగదిలో వస్తువులను అవి చేసే పనితో కలిపి గుర్తుపెట్టుకోండి.",
    hint: "Think of the action first. Cut with a knife, stir with a spoon. The k in knife is silent.",
    blocks: ["Put", "the pot", "on", "the stove"],
    labels: ["Action", "Tool", "Place", "Surface"],
    examples: kitchen.map((x) => x[2]),
    drills: [
      pick("What keeps milk cold?", "fridge", "stove"),
      arrange("Turn off the tap"),
      fill("Cut the onion with a ___.", "knife"),
      build(
        "I / stir / soup / a spoon",
        "I stir soup with a spoon|I stir the soup with a spoon",
      ),
      pick("Which tool is deep?", "pot", "plate"),
    ],
    questions: ["What do you use to fry an egg?", "Where do you store milk?"],
    model: "I use a pan. I keep milk in the fridge.",
    free: "Explain how you cook your favourite meal using at least three kitchen words.",
    check: kitchen.map(([word, , sentence], picture) => ({
      ...ex("Match", sentence.replace(word, "___"), word),
      picture,
    })),
    returns: kitchen.map(([word], picture) => ({
      ...ex("Recall", "Name this kitchen item.", word),
      picture,
    })),
  },
  {
    id: "VW",
    unit: "1.5",
    title: "The sounds /v/ and /w/",
    objective: "Notice two initial sounds in everyday words.",
    rule: "For /v/, let the upper teeth touch the lower lip lightly. For /w/, round the lips without tooth contact. Focus on being understood.",
    te: "v కోసం పై పళ్ళు కింది పెదవిని తేలికగా తాకాలి. w కోసం పెదవులు గుండ్రంగా ఉండాలి.",
    hint: "Listen for friction at the start of vest. West starts with rounded lips and a glide.",
    blocks: ["Visit", "the village", "in winter."],
    labels: ["V", "V", "W"],
    examples: ["Very good.", "Water is warm.", "We visited the village."],
    drills: [
      pick("Which sound uses rounded lips?", "/w/", "/v/"),
      ...sounds.slice(0, 3),
      pick("Which starts like voice?", "very", "west"),
    ],
    questions: [
      "Repeat very, wine, west and vest.",
      "Say ‘Visit the village in winter’ slowly.",
    ],
    model: "We visited a village in winter.",
    free: "Describe a village you know. Try using water, village and winter.",
    check: sounds,
    returns: sounds.slice(2),
  },
];
// Each repair isolates one choice before returning to the original task.
export const repairItems: Record<string, Exercise> = {
  G5: pick(
    "Compare I play and she plays. My sister ___ chess every day.",
    "plays",
    "play",
  ),
  G10: pick(
    "Go changes to went. Which past form completes ‘Last night I ___ dinner’?",
    "ate",
    "eated",
  ),
  G4: pick(
    "Say hour aloud. The h is silent. Choose the first mention.",
    "an hour",
    "a hour",
  ),
  G7: pick("Picture an exact point on a clock. Meet me ___ noon.", "at", "in"),
  G9: pick("Does carries the ending. Does she ___ coffee?", "like", "likes"),
  G14: pick("Cover ‘of roses’. The bunch of roses ___ fresh.", "is", "are"),
  K1: pick("Think about the action. Which tool stirs tea?", "spoon", "basket"),
  VW: pick(
    "Which word starts with the teeth touching the lip?",
    "vine",
    "wine",
  ),
};
