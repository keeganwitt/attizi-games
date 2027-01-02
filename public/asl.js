const SIGN_CATALOG = {
  more: {
    id: "more",
    label: "More",
    tip: "Tap your fingertips together",
    practiceClip: "asl-sign-more.mp3",
    sfx: "chime",
  },
  milk: {
    id: "milk",
    label: "Milk",
    tip: "Squeeze your hand open and shut",
    practiceClip: "asl-sign-milk.mp3",
    sfx: "sip",
  },
  water: {
    id: "water",
    label: "Water",
    tip: "Tap three fingers on your chin",
    practiceClip: "asl-sign-water.mp3",
    sfx: "sip",
  },
  juice: {
    id: "juice",
    label: "Juice",
    tip: "Draw a little J by your mouth",
    practiceClip: "asl-sign-juice.mp3",
    sfx: "sip",
  },
  cracker: {
    id: "cracker",
    label: "Cracker",
    tip: "Tap under your elbow",
    practiceClip: "asl-sign-cracker.mp3",
    sfx: "crunch",
  },
  cookie: {
    id: "cookie",
    label: "Cookie",
    tip: "Twist your hand on your palm",
    practiceClip: "asl-sign-cookie.mp3",
    sfx: "crunch",
  },
  eat: {
    id: "eat",
    label: "Eat",
    tip: "Tap your fingers to your mouth",
    practiceClip: "asl-sign-eat.mp3",
    sfx: "crunch",
  },
  drink: {
    id: "drink",
    label: "Drink",
    tip: "Tip a pretend cup to your mouth",
    practiceClip: "asl-sign-drink.mp3",
    sfx: "sip",
  },
  alldone: {
    id: "alldone",
    label: "All done",
    tip: "Flip both hands outward",
    practiceClip: "asl-sign-alldone.mp3",
    sfx: "chime",
  },
  please: {
    id: "please",
    label: "Please",
    tip: "Rub a circle on your chest",
    practiceClip: "asl-sign-please.mp3",
    sfx: "chime",
  },
  soap: {
    id: "soap",
    label: "Soap",
    tip: "Rub one hand across your palm",
  },
  towel: {
    id: "towel",
    label: "Towel",
    tip: "Move both fists side to side",
  },
  bowl: {
    id: "bowl",
    label: "Bowl",
    tip: "Cup both hands like a bowl",
  },
  spoon: {
    id: "spoon",
    label: "Spoon",
    tip: "Scoop two fingers from your palm",
  },
  toothbrush: {
    id: "toothbrush",
    label: "Brush teeth",
    tip: "Brush one finger across your mouth",
  },
  book: {
    id: "book",
    label: "Book",
    tip: "Open both flat palms like a book",
  },
  blanket: {
    id: "blanket",
    label: "Blanket",
    tip: "Pull both hands up to your chin",
  },
  sleep: {
    id: "sleep",
    label: "Sleep",
    tip: "Glide your open hand down your face",
  },
  hat: {
    id: "hat",
    label: "Hat",
    tip: "Pat the top of your head",
  },
  shirt: {
    id: "shirt",
    label: "Shirt",
    tip: "Pinch and tug your shirt",
  },
  coat: {
    id: "coat",
    label: "Coat",
    tip: "Trace putting on a coat",
  },
  dress: {
    id: "dress",
    label: "Dress",
    tip: "Brush both hands down your chest",
  },
  shoes: {
    id: "shoes",
    label: "Shoes",
    tip: "Tap both fists together",
  },
  socks: {
    id: "socks",
    label: "Socks",
    tip: "Rub both pointer fingers past each other",
  },
  pants: {
    id: "pants",
    label: "Pants",
    tip: "Pull both hands up your legs",
  },
  head: {
    id: "head",
    label: "Head",
    tip: "Tap your temple then your cheek",
  },
  eyes: {
    id: "eyes",
    label: "Eyes",
    tip: "Point gently to your eye",
  },
  ears: {
    id: "ears",
    label: "Ears",
    tip: "Touch your ear gently",
  },
  nose: {
    id: "nose",
    label: "Nose",
    tip: "Tap the tip of your nose",
  },
  mouth: {
    id: "mouth",
    label: "Mouth",
    tip: "Point to your mouth",
  },
  hands: {
    id: "hands",
    label: "Hands",
    tip: "Brush one hand across the other wrist",
  },
  tummy: {
    id: "tummy",
    label: "Tummy",
    tip: "Pat your tummy",
  },
  feet: {
    id: "feet",
    label: "Feet",
    tip: "Point down toward your feet",
  },
};

export const aslPracticeWords = [
  SIGN_CATALOG.more,
  SIGN_CATALOG.milk,
  SIGN_CATALOG.water,
  SIGN_CATALOG.juice,
  SIGN_CATALOG.cracker,
  SIGN_CATALOG.cookie,
  SIGN_CATALOG.eat,
  SIGN_CATALOG.drink,
  SIGN_CATALOG.alldone,
  SIGN_CATALOG.please,
];

export const aslPracticeOptions = [
  {
    id: "practice",
    mode: "practice",
    label: "Practice Signs",
    promptText: "Tap a picture to see the sign!",
    clip: "asl-practice-intro.mp3",
  },
];

export const aslSnackRoutines = [
  {
    id: "cookie-milk",
    mode: "snack",
    label: "Cookie & Milk",
    doneText: "Yum! Cookies and milk!",
    steps: [
      {
        signId: "cookie",
        choiceId: "cookie",
        promptText: "Cookie, please!",
        clip: "asl-ask-cookie.mp3",
        yayClip: "asl-yay-cookie.mp3",
        feedback: "Yum! Cookie!",
        tableBefore: "emptyPlate",
        tableAfter: "oneCookie",
        reaction: "crunch",
        distractors: ["cracker", "juice", "water"],
      },
      {
        signId: "more",
        choiceId: "cookie",
        promptText: "More cookie, please!",
        clip: "asl-ask-more-cookie.mp3",
        yayClip: "asl-yay-more.mp3",
        feedback: "Yay! More cookies!",
        tableBefore: "crumbs",
        tableAfter: "moreCookies",
        reaction: "happy",
        distractors: ["water", "cracker", "milk"],
      },
      {
        signId: "milk",
        choiceId: "milk",
        promptText: "Milk, please!",
        clip: "asl-ask-milk.mp3",
        yayClip: "asl-yay-milk.mp3",
        feedback: "Yum! Milk!",
        tableBefore: "moreCookies",
        tableAfter: "cookiesAndMilk",
        reaction: "sip",
        distractors: ["juice", "cracker", "water"],
      },
    ],
  },
  {
    id: "cracker-water",
    mode: "snack",
    label: "Cracker & Water",
    doneText: "All done! Great snack!",
    steps: [
      {
        signId: "cracker",
        choiceId: "cracker",
        promptText: "Cracker, please!",
        clip: "asl-ask-cracker.mp3",
        yayClip: "asl-yay-cracker.mp3",
        feedback: "Crunch! Cracker!",
        tableBefore: "emptyPlate",
        tableAfter: "oneCracker",
        reaction: "crunch",
        distractors: ["cookie", "milk", "juice"],
      },
      {
        signId: "water",
        choiceId: "water",
        promptText: "Water, please!",
        clip: "asl-ask-water.mp3",
        yayClip: "asl-yay-water.mp3",
        feedback: "Ahh! Water!",
        tableBefore: "oneCracker",
        tableAfter: "crackerAndWater",
        reaction: "sip",
        distractors: ["milk", "cookie", "juice"],
      },
      {
        signId: "alldone",
        action: "clear",
        clearLabel: "Take away plate",
        promptText: "All done!",
        clip: "asl-ask-alldone.mp3",
        yayClip: "asl-yay-alldone.mp3",
        feedback: "Yay! All done!",
        tableBefore: "crumbsAndCup",
        tableAfter: "allDoneSparkle",
        reaction: "wave",
      },
    ],
  },
  {
    id: "eat-cracker-juice",
    mode: "snack",
    label: "Cracker & Juice",
    doneText: "Yum! Crunchy crackers and juice!",
    steps: [
      {
        signId: "eat",
        choiceId: "eat",
        promptText: "Time to eat!",
        clip: "asl-ask-eat.mp3",
        yayClip: "asl-yay-eat.mp3",
        feedback: "Yay! Time to eat!",
        tableBefore: "bare",
        tableAfter: "emptyPlate",
        reaction: "happy",
        distractors: ["drink", "milk", "juice"],
      },
      {
        signId: "cracker",
        choiceId: "cracker",
        promptText: "Cracker, please!",
        clip: "asl-ask-cracker.mp3",
        yayClip: "asl-yay-cracker.mp3",
        feedback: "Crunch! Cracker!",
        tableBefore: "emptyPlate",
        tableAfter: "oneCracker",
        reaction: "crunch",
        distractors: ["cookie", "water", "milk"],
      },
      {
        signId: "juice",
        choiceId: "juice",
        promptText: "Juice, please!",
        clip: "asl-ask-juice.mp3",
        yayClip: "asl-yay-juice.mp3",
        feedback: "Yum! Juice!",
        tableBefore: "oneCracker",
        tableAfter: "crackerAndJuice",
        reaction: "sip",
        distractors: ["water", "cookie", "milk"],
      },
    ],
  },
  {
    id: "cookie-drink-done",
    mode: "snack",
    label: "Cookie & Drink",
    doneText: "All done! Happy tummy!",
    steps: [
      {
        signId: "cookie",
        choiceId: "cookie",
        promptText: "Cookie, please!",
        clip: "asl-ask-cookie.mp3",
        yayClip: "asl-yay-cookie.mp3",
        feedback: "Yum! Cookie!",
        tableBefore: "emptyPlate",
        tableAfter: "oneCookie",
        reaction: "crunch",
        distractors: ["cracker", "water", "milk"],
      },
      {
        signId: "drink",
        choiceId: "drink",
        promptText: "Drink, please!",
        clip: "asl-ask-drink.mp3",
        yayClip: "asl-yay-drink.mp3",
        feedback: "Ahh! Yummy drink!",
        tableBefore: "oneCookie",
        tableAfter: "cookieAndDrink",
        reaction: "sip",
        distractors: ["eat", "cracker", "cookie"],
      },
      {
        signId: "alldone",
        action: "clear",
        clearLabel: "Take away plate",
        promptText: "All done!",
        clip: "asl-ask-alldone.mp3",
        yayClip: "asl-yay-alldone.mp3",
        feedback: "Yay! All done!",
        tableBefore: "crumbsAndCup",
        tableAfter: "allDoneSparkle",
        reaction: "wave",
      },
    ],
  },
  {
    id: "milk-more-done",
    mode: "snack",
    label: "Milk Time",
    doneText: "All done! Yum, milk!",
    steps: [
      {
        signId: "milk",
        choiceId: "milk",
        promptText: "Milk, please!",
        clip: "asl-ask-milk.mp3",
        yayClip: "asl-yay-milk.mp3",
        feedback: "Yum! Milk!",
        tableBefore: "bare",
        tableAfter: "milkCup",
        reaction: "sip",
        distractors: ["water", "cracker", "cookie"],
      },
      {
        signId: "more",
        choiceId: "milk",
        promptText: "More milk, please!",
        clip: "asl-ask-more-milk.mp3",
        yayClip: "asl-yay-more.mp3",
        feedback: "Yay! More milk!",
        tableBefore: "emptyCup",
        tableAfter: "moreMilk",
        reaction: "sip",
        distractors: ["water", "cookie", "cracker"],
      },
      {
        signId: "alldone",
        action: "clear",
        clearLabel: "Take away cup",
        promptText: "All done!",
        clip: "asl-ask-alldone.mp3",
        yayClip: "asl-yay-alldone.mp3",
        feedback: "Yay! All done!",
        tableBefore: "emptyCup",
        tableAfter: "allDoneSparkle",
        reaction: "wave",
      },
    ],
  },
  {
    id: "juice-cracker-more",
    mode: "snack",
    label: "Juice & Crackers",
    doneText: "Yum! More crackers and juice!",
    steps: [
      {
        signId: "juice",
        choiceId: "juice",
        promptText: "Juice, please!",
        clip: "asl-ask-juice.mp3",
        yayClip: "asl-yay-juice.mp3",
        feedback: "Yum! Juice!",
        tableBefore: "emptyPlate",
        tableAfter: "juiceCup",
        reaction: "sip",
        distractors: ["milk", "water", "cookie"],
      },
      {
        signId: "cracker",
        choiceId: "cracker",
        promptText: "Cracker, please!",
        clip: "asl-ask-cracker.mp3",
        yayClip: "asl-yay-cracker.mp3",
        feedback: "Crunch! Cracker!",
        tableBefore: "juiceCup",
        tableAfter: "crackerAndJuice",
        reaction: "crunch",
        distractors: ["cookie", "milk", "water"],
      },
      {
        signId: "more",
        choiceId: "cracker",
        promptText: "More cracker, please!",
        clip: "asl-ask-more-cracker.mp3",
        yayClip: "asl-yay-more.mp3",
        feedback: "Yay! More crackers!",
        tableBefore: "crumbsAndCup",
        tableAfter: "moreCrackers",
        reaction: "crunch",
        distractors: ["water", "cookie", "milk"],
      },
    ],
  },
];

