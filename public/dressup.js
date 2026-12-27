import { renderAslInset } from "./asl.js";

const clothingItems = [
  {
    id: "shirt",
    label: "Shirt",
    promptText: "Put on the shirt!",
    clip: "dressup-shirt.mp3",
    zone: "torso",
  },
  {
    id: "pants",
    label: "Pants",
    promptText: "Put on the pants!",
    clip: "dressup-pants.mp3",
    zone: "legs",
  },
  {
    id: "shorts",
    label: "Shorts",
    promptText: "Put on the shorts!",
    clip: "dressup-shorts.mp3",
    zone: "legs",
  },
  {
    id: "dress",
    label: "Dress",
    promptText: "Put on the dress!",
    clip: "dressup-dress.mp3",
    zone: "full",
  },
  {
    id: "coat",
    label: "Coat",
    promptText: "Put on the coat!",
    clip: "dressup-coat.mp3",
    zone: "torso",
  },
  {
    id: "socks",
    label: "Socks",
    promptText: "Put on the socks!",
    clip: "dressup-socks.mp3",
    zone: "feet",
  },
  {
    id: "shoes",
    label: "Shoes",
    promptText: "Put on the shoes!",
    clip: "dressup-shoes.mp3",
    zone: "feet",
  },
  {
    id: "boots",
    label: "Boots",
    promptText: "Put on the boots!",
    clip: "dressup-boots.mp3",
    zone: "feet",
  },
  {
    id: "hat",
    label: "Hat",
    promptText: "Put on the hat!",
    clip: "dressup-hat.mp3",
    zone: "head",
  },
];

export const clothingById = Object.fromEntries(clothingItems.map((item) => [item.id, item]));

export const dressupBoyOutfits = [
  { id: "sunny", character: "boy", label: "Sunny Day", sky: "sunny", items: ["shirt", "shorts", "shoes", "hat"] },
  { id: "rainy", character: "boy", label: "Rainy Day", sky: "rainy", items: ["shirt", "pants", "coat", "boots"] },
  { id: "park", character: "boy", label: "Park Day", sky: "park", items: ["shirt", "pants", "socks", "shoes"] },
];

export const dressupGirlOutfits = [
  { id: "sunny", character: "girl", label: "Sunny Day", sky: "sunny", items: ["shirt", "shorts", "shoes", "hat"] },
  { id: "rainy", character: "girl", label: "Rainy Day", sky: "rainy", items: ["shirt", "pants", "coat", "boots"] },
  { id: "party", character: "girl", label: "Party Day", sky: "party", items: ["dress", "socks", "shoes", "hat"] },
];

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f78b32"];
const dragThreshold = 10;
let sfxContext;

export const dressupArt = `<svg class="dressup-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#ffeaf2"/>
  <circle cx="64" cy="18" r="8" fill="#ffe066" opacity="0.85"/>
  <path d="M18 32 L28 24 H34 Q41 31 48 24 H54 L64 32 L57 43 L51 39 V62 H31 V39 L25 43 Z" fill="#4c91ec" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  <polygon points="41,37 43.2,42 48.5,42.5 44.4,46 45.7,51.2 41,48.4 36.3,51.2 37.6,46 33.5,42.5 38.8,42" fill="#ffe066" stroke="#2d2142" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M22 22 C24 12 36 10 44 14 C48 16 50 20 50 22 Z" fill="#9c67d7" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M19 22 H54 C54 25 49 26 42 26 H22 C19 26 18 24 19 22 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="2"/>
  <path d="M51 50 H61 V62 C61 65 66 64 66 68 C66 71 62 72 56 72 H51 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`;

