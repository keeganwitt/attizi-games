import { renderAslInset } from "./asl.js";

const householdObjects = [
  { id: "soap", label: "Soap", sfx: "bubbles" },
  { id: "water", label: "Water", sfx: "splash" },
  { id: "towel", label: "Towel", sfx: "chime" },
  { id: "bowl", label: "Bowl", sfx: "crunch" },
  { id: "spoon", label: "Spoon", sfx: "crunch" },
  { id: "cup", label: "Cup", sfx: "splash" },
  { id: "toothbrush", label: "Toothbrush", sfx: "bubbles" },
  { id: "book", label: "Book", sfx: "chime" },
  { id: "blanket", label: "Blanket", sfx: "chime" },
  { id: "bed", label: "Bed", sfx: "chime" },
  { id: "ball", label: "Ball", sfx: "chime" },
  { id: "chair", label: "Chair", sfx: "chime" },
];

const objectById = Object.fromEntries(householdObjects.map((item) => [item.id, item]));

export const athomeRoutines = [
  {
    id: "wash",
    mode: "routines",
    label: "Wash Up",
    room: "bathroom",
    startMood: "uhoh",
    startCue: "muddy",
    doneText: "All clean! Sparkly hands!",
    steps: [
      {
        id: "soap",
        aslSign: "soap",
        aslLabel: "Soap",
        promptText: "My hands are muddy! Tap the soap!",
        clip: "athome-step-soap.mp3",
        mood: "happy",
        reaction: "soapy",
        feedback: "Bubbly soap!",
      },
      {
        id: "water",
        aslSign: "water",
        aslLabel: "Water",
        promptText: "Rinse with water! Tap the water!",
        clip: "athome-step-water.mp3",
        mood: "happy",
        reaction: "water",
        feedback: "Splish splash!",
      },
      {
        id: "towel",
        aslSign: "towel",
        aslLabel: "Towel",
        promptText: "Dry my hands! Tap the towel!",
        clip: "athome-step-towel.mp3",
        mood: "happy",
        reaction: "dry",
        feedback: "All clean and dry!",
      },
    ],
  },
  {
    id: "meal",
    mode: "routines",
    label: "Mealtime",
    room: "kitchen",
    startMood: "hungry",
    startCue: "hungry",
    doneText: "Yum! My tummy is happy!",
    steps: [
      {
        id: "bowl",
        aslSign: "bowl",
        aslLabel: "Bowl",
        promptText: "I’m hungry! Tap the bowl!",
        clip: "athome-step-bowl.mp3",
        mood: "happy",
        reaction: "hungryBowl",
        feedback: "Yummy bowl!",
      },
      {
        id: "spoon",
        aslSign: "spoon",
        aslLabel: "Spoon",
        promptText: "Time to eat! Tap the spoon!",
        clip: "athome-step-spoon.mp3",
        mood: "happy",
        reaction: "eatingSpoon",
        feedback: "Nom nom nom!",
      },
      {
        id: "cup",
        aslSign: "drink",
        aslLabel: "Drink",
        promptText: "I’m thirsty! Tap the cup!",
        clip: "athome-step-cup.mp3",
        mood: "happy",
        reaction: "sippingCup",
        feedback: "Ahh, yummy drink!",
      },
    ],
  },
  {
    id: "bedtime",
    mode: "routines",
    label: "Bedtime",
    room: "bedroom",
    startMood: "teeth",
    startCue: "teethCue",
    doneText: "Goodnight! Sweet dreams!",
    steps: [
      {
        id: "toothbrush",
        aslSign: "toothbrush",
        aslLabel: "Brush teeth",
        promptText: "Brush my teeth! Tap the toothbrush!",
        clip: "athome-step-toothbrush.mp3",
        mood: "happy",
        reaction: "brushing",
        feedback: "Brush, brush, sparkle!",
      },
      {
        id: "book",
        aslSign: "book",
        aslLabel: "Book",
        promptText: "Story time! Tap the book!",
        clip: "athome-step-book.mp3",
        mood: "cozy",
        reaction: "readingBook",
        feedback: "What a fun story!",
      },
      {
        id: "blanket",
        aslSign: "blanket",
        aslLabel: "Blanket",
        promptText: "Time to sleep! Tap the blanket!",
        clip: "athome-step-blanket.mp3",
        mood: "sleeping",
        reaction: "tuckedBlanket",
        feedback: "Cozy and warm! Zzz!",
      },
    ],
  },
];

export const athomeNeedOptions = [
  {
    id: "thirsty",
    mode: "need",
    objectId: "cup",
    aslSign: "drink",
    aslLabel: "Drink",
    label: "Cup",
    room: "kitchen",
    promptText: "I’m thirsty! What do I need?",
    clip: "athome-need-cup.mp3",
    startMood: "thirsty",
    startCue: "thirstyCue",
    doneMood: "happy",
    doneReaction: "sippingCup",
    doneText: "Yay! A cup for a yummy drink!",
    distractors: ["book", "blanket", "ball", "toothbrush"],
  },
  {
    id: "sleepy",
    mode: "need",
    objectId: "bed",
    aslSign: "sleep",
    aslLabel: "Sleep",
    label: "Bed",
    room: "bedroom",
    promptText: "I’m sleepy! What do I need?",
    clip: "athome-need-bed.mp3",
    startMood: "sleepy",
    startCue: "sleepyCue",
    doneMood: "sleeping",
    doneReaction: "inBed",
    doneText: "Yay! Time for a cozy bed!",
    distractors: ["spoon", "soap", "cup", "ball"],
  },
  {
    id: "muddy",
    mode: "need",
    objectId: "soap",
    aslSign: "soap",
    aslLabel: "Soap",
    label: "Soap",
    room: "bathroom",
    promptText: "My hands are muddy! What do I need?",
    clip: "athome-need-soap.mp3",
    startMood: "uhoh",
    startCue: "muddy",
    doneMood: "happy",
    doneReaction: "soapy",
    doneText: "Yay! Soap makes hands clean!",
    distractors: ["book", "cup", "bed", "spoon"],
  },
  {
    id: "hungry",
    mode: "need",
    objectId: "spoon",
    aslSign: "eat",
    aslLabel: "Eat",
    label: "Spoon",
    room: "kitchen",
    promptText: "I want to eat! What do I need?",
    clip: "athome-need-spoon.mp3",
    startMood: "hungry",
    startCue: "hungryBowl",
    doneMood: "happy",
    doneReaction: "eatingSpoon",
    doneText: "Yay! A spoon to eat my food!",
    distractors: ["toothbrush", "towel", "blanket", "ball"],
  },
  {
    id: "teeth",
    mode: "need",
    objectId: "toothbrush",
    aslSign: "toothbrush",
    aslLabel: "Brush teeth",
    label: "Toothbrush",
    room: "bathroom",
    promptText: "Time to brush my teeth! What do I need?",
    clip: "athome-need-toothbrush.mp3",
    startMood: "teeth",
    startCue: "teethCue",
    doneMood: "happy",
    doneReaction: "brushing",
    doneText: "Yay! Brush, brush, sparkly teeth!",
    distractors: ["spoon", "blanket", "ball", "cup"],
  },
  {
    id: "story",
    mode: "need",
    objectId: "book",
    aslSign: "book",
    aslLabel: "Book",
    label: "Book",
    room: "livingroom",
    promptText: "I want to read a story! What do I need?",
    clip: "athome-need-book.mp3",
    startMood: "cozy",
    startCue: "storyCue",
    doneMood: "happy",
    doneReaction: "readingBook",
    doneText: "Yay! Let’s read a book!",
    distractors: ["soap", "spoon", "towel", "toothbrush"],
  },
];