const wordIconSvgs = {
  more: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <ellipse cx="54" cy="78" rx="38" ry="12" fill="#ffffff" stroke="#2d2142" stroke-width="3.4"/>
    <circle cx="38" cy="64" r="18" fill="#d99a5b" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="32" cy="60" r="2.8" fill="#4f2f21"/>
    <circle cx="43" cy="61" r="2.8" fill="#4f2f21"/>
    <circle cx="37" cy="69" r="2.8" fill="#4f2f21"/>
    <circle cx="67" cy="64" r="18" fill="#d99a5b" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="62" cy="60" r="2.8" fill="#4f2f21"/>
    <circle cx="72" cy="62" r="2.8" fill="#4f2f21"/>
    <circle cx="66" cy="70" r="2.8" fill="#4f2f21"/>
    <circle cx="53" cy="43" r="18" fill="#e2a868" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="48" cy="38" r="2.8" fill="#4f2f21"/>
    <circle cx="58" cy="40" r="2.8" fill="#4f2f21"/>
    <circle cx="52" cy="48" r="2.8" fill="#4f2f21"/>
    <circle cx="86" cy="28" r="13" fill="#57b954" stroke="#2d2142" stroke-width="3"/>
    <path d="M86 21 V35 M79 28 H93" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  milk: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M36 22 H74 L78 34 V88 C78 92 75 95 70 95 H40 C35 95 32 92 32 88 V34 Z" fill="#ffffff" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M36 22 L42 13 H68 L74 22 Z" fill="#82c8f7" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="33" y="45" width="44" height="28" fill="#63b5f6" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M55 50 C55 50 47 60 47 64 A8 8 0 0 0 63 64 C63 60 55 50 55 50 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.2"/>
    <path d="M40 32 H70" stroke="#cde7ff" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  water: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M28 24 H82 L75 88 C74 93 66 96 55 96 C44 96 36 93 35 88 Z" fill="#dff5ff" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M32 48 Q44 42 55 48 Q66 54 78 48 L74 87 C73 91 65 94 55 94 C45 94 37 91 36 87 Z" fill="#5cc3f7" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="55" cy="24" rx="27" ry="6.5" fill="#ffffff" stroke="#2d2142" stroke-width="3.4"/>
    <path d="M44 62 C44 62 39 69 39 72 A5 5 0 0 0 49 72 C49 69 44 62 44 62 Z" fill="#ffffff" opacity="0.85"/>
    <circle cx="66" cy="70" r="4" fill="#ffffff" opacity="0.8"/>
    <circle cx="88" cy="36" r="5" fill="#7cd2ff" stroke="#2d2142" stroke-width="2.2"/>
  </svg>`,
  juice: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M62 34 L67 16 L80 12" fill="none" stroke="#ef6b78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 34 L67 16 L80 12" fill="none" stroke="#2d2142" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="30" y="34" width="50" height="60" rx="10" fill="#ff9f38" stroke="#2d2142" stroke-width="3.6"/>
    <rect x="30" y="34" width="50" height="12" rx="6" fill="#ffc266" stroke="#2d2142" stroke-width="3"/>
    <circle cx="55" cy="68" r="15" fill="#ffd94a" stroke="#2d2142" stroke-width="2.8"/>
    <circle cx="55" cy="68" r="9.5" fill="#ff8426"/>
    <path d="M55 53 C60 47 68 48 67 54 C62 57 58 56 55 53 Z" fill="#57b954" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`,
  cracker: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M24 26 Q32 18 40 24 Q48 18 55 24 Q62 18 70 24 Q78 18 86 26 Q92 34 86 42 Q92 50 86 58 Q92 66 86 74 Q92 82 84 88 Q76 94 68 88 Q60 94 52 88 Q44 94 36 88 Q28 94 22 86 Q16 78 22 70 Q16 62 22 54 Q16 46 22 38 Q16 30 24 26 Z" fill="#f5c66b" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="30" y="32" width="50" height="48" rx="8" fill="#ffd98a" opacity="0.72"/>
    <g fill="#b97b2c">
      <circle cx="40" cy="42" r="3.4"/>
      <circle cx="55" cy="42" r="3.4"/>
      <circle cx="70" cy="42" r="3.4"/>
      <circle cx="40" cy="56" r="3.4"/>
      <circle cx="55" cy="56" r="3.4"/>
      <circle cx="70" cy="56" r="3.4"/>
      <circle cx="40" cy="70" r="3.4"/>
      <circle cx="55" cy="70" r="3.4"/>
      <circle cx="70" cy="70" r="3.4"/>
    </g>
  </svg>`,
  cookie: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <circle cx="55" cy="56" r="36" fill="#d99a5b" stroke="#2d2142" stroke-width="3.8"/>
    <path d="M26 48 C28 32 42 23 58 24" fill="none" stroke="#f0be82" stroke-width="5" stroke-linecap="round"/>
    <circle cx="40" cy="42" r="6" fill="#4f2f21" stroke="#2d2142" stroke-width="2"/>
    <circle cx="67" cy="40" r="5.5" fill="#4f2f21" stroke="#2d2142" stroke-width="2"/>
    <circle cx="55" cy="58" r="6.5" fill="#4f2f21" stroke="#2d2142" stroke-width="2"/>
    <circle cx="38" cy="68" r="5.5" fill="#4f2f21" stroke="#2d2142" stroke-width="2"/>
    <circle cx="73" cy="66" r="6" fill="#4f2f21" stroke="#2d2142" stroke-width="2"/>
    <circle cx="54" cy="79" r="4.5" fill="#4f2f21"/>
  </svg>`,
  eat: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <circle cx="55" cy="58" r="33" fill="#ffffff" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="55" cy="58" r="23" fill="#fff3d6" stroke="#e2cca0" stroke-width="2.4"/>
    <circle cx="46" cy="54" r="7" fill="#ef6b78" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="62" cy="52" r="7" fill="#57b954" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="54" cy="66" r="7" fill="#ffd94a" stroke="#2d2142" stroke-width="2.4"/>
    <rect x="11" y="42" width="8" height="44" rx="4" fill="#82c8f7" stroke="#2d2142" stroke-width="2.8"/>
    <ellipse cx="15" cy="34" rx="8" ry="11" fill="#d9eefc" stroke="#2d2142" stroke-width="2.8"/>
    <rect x="91" y="42" width="8" height="44" rx="4" fill="#c79cf2" stroke="#2d2142" stroke-width="2.8"/>
    <path d="M89 24 V38 M95 24 V38 M101 24 V38 M89 36 H101" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  drink: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M35 45 C18 45 18 75 37 75" fill="none" stroke="#2d2142" stroke-width="10" stroke-linecap="round"/>
    <path d="M35 45 C18 45 18 75 37 75" fill="none" stroke="#7bdcb5" stroke-width="4.8" stroke-linecap="round"/>
    <path d="M75 45 C92 45 92 75 73 75" fill="none" stroke="#2d2142" stroke-width="10" stroke-linecap="round"/>
    <path d="M75 45 C92 45 92 75 73 75" fill="none" stroke="#7bdcb5" stroke-width="4.8" stroke-linecap="round"/>
    <path d="M34 38 H76 L71 88 C70 93 64 95 55 95 C46 95 40 93 39 88 Z" fill="#7bdcb5" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M30 38 C30 26 42 22 55 22 C68 22 80 26 80 38 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M51 22 L53 12 H61 L63 22 Z" fill="#ffe066" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 62 Q55 70 66 62" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
  </svg>`,
  alldone: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <ellipse cx="55" cy="64" rx="38" ry="20" fill="#ffffff" stroke="#2d2142" stroke-width="3.6"/>
    <ellipse cx="55" cy="64" rx="26" ry="12" fill="#e6faec" stroke="#a6dca4" stroke-width="2.4"/>
    <polygon points="28,34 30.5,40 37,40.5 32,44.8 33.5,51 28,47.6 22.5,51 24,44.8 19,40.5 25.5,40" fill="#ffd94a" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="82,30 84,35 89.5,35.5 85.2,39 86.5,44.5 82,41.6 77.5,44.5 78.8,39 74.5,35.5 80,35" fill="#57b954" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="56,22 57.8,26.5 62.5,27 59,30 60,34.5 56,32 52,34.5 53,30 49.5,27 54.2,26.5" fill="#ff9ac4" stroke="#2d2142" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,
  clearPlate: `<svg class="asl-item-svg" viewBox="0 0 120 96" aria-hidden="true">
    <ellipse cx="48" cy="64" rx="34" ry="14" fill="#ffffff" stroke="#2d2142" stroke-width="3.4"/>
    <ellipse cx="48" cy="64" rx="22" ry="8" fill="#fff4d6"/>
    <circle cx="40" cy="63" r="2.6" fill="#c78846"/>
    <circle cx="53" cy="65" r="2.2" fill="#c78846"/>
    <path d="M74 36 H98 L95 68 C94 71 90 73 86 73 C82 73 78 71 77 68 Z" fill="#eef4fa" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="86" cy="36" rx="12" ry="4" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M26 26 Q56 10 92 22" fill="none" stroke="#57b954" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M84 14 L96 22 L83 28" fill="none" stroke="#57b954" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  clearCup: `<svg class="asl-item-svg" viewBox="0 0 120 96" aria-hidden="true">
    <path d="M40 34 H72 L68 74 C67 78 62 80 56 80 C50 80 45 78 44 74 Z" fill="#eef4fa" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
    <ellipse cx="56" cy="34" rx="16" ry="5" fill="#ffffff" stroke="#2d2142" stroke-width="3"/>
    <path d="M32 20 Q64 8 96 22" fill="none" stroke="#57b954" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M88 13 L99 22 L86 28" fill="none" stroke="#57b954" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  please: `<svg class="asl-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M55 88 C55 88 20 66 20 42 C20 27 32 20 43 24 C49 26 53 31 55 36 C57 31 61 26 67 24 C78 20 90 27 90 42 C90 66 55 88 55 88 Z" fill="#ff84a8" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M33 36 C31 41 32 47 36 52" fill="none" stroke="#ffd2e1" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="84,22 86,27 91,27.5 87,31 88,36 84,33.2 80,36 81,31 77,27.5 82,27" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,
};