export const dressupBoyArt = `<svg class="dressup-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#dff2ff"/>
  <path d="M22 76 C22 61 30 56 41 56 C52 56 60 61 60 76 Z" fill="#4c91ec" stroke="#2d2142" stroke-width="2.6"/>
  <rect x="36" y="49" width="10" height="10" rx="4" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.2"/>
  <circle cx="23" cy="39" r="5" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.2"/>
  <circle cx="59" cy="39" r="5" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.2"/>
  <circle cx="41" cy="37" r="18" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.6"/>
  <path d="M23 34 C22 19 32 14 43 15 C53 16 60 22 59 34 C54 27 48 25 41 25 C34 25 28 28 23 34 Z" fill="#6b442a" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M35 16 Q42 9 48 16" fill="#6b442a" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="34.5" cy="37.5" r="2.4" fill="#2d2142"/>
  <circle cx="47.5" cy="37.5" r="2.4" fill="#2d2142"/>
  <ellipse cx="30" cy="42.5" rx="3.4" ry="2.1" fill="#f497a9" opacity="0.7"/>
  <ellipse cx="52" cy="42.5" rx="3.4" ry="2.1" fill="#f497a9" opacity="0.7"/>
  <path d="M35.5 44.5 Q41 49.5 46.5 44.5" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

export const dressupGirlArt = `<svg class="dressup-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#ffe6f0"/>
  <circle cx="19" cy="38" r="9" fill="#8b4d2b" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="63" cy="38" r="9" fill="#8b4d2b" stroke="#2d2142" stroke-width="2.4"/>
  <path d="M22 76 C22 61 30 56 41 56 C52 56 60 61 60 76 Z" fill="#ef6fa8" stroke="#2d2142" stroke-width="2.6"/>
  <rect x="36" y="49" width="10" height="10" rx="4" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.2"/>
  <circle cx="41" cy="37" r="18" fill="#f7c9a6" stroke="#2d2142" stroke-width="2.6"/>
  <path d="M23 35 C22 19 32 14 41 14 C50 14 60 19 59 35 C54 27 49 24 41 25 C34 26 28 28 23 35 Z" fill="#8b4d2b" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="24" cy="31" r="3.4" fill="#ff5a7a" stroke="#2d2142" stroke-width="1.8"/>
  <circle cx="58" cy="31" r="3.4" fill="#ff5a7a" stroke="#2d2142" stroke-width="1.8"/>
  <circle cx="34.5" cy="37.5" r="2.4" fill="#2d2142"/>
  <circle cx="47.5" cy="37.5" r="2.4" fill="#2d2142"/>
  <ellipse cx="30" cy="42.5" rx="3.4" ry="2.1" fill="#f497a9" opacity="0.75"/>
  <ellipse cx="52" cy="42.5" rx="3.4" ry="2.1" fill="#f497a9" opacity="0.75"/>
  <path d="M35.5 44.5 Q41 49.5 46.5 44.5" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