export const athomeArt = `<svg class="athome-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#fff2df"/>
  <circle cx="63" cy="18" r="8" fill="#ffe066" stroke="#2d2142" stroke-width="2"/>
  <rect x="53" y="16" width="9" height="16" rx="2.5" fill="#f7a889" stroke="#2d2142" stroke-width="2.2"/>
  <rect x="18" y="36" width="46" height="32" rx="4" fill="#fff9ef" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M12 39 L41 16 L70 39 Z" fill="#f2797c" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="34" y="47" width="14" height="21" rx="7" fill="#be82f2" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="44" cy="58" r="1.8" fill="#ffe066"/>
  <rect x="22" y="45" width="9" height="9" rx="2.5" fill="#bce7ff" stroke="#2d2142" stroke-width="2"/>
  <rect x="51" y="45" width="9" height="9" rx="2.5" fill="#bce7ff" stroke="#2d2142" stroke-width="2"/>
  <path d="M10 68 H72" stroke="#9cd67d" stroke-width="4.5" stroke-linecap="round"/>
</svg>`;

export const athomeRoutinesArt = `<svg class="athome-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#e6f7f2"/>
  <circle cx="24" cy="22" r="9" fill="#ffe066" stroke="#2d2142" stroke-width="2.2"/>
  <path d="M58 14 A10 10 0 1 0 67 28 A8 8 0 1 1 58 14 Z" fill="#c79cf2" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="15" y="42" width="28" height="20" rx="9" fill="#f9a8c6" stroke="#2d2142" stroke-width="2.5"/>
  <ellipse cx="29" cy="52" rx="8" ry="4.5" fill="#ffd2e4"/>
  <circle cx="19" cy="36" r="4.5" fill="#d4f3ff" stroke="#2d2142" stroke-width="1.8"/>
  <circle cx="31" cy="33" r="3" fill="#d4f3ff" stroke="#2d2142" stroke-width="1.6"/>
  <g transform="rotate(-32 54 52)">
    <rect x="44" y="47" width="30" height="7" rx="3.5" fill="#4cc3b5" stroke="#2d2142" stroke-width="2.3"/>
    <rect x="40" y="42" width="11" height="6" rx="2" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
    <path d="M40 42 Q45 36 51 42 Z" fill="#bce7ff" stroke="#2d2142" stroke-width="1.8"/>
  </g>
</svg>`;