export const aslArt = `<svg class="asl-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#e9f3ff"/>
  <circle cx="41" cy="24" r="12" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.4"/>
  <path d="M29 22 C30 12 52 12 53 22 C49 17 33 17 29 22 Z" fill="#5c3b28" stroke="#2d2142" stroke-width="2"/>
  <circle cx="37" cy="24" r="1.7" fill="#2d2142"/>
  <circle cx="45" cy="24" r="1.7" fill="#2d2142"/>
  <path d="M37 29 Q41 32.5 45 29" fill="none" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
  <path d="M20 68 C21 48 28 40 41 40 C54 40 61 48 62 68 Z" fill="#4db8b0" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
  <g transform="translate(22 46)">
    <path d="M0 10 C3 4 11 2 16 6 L20 10 L15 15 C10 17 3 16 0 10 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
  <g transform="translate(60 46) scale(-1 1)">
    <path d="M0 10 C3 4 11 2 16 6 L20 10 L15 15 C10 17 3 16 0 10 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
  <path d="M35 45 L40 49 L35 53" fill="none" stroke="#7f49c9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M47 45 L42 49 L47 53" fill="none" stroke="#7f49c9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="64" cy="18" r="6.5" fill="#d99a5b" stroke="#2d2142" stroke-width="2"/>
  <circle cx="62" cy="17" r="1.3" fill="#4f2f21"/>
  <circle cx="66" cy="19.5" r="1.3" fill="#4f2f21"/>
</svg>`;

export const aslSnackArt = `<svg class="asl-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#fff2df"/>
  <rect x="8" y="56" width="66" height="16" rx="7" fill="#e5b37c" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="29" cy="46" r="15" fill="#d99a5b" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="24" cy="42" r="2.3" fill="#4f2f21"/>
  <circle cx="33" cy="41" r="2.2" fill="#4f2f21"/>
  <circle cx="29" cy="50" r="2.4" fill="#4f2f21"/>
  <path d="M49 26 H68 L70 33 V60 H47 V33 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="48" y="40" width="21" height="12" fill="#63b5f6" stroke="#2d2142" stroke-width="1.8"/>
  <path d="M49 26 L53 20 H64 L68 26 Z" fill="#82c8f7" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`;

export const aslPracticeArt = `<svg class="asl-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#f1e8fc"/>
  <path d="M32 62 V38 C32 34 37 34 37 38 V44 V26 C37 22 42 22 42 26 V42 V24 C42 20 47 20 47 24 V42 V28 C47 24 52 24 52 28 V48 L56 42 C59 38 64 41 61 46 L52 62 C50 66 45 68 40 68 C34 68 32 65 32 62 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M21 32 Q16 23 23 17" fill="none" stroke="#7f49c9" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M63 30 Q68 21 61 15" fill="none" stroke="#7f49c9" stroke-width="2.6" stroke-linecap="round"/>
  <polygon points="22,56 24,60 28.5,60.5 25,63.5 26,68 22,65.5 18,68 19,63.5 15.5,60.5 20,60" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`;

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f78b32"];
let sfxContext;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctor();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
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
    osc.frequency.setValueAtTime(idx === 0 ? 330 : 450, start);
    osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 520 : 680, start + 0.08);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.18, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.12);
  });
}

function playSipSfx(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [
    [420, 760, 0],
    [540, 920, 0.09],
  ].forEach(([startFreq, endFreq, offset]) => {
    const start = now + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(startFreq, start);
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + 0.09);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.13);
  });
}

function playSparkleChime(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, idx) => {
    const start = now + idx * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.24);
  });
}