const trayIcons = {
  shirt: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M16 36 L34 20 H44 Q55 31 66 20 H76 L94 36 L82 52 L73 46 V90 H37 V46 L28 52 Z" fill="#4c91ec" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M43 20 Q55 32 67 20" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="55,44 58.6,51.8 67,52.8 60.8,58.6 62.5,67 55,62.8 47.5,67 49.2,58.6 43,52.8 51.4,51.8" fill="#ffe066" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>`,
  pants: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M31 18 H79 L83 92 H61 L55 50 L49 92 H27 Z" fill="#3d5a99" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="31" y="18" width="48" height="10" rx="3" fill="#5171b5" stroke="#2d2142" stroke-width="3"/>
    <circle cx="55" cy="23" r="2.6" fill="#ffe066" stroke="#2d2142" stroke-width="1.6"/>
    <path d="M34 32 Q41 38 45 31" fill="none" stroke="#8fb0f0" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M76 32 Q69 38 65 31" fill="none" stroke="#8fb0f0" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  shorts: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M25 28 H85 L91 80 H61 L55 60 L49 80 H19 Z" fill="#f78b32" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="25" y="28" width="60" height="11" rx="4" fill="#ffaa5c" stroke="#2d2142" stroke-width="3"/>
    <path d="M51 39 L47 49 M59 39 L63 49" stroke="#fff8ec" stroke-width="3" stroke-linecap="round"/>
    <path d="M29 45 Q36 52 42 45" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M81 45 Q74 52 68 45" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  dress: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M34 20 H44 Q55 30 66 20 H76 L86 33 L76 42 L72 38 L70 50 L87 90 Q55 96 23 90 L40 50 L38 38 L34 42 L24 33 Z" fill="#ef6fa8" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="38" y="48" width="34" height="8" rx="4" fill="#ffe066" stroke="#2d2142" stroke-width="2.6"/>
    <circle cx="44" cy="70" r="4" fill="#fff0f7"/>
    <circle cx="65" cy="72" r="4" fill="#fff0f7"/>
    <circle cx="55" cy="82" r="4" fill="#fff0f7"/>
  </svg>`,
  coat: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M28 22 L12 64 L25 70 L34 44 V92 H76 V44 L85 70 L98 64 L82 22 L66 17 Q55 24 44 17 Z" fill="#ed4b42" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M41 18 L55 34 L38 38 Z" fill="#ff7870" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M69 18 L55 34 L72 38 Z" fill="#ff7870" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="55" y1="34" x2="55" y2="92" stroke="#2d2142" stroke-width="3"/>
    <circle cx="49" cy="48" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="2"/>
    <circle cx="49" cy="64" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="2"/>
    <circle cx="49" cy="80" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="2"/>
    <rect x="61" y="65" width="11" height="12" rx="3" fill="#d93b32" stroke="#2d2142" stroke-width="2.2"/>
  </svg>`,
  socks: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <g transform="translate(-8 0)">
      <path d="M36 22 H54 V62 L40 76 C33 82 24 76 28 68 L36 58 Z" fill="#ffffff" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="36" y="29" width="18" height="6" fill="#9c67d7"/>
      <rect x="36" y="40" width="18" height="6" fill="#f4bd3f"/>
      <path d="M36 58 L28 68 C25 74 30 79 36 78 L42 72 Z" fill="#c79cf2"/>
    </g>
    <g transform="translate(8 4)">
      <path d="M56 22 H74 V62 L88 76 C95 82 86 90 78 84 L58 68 Z" fill="#ffffff" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
      <rect x="56" y="29" width="18" height="6" fill="#9c67d7"/>
      <rect x="56" y="40" width="18" height="6" fill="#f4bd3f"/>
      <path d="M74 62 L88 76 C92 80 87 87 81 85 L71 76 Z" fill="#c79cf2"/>
    </g>
  </svg>`,
  shoes: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <g transform="translate(0 -4)">
      <path d="M18 66 C18 52 28 46 38 46 L48 56 H64 C76 56 84 62 84 72 H18 Z" fill="#57b954" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="16" y="70" width="70" height="10" rx="5" fill="#ffffff" stroke="#2d2142" stroke-width="3.2"/>
      <path d="M70 57 C79 58 84 63 84 70 H70 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
      <line x1="45" y1="53" x2="52" y2="49" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="51" y1="56" x2="58" y2="52" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  boots: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <path d="M36 20 H66 V64 C66 68 86 67 88 78 C89 84 82 88 72 88 H36 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="34" y="20" width="34" height="10" rx="4" fill="#fff6d6" stroke="#2d2142" stroke-width="3"/>
    <path d="M36 82 H87 C87 87 81 90 72 90 H36 Z" fill="#5e4b56" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="51" cy="48" r="5" fill="#fff6d6" opacity="0.7"/>
  </svg>`,
  hat: `<svg class="dressup-item-svg" viewBox="0 0 110 110" aria-hidden="true">
    <circle cx="54" cy="28" r="5.5" fill="#f4bd3f" stroke="#2d2142" stroke-width="3"/>
    <path d="M22 64 C22 36 38 28 54 28 C70 28 84 38 84 64 Z" fill="#9c67d7" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M40 31 Q54 46 54 64" fill="none" stroke="#7845b5" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M18 63 H88 C95 63 98 69 92 74 C82 78 40 76 18 71 C14 70 14 63 18 63 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
  </svg>`,
};

