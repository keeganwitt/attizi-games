export const zooAnimals = [
  { id: "lion", label: "Lion", sound: "roar" },
  { id: "elephant", label: "Elephant", sound: "toot" },
  { id: "monkey", label: "Monkey", sound: "ooh ooh ah ah" },
  { id: "frog", label: "Frog", sound: "ribbit" },
  { id: "snake", label: "Snake", sound: "hiss" },
  { id: "owl", label: "Owl", sound: "hoot" },
];

export const zooArt = `<svg class="zoo-card-art" viewBox="0 0 100 100" width="82" height="82" aria-hidden="true">
  <rect x="4" y="4" width="92" height="92" rx="22" fill="#d8f1ff" stroke="#2d2142" stroke-width="3"/>
  <circle cx="77" cy="23" r="9" fill="#ffd966" stroke="#2d2142" stroke-width="2.5"/>
  <path d="M5 76 Q32 68 55 74 T95 74 L95 94 Q95 96 93 96 L7 96 Q5 96 5 94 Z" fill="#a8d878"/>
  <path d="M16 42 Q24 30 34 38 Q26 42 22 48 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M84 42 Q76 30 66 38 Q74 42 78 48 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="20" y="34" width="10" height="48" rx="4" fill="#d9a86c" stroke="#2d2142" stroke-width="2.8"/>
  <rect x="70" y="34" width="10" height="48" rx="4" fill="#d9a86c" stroke="#2d2142" stroke-width="2.8"/>
  <path d="M16 36 Q50 18 84 36 L82 47 Q50 31 18 47 Z" fill="#e6be83" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
  <rect x="33" y="25" width="34" height="17" rx="6" fill="#fff8e6" stroke="#2d2142" stroke-width="2.6"/>
  <text x="50" y="37.5" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#2d2142">ZOO</text>
  <circle cx="50" cy="64" r="16" fill="#f4a442" stroke="#2d2142" stroke-width="2.6"/>
  <circle cx="50" cy="64" r="11" fill="#ffd36e" stroke="#2d2142" stroke-width="2.2"/>
  <circle cx="46" cy="62" r="1.8" fill="#2d2142"/>
  <circle cx="54" cy="62" r="1.8" fill="#2d2142"/>
  <polygon points="48,66 52,66 50,68.5" fill="#2d2142"/>
  <path d="M46.5 70 Q50 73 53.5 70" fill="none" stroke="#2d2142" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

const backdropSvg = `<svg class="zoo-backdrop" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="zoo-sky-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c5ecff"/>
      <stop offset="100%" stop-color="#eefaff"/>
    </linearGradient>
  </defs>
  <rect width="800" height="420" fill="url(#zoo-sky-grad)"/>
  <circle cx="688" cy="74" r="36" fill="#ffe074" stroke="#2d2142" stroke-width="3.5"/>
  <g fill="#ffffff" stroke="#c2e0f4" stroke-width="2">
    <path d="M74 86 a22 22 0 0 1 20 -24 a26 26 0 0 1 48 -4 a20 20 0 0 1 18 28 Z"/>
    <path d="M454 66 a18 18 0 0 1 18 -20 a22 22 0 0 1 42 -2 a17 17 0 0 1 14 22 Z"/>
  </g>
  <path d="M-20 248 Q190 184 410 226 T820 212 L820 420 L-20 420 Z" fill="#cde89e"/>
  <g transform="translate(36 86)">
    <path d="M46 154 Q52 96 42 54" fill="none" stroke="#2d2142" stroke-width="16" stroke-linecap="round"/>
    <path d="M46 154 Q52 96 42 54" fill="none" stroke="#c9935b" stroke-width="10" stroke-linecap="round"/>
    <path d="M42 54 Q10 38 2 62 Q22 58 42 54 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 54 Q16 14 48 16 Q44 36 42 54 Z" fill="#8cd97c" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 54 Q76 18 90 48 Q64 46 42 54 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 54 Q76 52 84 74 Q60 66 42 54 Z" fill="#6ab85e" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g transform="translate(658 92)">
    <path d="M48 148 Q42 96 52 54" fill="none" stroke="#2d2142" stroke-width="16" stroke-linecap="round"/>
    <path d="M48 148 Q42 96 52 54" fill="none" stroke="#c9935b" stroke-width="10" stroke-linecap="round"/>
    <path d="M52 54 Q18 20 6 48 Q30 46 52 54 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M52 54 Q46 12 78 20 Q62 36 52 54 Z" fill="#8cd97c" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M52 54 Q88 38 98 62 Q74 58 52 54 Z" fill="#7bc96f" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <g transform="translate(154 96)" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round">
    <rect x="14" y="48" width="18" height="104" rx="6" fill="#d9a86c"/>
    <rect x="148" y="48" width="18" height="104" rx="6" fill="#d9a86c"/>
    <path d="M4 52 Q90 12 176 52 L172 72 Q90 36 8 72 Z" fill="#e6be83"/>
    <rect x="48" y="24" width="84" height="34" rx="12" fill="#fff8e6"/>
    <text x="90" y="48" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="22" font-weight="700" fill="#2d2142" stroke="none">ZOO</text>
  </g>
  <g stroke="#2d2142" stroke-width="3" stroke-linejoin="round">
    <rect x="-10" y="216" width="820" height="12" rx="4" fill="#ebd0a4"/>
    <rect x="-10" y="238" width="820" height="12" rx="4" fill="#ebd0a4"/>
    <rect x="42" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
    <rect x="172" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
    <rect x="302" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
    <rect x="432" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
    <rect x="562" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
    <rect x="692" y="204" width="16" height="58" rx="6" fill="#dfbe8b"/>
  </g>
  <path d="M-20 264 Q220 232 450 258 T820 250 L820 420 L-20 420 Z" fill="#b4dc7f"/>
  <path d="M-20 340 Q260 318 520 342 T820 332 L820 420 L-20 420 Z" fill="#a2d06b"/>