function playSnackFanfare(soundEnabled) {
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

function playSignSfx(signId, soundEnabled) {
  const kind = SIGN_CATALOG[signId]?.sfx ?? "chime";
  if (kind === "crunch") playCrunchSfx(soundEnabled);
  else if (kind === "sip") playSipSfx(soundEnabled);
  else playSparkleChime(soundEnabled);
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

function snackRoomBackdropSvg() {
  return `
    <rect width="360" height="220" fill="#fff7e8"/>
    <rect y="158" width="360" height="62" fill="#f2dec0"/>
    <rect x="22" y="18" width="66" height="58" rx="12" fill="#cdeeff" stroke="#2d2142" stroke-width="3"/>
    <circle cx="69" cy="36" r="10" fill="#ffe066"/>
    <line x1="55" y1="18" x2="55" y2="76" stroke="#ffffff" stroke-width="3"/>
    <line x1="22" y1="47" x2="88" y2="47" stroke="#ffffff" stroke-width="3"/>
    <rect x="276" y="24" width="60" height="44" rx="10" fill="#ffffff" stroke="#2d2142" stroke-width="2.8"/>
    <circle cx="298" cy="46" r="10" fill="#ff9f38" stroke="#2d2142" stroke-width="2"/>
    <circle cx="316" cy="48" r="9" fill="#ef6b78" stroke="#2d2142" stroke-width="2"/>
    <path d="M316 39 Q320 33 324 37" fill="none" stroke="#57b954" stroke-width="2.5" stroke-linecap="round"/>`;
}

function signerBaseSvg(mood = "friendly") {
  const eyes = mood === "happy" || mood === "crunch" || mood === "sip" || mood === "wave"
    ? `<path d="M158 58 Q165 49 172 58" fill="none" stroke="#2d2142" stroke-width="3.6" stroke-linecap="round"/>
       <path d="M188 58 Q195 49 202 58" fill="none" stroke="#2d2142" stroke-width="3.6" stroke-linecap="round"/>`
    : mood === "sleepy"
    ? `<path d="M158 58 Q165 64 172 58" fill="none" stroke="#2d2142" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M188 58 Q195 64 202 58" fill="none" stroke="#2d2142" stroke-width="3.4" stroke-linecap="round"/>`
    : `<circle cx="165" cy="57" r="4.5" fill="#2d2142"/>
       <circle cx="195" cy="57" r="4.5" fill="#2d2142"/>
       <circle cx="163.5" cy="55.3" r="1.6" fill="#ffffff"/>
       <circle cx="193.5" cy="55.3" r="1.6" fill="#ffffff"/>`;

  const mouth = mood === "teeth"
    ? `<rect x="167" y="71" width="26" height="10" rx="5" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
       <line x1="175" y1="71" x2="175" y2="81" stroke="#2d2142" stroke-width="1.8"/>
       <line x1="185" y1="71" x2="185" y2="81" stroke="#2d2142" stroke-width="1.8"/>`
    : mood === "crunch"
    ? `<path d="M168 72 Q180 86 192 72 Q180 76 168 72 Z" fill="#6b2b3e" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
       <circle cx="151" cy="72" r="8" fill="#f7a0b0" opacity="0.72"/>
       <circle cx="209" cy="72" r="8" fill="#f7a0b0" opacity="0.72"/>`
    : mood === "sip"
    ? `<ellipse cx="180" cy="76" rx="5.5" ry="6.5" fill="#6b2b3e" stroke="#2d2142" stroke-width="2.6"/>`
    : mood === "happy" || mood === "wave"
    ? `<path d="M167 71 Q180 86 193 71 Z" fill="#6b2b3e" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
       <path d="M173 79 Q180 84 187 79" fill="#f788b2"/>`
    : `<path d="M170 74 Q180 82 190 74" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>`;

  return `
    <g class="asl-person">
      <path d="M118 188 C120 132 136 105 180 105 C224 105 240 132 242 188 Z" fill="#4db8b0" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M162 106 Q180 120 198 106" fill="#fff7e8" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="170" y="88" width="20" height="22" rx="8" fill="#e9b58f" stroke="#2d2142" stroke-width="3"/>
      <circle cx="139" cy="61" r="8.5" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <circle cx="221" cy="61" r="8.5" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <ellipse cx="180" cy="58" rx="40" ry="38" fill="#f5c8a4" stroke="#2d2142" stroke-width="3.6"/>
      <path d="M139 54 C138 22 158 14 180 14 C202 14 222 22 221 54 C214 39 202 35 190 36 C178 37 166 31 157 38 C149 43 144 47 139 54 Z" fill="#5c3b28" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M176 16 Q182 7 190 14" fill="none" stroke="#5c3b28" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="153" cy="68" rx="7" ry="4.2" fill="#f79eb2" opacity="0.72"/>
      <ellipse cx="207" cy="68" rx="7" ry="4.2" fill="#f79eb2" opacity="0.72"/>
      ${eyes}
      <path d="M177 62 C176 66 180 68 183 66 C184 64.5 183.5 62.5 182.5 62" fill="#e9b28a" stroke="#5c3b28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${mouth}
    </g>`;
}

function flatOHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <path d="M-26 6 C-26 -8 -16 -16 -4 -14 L12 -10 C19 -8 22 -3 20 2 C19 6 14 8 8 8 L-4 7 C-1 11 4 13 10 12 C16 11 19 6 19 3 C21 8 17 15 9 17 L-10 17 C-20 17 -26 12 -26 6 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-6 -12 L12 -7 M-4 -4 L14 -2 M-4 3 L12 4" stroke="#d59970" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="18" cy="1" r="3" fill="#ffe1c4" stroke="#2d2142" stroke-width="2"/>
    </g>`;
}

function openFiveHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <path d="M-16 24 C-20 16 -21 4 -20 -6 C-20 -11 -14 -12 -13 -6 L-12 2 L-11 -16 C-11 -21 -4 -21 -4 -16 L-4 0 L-1 -20 C0 -25 7 -25 7 -19 L6 0 L10 -15 C11 -20 18 -19 17 -13 L13 4 L20 -2 C24 -6 29 -2 25 4 L14 20 C11 26 5 29 -2 29 C-10 29 -14 27 -16 24 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-9 14 Q0 10 8 14" fill="none" stroke="#d59970" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
}

function fistHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <rect x="-17" y="-14" width="34" height="30" rx="12" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <line x1="-8" y1="-13" x2="-8" y2="2" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="0" y1="-13" x2="0" y2="3" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="8" y1="-13" x2="8" y2="2" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-15 3 C-6 0 6 0 13 4 C15 9 11 14 4 13 L-11 12 C-16 11 -17 6 -15 3 Z" fill="#eec09b" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
}

function wHandSvg() {
  return `
    <g>
      <path d="M-14 20 L-16 -14 C-16 -19 -9 -20 -8 -14 L-6 2 L-4 -18 C-3 -23 4 -23 4 -18 L4 2 L8 -15 C9 -20 16 -19 15 -14 L12 6 C14 14 10 23 -1 24 C-10 25 -14 23 -14 20 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M6 8 C13 6 18 11 16 18 C13 22 6 22 2 18 Z" fill="#e9b58f" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-12 10 C-4 8 4 10 9 15 C6 20 -4 20 -11 16 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
}

function jPinkyHandSvg() {
  return `
    <g>
      <rect x="-15" y="-4" width="30" height="24" rx="10" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <path d="M8 -2 L10 -22 C10 -27 17 -27 17 -21 L15 2" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="-6" y1="-3" x2="-6" y2="8" stroke="#2d2142" stroke-width="2.2"/>
      <line x1="1" y1="-3" x2="1" y2="8" stroke="#2d2142" stroke-width="2.2"/>
      <path d="M-14 8 C-5 5 4 6 10 10 C11 15 6 18 -2 17 L-11 16 Z" fill="#eec09b" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
}

function cCupHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <path d="M10 -19 C-2 -22 -14 -16 -18 -5 C-22 6 -16 18 -4 21 L12 22 C18 22 20 15 14 13 L2 11 C-4 9 -6 4 -5 -2 C-4 -8 1 -11 10 -10 C16 -9 18 -17 10 -19 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-2 -19 L11 -16 M-6 -14 L8 -12" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
      <path d="M-11 -4 C-11 2 -9 8 -4 11" fill="none" stroke="#d59970" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M4 13 C9 13 13 14 15 17" fill="none" stroke="#d59970" stroke-width="2" stroke-linecap="round"/>
    </g>`;
}

function cuppedBowlHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <path d="M-24 -12 C-26 2 -18 16 -2 21 L14 22 C19 22 20 16 15 14 L3 12 C-7 10 -13 1 -13 -10 C-13 -16 -23 -17 -24 -12 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-19 -14 C-19 -19 -12 -19 -11 -13 L-11 -2" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-14 -12 C-14 -17 -7 -17 -7 -11 L-7 1" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-16 6 C-12 12 -4 16 8 17" fill="none" stroke="#d59970" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
}

function flatPalmUpSvg() {
  return `
    <g>
      <path d="M-36 0 C-36 -7 -24 -10 -6 -10 L26 -9 C33 -9 37 -5 36 0 C35 6 25 9 10 9 L-20 9 C-31 9 -36 5 -36 0 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M2 -8 L26 -6 M4 -1 L28 0 M2 5 L22 5" stroke="#d59970" stroke-width="2" stroke-linecap="round"/>
    </g>`;
}

function clawCookieHandSvg() {
  return `
    <g>
      <path d="M-20 -6 C-18 -18 -8 -22 2 -22 C12 -22 21 -16 22 -6 C23 2 20 10 15 11 C11 11 10 4 9 -2 C7 4 6 13 2 13 C-2 13 -3 4 -4 -2 C-6 4 -7 12 -11 12 C-15 12 -16 4 -16 -2 C-18 3 -21 8 -24 5 C-26 2 -23 -3 -20 -6 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    </g>`;
}

function flatBHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <path d="M-15 20 L-16 -16 C-16 -21 -9 -22 -8 -16 L-7 -18 C-6 -23 1 -23 1 -17 L2 -16 C3 -21 9 -21 9 -15 L10 -12 C11 -16 17 -15 16 -10 L15 10 C15 19 9 25 -1 25 C-10 25 -15 23 -15 20 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-15 8 C-7 5 1 6 6 10 C7 14 2 18 -6 17 L-14 15 Z" fill="#eec09b" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
}

function indexBrushHandSvg() {
  return `
    <g>
      <rect x="-10" y="-11" width="26" height="24" rx="10" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <path d="M-8 -8 L-28 -8 C-33 -8 -33 -1 -28 -1 L-8 -1" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-4 3 H12 M-4 9 H10" stroke="#d59970" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
}

function hScoopHandSvg() {
  return `
    <g>
      <rect x="-8" y="-10" width="24" height="24" rx="10" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <path d="M-6 -8 L-28 -8 C-33 -8 -33 -2 -28 -2 L-6 -2" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-6 -1 L-27 -1 C-32 -1 -32 5 -27 5 L-6 5" fill="#f5c8a4" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
}

function pinchHandSvg() {
  return `
    <g>
      <path d="M-12 -14 C-4 -14 2 -10 8 -5 L18 -4 C23 -4 23 3 17 4 L8 4 L17 9 C22 12 19 18 13 16 L2 11 C-6 13 -14 10 -16 3 C-18 -5 -16 -14 -12 -14 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="15" cy="1" r="2.5" fill="#ffe1c4" stroke="#2d2142" stroke-width="1.8"/>
    </g>`;
}

function thumbUpFistSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <rect x="-15" y="-10" width="30" height="26" rx="10" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <path d="M-10 -9 L-12 -22 C-12 -27 -5 -27 -4 -21 L-2 -9" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="-2" y1="-9" x2="-2" y2="6" stroke="#2d2142" stroke-width="2.2"/>
      <line x1="6" y1="-9" x2="6" y2="6" stroke="#2d2142" stroke-width="2.2"/>
    </g>`;
}

function pointDownHandSvg(mirror = false) {
  return `
    <g transform="${mirror ? "scale(-1 1)" : ""}">
      <rect x="-13" y="-14" width="26" height="22" rx="9" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
      <path d="M-9 6 L-9 26 C-9 31 -2 31 -2 26 L-2 6" fill="#f5c8a4" stroke="#2d2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="2" y1="-12" x2="2" y2="2" stroke="#2d2142" stroke-width="2.2"/>
    </g>`;
}

function signerLowerBodySvg() {
  return `
    <g class="asl-lower-body">
      <path d="M126 176 H234 L228 242 H188 L180 206 L172 242 H132 Z" fill="#4f7cc4" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="126" y1="184" x2="234" y2="184" stroke="#365c99" stroke-width="3"/>
    </g>`;
}

function signHandsLayerSvg(signId) {
  if (signId === "more") {
    return `
      <g class="asl-sign-layer asl-sign-more">
        <path class="asl-arrow" d="M150 118 H168 M163 113 L169 118 L163 123" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M210 118 H192 M197 113 L191 118 L197 123" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(136 144)"><g class="asl-more-left">${flatOHandSvg(false)}</g></g>
        <g transform="translate(224 144)"><g class="asl-more-right">${flatOHandSvg(true)}</g></g>
        <g transform="translate(180 144)">
          <g class="asl-tap-burst">
            <line x1="0" y1="-18" x2="0" y2="-26" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="-10" y1="-14" x2="-16" y2="-20" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="10" y1="-14" x2="16" y2="-20" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "milk") {
    return `
      <g class="asl-sign-layer asl-sign-milk">
        <path class="asl-arrow" d="M152 126 Q142 140 152 154" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path class="asl-arrow" d="M208 126 Q218 140 208 154" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
        <g transform="translate(180 142)"><g class="asl-milk-open">${openFiveHandSvg(false)}</g></g>
        <g transform="translate(180 148)"><g class="asl-milk-fist">${fistHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "water") {
    return `
      <g class="asl-sign-layer asl-sign-water">
        <path class="asl-arrow" d="M234 98 H216 M221 93 L215 98 L221 103" fill="none" stroke="#3c9be0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(216 106)"><g class="asl-water-hand">${wHandSvg()}</g></g>
        <g transform="translate(182 94)">
          <g class="asl-tap-burst">
            <line x1="-8" y1="0" x2="-15" y2="-4" stroke="#3c9be0" stroke-width="3" stroke-linecap="round"/>
            <line x1="-8" y1="7" x2="-16" y2="9" stroke="#3c9be0" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "juice") {
    return `
      <g class="asl-sign-layer asl-sign-juice">
        <path class="asl-arrow asl-j-path" d="M214 84 V120 C214 134 196 136 192 122" fill="none" stroke="#ef7b2c" stroke-width="3.4" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path class="asl-arrow" d="M188 126 L192 119 L198 124" fill="none" stroke="#ef7b2c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(218 92)"><g class="asl-juice-hand">${jPinkyHandSvg()}</g></g>
      </g>`;
  }

  if (signId === "cracker") {
    return `
      <g class="asl-sign-layer asl-sign-cracker">
        <path d="M114 136 H178 C184 136 188 132 188 126 V112 H204 V128 C204 144 192 156 176 156 H114 Z" fill="#f5c8a4" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="196" cy="112" r="10" fill="#f5c8a4" stroke="#2d2142" stroke-width="3"/>
        <path class="asl-arrow" d="M218 176 V158 M213 163 L218 157 L223 163" fill="none" stroke="#e07a22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(184 182)"><g class="asl-cracker-fist">${fistHandSvg(false)}</g></g>
        <g transform="translate(184 157)">
          <g class="asl-tap-burst">
            <line x1="-14" y1="2" x2="-21" y2="5" stroke="#e07a22" stroke-width="3" stroke-linecap="round"/>
            <line x1="14" y1="2" x2="21" y2="5" stroke="#e07a22" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "cookie") {
    return `
      <g class="asl-sign-layer asl-sign-cookie">
        <g transform="translate(178 158)">${flatPalmUpSvg()}</g>
        <path class="asl-arrow" d="M150 116 Q180 102 210 116" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path class="asl-arrow" d="M155 111 L148 117 L157 119 M205 111 L212 117 L203 119" fill="none" stroke="#7f49c9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(180 136)"><g class="asl-cookie-claw">${clawCookieHandSvg()}</g></g>
      </g>`;
  }

  if (signId === "eat") {
    return `
      <g class="asl-sign-layer asl-sign-eat">
        <path class="asl-arrow" d="M226 106 L208 94 M209 101 L207 93 L215 93" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(216 110)"><g class="asl-eat-hand"><g transform="rotate(-28)">${flatOHandSvg(true)}</g></g></g>
        <g transform="translate(186 84)">
          <g class="asl-tap-burst">
            <line x1="6" y1="-8" x2="12" y2="-13" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="10" y1="2" x2="18" y2="2" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "drink") {
    return `
      <g class="asl-sign-layer asl-sign-drink">
        <path class="asl-arrow" d="M228 116 Q232 92 212 82" fill="none" stroke="#3c9be0" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path class="asl-arrow" d="M216 88 L210 81 L219 80" fill="none" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(214 114)"><g class="asl-drink-hand">${cCupHandSvg(true)}</g></g>
      </g>`;
  }

  if (signId === "alldone") {
    return `
      <g class="asl-sign-layer asl-sign-alldone">
        <path class="asl-arrow" d="M126 110 Q114 98 106 110" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round"/>
        <path class="asl-arrow" d="M111 108 L105 112 L106 104" fill="none" stroke="#7f49c9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M234 110 Q246 98 254 110" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round"/>
        <path class="asl-arrow" d="M249 108 L255 112 L254 104" fill="none" stroke="#7f49c9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(128 136)"><g class="asl-done-left">${openFiveHandSvg(true)}</g></g>
        <g transform="translate(232 136)"><g class="asl-done-right">${openFiveHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "please") {
    return `
      <g class="asl-sign-layer asl-sign-please">
        <circle class="asl-arrow" cx="180" cy="146" r="24" fill="none" stroke="#ef6b9e" stroke-width="3" stroke-dasharray="6 5"/>
        <path class="asl-arrow" d="M198 128 L204 134 L196 136" fill="none" stroke="#ef6b9e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(180 146)"><g class="asl-please-hand"><g transform="rotate(90)">${flatBHandSvg(false)}</g></g></g>
      </g>`;
  }

  if (signId === "soap") {
    return `
      <g class="asl-sign-layer asl-sign-soap">
        <g transform="translate(178 158)">${flatPalmUpSvg()}</g>
        <path class="asl-arrow" d="M152 126 H208 M202 121 L209 126 L202 131 M158 121 L151 126 L158 131" fill="none" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(180 142)"><g class="asl-soap-hand"><g transform="rotate(90)">${flatBHandSvg(false)}</g></g></g>
      </g>`;
  }

  if (signId === "towel") {
    return `
      <g class="asl-sign-layer asl-sign-towel">
        <path class="asl-arrow" d="M116 98 H144 M216 98 H244" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>
        <g class="asl-towel-hands">
          <g transform="translate(130 124)">${fistHandSvg(true)}</g>
          <g transform="translate(230 124)">${fistHandSvg(false)}</g>
        </g>
      </g>`;
  }

  if (signId === "bowl") {
    return `
      <g class="asl-sign-layer asl-sign-bowl">
        <path class="asl-arrow" d="M174 166 Q142 164 134 134 M130 140 L134 132 L140 138" fill="none" stroke="#3c9be0" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M186 166 Q218 164 226 134 M230 140 L226 132 L220 138" fill="none" stroke="#3c9be0" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(158 148)"><g class="asl-bowl-left">${cuppedBowlHandSvg(false)}</g></g>
        <g transform="translate(202 148)"><g class="asl-bowl-right">${cuppedBowlHandSvg(true)}</g></g>
      </g>`;
  }

  if (signId === "spoon") {
    return `
      <g class="asl-sign-layer asl-sign-spoon">
        <g transform="translate(166 156)">${flatPalmUpSvg()}</g>
        <path class="asl-arrow" d="M196 146 Q216 120 198 94" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path class="asl-arrow" d="M195 101 L197 93 L204 97" fill="none" stroke="#7f49c9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(196 134)"><g class="asl-spoon-hand"><g transform="rotate(-20)">${hScoopHandSvg()}</g></g></g>
      </g>`;
  }

  if (signId === "toothbrush") {
    return `
      <g class="asl-sign-layer asl-sign-toothbrush">
        <path class="asl-arrow" d="M158 98 H202 M164 94 L157 98 L164 102 M196 94 L203 98 L196 102" fill="none" stroke="#4cc3b5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(204 82)"><g class="asl-brush-hand">${indexBrushHandSvg()}</g></g>
      </g>`;
  }

  if (signId === "book") {
    return `
      <g class="asl-sign-layer asl-sign-book">
        <path class="asl-arrow" d="M168 118 Q144 114 134 128" fill="none" stroke="#ef6b78" stroke-width="3" stroke-linecap="round"/>
        <path class="asl-arrow" d="M192 118 Q216 114 226 128" fill="none" stroke="#ef6b78" stroke-width="3" stroke-linecap="round"/>
        <g transform="translate(174 148)"><g class="asl-book-left">${flatBHandSvg(true)}</g></g>
        <g transform="translate(186 148)"><g class="asl-book-right">${flatBHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "blanket") {
    return `
      <g class="asl-sign-layer asl-sign-blanket">
        <path class="asl-arrow" d="M136 154 V120 M131 126 L136 119 L141 126" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M224 154 V120 M219 126 L224 119 L229 126" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="asl-blanket-hands">
          <g transform="translate(148 148)">${fistHandSvg(true)}</g>
          <g transform="translate(212 148)">${fistHandSvg(false)}</g>
        </g>
      </g>`;
  }

  if (signId === "sleep") {
    return `
      <g class="asl-sign-layer asl-sign-sleep">
        <path class="asl-arrow" d="M224 54 V102 M219 96 L224 103 L229 96" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(204 72)"><g class="asl-sleep-hand">${openFiveHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "hat") {
    return `
      <g class="asl-sign-layer asl-sign-hat">
        <path class="asl-arrow" d="M224 20 V38 M219 33 L224 39 L229 33" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(184 22)"><g class="asl-hat-hand">${flatPalmUpSvg()}</g></g>
        <g transform="translate(180 18)">
          <g class="asl-tap-burst">
            <line x1="-22" y1="-2" x2="-29" y2="-6" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="22" y1="-2" x2="29" y2="-6" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "shirt") {
    return `
      <g class="asl-sign-layer asl-sign-shirt">
        <path class="asl-arrow" d="M214 140 H236 M230 135 L237 140 L230 145" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(194 142)"><g class="asl-shirt-hand">${pinchHandSvg()}</g></g>
      </g>`;
  }

  if (signId === "coat") {
    return `
      <g class="asl-sign-layer asl-sign-coat">
        <path class="asl-arrow" d="M126 116 Q134 142 158 156 M150 156 L159 156 L155 148" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M234 116 Q226 142 202 156 M210 156 L201 156 L205 148" fill="none" stroke="#7f49c9" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(138 134)"><g class="asl-coat-left">${thumbUpFistSvg(true)}</g></g>
        <g transform="translate(222 134)"><g class="asl-coat-right">${thumbUpFistSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "dress") {
    return `
      <g class="asl-sign-layer asl-sign-dress">
        <path class="asl-arrow" d="M150 120 Q138 144 128 164 M126 156 L128 165 L136 161" fill="none" stroke="#ef6b9e" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M210 120 Q222 144 232 164 M234 156 L232 165 L224 161" fill="none" stroke="#ef6b9e" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(152 138)"><g class="asl-dress-left">${openFiveHandSvg(true)}</g></g>
        <g transform="translate(208 138)"><g class="asl-dress-right">${openFiveHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "shoes") {
    return `
      <g class="asl-sign-layer asl-sign-shoes">
        <path class="asl-arrow" d="M148 118 H168 M163 113 L169 118 L163 123" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M212 118 H192 M197 113 L191 118 L197 123" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(144 148)"><g class="asl-shoes-left">${fistHandSvg(true)}</g></g>
        <g transform="translate(216 148)"><g class="asl-shoes-right">${fistHandSvg(false)}</g></g>
        <g transform="translate(180 146)">
          <g class="asl-tap-burst">
            <line x1="0" y1="-16" x2="0" y2="-24" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="-10" y1="-12" x2="-16" y2="-18" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
            <line x1="10" y1="-12" x2="16" y2="-18" stroke="#ff9436" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "socks") {
    return `
      <g class="asl-sign-layer asl-sign-socks">
        <path class="asl-arrow" d="M138 130 V164 M133 158 L138 165 L143 158" fill="none" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M222 164 V130 M217 136 L222 129 L227 136" fill="none" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(166 144)"><g class="asl-socks-left">${pointDownHandSvg(true)}</g></g>
        <g transform="translate(194 144)"><g class="asl-socks-right">${pointDownHandSvg(false)}</g></g>
      </g>`;
  }

  if (signId === "pants") {
    return `
      <g class="asl-sign-layer asl-sign-pants">
        <path class="asl-arrow" d="M114 222 V176 M109 182 L114 175 L119 182" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="asl-arrow" d="M246 222 V176 M241 182 L246 175 L251 182" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="asl-pants-hands">
          <g transform="translate(136 206)">${flatBHandSvg(true)}</g>
          <g transform="translate(224 206)">${flatBHandSvg(false)}</g>
        </g>
      </g>`;
  }

  if (signId === "head") {
    return `
      <g class="asl-sign-layer asl-sign-head">
        <path class="asl-arrow" d="M244 46 Q254 64 242 82 M242 74 L241 83 L249 79" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(228 54)"><g class="asl-head-hand"><g transform="rotate(-18)">${flatOHandSvg(true)}</g></g></g>
      </g>`;
  }

  if (signId === "eyes") {
    return `
      <g class="asl-sign-layer asl-sign-eyes">
        <path class="asl-arrow" d="M254 58 H236 M242 53 L235 58 L242 63" fill="none" stroke="#3c9be0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(248 63)"><g class="asl-point-tap">${indexBrushHandSvg()}</g></g>
        <g transform="translate(202 57)">
          <g class="asl-tap-burst">
            <line x1="0" y1="-9" x2="2" y2="-15" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="6" y1="6" x2="11" y2="10" stroke="#3c9be0" stroke-width="2.8" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "ears") {
    return `
      <g class="asl-sign-layer asl-sign-ears">
        <path class="asl-arrow" d="M254 66 H238 M244 61 L237 66 L244 71" fill="none" stroke="#ef6b9e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(240 68)"><g class="asl-ear-tug"><g transform="rotate(160)">${pinchHandSvg()}</g></g></g>
      </g>`;
  }

  if (signId === "nose") {
    return `
      <g class="asl-sign-layer asl-sign-nose">
        <path class="asl-arrow" d="M252 66 H234 M240 61 L233 66 L240 71" fill="none" stroke="#ff9436" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(231 70)"><g class="asl-point-tap">${indexBrushHandSvg()}</g></g>
        <g transform="translate(184 65)">
          <g class="asl-tap-burst">
            <line x1="0" y1="-9" x2="2" y2="-15" stroke="#ff9436" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="2" y1="9" x2="6" y2="14" stroke="#ff9436" stroke-width="2.8" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "mouth") {
    return `
      <g class="asl-sign-layer asl-sign-mouth">
        <path class="asl-arrow" d="M252 78 H234 M240 73 L233 78 L240 83" fill="none" stroke="#ef6b78" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(240 81)"><g class="asl-point-tap">${indexBrushHandSvg()}</g></g>
        <g transform="translate(193 76)">
          <g class="asl-tap-burst">
            <line x1="2" y1="-8" x2="6" y2="-13" stroke="#ef6b78" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="2" y1="8" x2="6" y2="13" stroke="#ef6b78" stroke-width="2.8" stroke-linecap="round"/>
          </g>
        </g>
      </g>`;
  }

  if (signId === "hands") {
    return `
      <g class="asl-sign-layer asl-sign-hands">
        <g transform="translate(174 156)">${flatPalmUpSvg()}</g>
        <path class="asl-arrow" d="M150 124 H210 M204 119 L211 124 L204 129 M156 119 L149 124 L156 129" fill="none" stroke="#7f49c9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(182 142)"><g class="asl-hands-brush"><g transform="rotate(90)">${flatBHandSvg(false)}</g></g></g>
      </g>`;
  }

  if (signId === "tummy") {
    return `
      <g class="asl-sign-layer asl-sign-tummy">
        <path class="asl-arrow" d="M226 178 H208 M214 173 L207 178 L214 183" fill="none" stroke="#7f49c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(182 178)"><g class="asl-tummy-pat"><g transform="rotate(90)">${flatBHandSvg(false)}</g></g></g>
      </g>`;
  }

  if (signId === "feet") {
    return `
      <g class="asl-sign-layer asl-sign-feet">
        <path class="asl-arrow" d="M214 134 V172 M209 166 L214 173 L219 166" fill="none" stroke="#3c9be0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(184 142)"><g class="asl-feet-point">${pointDownHandSvg(false)}</g></g>
      </g>`;
  }

  return "";
}

function snackTableItemsSvg(tableState, { clearable = false, clearing = false } = {}) {
  const plate = `<ellipse cx="148" cy="196" rx="44" ry="12" fill="#ffffff" stroke="#2d2142" stroke-width="3"/>
    <ellipse cx="148" cy="196" rx="30" ry="7" fill="#fff4d6"/>`;
  const cookie = (cx, cy) => `
    <g class="asl-table-pop">
      <circle cx="${cx}" cy="${cy}" r="14" fill="#d99a5b" stroke="#2d2142" stroke-width="2.6"/>
      <circle cx="${cx - 5}" cy="${cy - 4}" r="2.2" fill="#4f2f21"/>
      <circle cx="${cx + 5}" cy="${cy - 3}" r="2.2" fill="#4f2f21"/>
      <circle cx="${cx}" cy="${cy + 4}" r="2.3" fill="#4f2f21"/>
    </g>`;
  const cracker = (x, y) => `
    <g class="asl-table-pop">
      <rect x="${x}" y="${y}" width="26" height="22" rx="5" fill="#f5c66b" stroke="#2d2142" stroke-width="2.6"/>
      <circle cx="${x + 8}" cy="${y + 7}" r="1.6" fill="#b97b2c"/>
      <circle cx="${x + 18}" cy="${y + 7}" r="1.6" fill="#b97b2c"/>
      <circle cx="${x + 8}" cy="${y + 15}" r="1.6" fill="#b97b2c"/>
      <circle cx="${x + 18}" cy="${y + 15}" r="1.6" fill="#b97b2c"/>
    </g>`;
  const milk = `
    <g class="asl-table-pop">
      <path d="M214 156 H244 L240 198 C239 201 235 203 229 203 C223 203 219 201 218 198 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="229" cy="156" rx="15" ry="4.5" fill="#eef7ff" stroke="#2d2142" stroke-width="2.4"/>
      <rect x="216" y="170" width="26" height="14" fill="#63b5f6" opacity="0.85"/>
    </g>`;
  const water = `
    <g class="asl-table-pop">
      <path d="M214 156 H244 L240 198 C239 201 235 203 229 203 C223 203 219 201 218 198 Z" fill="#dff5ff" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M216 170 Q229 166 242 170 L239 197 C238 200 234 201 229 201 C224 201 220 200 219 197 Z" fill="#5cc3f7"/>
      <ellipse cx="229" cy="156" rx="15" ry="4.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
    </g>`;
  const juice = `
    <g class="asl-table-pop">
      <path d="M234 156 L239 142 L248 140" fill="none" stroke="#ef6b78" stroke-width="4" stroke-linecap="round"/>
      <rect x="214" y="156" width="30" height="44" rx="6" fill="#ff9f38" stroke="#2d2142" stroke-width="2.8"/>
      <circle cx="229" cy="180" r="8" fill="#ffd94a" stroke="#2d2142" stroke-width="2"/>
    </g>`;
  const sippy = `
    <g class="asl-table-pop">
      <path d="M214 162 H244 L240 198 C239 201 235 203 229 203 C223 203 219 201 218 198 Z" fill="#7bdcb5" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M211 162 C211 154 220 152 229 152 C238 152 247 154 247 162 Z" fill="#63c5f7" stroke="#2d2142" stroke-width="2.6"/>
    </g>`;
  const emptyCup = `
    <g>
      <path d="M214 160 H244 L240 198 C239 201 235 203 229 203 C223 203 219 201 218 198 Z" fill="#eef4fa" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round" opacity="0.88"/>
      <ellipse cx="229" cy="160" rx="15" ry="4.2" fill="#ffffff" stroke="#2d2142" stroke-width="2.2"/>
    </g>`;
  const crumbs = `
    <circle cx="138" cy="195" r="3" fill="#c78846"/>
    <circle cx="152" cy="197" r="2.5" fill="#c78846"/>
    <circle cx="160" cy="194" r="2.2" fill="#4f2f21"/>`;

  let items = "";
  if (tableState === "emptyPlate") items = plate;
  else if (tableState === "oneCookie") items = plate + cookie(148, 188);
  else if (tableState === "crumbs") items = plate + crumbs;
  else if (tableState === "moreCookies") items = plate + cookie(136, 189) + cookie(160, 187);
  else if (tableState === "cookiesAndMilk") items = plate + cookie(136, 189) + cookie(160, 187) + milk;
  else if (tableState === "oneCracker") items = plate + cracker(135, 178);
  else if (tableState === "crackerAndWater") items = plate + cracker(135, 178) + water;
  else if (tableState === "crumbsAndCup") items = plate + crumbs + emptyCup;
  else if (tableState === "crackerAndJuice") items = plate + cracker(135, 178) + juice;
  else if (tableState === "cookieAndDrink") items = plate + cookie(148, 188) + sippy;
  else if (tableState === "milkCup") items = milk;
  else if (tableState === "emptyCup") items = emptyCup;
  else if (tableState === "moreMilk") items = milk + `<polygon class="asl-table-pop" points="256,154 258.5,160 265,160.5 260,164.8 261.5,171 256,167.6 250.5,171 252,164.8 247,160.5 253.5,160" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8"/>`;
  else if (tableState === "juiceCup") items = plate + juice;
  else if (tableState === "moreCrackers") items = plate + cracker(126, 179) + cracker(148, 176) + juice;
  else if (tableState === "allDoneSparkle") {
    items = `
      <g class="asl-table-pop">
        <polygon points="122,188 125,195 132,196 126,201 128,208 122,204 116,208 118,201 112,196 119,195" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="180,180 183,188 191,189 185,194 187,202 180,198 173,202 175,194 169,189 177,188" fill="#57b954" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="238,188 241,195 248,196 242,201 244,208 238,204 232,208 234,201 228,196 235,195" fill="#ff84a8" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }

  const itemsGroupClass = clearing
    ? "asl-table-items is-clearing"
    : clearable
    ? "asl-table-items is-clearable"
    : "asl-table-items";

  return `
    <rect x="24" y="176" width="312" height="44" rx="16" fill="#e5b37c" stroke="#2d2142" stroke-width="3.5"/>
    <line x1="42" y1="186" x2="318" y2="186" stroke="#f5cfa3" stroke-width="4" stroke-linecap="round"/>
    <g class="${itemsGroupClass}">${items}</g>`;
}

function reactionFxSvg(reaction) {
  if (reaction === "crunch" || reaction === "happy") {
    return `
      <g class="asl-table-pop">
        <polygon points="104,68 107,75 114,76 108,81 110,88 104,84 98,88 100,81 94,76 101,75" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8"/>
        <polygon points="256,64 259,71 266,72 260,77 262,84 256,80 250,84 252,77 246,72 253,71" fill="#ff84a8" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (reaction === "sip") {
    return `
      <g class="asl-table-pop">
        <circle cx="106" cy="76" r="7" fill="#7cd2ff" stroke="#2d2142" stroke-width="2.2"/>
        <circle cx="254" cy="70" r="6" fill="#7cd2ff" stroke="#2d2142" stroke-width="2.2"/>
        <polygon points="252,96 254.5,102 261,102.5 256,106.8 257.5,113 252,109.6 246.5,113 248,106.8 243,102.5 249.5,102" fill="#ffd94a" stroke="#2d2142" stroke-width="1.8"/>
      </g>`;
  }
  if (reaction === "wave") {
    return `
      <g class="asl-table-pop">
        <g transform="translate(114 96)"><g class="asl-done-left">${openFiveHandSvg(true)}</g></g>
        <g transform="translate(246 96)"><g class="asl-done-right">${openFiveHandSvg(false)}</g></g>
      </g>`;
  }
  return "";
}

export function aslStageSvg({
  signId,
  mood = "friendly",
  tableState = null,
  reaction = null,
  compact = false,
  clearable = false,
  clearing = false,
}) {
  const effectiveMood = signId === "toothbrush" && !reaction
    ? "teeth"
    : signId === "sleep" && !reaction
    ? "sleepy"
    : reaction ?? mood;
  const showLowerBody = signId === "pants" || signId === "tummy";
  const viewBox = compact
    ? (showLowerBody ? "68 8 224 234" : "78 8 204 178")
    : "0 0 360 220";
  const backdrop = compact
    ? `<rect x="${showLowerBody ? 68 : 78}" y="8" width="${showLowerBody ? 224 : 204}" height="${showLowerBody ? 234 : 178}" fill="#eef6ff"/>`
    : snackRoomBackdropSvg();
  const handsLayer = reaction ? reactionFxSvg(reaction) : signHandsLayerSvg(signId);
  const tableLayer = compact || !tableState ? "" : snackTableItemsSvg(tableState, { clearable, clearing });

  return `<svg class="asl-scene-svg${compact ? " asl-scene-compact" : ""}" viewBox="${viewBox}" aria-hidden="true">
    ${backdrop}
    ${showLowerBody ? signerLowerBodySvg() : ""}
    ${signerBaseSvg(effectiveMood)}
    ${handsLayer}
    ${tableLayer}
  </svg>`;
}

export function renderAslInset(signId, { label } = {}) {
  const entry = SIGN_CATALOG[signId];
  if (!entry) return "";
  const shownLabel = label ?? entry.label;
  return `
    <button type="button" class="asl-inset" data-sign="${signId}" aria-label="ASL sign for ${shownLabel}: ${entry.tip}">
      <span class="asl-inset-art">${aslStageSvg({ signId, compact: true })}</span>
      <span class="asl-inset-label"><span class="asl-inset-tag">ASL</span> ${shownLabel}</span>
    </button>`;
}

function waitForAudioAndRun(audio, schedule, callback, reducedMotion) {
  if (audio) {
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      schedule(callback, reducedMotion ? 180 : 280);
    };
    audio.addEventListener("ended", done, { once: true });
    audio.addEventListener("error", done, { once: true });
    schedule(done, 2500);
    return;
  }
  schedule(callback, reducedMotion ? 700 : 1100);
}

function attachTapOrSwipe(button, scene, onServe) {
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let swiping = false;
  let suppressClick = false;

  const resetTransform = () => {
    button.style.transform = "";
    delete button.dataset.dragging;
    delete scene.dataset.dropReady;
  };

  button.addEventListener("pointerdown", (event) => {
    if (button.disabled) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    swiping = false;
    suppressClick = false;
    button.setPointerCapture?.(event.pointerId);
  });

  button.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointerId || button.disabled) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!swiping && dy < -10 && Math.abs(dy) > Math.abs(dx) * 0.7) {
      swiping = true;
      button.dataset.dragging = "true";
    }
    if (!swiping) return;
    const liftY = Math.max(-130, Math.min(10, dy));
    const driftX = Math.max(-36, Math.min(36, dx * 0.4));
    button.style.transform = `translate3d(${driftX}px, ${liftY}px, 0) scale(1.06)`;
    if (liftY <= -38) {
      scene.dataset.dropReady = "true";
    } else {
      delete scene.dataset.dropReady;
    }
  });

  button.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointerId) return;
    const dy = event.clientY - startY;
    const wasSwiping = swiping;
    pointerId = null;
    swiping = false;
    resetTransform();
    if (wasSwiping) {
      suppressClick = true;
      if (dy <= -38) onServe();
    }
  });

  button.addEventListener("pointercancel", () => {
    pointerId = null;
    swiping = false;
    resetTransform();
  });

  button.addEventListener("click", () => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (!button.disabled) onServe();
  });
}