const wornLayers = {
  socks: `
    <g class="dressup-layer" data-clothing="socks">
      <path d="M84 238 H104 V266 C104 273 95 276 83 276 C74 276 72 269 78 263 L84 257 Z" fill="#ffffff" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="84" y="244" width="20" height="4.5" fill="#9c67d7"/>
      <rect x="84" y="252" width="20" height="4.5" fill="#f4bd3f"/>
      <path d="M116 238 H136 V257 L142 263 C148 269 146 276 137 276 C125 276 116 273 116 266 Z" fill="#ffffff" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="116" y="244" width="20" height="4.5" fill="#9c67d7"/>
      <rect x="116" y="252" width="20" height="4.5" fill="#f4bd3f"/>
    </g>`,
  pants: `
    <g class="dressup-layer" data-clothing="pants">
      <path d="M80 184 H140 L141 258 H115 L110 214 L105 258 H79 Z" fill="#3d5a99" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="80" y="184" width="60" height="9" rx="3" fill="#5171b5" stroke="#2d2142" stroke-width="2.6"/>
      <circle cx="110" cy="188.5" r="2.2" fill="#ffe066" stroke="#2d2142" stroke-width="1.4"/>
      <path d="M84 198 Q91 204 95 197" fill="none" stroke="#8fb0f0" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M136 198 Q129 204 125 197" fill="none" stroke="#8fb0f0" stroke-width="2.2" stroke-linecap="round"/>
    </g>`,
  shorts: `
    <g class="dressup-layer" data-clothing="shorts">
      <path d="M79 184 H141 L145 227 H115 L110 210 L105 227 H75 Z" fill="#f78b32" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="79" y="184" width="62" height="9" rx="3" fill="#ffaa5c" stroke="#2d2142" stroke-width="2.6"/>
      <path d="M107 193 L104 201 M113 193 L116 201" stroke="#fff8ec" stroke-width="2.4" stroke-linecap="round"/>
    </g>`,
  shirt: `
    <g class="dressup-layer" data-clothing="shirt">
      <path d="M78 122 L58 148 L72 158 L81 146 V191 H139 V146 L148 158 L162 148 L142 122 L123 118 Q110 129 97 118 Z" fill="#4c91ec" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M97 118 Q110 130 123 118" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <polygon points="110,141 113.4,148.4 121.4,149.4 115.4,154.8 117,162.8 110,158.8 103,162.8 104.6,154.8 98.6,149.4 106.6,148.4" fill="#ffe066" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    </g>`,
  dress: `
    <g class="dressup-layer" data-clothing="dress">
      <path d="M80 122 L62 144 L74 154 L82 145 L80 180 L64 234 Q110 245 156 234 L140 180 L138 145 L146 154 L158 144 L140 122 L123 118 Q110 128 97 118 Z" fill="#ef6fa8" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="79" y="176" width="62" height="9" rx="4" fill="#ffe066" stroke="#2d2142" stroke-width="2.4"/>
      <circle cx="92" cy="208" r="4.5" fill="#fff0f7"/>
      <circle cx="126" cy="210" r="4.5" fill="#fff0f7"/>
      <circle cx="110" cy="222" r="4.5" fill="#fff0f7"/>
      <circle cx="109" cy="198" r="3.5" fill="#fff0f7"/>
    </g>`,
  coat: `
    <g class="dressup-layer" data-clothing="coat">
      <path d="M74 119 L49 174 L65 182 L80 150 V206 H140 V150 L155 182 L171 174 L146 119 L124 115 Q110 123 96 115 Z" fill="#ed4b42" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M94 117 L110 135 L91 139 Z" fill="#ff7870" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M126 117 L110 135 L129 139 Z" fill="#ff7870" stroke="#2d2142" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="110" y1="135" x2="110" y2="206" stroke="#2d2142" stroke-width="2.8"/>
      <circle cx="103" cy="151" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      <circle cx="103" cy="170" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      <circle cx="103" cy="189" r="3.5" fill="#ffe066" stroke="#2d2142" stroke-width="1.8"/>
      <rect x="118" y="175" width="14" height="14" rx="3.5" fill="#d93b32" stroke="#2d2142" stroke-width="2"/>
    </g>`,
  shoes: `
    <g class="dressup-layer" data-clothing="shoes">
      <path d="M105 256 V274 H68 C67 265 73 260 82 260 L90 254 Z" fill="#57b954" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="66" y="271" width="41" height="7" rx="3.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
      <path d="M68 263 C72 260 76 260 79 264 V271 H68 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
      <path d="M115 256 V274 H152 C153 265 147 260 138 260 L130 254 Z" fill="#57b954" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="113" y="271" width="41" height="7" rx="3.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
      <path d="M152 263 C148 260 144 260 141 264 V271 H152 Z" fill="#ffffff" stroke="#2d2142" stroke-width="2"/>
    </g>`,
  boots: `
    <g class="dressup-layer" data-clothing="boots">
      <path d="M81 228 H106 V274 H71 C68 267 73 262 81 261 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="79" y="228" width="29" height="8" rx="3" fill="#fff6d6" stroke="#2d2142" stroke-width="2.4"/>
      <rect x="69" y="271" width="38" height="7" rx="3.5" fill="#5e4b56" stroke="#2d2142" stroke-width="2.4"/>
      <path d="M114 228 H139 V261 C147 262 152 267 149 274 H114 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <rect x="112" y="228" width="29" height="8" rx="3" fill="#fff6d6" stroke="#2d2142" stroke-width="2.4"/>
      <rect x="113" y="271" width="38" height="7" rx="3.5" fill="#5e4b56" stroke="#2d2142" stroke-width="2.4"/>
    </g>`,
  hat: `
    <g class="dressup-layer" data-clothing="hat">
      <circle cx="110" cy="21" r="5" fill="#f4bd3f" stroke="#2d2142" stroke-width="2.6"/>
      <path d="M74 52 C74 28 90 21 110 21 C130 21 146 28 146 52 Z" fill="#9c67d7" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M96 24 Q110 38 110 52" fill="none" stroke="#7845b5" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M68 50 H150 C156 50 158 56 151 59 C136 62 90 61 68 57 C64 56 64 50 68 50 Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    </g>`,
};