export const athomeNeedArt = `<svg class="athome-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#f2e9ff"/>
  <path d="M44 14 C35 14 31 20 32 27 C28 29 29 36 35 37 C38 41 47 41 51 37 C58 38 63 32 61 26 C64 19 57 12 49 15 C48 14 46 14 44 14 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.3" stroke-linejoin="round"/>
  <text x="46" y="32" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#7c42c4">?</text>
  <circle cx="34" cy="43" r="2.8" fill="#ffffff" stroke="#2d2142" stroke-width="1.8"/>
  <circle cx="29" cy="48" r="2" fill="#ffffff" stroke="#2d2142" stroke-width="1.6"/>
  <path d="M18 52 C14 46 15 41 19 41 C22 41 23 45 24 48 Z" fill="#ffd95e" stroke="#4c184c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M38 52 C42 46 41 41 37 41 C34 41 33 45 32 48 Z" fill="#ffd95e" stroke="#4c184c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M28 73 C19 73 14 68 14 60 C14 53 18 47 24 46 Q27 40 32 39 Q34 43 32 46 C38 47 42 53 42 60 C42 68 37 73 28 73 Z" fill="#be82f2" stroke="#4c184c" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="23.5" cy="58" r="3.4" fill="#ffffff" stroke="#4c184c" stroke-width="1.6"/>
  <circle cx="32.5" cy="58" r="3.4" fill="#ffffff" stroke="#4c184c" stroke-width="1.6"/>
  <circle cx="24" cy="58" r="1.8" fill="#4c184c"/>
  <circle cx="33" cy="58" r="1.8" fill="#4c184c"/>
  <ellipse cx="19" cy="63" rx="2.4" ry="1.4" fill="#f79ec0"/>
  <ellipse cx="37" cy="63" rx="2.4" ry="1.4" fill="#f79ec0"/>
  <ellipse cx="28" cy="62.5" rx="2.6" ry="1.6" fill="#f8a5c2" stroke="#4c184c" stroke-width="1.3"/>
  <path d="M24 66.5 Q28 71 32 66.5 Q28 68 24 66.5 Z" fill="#4c184c" stroke="#4c184c" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M52 51 H68 L66 68 H54 Z" fill="#6cc8f5" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M68 55 C74 55 74 64 67 64" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

const objectSvgs = {
  soap: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <circle cx="26" cy="30" r="9" fill="#d8f4ff" stroke="#2d2142" stroke-width="3"/>
    <circle cx="84" cy="28" r="7" fill="#d8f4ff" stroke="#2d2142" stroke-width="2.8"/>
    <circle cx="43" cy="21" r="5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
    <rect x="18" y="42" width="74" height="44" rx="20" fill="#f99ec0" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="28" y="51" width="54" height="26" rx="13" fill="#ffc4da" stroke="#2d2142" stroke-width="2.4"/>
    <path d="M35 59 Q44 54 54 57" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="86" cy="78" r="6" fill="#d8f4ff" stroke="#2d2142" stroke-width="2.6"/>
  </svg>`,
  water: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M18 34 H58 C69 34 76 41 76 52 V56 H60 V51 C60 48 58 47 55 47 H18 Z" fill="#c7d5e8" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="30" y="21" width="22" height="8" rx="4" fill="#6cc8f5" stroke="#2d2142" stroke-width="3"/>
    <rect x="38" y="27" width="6" height="8" fill="#c7d5e8" stroke="#2d2142" stroke-width="2.8"/>
    <path d="M68 60 C68 60 54 78 54 87 A14 14 0 0 0 82 87 C82 78 68 60 68 60 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M62 84 Q63 77 68 72" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="42" cy="82" r="5" fill="#9ee0ff" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="90" cy="76" r="4.5" fill="#9ee0ff" stroke="#2d2142" stroke-width="2.4"/>
  </svg>`,
  towel: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <rect x="20" y="22" width="70" height="58" rx="10" fill="#ffe17d" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="20" y="54" width="70" height="10" fill="#f79489" stroke="#2d2142" stroke-width="2.6"/>
    <rect x="20" y="34" width="70" height="7" fill="#ffffff" opacity="0.75"/>
    <path d="M28 80 V91 M39 80 V91 M50 80 V91 M61 80 V91 M72 80 V91 M82 80 V91" stroke="#2d2142" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 22 C32 14 78 14 78 22" fill="none" stroke="#c7d5e8" stroke-width="5" stroke-linecap="round"/>
    <path d="M32 22 C32 14 78 14 78 22" fill="none" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  bowl: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M36 28 Q32 20 38 14 M55 24 Q51 16 57 10 M74 28 Q70 20 76 14" fill="none" stroke="#d8b9e8" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="55" cy="48" rx="34" ry="12" fill="#ffe7a8" stroke="#2d2142" stroke-width="3.4"/>
    <circle cx="43" cy="45" r="4.5" fill="#f78b32"/>
    <circle cx="56" cy="43" r="4.5" fill="#ee565d"/>
    <circle cx="68" cy="46" r="4.5" fill="#61be74"/>
    <path d="M18 48 H92 C90 78 75 90 55 90 C35 90 20 78 18 48 Z" fill="#6cc8f5" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M30 64 Q55 72 80 64" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
    <rect x="38" y="88" width="34" height="8" rx="4" fill="#4c91ec" stroke="#2d2142" stroke-width="3"/>
  </svg>`,
  spoon: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <g transform="rotate(35 55 55)">
      <rect x="49" y="48" width="12" height="46" rx="6" fill="#be82f2" stroke="#2d2142" stroke-width="3.5"/>
      <ellipse cx="55" cy="32" rx="17" ry="22" fill="#e6eef7" stroke="#2d2142" stroke-width="3.6"/>
      <path d="M47 26 Q49 18 56 17" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="55" cy="82" r="3" fill="#ffe066"/>
    </g>
  </svg>`,
  cup: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M74 42 C92 42 92 72 72 72" fill="none" stroke="#2d2142" stroke-width="11" stroke-linecap="round"/>
    <path d="M74 42 C92 42 92 72 72 72" fill="none" stroke="#7bdcb5" stroke-width="5" stroke-linecap="round"/>
    <path d="M36 42 C18 42 18 72 38 72" fill="none" stroke="#2d2142" stroke-width="11" stroke-linecap="round"/>
    <path d="M36 42 C18 42 18 72 38 72" fill="none" stroke="#7bdcb5" stroke-width="5" stroke-linecap="round"/>
    <path d="M32 30 H78 L73 86 C72 91 65 93 55 93 C45 93 38 91 37 86 Z" fill="#7bdcb5" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <ellipse cx="55" cy="30" rx="23" ry="7" fill="#bce7ff" stroke="#2d2142" stroke-width="3.4"/>
    <path d="M44 58 Q55 66 66 58" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="46" cy="49" r="3" fill="#2d2142"/>
    <circle cx="64" cy="49" r="3" fill="#2d2142"/>
  </svg>`,
  toothbrush: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <g transform="rotate(-38 55 55)">
      <rect x="14" y="54" width="80" height="14" rx="7" fill="#4cc3b5" stroke="#2d2142" stroke-width="3.5"/>
      <rect x="64" y="57" width="22" height="8" rx="4" fill="#ffe066"/>
      <rect x="16" y="38" width="24" height="16" rx="4" fill="#ffffff" stroke="#2d2142" stroke-width="3.2"/>
      <line x1="22" y1="39" x2="22" y2="53" stroke="#d5e5f2" stroke-width="2.4"/>
      <line x1="28" y1="39" x2="28" y2="53" stroke="#d5e5f2" stroke-width="2.4"/>
      <line x1="34" y1="39" x2="34" y2="53" stroke="#d5e5f2" stroke-width="2.4"/>
      <path d="M14 38 C16 26 28 24 38 30 C44 33 43 39 38 39 H16 Z" fill="#9ee4ff" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    </g>
    <circle cx="24" cy="34" r="4.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.2"/>
  </svg>`,
  book: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <rect x="22" y="18" width="66" height="76" rx="10" fill="#ef6b78" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="22" y="18" width="14" height="76" rx="5" fill="#d94e5d" stroke="#2d2142" stroke-width="3.2"/>
    <rect x="36" y="78" width="50" height="12" rx="4" fill="#fff8ec" stroke="#2d2142" stroke-width="2.8"/>
    <polygon points="61,34 64.5,43 74,43.8 66.8,50 69,59.5 61,54.5 53,59.5 55.2,50 48,43.8 57.5,43" fill="#ffe066" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  </svg>`,
  blanket: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M20 30 C20 22 28 18 38 18 H84 C90 18 94 24 92 32 L84 82 C83 89 76 92 68 92 H24 C17 92 14 86 16 78 Z" fill="#c79cf2" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M22 72 H86 L84 82 C83 89 76 92 68 92 H24 C18 92 15 86 17 79 Z" fill="#e9d4ff" stroke="#2d2142" stroke-width="3"/>
    <polygon points="44,36 46.5,42 53,42.5 48,46.8 49.5,53 44,49.6 38.5,53 40,46.8 35,42.5 41.5,42" fill="#ffe066" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="70" cy="40" r="4.5" fill="#fff4c4"/>
    <circle cx="64" cy="58" r="5" fill="#fff4c4"/>
    <circle cx="36" cy="60" r="3.5" fill="#fff4c4"/>
  </svg>`,
  bed: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <rect x="14" y="34" width="12" height="54" rx="5" fill="#d99b66" stroke="#2d2142" stroke-width="3.4"/>
    <rect x="84" y="48" width="12" height="40" rx="5" fill="#d99b66" stroke="#2d2142" stroke-width="3.4"/>
    <rect x="26" y="48" width="24" height="16" rx="8" fill="#ffffff" stroke="#2d2142" stroke-width="3.2"/>
    <path d="M44 50 H86 V74 H26 V62 C32 54 38 50 44 50 Z" fill="#b78bf0" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="14" y="70" width="82" height="12" rx="4" fill="#eab684" stroke="#2d2142" stroke-width="3.4"/>
    <polygon points="66,55 68,59 72,59.5 69,62.3 70,66.5 66,64.2 62,66.5 63,62.3 60,59.5 64,59" fill="#ffe066"/>
  </svg>`,
  ball: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <circle cx="55" cy="55" r="34" fill="#ffe066" stroke="#2d2142" stroke-width="3.6"/>
    <path d="M55 21 C40 36 40 74 55 89 C70 74 70 36 55 21 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="3"/>
    <path d="M23 43 C42 52 68 52 87 43" fill="none" stroke="#ef6b78" stroke-width="6" stroke-linecap="round"/>
    <circle cx="55" cy="55" r="34" fill="none" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="55" cy="55" r="8" fill="#ffffff" stroke="#2d2142" stroke-width="2.8"/>
  </svg>`,
  chair: `<svg class="athome-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <rect x="28" y="20" width="54" height="36" rx="12" fill="#f7b278" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="22" y="52" width="66" height="18" rx="9" fill="#ffc996" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="28" y="70" width="10" height="22" rx="4" fill="#c9844e" stroke="#2d2142" stroke-width="3.2"/>
    <rect x="72" y="70" width="10" height="22" rx="4" fill="#c9844e" stroke="#2d2142" stroke-width="3.2"/>
  </svg>`,
};

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f78b32"];
let sfxContext;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctor();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playBubblesSfx(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [
    [360, 640, 0],
    [470, 820, 0.08],
    [580, 980, 0.16],
  ].forEach(([startFreq, endFreq, offset]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + offset;
    osc.type = "sine";
    osc.frequency.setValueAtTime(startFreq, start);
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + 0.09);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.16, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.12);
  });
}

function playSplashSfx(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const samples = Math.floor(ctx.sampleRate * 0.16);
  const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    const env = Math.sin((i / samples) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env * 0.3;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(2200, now + 0.14);
  filter.Q.value = 1.2;
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.16, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  noise.connect(filter).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.18);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now + 0.06);
  osc.frequency.exponentialRampToValueAtTime(920, now + 0.16);
  gain.gain.setValueAtTime(0.001, now + 0.06);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now + 0.06);
  osc.stop(now + 0.2);
}

function playCrunchSfx(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [0, 0.11].forEach((offset, idx) => {
    const start = now + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(idx === 0 ? 340 : 440, start);
    osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 520 : 660, start + 0.08);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.12);
  });
}

function playCozyChime(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, idx) => {
    const start = now + idx * 0.07;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.25);
  });
}

function playRoutineFanfare(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
    const start = now + idx * 0.075;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.3);
  });
}

function playBoing(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(250, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(155, now + 0.28);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.31);
}

function playObjectSfx(objectId, soundEnabled) {
  const kind = objectById[objectId]?.sfx ?? "chime";
  if (kind === "bubbles") playBubblesSfx(soundEnabled);
  else if (kind === "splash") playSplashSfx(soundEnabled);
  else if (kind === "crunch") playCrunchSfx(soundEnabled);
  else playCozyChime(soundEnabled);
}

function roomBackdropSvg(room) {
  if (room === "bathroom") {
    return `
      <rect width="360" height="250" fill="#e6f7f5"/>
      <rect y="184" width="360" height="66" fill="#cdebe6"/>
      <line x1="0" y1="184" x2="360" y2="184" stroke="#9fd4cc" stroke-width="3"/>
      <ellipse cx="70" cy="76" rx="34" ry="42" fill="#d6f0ff" stroke="#2d2142" stroke-width="3.5"/>
      <path d="M54 58 L66 46 M56 72 L76 52" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
      <rect x="256" y="48" width="66" height="12" rx="6" fill="#ffffff" stroke="#2d2142" stroke-width="2.8"/>
      <rect x="266" y="34" width="16" height="14" rx="5" fill="#f99ec0" stroke="#2d2142" stroke-width="2.2"/>
      <rect x="292" y="28" width="16" height="20" rx="5" fill="#ffe066" stroke="#2d2142" stroke-width="2.2"/>
      <ellipse cx="180" cy="224" rx="92" ry="18" fill="#ffd9e6" stroke="#e5a9bf" stroke-width="2.6"/>`;
  }
  if (room === "kitchen") {
    return `
      <rect width="360" height="250" fill="#fff6e3"/>
      <rect y="182" width="360" height="68" fill="#f3dfc0"/>
      <rect x="254" y="26" width="76" height="68" rx="12" fill="#c9ecff" stroke="#2d2142" stroke-width="3.2"/>
      <circle cx="308" cy="46" r="11" fill="#ffe066"/>
      <line x1="292" y1="26" x2="292" y2="94" stroke="#ffffff" stroke-width="3.5"/>
      <line x1="254" y1="60" x2="330" y2="60" stroke="#ffffff" stroke-width="3.5"/>
      <rect x="30" y="36" width="54" height="44" rx="8" fill="#ffffff" stroke="#2d2142" stroke-width="2.8"/>
      <circle cx="57" cy="58" r="12" fill="#ef6b78"/>
      <path d="M57 46 Q62 39 67 44" fill="none" stroke="#57b954" stroke-width="3" stroke-linecap="round"/>
      <rect x="38" y="192" width="284" height="58" rx="18" fill="#e5b37c" stroke="#2d2142" stroke-width="3.5"/>
      <line x1="56" y1="205" x2="304" y2="205" stroke="#f2ca9b" stroke-width="4" stroke-linecap="round"/>`;
  }
  if (room === "bedroom") {
    return `
      <rect width="360" height="250" fill="#e9e0fb"/>
      <rect y="186" width="360" height="64" fill="#d5c7f0"/>
      <rect x="250" y="24" width="78" height="76" rx="16" fill="#46386e" stroke="#2d2142" stroke-width="3.2"/>
      <path d="M294 38 A14 14 0 1 0 307 58 A11 11 0 1 1 294 38 Z" fill="#ffe680"/>
      <circle cx="268" cy="44" r="2.5" fill="#fff7c2"/>
      <circle cx="274" cy="74" r="2.2" fill="#fff7c2"/>
      <circle cx="312" cy="76" r="2.8" fill="#fff7c2"/>
      <ellipse cx="180" cy="224" rx="96" ry="18" fill="#fff2c9" stroke="#e4cf94" stroke-width="2.6"/>`;
  }
  return `
    <rect width="360" height="250" fill="#fff0e6"/>
    <rect y="184" width="360" height="66" fill="#f0d7be"/>
    <rect x="52" y="106" width="8" height="84" rx="4" fill="#c9844e" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M32 108 L42 74 H70 L80 108 Z" fill="#ffe17d" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="56" cy="112" r="26" fill="#ffe899" opacity="0.28"/>
    <rect x="246" y="34" width="76" height="54" rx="10" fill="#d8f2ff" stroke="#2d2142" stroke-width="3"/>
    <path d="M254 80 L272 58 L288 74 L300 62 L316 80 Z" fill="#9cd67d"/>
    <rect x="108" y="128" width="144" height="82" rx="28" fill="#f7b278" stroke="#2d2142" stroke-width="3.4"/>
    <ellipse cx="180" cy="226" rx="96" ry="16" fill="#dff2d8" stroke="#b3d6a8" stroke-width="2.6"/>`;
}

function attiziEyesSvg(mood) {
  if (mood === "happy") {
    return `
      <path d="M148 112 Q160 98 172 112" fill="none" stroke="#4c184c" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M188 112 Q200 98 212 112" fill="none" stroke="#4c184c" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  if (mood === "sleeping") {
    return `
      <path d="M148 112 Q160 122 172 112" fill="none" stroke="#4c184c" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M188 112 Q200 122 212 112" fill="none" stroke="#4c184c" stroke-width="4.2" stroke-linecap="round"/>`;
  }
  if (mood === "sleepy") {
    return `
      <circle cx="159" cy="111" r="15" fill="#ffffff" stroke="#4c184c" stroke-width="3.6"/>
      <circle cx="201" cy="111" r="15" fill="#ffffff" stroke="#4c184c" stroke-width="3.6"/>
      <circle cx="160" cy="114" r="7.5" fill="#4c184c"/>
      <circle cx="200" cy="114" r="7.5" fill="#4c184c"/>
      <path d="M143 108 H175 C175 94 143 94 143 108 Z" fill="#be82f2" stroke="#4c184c" stroke-width="3.2"/>
      <path d="M185 108 H217 C217 94 185 94 185 108 Z" fill="#be82f2" stroke="#4c184c" stroke-width="3.2"/>`;
  }
  const pupilRadius = mood === "uhoh" ? 6.4 : 8.5;
  return `
    <circle cx="159" cy="111" r="15.5" fill="#ffffff" stroke="#4c184c" stroke-width="3.6"/>
    <circle cx="201" cy="111" r="15.5" fill="#ffffff" stroke="#4c184c" stroke-width="3.6"/>
    <circle cx="160" cy="112" r="${pupilRadius}" fill="#4c184c"/>
    <circle cx="200" cy="112" r="${pupilRadius}" fill="#4c184c"/>
    <circle cx="156.5" cy="108" r="3" fill="#ffffff"/>
    <circle cx="196.5" cy="108" r="3" fill="#ffffff"/>`;
}