</svg>`;

const animalSvgs = {
  lion: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M102 98 Q124 94 122 72" fill="none" stroke="#2d2142" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="122" cy="68" rx="7" ry="9" fill="#e88c38" stroke="#2d2142" stroke-width="3"/>
    <ellipse cx="70" cy="100" rx="32" ry="24" fill="#ffd36e" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="104" rx="18" ry="14" fill="#fff2c2"/>
    <rect x="47" y="110" width="13" height="18" rx="6" fill="#ffd36e" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="80" y="110" width="13" height="18" rx="6" fill="#ffd36e" stroke="#2d2142" stroke-width="3.5"/>
    <g fill="#f4a442" stroke="#2d2142" stroke-width="3.2">
      <circle cx="70" cy="24" r="14"/>
      <circle cx="92" cy="30" r="14"/>
      <circle cx="104" cy="50" r="14"/>
      <circle cx="98" cy="72" r="14"/>
      <circle cx="80" cy="84" r="14"/>
      <circle cx="60" cy="84" r="14"/>
      <circle cx="42" cy="72" r="14"/>
      <circle cx="36" cy="50" r="14"/>
      <circle cx="48" cy="30" r="14"/>
    </g>
    <circle cx="70" cy="54" r="30" fill="#f4a442"/>
    <circle cx="46" cy="34" r="9" fill="#ffd36e" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="94" cy="34" r="9" fill="#ffd36e" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="46" cy="34" r="4.5" fill="#f7b7c6"/>
    <circle cx="94" cy="34" r="4.5" fill="#f7b7c6"/>
    <circle cx="70" cy="55" r="24" fill="#ffd36e" stroke="#2d2142" stroke-width="3.4"/>
    <ellipse cx="70" cy="64" rx="13" ry="9" fill="#fff2c2"/>
    <circle cx="59" cy="51" r="4.4" fill="#2d2142"/>
    <circle cx="81" cy="51" r="4.4" fill="#2d2142"/>
    <circle cx="57.5" cy="49.5" r="1.5" fill="#ffffff"/>
    <circle cx="79.5" cy="49.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="50" cy="59" rx="4.8" ry="3" fill="#f59cb0" opacity="0.75"/>
    <ellipse cx="90" cy="59" rx="4.8" ry="3" fill="#f59cb0" opacity="0.75"/>
    <polygon points="64,58 76,58 70,64" fill="#8f4a2e" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M63 68 Q66.5 72 70 68 Q73.5 72 77 68" fill="none" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  elephant: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <ellipse cx="32" cy="58" rx="22" ry="28" transform="rotate(-10 32 58)" fill="#a8c4e0" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="108" cy="58" rx="22" ry="28" transform="rotate(10 108 58)" fill="#a8c4e0" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="33" cy="60" rx="13" ry="18" transform="rotate(-10 33 60)" fill="#f6b8c8"/>
    <ellipse cx="107" cy="60" rx="13" ry="18" transform="rotate(10 107 60)" fill="#f6b8c8"/>
    <ellipse cx="70" cy="96" rx="34" ry="26" fill="#a8c4e0" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="44" y="108" width="15" height="20" rx="6" fill="#a8c4e0" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="81" y="108" width="15" height="20" rx="6" fill="#a8c4e0" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M47 124 a3 3 0 0 1 6 0 M53 124 a3 3 0 0 1 6 0" fill="#eef5fc"/>
    <path d="M84 124 a3 3 0 0 1 6 0 M90 124 a3 3 0 0 1 6 0" fill="#eef5fc"/>
    <circle cx="70" cy="56" r="28" fill="#b7d0ea" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="57" cy="50" r="4.5" fill="#2d2142"/>
    <circle cx="83" cy="50" r="4.5" fill="#2d2142"/>
    <circle cx="55.5" cy="48.5" r="1.5" fill="#ffffff"/>
    <circle cx="81.5" cy="48.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="48" cy="59" rx="5" ry="3.2" fill="#f59cb0" opacity="0.75"/>
    <ellipse cx="92" cy="59" rx="5" ry="3.2" fill="#f59cb0" opacity="0.75"/>
    <path d="M55 68 Q48 74 52 80 Q58 76 60 70 Z" fill="#fffaf0" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M85 68 Q92 74 88 80 Q82 76 80 70 Z" fill="#fffaf0" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M62 62 Q62 88 78 90 Q92 90 92 78 Q92 72 85 73 Q83 80 76 79 Q72 78 74 62" fill="#b7d0ea" stroke="#2d2142" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  monkey: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M98 102 Q126 98 124 72 Q122 56 110 62 Q104 66 110 72" fill="none" stroke="#2d2142" stroke-width="10" stroke-linecap="round"/>
    <path d="M98 102 Q126 98 124 72 Q122 56 110 62 Q104 66 110 72" fill="none" stroke="#c88454" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="70" cy="98" rx="30" ry="26" fill="#c88454" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="100" rx="18" ry="17" fill="#fce2c4"/>
    <rect x="47" y="110" width="12" height="18" rx="6" fill="#c88454" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="81" y="110" width="12" height="18" rx="6" fill="#c88454" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="38" cy="52" r="12" fill="#c88454" stroke="#2d2142" stroke-width="3.4"/>
    <circle cx="102" cy="52" r="12" fill="#c88454" stroke="#2d2142" stroke-width="3.4"/>
    <circle cx="38" cy="52" r="6.5" fill="#f7b7c6"/>
    <circle cx="102" cy="52" r="6.5" fill="#f7b7c6"/>
    <path d="M64 26 Q70 14 74 26 Q80 18 78 28" fill="none" stroke="#2d2142" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="70" cy="54" r="28" fill="#c88454" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M48 54 a13 13 0 0 1 22 -8 a13 13 0 0 1 22 8 a19 16 0 0 1 -44 0 Z" fill="#fce2c4"/>
    <circle cx="58" cy="50" r="4.5" fill="#2d2142"/>
    <circle cx="82" cy="50" r="4.5" fill="#2d2142"/>
    <circle cx="56.5" cy="48.5" r="1.5" fill="#ffffff"/>
    <circle cx="80.5" cy="48.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="49" cy="59" rx="4.8" ry="3" fill="#f59cb0" opacity="0.75"/>
    <ellipse cx="91" cy="59" rx="4.8" ry="3" fill="#f59cb0" opacity="0.75"/>
    <circle cx="67" cy="58" r="2" fill="#2d2142"/>
    <circle cx="73" cy="58" r="2" fill="#2d2142"/>
    <path d="M60 66 Q70 74 80 66" fill="none" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`,
  frog: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <ellipse cx="38" cy="108" rx="18" ry="14" transform="rotate(-18 38 108)" fill="#78c857" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="102" cy="108" rx="18" ry="14" transform="rotate(18 102 108)" fill="#78c857" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M24 122 Q32 114 42 122 Q50 116 54 124 L26 126 Z" fill="#8cd96b" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M116 122 Q108 114 98 122 Q90 116 86 124 L114 126 Z" fill="#8cd96b" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="70" cy="96" rx="34" ry="26" fill="#8cd96b" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="100" rx="22" ry="17" fill="#d8f5bc"/>
    <rect x="52" y="102" width="10" height="22" rx="5" fill="#8cd96b" stroke="#2d2142" stroke-width="3.2"/>
    <rect x="78" y="102" width="10" height="22" rx="5" fill="#8cd96b" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="48" cy="36" r="15" fill="#8cd96b" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="92" cy="36" r="15" fill="#8cd96b" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="58" rx="34" ry="22" fill="#8cd96b" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="48" cy="36" r="10" fill="#ffffff" stroke="#2d2142" stroke-width="2.5"/>
    <circle cx="92" cy="36" r="10" fill="#ffffff" stroke="#2d2142" stroke-width="2.5"/>
    <circle cx="48" cy="36" r="5" fill="#2d2142"/>
    <circle cx="92" cy="36" r="5" fill="#2d2142"/>
    <circle cx="46.5" cy="34.2" r="1.8" fill="#ffffff"/>
    <circle cx="90.5" cy="34.2" r="1.8" fill="#ffffff"/>
    <ellipse cx="44" cy="59" rx="6" ry="3.6" fill="#f59cb0" opacity="0.8"/>
    <ellipse cx="96" cy="59" rx="6" ry="3.6" fill="#f59cb0" opacity="0.8"/>
    <path d="M48 62 Q70 76 92 62" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  snake: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <ellipse cx="70" cy="108" rx="44" ry="17" fill="#68c9a0" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M36 112 Q70 122 104 112" fill="none" stroke="#ffe484" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="70" cy="91" rx="34" ry="15" fill="#77d6ad" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M44 94 Q70 102 96 94" fill="none" stroke="#ffe484" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M108 106 Q124 100 122 86" fill="none" stroke="#2d2142" stroke-width="8" stroke-linecap="round"/>
    <path d="M108 106 Q124 100 122 86" fill="none" stroke="#68c9a0" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M70 86 Q68 68 70 52" fill="none" stroke="#2d2142" stroke-width="24" stroke-linecap="round"/>
    <path d="M70 86 Q68 68 70 52" fill="none" stroke="#77d6ad" stroke-width="17" stroke-linecap="round"/>
    <ellipse cx="70" cy="46" rx="26" ry="20" fill="#77d6ad" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="58" cy="42" r="6" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="82" cy="42" r="6" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="58" cy="42" r="3.2" fill="#2d2142"/>
    <circle cx="82" cy="42" r="3.2" fill="#2d2142"/>
    <circle cx="57" cy="40.8" r="1.2" fill="#ffffff"/>
    <circle cx="81" cy="40.8" r="1.2" fill="#ffffff"/>
    <ellipse cx="48" cy="51" rx="4.8" ry="3" fill="#f59cb0" opacity="0.8"/>
    <ellipse cx="92" cy="51" rx="4.8" ry="3" fill="#f59cb0" opacity="0.8"/>
    <path d="M62 54 Q70 60 78 54" fill="none" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M70 57 L70 68 M70 66 L66 71 M70 66 L74 71" fill="none" stroke="#eb6b8b" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  owl: `<svg class="zoo-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M52 114 L46 126 M56 114 L56 127 M60 114 L64 126" stroke="#f59a3d" stroke-width="4" stroke-linecap="round"/>
    <path d="M80 114 L76 126 M84 114 L84 127 M88 114 L94 126" stroke="#f59a3d" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="36" cy="84" rx="16" ry="26" transform="rotate(14 36 84)" fill="#a484c4" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="104" cy="84" rx="16" ry="26" transform="rotate(-14 104 84)" fill="#a484c4" stroke="#2d2142" stroke-width="3.5"/>
    <polygon points="44,42 36,18 60,30" fill="#b89ad4" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="96,42 104,18 80,30" fill="#b89ad4" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="70" cy="76" rx="36" ry="44" fill="#b89ad4" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="92" rx="24" ry="24" fill="#fff4e2" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M58 88 Q62 93 66 88 M74 88 Q78 93 82 88 M66 99 Q70 104 74 99" fill="none" stroke="#c8afd9" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="56" cy="54" r="14" fill="#fff8ee" stroke="#2d2142" stroke-width="3"/>
    <circle cx="84" cy="54" r="14" fill="#fff8ee" stroke="#2d2142" stroke-width="3"/>
    <circle cx="56" cy="54" r="6.5" fill="#2d2142"/>
    <circle cx="84" cy="54" r="6.5" fill="#2d2142"/>
    <circle cx="54" cy="52" r="2.2" fill="#ffffff"/>
    <circle cx="82" cy="52" r="2.2" fill="#ffffff"/>
    <polygon points="64,61 76,61 70,71" fill="#f59a3d" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
  </svg>`,
};

const sparkleColors = ["#ffd84d", "#ff7eb6", "#6ee0ff", "#a78bfa", "#7ef29a", "#fff7b2"];

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function spawnGlitter(container) {
  container.innerHTML = "";
  for (let index = 0; index < 20; index++) {
    const piece = document.createElement("span");
    piece.className = index % 3 === 0 ? "zoo-sparkle zoo-sparkle-star" : "zoo-sparkle";
    const angle = (index / 20) * Math.PI * 2 + (Math.random() * 0.25 - 0.125);
    const distance = 46 + Math.random() * 52;
    piece.style.setProperty("--zoo-sparkle-color", sparkleColors[index % sparkleColors.length]);
    piece.style.setProperty("--zoo-sparkle-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--zoo-sparkle-y", `${Math.sin(angle) * distance - 10}px`);
    piece.style.setProperty("--zoo-sparkle-delay", `${(index % 5) * 45}ms`);
    piece.style.setProperty("--zoo-sparkle-spin", `${Math.round(Math.random() * 360 - 180)}deg`);
    container.append(piece);
  }
}

export function renderZooRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn, showAttiziTryAgain,
}) {
  const promptText = prompt?.text ?? `Who says “${answer.sound}”?`;
  board.innerHTML = `
    <div class="zoo-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="zoo-prompt">
      <h2 id="zoo-prompt">${promptText}</h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="zoo-scene">
      ${backdropSvg}
      <div class="zoo-animals" role="group" aria-labelledby="zoo-prompt"></div>
      <div class="zoo-attizi" data-mood="hidden" aria-hidden="true">
        <div class="zoo-attizi-bubble"></div>
        <img class="zoo-attizi-img" src="./assets/images/attizi.webp" width="160" height="160" alt="">
      </div>
    </div>
    <p class="zoo-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const animalsContainer = board.querySelector(".zoo-animals");
  const attizi = board.querySelector(".zoo-attizi");
  const attiziBubble = board.querySelector(".zoo-attizi-bubble");
  const feedback = board.querySelector(".zoo-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();
  const buttons = [];
  let busy = false;
  let disposed = false;

  updateStars(stars, round, total);
  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  function soundEnabled() {
    if (typeof isSoundOn === "function") return Boolean(isSoundOn());
    if (typeof isSoundOn === "boolean") return isSoundOn;
    return true;
  }

  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function waitForClip(audio, minDelay, maxExtra, done) {
    const startDelay = soundEnabled() && audio ? minDelay : Math.min(minDelay, reducedMotion ? 600 : 950);
    const deadline = performance.now() + startDelay + maxExtra;
    function poll() {
      if (disposed) return;
      if (audio && !audio.paused && !audio.ended && performance.now() < deadline) {
        schedule(poll, 75);
        return;
      }
      done();
    }
    schedule(poll, startDelay);
  }

  function setBusy(locked) {
    busy = locked;
    repeat.disabled = locked;
    for (const button of buttons) {
      button.disabled = locked;
    }
  }

  function handleChoice(option, button, sparkles) {
    if (busy || disposed) return;
    setBusy(true);

    if (option === answer) {
      button.dataset.result = "correct";
      if (!reducedMotion) spawnGlitter(sparkles);
      attiziBubble.textContent = "Yay! That’s right!";
      attizi.dataset.mood = "yay";
      feedback.textContent = `Yay! That’s right! The ${answer.label.toLowerCase()} says ${answer.sound}!`;
      const yayAudio = playClip("zoo-yay.mp3");

      waitForClip(yayAudio, reducedMotion ? 750 : 1250, 2600, () => {
        button.dataset.speaking = "true";
        updateStars(stars, round + 1, total);
        const animalAudio = playClip(`zoo-sound-${answer.id}.mp3`);
        waitForClip(animalAudio, reducedMotion ? 650 : 950, 2200, () => {
          schedule(advanceRound, reducedMotion ? 200 : 350);
        });
      });
      return;
    }

    button.dataset.result = "wrong";
    attizi.dataset.mood = "hidden";
    feedback.textContent = "Oops, not that one! Try again!";
    const tryAgainAudio = showAttiziTryAgain ? showAttiziTryAgain("Oops! Try again!", null) : playClip("attizi-try-again.mp3");

    waitForClip(tryAgainAudio, reducedMotion ? 850 : 1550, 2800, () => {
      delete button.dataset.result;
      feedback.textContent = "";
      setBusy(false);
      readPrompt();
    });
  }

  for (const option of options) {
    const slot = document.createElement("div");
    slot.className = "zoo-slot";
    const button = document.createElement("button");
    button.className = "zoo-animal";
    button.type = "button";
    button.setAttribute("aria-label", option.label);
    button.innerHTML = `
      ${animalSvgs[option.id] ?? ""}
      <span class="zoo-animal-label">${option.label}</span>`;
    const sparkles = document.createElement("div");
    sparkles.className = "zoo-sparkles";
    sparkles.setAttribute("aria-hidden", "true");
    button.addEventListener("click", () => handleChoice(option, button, sparkles));
    slot.append(button, sparkles);
    animalsContainer.append(slot);
    buttons.push(button);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", readPrompt);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}