const zoneHighlights = {
  head: `<ellipse class="dressup-zone-ring" cx="110" cy="40" rx="44" ry="24"/>`,
  torso: `<rect class="dressup-zone-ring" x="62" y="114" width="96" height="86" rx="26"/>`,
  legs: `<rect class="dressup-zone-ring" x="70" y="182" width="80" height="80" rx="22"/>`,
  full: `<rect class="dressup-zone-ring" x="62" y="114" width="96" height="128" rx="28"/>`,
  feet: `<ellipse class="dressup-zone-ring" cx="110" cy="260" rx="52" ry="24"/>`,
};

function characterSvg(character, wornSet, targetZone) {
  const isGirl = character === "girl";
  const backHair = isGirl
    ? `<circle cx="66" cy="76" r="18" fill="#8b4d2b" stroke="#2d2142" stroke-width="3.2"/>
       <circle cx="154" cy="76" r="18" fill="#8b4d2b" stroke="#2d2142" stroke-width="3.2"/>`
    : "";
  const frontHair = isGirl
    ? `<path d="M73 72 C71 42 90 32 110 32 C130 32 149 42 147 72 C137 56 125 51 110 53 C95 54 83 58 73 72 Z" fill="#8b4d2b" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
       <circle cx="76" cy="63" r="6" fill="#ff5a7a" stroke="#2d2142" stroke-width="2.4"/>
       <circle cx="144" cy="63" r="6" fill="#ff5a7a" stroke="#2d2142" stroke-width="2.4"/>`
    : `<path d="M73 69 C71 40 90 31 112 32 C134 33 149 44 147 69 C137 55 124 51 110 51 C95 51 83 56 73 69 Z" fill="#6b442a" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
       <path d="M98 34 Q112 20 124 34" fill="#6b442a" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>`;

  const layerOrder = ["socks", "pants", "shorts", "shirt", "dress", "coat", "shoes", "boots", "hat"];
  const wornMarkup = layerOrder
    .filter((id) => wornSet.has(id))
    .map((id) => wornLayers[id])
    .join("");

  return `<svg class="dressup-character-svg" viewBox="0 0 220 296" aria-hidden="true">
    <ellipse cx="110" cy="280" rx="54" ry="10" fill="#2d21421f"/>
    ${backHair}
    <g class="dressup-body">
      <rect x="84" y="186" width="20" height="78" rx="9" fill="#f7c9a6" stroke="#2d2142" stroke-width="3.2"/>
      <rect x="116" y="186" width="20" height="78" rx="9" fill="#f7c9a6" stroke="#2d2142" stroke-width="3.2"/>
      <ellipse cx="89" cy="268" rx="15" ry="8.5" fill="#f7c9a6" stroke="#2d2142" stroke-width="3"/>
      <ellipse cx="131" cy="268" rx="15" ry="8.5" fill="#f7c9a6" stroke="#2d2142" stroke-width="3"/>
      <path d="M84 130 L58 178" stroke="#2d2142" stroke-width="19" stroke-linecap="round"/>
      <path d="M84 130 L58 178" stroke="#f7c9a6" stroke-width="12.5" stroke-linecap="round"/>
      <path d="M136 130 L162 178" stroke="#2d2142" stroke-width="19" stroke-linecap="round"/>
      <path d="M136 130 L162 178" stroke="#f7c9a6" stroke-width="12.5" stroke-linecap="round"/>
      <rect x="81" y="120" width="58" height="72" rx="22" fill="#fffaf0" stroke="#2d2142" stroke-width="3.2"/>
      <path d="M81 174 H139 V194 C139 202 126 205 110 205 C94 205 81 202 81 194 Z" fill="#e8e2f4" stroke="#2d2142" stroke-width="3"/>
      <rect x="100" y="106" width="20" height="19" rx="7" fill="#f7c9a6" stroke="#2d2142" stroke-width="3"/>
      <circle cx="72" cy="77" r="9" fill="#f7c9a6" stroke="#2d2142" stroke-width="3"/>
      <circle cx="148" cy="77" r="9" fill="#f7c9a6" stroke="#2d2142" stroke-width="3"/>
      <circle cx="110" cy="74" r="37" fill="#f7c9a6" stroke="#2d2142" stroke-width="3.4"/>
      <circle cx="97" cy="74" r="4.5" fill="#2d2142"/>
      <circle cx="123" cy="74" r="4.5" fill="#2d2142"/>
      <circle cx="95.5" cy="72.3" r="1.5" fill="#ffffff"/>
      <circle cx="121.5" cy="72.3" r="1.5" fill="#ffffff"/>
      <ellipse cx="87" cy="84" rx="6.5" ry="3.8" fill="#f497a9" opacity="0.7"/>
      <ellipse cx="133" cy="84" rx="6.5" ry="3.8" fill="#f497a9" opacity="0.7"/>
      <path d="M98 88 Q110 99 122 88" fill="none" stroke="#2d2142" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    ${frontHair}
    ${wornMarkup}
    ${targetZone ? zoneHighlights[targetZone] ?? "" : ""}
  </svg>`;
}

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctor();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playDressPop(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const samples = Math.floor(ctx.sampleRate * 0.08);
  const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    const env = Math.sin((i / samples) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env * 0.35;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1400, now);
  filter.frequency.exponentialRampToValueAtTime(2600, now + 0.08);
  filter.Q.value = 1.4;
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.18, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
  noise.connect(filter).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.09);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(420, now + 0.02);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
  gain.gain.setValueAtTime(0.001, now + 0.02);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now + 0.02);
  osc.stop(now + 0.19);
}