function attiziMouthSvg(mood) {
  if (mood === "uhoh") {
    return `<ellipse cx="180" cy="146" rx="8" ry="10" fill="#441c44" stroke="#2d2142" stroke-width="3.2"/>`;
  }
  if (mood === "thirsty") {
    return `
      <path d="M164 142 Q180 154 196 142" fill="#441c44" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M173 147 C173 161 187 161 187 147 Z" fill="#f788b2" stroke="#2d2142" stroke-width="2.6"/>`;
  }
  if (mood === "sleepy") {
    return `
      <ellipse cx="180" cy="148" rx="11" ry="13" fill="#441c44" stroke="#2d2142" stroke-width="3.2"/>
      <ellipse cx="180" cy="155" rx="6.5" ry="4.5" fill="#f788b2"/>`;
  }
  if (mood === "teeth") {
    return `
      <rect x="160" y="138" width="40" height="15" rx="7" fill="#ffffff" stroke="#2d2142" stroke-width="3.2"/>
      <line x1="170" y1="138" x2="170" y2="153" stroke="#2d2142" stroke-width="2.2"/>
      <line x1="180" y1="138" x2="180" y2="153" stroke="#2d2142" stroke-width="2.2"/>
      <line x1="190" y1="138" x2="190" y2="153" stroke="#2d2142" stroke-width="2.2"/>
      <line x1="160" y1="145.5" x2="200" y2="145.5" stroke="#2d2142" stroke-width="2"/>`;
  }
  if (mood === "sleeping") {
    return `<path d="M172 145 Q180 151 188 145" fill="none" stroke="#2d2142" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  if (mood === "hungry") {
    return `
      <path d="M161 140 Q180 163 199 140 Q180 147 161 140 Z" fill="#441c44" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M169 151 Q180 159 191 151 Q180 147 169 151 Z" fill="#f788b2"/>`;
  }
  return `
    <path d="M160 140 Q180 164 200 140 Q180 148 160 140 Z" fill="#441c44" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M168 152 Q180 160 192 152 Q180 147 168 152 Z" fill="#f788b2"/>
    <polygon points="188,143 194,142 191.5,149" fill="#ffffff"/>`;
}