function attachTapOrSwipeAway(button, onClear) {
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let swiping = false;
  let suppressClick = false;

  const resetTransform = () => {
    button.style.transform = "";
    delete button.dataset.dragging;
  };

  button.addEventListener("pointerdown", (event) => {
    if (button.disabled) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    swiping = false;
    suppressClick = false;
    button.setPointerCapture?.(event.pointerId);
  });

  button.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointerId || button.disabled) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    const dist = Math.hypot(dx, dy);
    if (!swiping && dist > 12) {
      swiping = true;
      button.dataset.dragging = "true";
    }
    if (!swiping) return;
    const shiftX = Math.max(-130, Math.min(130, dx));
    const shiftY = Math.max(-36, Math.min(80, dy * 0.6));
    button.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) scale(0.98)`;
  });

  button.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    const wasSwiping = swiping;
    pointerId = null;
    swiping = false;
    resetTransform();
    if (wasSwiping) {
      suppressClick = true;
      if (Math.hypot(dx, dy) >= 42) onClear();
    }
  });

  button.addEventListener("pointercancel", () => {
    pointerId = null;
    swiping = false;
    resetTransform();
  });

  button.addEventListener("click", () => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (!button.disabled) onClear();
  });
}

function renderSnackRoutineRound(board, {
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
  let stepIndex = 0;
  let lastCorrectSlot = -1;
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

  const firstSign = SIGN_CATALOG[steps[0].signId];

  board.innerHTML = `
    <div class="asl-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="asl-prompt">
      <h2 id="asl-prompt-heading">
        <span class="asl-word-pill">${firstSign.label}</span>
        <span class="asl-prompt-text">${steps[0].promptText}</span>
        <span class="asl-dots" role="img">
          ${'<span class="asl-dot" aria-hidden="true"></span>'.repeat(steps.length)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="asl-scene">
      <div class="asl-confetti" aria-hidden="true"></div>
      <button type="button" class="asl-stage-button" aria-label="Replay sign and voice">
        <div class="asl-stage" aria-live="polite"></div>
        <span class="asl-sign-tip">${firstSign.tip}</span>
      </button>
      <button type="button" class="asl-table-clear-zone" hidden aria-label="Take away plate"></button>
    </div>
    <p class="asl-tray-label" id="asl-tray-label">Tap or swipe up to share</p>
    <div class="asl-tray" role="group" aria-labelledby="asl-tray-label"></div>
    <p class="asl-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const wordPill = board.querySelector(".asl-word-pill");
  const promptText = board.querySelector(".asl-prompt-text");
  const dots = board.querySelector(".asl-dots");
  const repeat = board.querySelector(".repeat-button");
  const scene = board.querySelector(".asl-scene");
  const stageButton = board.querySelector(".asl-stage-button");
  const stage = board.querySelector(".asl-stage");
  const signTip = board.querySelector(".asl-sign-tip");
  const tableClearZone = board.querySelector(".asl-table-clear-zone");
  const trayLabel = board.querySelector(".asl-tray-label");
  const confetti = board.querySelector(".asl-confetti");
  const tray = board.querySelector(".asl-tray");
  const feedback = board.querySelector(".asl-feedback");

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

  function replaySignAndVoice() {
    if (finishing || disposed) return;
    speakCurrentPrompt();
    stage.classList.remove("is-pulsing");
    void stage.offsetWidth;
    stage.classList.add("is-pulsing");
  }

  repeat.addEventListener("click", replaySignAndVoice);
  stageButton.addEventListener("click", replaySignAndVoice);

  function renderStage({ signId, tableState, reaction = null, clearable = false, clearing = false }) {
    stage.innerHTML = aslStageSvg({ signId, tableState, reaction, clearable, clearing });
    stage.classList.toggle("is-cheering", Boolean(reaction));
  }

  function finishStep(step) {
    stepIndex++;
    updateDots(dots, stepIndex, steps.length);
    feedback.textContent = step.feedback;
    const isLast = stepIndex >= steps.length;

    if (isLast) {
      finishing = true;
      updateStars(stars, round + 1, total);
      if (!reducedMotion) burstConfetti(confetti);
      playSnackFanfare(isSoundOn());
      feedback.textContent = routine.doneText;
      schedule(() => {
        const audio = playClip(step.yayClip);
        waitForAudioAndRun(audio, schedule, advanceRound, reducedMotion);
      }, 240);
      return;
    }

    schedule(() => {
      const audio = playClip(step.yayClip);
      waitForAudioAndRun(audio, schedule, () => {
        const next = currentStep();
        const nextSign = SIGN_CATALOG[next.signId];
        wordPill.textContent = nextSign.label;
        promptText.textContent = next.promptText;
        signTip.textContent = nextSign.tip;
        feedback.textContent = "";
        renderStage({
          signId: next.signId,
          tableState: next.tableBefore,
          clearable: next.action === "clear",
        });
        renderTray();
        busy = false;
        speakCurrentPrompt();
      }, reducedMotion);
    }, 200);
  }

  function handleClearTable(button) {
    if (busy || finishing || disposed) return;
    const step = currentStep();
    if (!step || step.action !== "clear") return;

    busy = true;
    tableClearZone.hidden = true;
    if (button) button.dataset.result = "correct";
    for (const choice of tray.children) choice.disabled = true;
    playSparkleChime(isSoundOn());
    renderStage({
      signId: step.signId,
      tableState: step.tableBefore,
      clearing: true,
    });
    schedule(() => {
      renderStage({
        signId: step.signId,
        tableState: step.tableAfter,
        reaction: step.reaction,
      });
      finishStep(step);
    }, reducedMotion ? 120 : 380);
  }

  attachTapOrSwipeAway(tableClearZone, () => handleClearTable(tray.querySelector(".asl-clear-button")));

  function renderTray() {
    const step = currentStep();
    tray.innerHTML = "";
    delete tray.dataset.mode;
    tableClearZone.hidden = true;
    if (!step) return;

    if (step.action === "clear") {
      tray.dataset.mode = "clear";
      trayLabel.textContent = "Tap or swipe to clear the table";
      tableClearZone.hidden = false;
      tableClearZone.setAttribute("aria-label", step.clearLabel ?? "Take away plate");
      const clearIcon = step.tableBefore === "emptyCup" ? wordIconSvgs.clearCup : wordIconSvgs.clearPlate;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "asl-choice asl-clear-button";
      button.setAttribute("aria-label", step.clearLabel ?? "Take away plate");
      button.innerHTML = `
        <span class="asl-choice-art asl-clear-art">${clearIcon}</span>
        <span class="asl-choice-label">${step.clearLabel ?? "Take away plate"}</span>`;
      attachTapOrSwipeAway(button, () => handleClearTable(button));
      tray.append(button);
      return;
    }

    trayLabel.textContent = "Tap or swipe up to share";
    const distractorIds = shuffled(step.distractors).slice(0, 2);
    let choiceIds = shuffled([step.choiceId, ...distractorIds]);
    if (lastCorrectSlot >= 0 && choiceIds[lastCorrectSlot] === step.choiceId) {
      const swapWith = (lastCorrectSlot + 1) % choiceIds.length;
      [choiceIds[lastCorrectSlot], choiceIds[swapWith]] = [choiceIds[swapWith], choiceIds[lastCorrectSlot]];
    }
    choiceIds.forEach((id, slotIndex) => {
      const entry = SIGN_CATALOG[id];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "asl-choice";
      button.setAttribute("aria-label", entry.label);
      button.innerHTML = `
        <span class="asl-choice-art">${wordIconSvgs[id] ?? ""}</span>
        <span class="asl-choice-label">${entry.label}</span>`;
      attachTapOrSwipe(button, scene, () => handleChoice(id, button, slotIndex));
      tray.append(button);
    });
  }

  function handleChoice(choiceId, button, slotIndex) {
    if (busy || finishing || disposed) return;
    const step = currentStep();
    if (!step) return;

    if (choiceId !== step.choiceId) {
      button.dataset.result = "wrong";
      playBoing(isSoundOn());
      feedback.textContent = `Try again! Find ${SIGN_CATALOG[step.choiceId].label.toLowerCase()}!`;
      if (typeof showAttiziTryAgain === "function") {
        showAttiziTryAgain("Oops, not that one!", speakCurrentPrompt);
      }
      schedule(() => {
        delete button.dataset.result;
      }, 650);
      return;
    }

    busy = true;
    lastCorrectSlot = slotIndex;
    button.dataset.result = "correct";
    for (const choice of tray.children) choice.disabled = true;
    playSignSfx(step.choiceId, isSoundOn());
    renderStage({
      signId: step.signId,
      tableState: step.tableAfter,
      reaction: step.reaction,
    });
    finishStep(step);
  }

  renderStage({
    signId: steps[0].signId,
    tableState: steps[0].tableBefore,
    clearable: steps[0].action === "clear",
  });
  renderTray();
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", replaySignAndVoice);
    stageButton.removeEventListener("click", replaySignAndVoice);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}