function playOutfitFanfare(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + index * 0.075;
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
  dots.setAttribute("aria-label", `${count} of ${total} clothes put on`);
  for (let i = 0; i < dots.children.length; i++) {
    dots.children[i].dataset.filled = String(i < count);
  }
}

function burstConfetti(container) {
  container.innerHTML = "";
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement("span");
    const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const distance = 60 + Math.random() * 90;
    piece.style.setProperty("--confetti-color", confettiColors[i % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance - 24}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 640 - 320)}deg`);
    container.append(piece);
  }
}

function pickChoicesFor(targetId, wornSet, character) {
  const pool = clothingItems.filter((item) => {
    if (item.id === targetId) return false;
    if (wornSet.has(item.id)) return false;
    if (character === "boy" && item.id === "dress") return false;
    return true;
  });
  const distractors = shuffled(pool).slice(0, 2);
  return shuffled([clothingById[targetId], ...distractors]);
}

export function renderDressupRound(board, {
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
  const outfit = answer;
  const outfitSteps = outfit.items.map((id) => clothingById[id]);
  const wornSet = new Set();
  let stepIndex = 0;
  let busy = false;
  let finishing = false;
  let activeDrag = null;
  let suppressClickUntil = 0;
  const timers = new Set();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function schedule(fn, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, delay);
    timers.add(id);
    return id;
  }

  function currentTarget() {
    return outfitSteps[stepIndex];
  }

  board.innerHTML = `
    <div class="dressup-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="dressup-prompt">
      <h2 id="dressup-prompt">
        <span class="dressup-prompt-text">${outfitSteps[0].promptText}</span>
        <span class="dressup-dots" role="img">
          ${'<span class="dressup-dot" aria-hidden="true"></span>'.repeat(outfitSteps.length)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="dressup-scene" data-sky="${outfit.sky}">
      <div class="dressup-asl-slot"></div>
      <div class="dressup-window" aria-hidden="true">
        <span class="dressup-window-sun"></span>
        <span class="dressup-window-cloud"></span>
      </div>
      <div class="dressup-rug" aria-hidden="true"></div>
      <div class="dressup-stage">
        <div class="dressup-confetti" aria-hidden="true"></div>
        <div class="dressup-character" aria-live="polite"></div>
      </div>
    </div>
    <p class="dressup-tray-label" id="dressup-tray-label">Tap or drag the right clothing</p>
    <div class="dressup-tray" role="group" aria-labelledby="dressup-tray-label"></div>
    <p class="dressup-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const promptText = board.querySelector(".dressup-prompt-text");
  const dots = board.querySelector(".dressup-dots");
  const repeat = board.querySelector(".repeat-button");
  const scene = board.querySelector(".dressup-scene");
  const aslSlot = board.querySelector(".dressup-asl-slot");
  const characterWrap = board.querySelector(".dressup-character");
  const confetti = board.querySelector(".dressup-confetti");
  const tray = board.querySelector(".dressup-tray");
  const feedback = board.querySelector(".dressup-feedback");

  updateStars(stars, round, total);
  updateDots(dots, 0, outfitSteps.length);
  updatePromptControl(repeat);

  function speakCurrentPrompt() {
    const target = currentTarget();
    if (!target) return;
    if (stepIndex === 0 && readPrompt) {
      readPrompt();
      return;
    }
    playClip(target.clip);
  }

  repeat.addEventListener("click", () => {
    if (!finishing) speakCurrentPrompt();
  });

  function renderAslCue() {
    const target = finishing ? null : currentTarget();
    if (!target) {
      aslSlot.innerHTML = "";
      return;
    }
    aslSlot.innerHTML = renderAslInset(target.id, { label: target.label });
    const insetButton = aslSlot.querySelector(".asl-inset");
    insetButton?.addEventListener("click", () => {
      if (finishing) return;
      speakCurrentPrompt();
      insetButton.classList.remove("is-pulsing");
      void insetButton.offsetWidth;
      insetButton.classList.add("is-pulsing");
    });
  }

  function renderCharacter(justAddedId = null) {
    const target = finishing ? null : currentTarget();
    characterWrap.innerHTML = characterSvg(outfit.character, wornSet, target?.zone ?? null);
    if (justAddedId) {
      const addedLayer = characterWrap.querySelector(`[data-clothing="${justAddedId}"]`);
      if (addedLayer) addedLayer.classList.add("is-popping");
    }
  }

  function isPointOverScene(clientX, clientY) {
    const rect = scene.getBoundingClientRect();
    return clientX >= rect.left - 24 && clientX <= rect.right + 24 && clientY >= rect.top - 24 && clientY <= rect.bottom + 24;
  }

  function clearDrag() {
    if (!activeDrag) return;
    activeDrag.ghost?.remove();
    activeDrag.button.classList.remove("is-dragging");
    delete scene.dataset.dropActive;
    activeDrag = null;
  }

  function handleWindowPointerMove(event) {
    if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
    const dx = event.clientX - activeDrag.startX;
    const dy = event.clientY - activeDrag.startY;
    if (!activeDrag.dragging && Math.hypot(dx, dy) >= dragThreshold) {
      activeDrag.dragging = true;
      activeDrag.button.classList.add("is-dragging");
      const ghost = document.createElement("div");
      ghost.className = "dressup-drag-ghost";
      ghost.innerHTML = trayIcons[activeDrag.item.id];
      document.body.append(ghost);
      activeDrag.ghost = ghost;
    }
    if (!activeDrag.dragging) return;
    event.preventDefault();
    activeDrag.ghost.style.left = `${event.clientX}px`;
    activeDrag.ghost.style.top = `${event.clientY}px`;
    scene.dataset.dropActive = String(isPointOverScene(event.clientX, event.clientY));
  }

  function handleWindowPointerUp(event) {
    if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
    const { item, button, dragging } = activeDrag;
    const droppedOnScene = dragging && isPointOverScene(event.clientX, event.clientY);
    clearDrag();
    if (dragging) {
      suppressClickUntil = performance.now() + 350;
      if (droppedOnScene) handleChoice(item, button);
    }
  }

  window.addEventListener("pointermove", handleWindowPointerMove, { passive: false });
  window.addEventListener("pointerup", handleWindowPointerUp);
  window.addEventListener("pointercancel", handleWindowPointerUp);

  function renderTray() {
    const target = currentTarget();
    tray.innerHTML = "";
    if (!target) return;
    const choices = pickChoicesFor(target.id, wornSet, outfit.character);
    for (const item of choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "dressup-choice";
      button.setAttribute("aria-label", `Put on ${item.label.toLowerCase()}`);
      button.innerHTML = `
        <span class="dressup-choice-art">${trayIcons[item.id]}</span>
        <span class="dressup-choice-label">${item.label}</span>`;

      button.addEventListener("pointerdown", (event) => {
        if (busy || finishing || event.button > 0) return;
        activeDrag = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          item,
          button,
          dragging: false,
          ghost: null,
        };
      });

      button.addEventListener("click", () => {
        if (performance.now() < suppressClickUntil) return;
        handleChoice(item, button);
      });

      tray.append(button);
    }
  }

  function handleChoice(item, button) {
    if (busy || finishing) return;
    const target = currentTarget();
    if (!target) return;

    if (item.id !== target.id) {
      button.dataset.result = "wrong";
      playBoing(isSoundOn());
      feedback.textContent = `Try again! Find the ${target.label.toLowerCase()}.`;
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
    wornSet.add(item.id);
    stepIndex++;
    playDressPop(isSoundOn());
    updateDots(dots, stepIndex, outfitSteps.length);
    feedback.textContent = `${item.label}!`;
    renderCharacter(item.id);

    if (stepIndex >= outfitSteps.length) {
      finishing = true;
      updateStars(stars, round + 1, total);
      characterWrap.classList.add("is-cheering");
      if (!reducedMotion) burstConfetti(confetti);
      playOutfitFanfare(isSoundOn());
      feedback.textContent = "Yay! What a great outfit!";
      schedule(() => {
        const audio = playClip("dressup-yay.mp3");
        if (audio) {
          let advanced = false;
          const finishRound = () => {
            if (advanced) return;
            advanced = true;
            schedule(advanceRound, 320);
          };
          audio.addEventListener("ended", finishRound, { once: true });
          audio.addEventListener("error", finishRound, { once: true });
          schedule(finishRound, 2600);
        } else {
          schedule(advanceRound, 1300);
        }
      }, 280);
      return;
    }

    schedule(() => {
      const next = currentTarget();
      promptText.textContent = next.promptText;
      feedback.textContent = "";
      renderCharacter();
      renderAslCue();
      renderTray();
      busy = false;
      speakCurrentPrompt();
    }, 650);
  }

  renderCharacter();
  renderAslCue();
  renderTray();
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    clearDrag();
    window.removeEventListener("pointermove", handleWindowPointerMove);
    window.removeEventListener("pointerup", handleWindowPointerUp);
    window.removeEventListener("pointercancel", handleWindowPointerUp);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}