function sceneOverlaySvg(effect) {
  if (effect === "muddy") {
    return `
      <g class="athome-fx athome-fx-pop">
        <ellipse cx="106" cy="158" rx="9" ry="7" fill="#8b5a3c" stroke="#2d2142" stroke-width="2"/>
        <circle cx="118" cy="166" r="5" fill="#8b5a3c"/>
        <circle cx="96" cy="165" r="4.5" fill="#70442a"/>
        <ellipse cx="254" cy="158" rx="9" ry="7" fill="#8b5a3c" stroke="#2d2142" stroke-width="2"/>
        <circle cx="242" cy="166" r="5" fill="#8b5a3c"/>
        <circle cx="264" cy="165" r="4.5" fill="#70442a"/>
      </g>`;
  }
  if (effect === "soapy") {
    return `
      <g class="athome-fx athome-fx-float">
        <circle cx="104" cy="156" r="11" fill="#ffffff" stroke="#63c5f7" stroke-width="2.5"/>
        <circle cx="116" cy="164" r="8" fill="#d8f4ff" stroke="#63c5f7" stroke-width="2"/>
        <circle cx="256" cy="156" r="11" fill="#ffffff" stroke="#63c5f7" stroke-width="2.5"/>
        <circle cx="244" cy="164" r="8" fill="#d8f4ff" stroke="#63c5f7" stroke-width="2"/>
        <circle cx="88" cy="120" r="9" fill="#d8f4ff" stroke="#2d2142" stroke-width="2.2" opacity="0.9"/>
        <circle cx="272" cy="116" r="10" fill="#d8f4ff" stroke="#2d2142" stroke-width="2.2" opacity="0.9"/>
        <circle cx="254" cy="86" r="6" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
        <circle cx="102" cy="90" r="5.5" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
      </g>`;
  }
  if (effect === "water") {
    return `
      <g class="athome-fx athome-fx-pop">
        <path d="M100 132 C100 132 90 146 90 152 A10 10 0 0 0 110 152 C110 146 100 132 100 132 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="2.5"/>
        <path d="M260 132 C260 132 250 146 250 152 A10 10 0 0 0 270 152 C270 146 260 132 260 132 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="2.5"/>
        <circle cx="122" cy="134" r="5" fill="#9ee0ff" stroke="#2d2142" stroke-width="2"/>
        <circle cx="238" cy="134" r="5" fill="#9ee0ff" stroke="#2d2142" stroke-width="2"/>
        <path d="M84 146 Q74 138 78 128 M276 146 Q286 138 282 128" fill="none" stroke="#63c5f7" stroke-width="4" stroke-linecap="round"/>
      </g>`;
  }
  if (effect === "dry") {
    return `
      <g class="athome-fx athome-fx-pop">
        <rect x="234" y="148" width="44" height="36" rx="8" fill="#ffe17d" stroke="#2d2142" stroke-width="3"/>
        <rect x="234" y="168" width="44" height="7" fill="#f79489" stroke="#2d2142" stroke-width="2"/>
        <polygon points="94,132 97,140 105,142 97,145 94,153 91,145 83,142 91,140" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="274,116 277,124 285,126 277,129 274,137 271,129 263,126 271,124" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (effect === "hungry") {
    return `
      <g class="athome-fx athome-fx-float">
        <path d="M254 62 C243 62 238 70 240 78 C234 81 236 90 244 91 C249 97 262 97 268 91 C278 92 285 84 282 76 C286 66 277 58 266 62 C263 60 258 60 254 62 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
        <circle cx="242" cy="99" r="3.5" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
        <path d="M249 79 H273 C272 88 267 91 261 91 C255 91 250 88 249 79 Z" fill="#6cc8f5" stroke="#2d2142" stroke-width="2.2"/>
        <ellipse cx="261" cy="79" rx="12" ry="4" fill="#ffe7a8" stroke="#2d2142" stroke-width="2"/>
      </g>`;
  }
  if (effect === "hungryBowl") {
    return `
      <g class="athome-fx athome-fx-pop">
        <ellipse cx="180" cy="204" rx="34" ry="10" fill="#ffe7a8" stroke="#2d2142" stroke-width="3"/>
        <circle cx="168" cy="202" r="4" fill="#f78b32"/>
        <circle cx="180" cy="200" r="4" fill="#ee565d"/>
        <circle cx="192" cy="203" r="4" fill="#61be74"/>
        <path d="M144 204 H216 C214 228 200 238 180 238 C160 238 146 228 144 204 Z" fill="#6cc8f5" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
      </g>`;
  }
  if (effect === "eatingSpoon") {
    return `
      <g class="athome-fx athome-fx-pop">
        <ellipse cx="180" cy="204" rx="34" ry="10" fill="#ffe7a8" stroke="#2d2142" stroke-width="3"/>
        <path d="M144 204 H216 C214 228 200 238 180 238 C160 238 146 228 144 204 Z" fill="#6cc8f5" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
        <g transform="translate(208 154) rotate(-28)">
          <rect x="0" y="16" width="10" height="34" rx="5" fill="#be82f2" stroke="#2d2142" stroke-width="2.8"/>
          <ellipse cx="5" cy="10" rx="12" ry="14" fill="#e6eef7" stroke="#2d2142" stroke-width="3"/>
        </g>
        <polygon points="122,124 125,131 132,133 125,136 122,143 119,136 112,133 119,131" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (effect === "thirstyCue") {
    return `
      <g class="athome-fx athome-fx-float">
        <path d="M254 58 C243 58 238 66 240 74 C234 77 236 86 244 87 C249 93 262 93 268 87 C278 88 285 80 282 72 C286 62 277 54 266 58 C263 56 258 56 254 58 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
        <circle cx="242" cy="96" r="3.5" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
        <path d="M261 64 C261 64 252 75 252 80 A9 9 0 0 0 270 80 C270 75 261 64 261 64 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="2.2"/>
      </g>`;
  }
  if (effect === "sippingCup") {
    return `
      <g class="athome-fx athome-fx-pop">
        <path d="M212 150 H244 L240 186 C239 190 234 192 228 192 C222 192 217 190 216 186 Z" fill="#7bdcb5" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
        <ellipse cx="228" cy="150" rx="16" ry="5" fill="#bce7ff" stroke="#2d2142" stroke-width="2.8"/>
        <path d="M244 158 C254 158 254 176 242 176" fill="none" stroke="#2d2142" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="122,126 125,133 132,135 125,138 122,145 119,138 112,135 119,133" fill="#63c5f7" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (effect === "teethCue") {
    return `
      <g class="athome-fx athome-fx-float">
        <polygon points="218,128 221,135 228,137 221,140 218,147 215,140 208,137 215,135" fill="#ffffff" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="142,134 144,139 149,141 144,143 142,148 140,143 135,141 140,139" fill="#ffe066" stroke="#2d2142" stroke-width="1.6"/>
      </g>`;
  }
  if (effect === "brushing") {
    return `
      <g class="athome-fx athome-fx-pop">
        <g transform="translate(178 140) rotate(-14)">
          <rect x="16" y="4" width="60" height="10" rx="5" fill="#4cc3b5" stroke="#2d2142" stroke-width="2.8"/>
          <rect x="4" y="-4" width="16" height="10" rx="3" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
        </g>
        <circle cx="164" cy="144" r="7" fill="#ffffff" stroke="#63c5f7" stroke-width="2.2"/>
        <circle cx="176" cy="150" r="6" fill="#d8f4ff" stroke="#63c5f7" stroke-width="2"/>
        <circle cx="192" cy="144" r="7" fill="#ffffff" stroke="#63c5f7" stroke-width="2.2"/>
        <polygon points="134,126 137,133 144,135 137,138 134,145 131,138 124,135 131,133" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (effect === "storyCue") {
    return `
      <g class="athome-fx athome-fx-float">
        <path d="M254 58 C243 58 238 66 240 74 C234 77 236 86 244 87 C249 93 262 93 268 87 C278 88 285 80 282 72 C286 62 277 54 266 58 C263 56 258 56 254 58 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
        <circle cx="242" cy="96" r="3.5" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
        <polygon points="261,64 263.5,70 270,70.5 265,74.8 266.5,81 261,77.6 255.5,81 257,74.8 252,70.5 258.5,70" fill="#ffe066" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
      </g>`;
  }
  if (effect === "readingBook") {
    return `
      <g class="athome-fx athome-fx-pop">
        <path d="M132 164 L180 174 L228 164 L222 214 L180 222 L138 214 Z" fill="#ef6b78" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M138 168 L180 177 L180 216 L142 208 Z" fill="#fff8ec" stroke="#2d2142" stroke-width="2.4"/>
        <path d="M222 168 L180 177 L180 216 L218 208 Z" fill="#fff8ec" stroke="#2d2142" stroke-width="2.4"/>
        <polygon points="104,114 107,121 114,123 107,126 104,133 101,126 94,123 101,121" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="256,112 259,119 266,121 259,124 256,131 253,124 246,121 253,119" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (effect === "sleepyCue") {
    return `
      <g class="athome-fx athome-fx-float">
        <text x="242" y="96" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
        <text x="260" y="76" font-family="Fredoka, sans-serif" font-weight="700" font-size="27" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
        <text x="280" y="54" font-family="Fredoka, sans-serif" font-weight="700" font-size="32" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
      </g>`;
  }
  if (effect === "tuckedBlanket") {
    return `
      <g class="athome-fx athome-fx-pop">
        <path d="M106 164 Q180 152 254 164 L264 236 Q180 246 96 236 Z" fill="#c79cf2" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M106 164 Q180 152 254 164 L256 178 Q180 166 104 178 Z" fill="#e9d4ff" stroke="#2d2142" stroke-width="3"/>
        <polygon points="156,196 158.5,202 165,202.5 160,206.8 161.5,213 156,209.6 150.5,213 152,206.8 147,202.5 153.5,202" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
        <circle cx="204" cy="204" r="5" fill="#fff4c4"/>
        <text x="244" y="98" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
        <text x="264" y="74" font-family="Fredoka, sans-serif" font-weight="700" font-size="28" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
      </g>`;
  }
  if (effect === "inBed") {
    return `
      <g class="athome-fx athome-fx-pop">
        <path d="M98 166 Q180 156 262 166 L268 232 H92 Z" fill="#b78bf0" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M98 166 Q180 156 262 166 L263 179 Q180 169 97 179 Z" fill="#efe2ff" stroke="#2d2142" stroke-width="3"/>
        <rect x="84" y="220" width="192" height="18" rx="6" fill="#d99b66" stroke="#2d2142" stroke-width="3.4"/>
        <polygon points="180,192 183,198 190,198.5 185,203 186.5,209.5 180,206 173.5,209.5 175,203 170,198.5 177,198" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
        <text x="244" y="96" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
        <text x="264" y="72" font-family="Fredoka, sans-serif" font-weight="700" font-size="28" fill="#6d48a8" stroke="#ffffff" stroke-width="3" paint-order="stroke">Z</text>
      </g>`;
  }
  return "";
}

function sceneSvg({ room, mood, effect }) {
  const bedHeadboard = effect === "inBed"
    ? `<rect x="92" y="88" width="176" height="120" rx="18" fill="#d99b66" stroke="#2d2142" stroke-width="3.6"/>
       <rect x="116" y="106" width="128" height="44" rx="20" fill="#ffffff" stroke="#2d2142" stroke-width="3.2"/>`
    : "";

  return `<svg class="athome-scene-svg" viewBox="0 0 360 250" aria-hidden="true">
    ${roomBackdropSvg(room)}
    ${bedHeadboard}
    <g class="athome-attizi">
      <ellipse cx="180" cy="224" rx="58" ry="10" fill="#2d21421c"/>
      <ellipse cx="152" cy="214" rx="19" ry="12" fill="#be82f2" stroke="#4c184c" stroke-width="3.8"/>
      <path d="M139 213 Q142 208 147 209" fill="none" stroke="#e9d2ff" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="208" cy="214" rx="19" ry="12" fill="#be82f2" stroke="#4c184c" stroke-width="3.8"/>
      <path d="M195 213 Q198 208 203 209" fill="none" stroke="#e9d2ff" stroke-width="3" stroke-linecap="round"/>
      <path d="M134 152 C121 151 112 146 105 141 C98 136 92 143 97 150 C90 151 90 159 98 161 C93 166 98 173 106 170 C108 175 116 175 121 170 C127 171 134 170 138 167 Z" fill="#be82f2" stroke="#4c184c" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M107 156 Q113 154 119 157" fill="none" stroke="#e9d2ff" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M226 152 C239 151 248 146 255 141 C262 136 268 143 263 150 C270 151 270 159 262 161 C267 166 262 173 254 170 C252 175 244 175 239 170 C233 171 226 170 222 167 Z" fill="#be82f2" stroke="#4c184c" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M253 156 Q247 154 241 157" fill="none" stroke="#e9d2ff" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M142 84 C130 74 132 54 143 52 C150 51 153 63 159 73 Z" fill="#ffd95e" stroke="#4c184c" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M140 69 Q140 60 145 57" fill="none" stroke="#fff4c4" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M218 84 C230 74 228 54 217 52 C210 51 207 63 201 73 Z" fill="#ffd95e" stroke="#4c184c" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M220 69 Q220 60 215 57" fill="none" stroke="#fff4c4" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M180 212 C146 212 128 200 123 182 Q114 178 122 168 C119 156 122 146 126 135 Q111 131 124 118 C126 94 141 78 160 72 Q165 56 181 53 Q177 62 181 66 Q195 55 193 43 Q210 50 207 70 Q206 74 203 76 C220 82 232 95 236 106 Q248 106 239 119 C244 129 245 140 240 150 Q246 164 237 174 C234 196 214 212 180 212 Z" fill="#be82f2" stroke="#4c184c" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M136 104 Q142 91 153 84" fill="none" stroke="#e9d2ff" stroke-width="4.2" stroke-linecap="round" opacity="0.9"/>
      <path d="M186 67 Q196 61 199 54" fill="none" stroke="#e9d2ff" stroke-width="3.6" stroke-linecap="round" opacity="0.9"/>
      <ellipse cx="180" cy="184" rx="34" ry="23" fill="#e2c8ff"/>
      <path d="M156 181 Q161 169 175 166" fill="none" stroke="#f5ebff" stroke-width="4.2" stroke-linecap="round" opacity="0.9"/>
      <ellipse cx="141" cy="133" rx="9" ry="5" fill="#f79ec0" opacity="0.88"/>
      <ellipse cx="219" cy="133" rx="9" ry="5" fill="#f79ec0" opacity="0.88"/>
      ${attiziEyesSvg(mood)}
      <ellipse cx="180" cy="129" rx="8.5" ry="5.5" fill="#f8a5c2" stroke="#4c184c" stroke-width="2.8"/>
      <ellipse cx="177.5" cy="127" rx="3" ry="1.4" fill="#ffd9e6"/>
      ${attiziMouthSvg(mood)}
    </g>
    ${sceneOverlaySvg(effect)}
  </svg>`;
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateDots(dots, count, total) {
  dots.setAttribute("aria-label", `${count} of ${total} steps done`);
  for (let i = 0; i < dots.children.length; i++) {
    dots.children[i].dataset.filled = String(i < count);
  }
}

function burstConfetti(container) {
  container.innerHTML = "";
  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");
    const angle = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const distance = 56 + Math.random() * 82;
    piece.style.setProperty("--confetti-color", confettiColors[i % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance - 18}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 640 - 320)}deg`);
    container.append(piece);
  }
}

function pickRoutineChoices(targetId, doneSet) {
  const pool = householdObjects.filter((item) => {
    if (item.id === targetId || doneSet.has(item.id)) return false;
    if (targetId === "blanket" && item.id === "bed") return false;
    if (targetId === "bed" && item.id === "blanket") return false;
    return true;
  });
  const distractors = shuffled(pool).slice(0, 2);
  return shuffled([objectById[targetId], ...distractors]);
}

function pickNeedChoices(need) {
  const distractors = shuffled(need.distractors).slice(0, 2).map((id) => objectById[id]);
  return shuffled([objectById[need.objectId], ...distractors]);
}

function waitForAudioAndAdvance(audio, schedule, advanceRound, reducedMotion) {
  if (audio) {
    let advanced = false;
    const done = () => {
      if (advanced) return;
      advanced = true;
      schedule(advanceRound, reducedMotion ? 220 : 340);
    };
    audio.addEventListener("ended", done, { once: true });
    audio.addEventListener("error", done, { once: true });
    schedule(done, 2500);
    return;
  }
  schedule(advanceRound, reducedMotion ? 800 : 1250);
}

export function renderAtHomeRoutineRound(board, {
  title,
  round,
  total,
  answer,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn = () => true,
  showAttiziTryAgain,
}) {
  const routine = answer;
  const steps = routine.steps;
  const doneSet = new Set();
  let stepIndex = 0;
  let busy = false;
  let finishing = false;
  let disposed = false;
  const timers = new Set();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function schedule(fn, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, delay);
    timers.add(id);
    return id;
  }

  function currentStep() {
    return steps[stepIndex];
  }

  board.innerHTML = `
    <div class="athome-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="athome-prompt">
      <h2 id="athome-prompt">
        <span class="athome-prompt-text">${steps[0].promptText}</span>
        <span class="athome-dots" role="img">
          ${'<span class="athome-dot" aria-hidden="true"></span>'.repeat(steps.length)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="athome-scene" data-room="${routine.room}">
      <div class="athome-asl-slot"></div>
      <div class="athome-confetti" aria-hidden="true"></div>
      <div class="athome-stage" aria-live="polite"></div>
    </div>
    <p class="athome-tray-label" id="athome-tray-label">Tap what Attizi needs</p>
    <div class="athome-tray" role="group" aria-labelledby="athome-tray-label"></div>
    <p class="athome-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const promptText = board.querySelector(".athome-prompt-text");
  const dots = board.querySelector(".athome-dots");
  const repeat = board.querySelector(".repeat-button");
  const stage = board.querySelector(".athome-stage");
  const aslSlot = board.querySelector(".athome-asl-slot");
  const confetti = board.querySelector(".athome-confetti");
  const tray = board.querySelector(".athome-tray");
  const feedback = board.querySelector(".athome-feedback");

  updateStars(stars, round, total);
  updateDots(dots, 0, steps.length);
  updatePromptControl(repeat);

  function speakCurrentPrompt() {
    const step = currentStep();
    if (!step) return;
    if (stepIndex === 0 && readPrompt) {
      readPrompt();
      return;
    }
    playClip(step.clip);
  }

  function handleRepeatClick() {
    if (!finishing) speakCurrentPrompt();
  }

  repeat.addEventListener("click", handleRepeatClick);

  function renderAslCue() {
    const step = currentStep();
    if (!step?.aslSign) {
      aslSlot.innerHTML = "";
      return;
    }
    aslSlot.innerHTML = renderAslInset(step.aslSign, { label: step.aslLabel });
    const insetButton = aslSlot.querySelector(".asl-inset");
    insetButton?.addEventListener("click", () => {
      if (finishing) return;
      speakCurrentPrompt();
      insetButton.classList.remove("is-pulsing");
      void insetButton.offsetWidth;
      insetButton.classList.add("is-pulsing");
    });
  }

  function renderStage(mood, effect, cheering = false) {
    stage.innerHTML = sceneSvg({ room: routine.room, mood, effect });
    stage.classList.toggle("is-cheering", cheering);
  }

  function renderTray() {
    const step = currentStep();
    tray.innerHTML = "";
    if (!step) return;
    const choices = pickRoutineChoices(step.id, doneSet);
    for (const item of choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "athome-choice";
      button.setAttribute("aria-label", item.label);
      button.innerHTML = `
        <span class="athome-choice-art">${objectSvgs[item.id] ?? ""}</span>
        <span class="athome-choice-label">${item.label}</span>`;
      button.addEventListener("click", () => handleChoice(item, button));
      tray.append(button);
    }
  }

  function handleChoice(item, button) {
    if (busy || finishing || disposed) return;
    const step = currentStep();
    if (!step) return;

    if (item.id !== step.id) {
      button.dataset.result = "wrong";
      playBoing(isSoundOn());
      feedback.textContent = `Try again! Find the ${objectById[step.id].label.toLowerCase()}.`;
      if (typeof showAttiziTryAgain === "function") {
        showAttiziTryAgain("Oops, not that one!", speakCurrentPrompt);
      }
      schedule(() => {
        delete button.dataset.result;
      }, 650);
      return;
    }

    busy = true;
    button.dataset.result = "correct";
    for (const choice of tray.children) choice.disabled = true;
    doneSet.add(item.id);
    stepIndex++;
    playObjectSfx(item.id, isSoundOn());
    updateDots(dots, stepIndex, steps.length);
    feedback.textContent = step.feedback;
    const isLast = stepIndex >= steps.length;
    renderStage(step.mood, step.reaction, isLast);

    if (isLast) {
      finishing = true;
      updateStars(stars, round + 1, total);
      if (!reducedMotion) burstConfetti(confetti);
      playRoutineFanfare(isSoundOn());
      feedback.textContent = routine.doneText;
      schedule(() => {
        const audio = playClip("athome-yay.mp3");
        waitForAudioAndAdvance(audio, schedule, advanceRound, reducedMotion);
      }, 280);
      return;
    }

    schedule(() => {
      const next = currentStep();
      promptText.textContent = next.promptText;
      feedback.textContent = "";
      renderAslCue();
      renderTray();
      busy = false;
      speakCurrentPrompt();
    }, reducedMotion ? 600 : 950);
  }

  renderStage(routine.startMood, routine.startCue, false);
  renderAslCue();
  renderTray();
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", handleRepeatClick);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}

export function renderAtHomeNeedRound(board, {
  title,
  round,
  total,
  answer,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn = () => true,
  showAttiziTryAgain,
}) {
  const need = answer;
  let busy = false;
  let disposed = false;
  const timers = new Set();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function schedule(fn, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, delay);
    timers.add(id);
    return id;
  }

  board.innerHTML = `
    <div class="athome-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="athome-prompt">
      <h2 id="athome-prompt">
        <span class="athome-prompt-text">${need.promptText}</span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="athome-scene" data-room="${need.room}">
      <div class="athome-asl-slot">${need.aslSign ? renderAslInset(need.aslSign, { label: need.aslLabel }) : ""}</div>
      <div class="athome-confetti" aria-hidden="true"></div>
      <div class="athome-stage" aria-live="polite"></div>
    </div>
    <p class="athome-tray-label" id="athome-tray-label">Tap what Attizi needs</p>
    <div class="athome-tray" role="group" aria-labelledby="athome-tray-label"></div>
    <p class="athome-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const stage = board.querySelector(".athome-stage");
  const confetti = board.querySelector(".athome-confetti");
  const tray = board.querySelector(".athome-tray");
  const feedback = board.querySelector(".athome-feedback");

  updateStars(stars, round, total);
  updatePromptControl(repeat);

  function handleRepeatClick() {
    if (!busy && readPrompt) readPrompt();
  }

  repeat.addEventListener("click", handleRepeatClick);

  const needAslInset = board.querySelector(".athome-asl-slot .asl-inset");
  const handleNeedAslClick = () => {
    if (busy) return;
    if (readPrompt) readPrompt();
    needAslInset.classList.remove("is-pulsing");
    void needAslInset.offsetWidth;
    needAslInset.classList.add("is-pulsing");
  };
  needAslInset?.addEventListener("click", handleNeedAslClick);

  function renderStage(mood, effect, cheering = false) {
    stage.innerHTML = sceneSvg({ room: need.room, mood, effect });
    stage.classList.toggle("is-cheering", cheering);
  }

  function handleChoice(item, button) {
    if (busy || disposed) return;

    if (item.id !== need.objectId) {
      button.dataset.result = "wrong";
      playBoing(isSoundOn());
      feedback.textContent = "Oops, not that one! Try again!";
      if (typeof showAttiziTryAgain === "function") {
        showAttiziTryAgain("Oops, not that one!", readPrompt);
      }
      schedule(() => {
        delete button.dataset.result;
      }, 650);
      return;
    }

    busy = true;
    button.dataset.result = "correct";
    for (const choice of tray.children) choice.disabled = true;
    updateStars(stars, round + 1, total);
    playObjectSfx(item.id, isSoundOn());
    playRoutineFanfare(isSoundOn());
    renderStage(need.doneMood, need.doneReaction, true);
    if (!reducedMotion) burstConfetti(confetti);
    feedback.textContent = need.doneText;

    schedule(() => {
      const audio = playClip("athome-yay.mp3");
      waitForAudioAndAdvance(audio, schedule, advanceRound, reducedMotion);
    }, 280);
  }

  const choices = pickNeedChoices(need);
  for (const item of choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "athome-choice";
    button.setAttribute("aria-label", item.label);
    button.innerHTML = `
      <span class="athome-choice-art">${objectSvgs[item.id] ?? ""}</span>
      <span class="athome-choice-label">${item.label}</span>`;
    button.addEventListener("click", () => handleChoice(item, button));
    tray.append(button);
  }

  renderStage(need.startMood, need.startCue, false);
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", handleRepeatClick);
    needAslInset?.removeEventListener("click", handleNeedAslClick);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}

export function renderAtHomeRound(board, config) {
  if (config?.answer?.mode === "need") {
    return renderAtHomeNeedRound(board, config);
  }
  return renderAtHomeRoutineRound(board, config);
}