function renderPracticeRound(board, {
  title,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn = () => true,
}) {
  let activeWord = aslPracticeWords[0];
  const explored = new Set();
  let disposed = false;

  board.innerHTML = `
    <div class="asl-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <button class="pill asl-finish-button" type="button">All done! →</button>
    </div>
    <div class="asl-prompt asl-practice-prompt">
      <h2 id="asl-prompt-heading">
        <span class="asl-word-pill">${activeWord.label}</span>
        <span class="asl-prompt-text">${activeWord.tip}</span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="asl-scene asl-practice-scene">
      <button type="button" class="asl-stage-button" aria-label="Replay sign and voice">
        <div class="asl-stage" aria-live="polite"></div>
      </button>
      <span class="asl-practice-badge" aria-hidden="true">${wordIconSvgs[activeWord.id]}</span>
    </div>
    <div class="asl-practice-grid" role="group" aria-label="ASL words to practice"></div>`;

  const wordPill = board.querySelector(".asl-word-pill");
  const promptText = board.querySelector(".asl-prompt-text");
  const repeat = board.querySelector(".repeat-button");
  const finishButton = board.querySelector(".asl-finish-button");
  const stageButton = board.querySelector(".asl-stage-button");
  const stage = board.querySelector(".asl-stage");
  const badge = board.querySelector(".asl-practice-badge");
  const grid = board.querySelector(".asl-practice-grid");

  updatePromptControl(repeat);

  function showWord(word, speak = true) {
    activeWord = word;
    wordPill.textContent = word.label;
    promptText.textContent = word.tip;
    stage.innerHTML = aslStageSvg({ signId: word.id });
    badge.innerHTML = wordIconSvgs[word.id] ?? "";
    for (const btn of grid.children) {
      btn.dataset.active = String(btn.dataset.word === word.id);
      if (explored.has(btn.dataset.word)) btn.dataset.explored = "true";
    }
    if (speak) {
      playSparkleChime(isSoundOn());
      playClip(word.practiceClip);
    }
  }

  function replayCurrent() {
    if (disposed) return;
    if (explored.size === 0 && readPrompt) {
      playClip(activeWord.practiceClip);
    } else {
      playClip(activeWord.practiceClip);
    }
    stage.classList.remove("is-pulsing");
    void stage.offsetWidth;
    stage.classList.add("is-pulsing");
  }

  function handleFinish() {
    if (disposed) return;
    playSnackFanfare(isSoundOn());
    advanceRound();
  }

  repeat.addEventListener("click", replayCurrent);
  stageButton.addEventListener("click", replayCurrent);
  finishButton.addEventListener("click", handleFinish);

  for (const word of aslPracticeWords) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "asl-practice-card";
    btn.dataset.word = word.id;
    btn.setAttribute("aria-label", `${word.label}: ${word.tip}`);
    btn.innerHTML = `
      <span class="asl-practice-icon">${wordIconSvgs[word.id] ?? ""}</span>
      <span class="asl-practice-label">${word.label}</span>`;
    btn.addEventListener("click", () => {
      explored.add(word.id);
      if (explored.size >= 3) finishButton.dataset.ready = "true";
      showWord(word, true);
    });
    grid.append(btn);
  }

  showWord(activeWord, false);
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", replayCurrent);
    stageButton.removeEventListener("click", replayCurrent);
    finishButton.removeEventListener("click", handleFinish);
  };
}

export function renderAslRound(board, config) {
  if (config?.answer?.mode === "practice") {
    return renderPracticeRound(board, config);
  }
  return renderSnackRoutineRound(board, config);
}
