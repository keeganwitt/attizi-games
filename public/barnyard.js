export const barnyardAnimals = [
  { id: "cow", label: "Cow", sound: "moo" },
  { id: "duck", label: "Duck", sound: "quack" },
  { id: "dog", label: "Dog", sound: "woof" },
  { id: "cat", label: "Cat", sound: "meow" },
  { id: "pig", label: "Pig", sound: "oink" },
  { id: "sheep", label: "Sheep", sound: "baa" },
];

export const barnyardArt = `<svg class="barnyard-card-art" viewBox="0 0 100 100" width="82" height="82" aria-hidden="true">
  <rect x="4" y="4" width="92" height="92" rx="22" fill="#d8f1ff" stroke="#2d2142" stroke-width="3"/>
  <circle cx="77" cy="24" r="9" fill="#ffd966" stroke="#2d2142" stroke-width="2.5"/>
  <path d="M5 76 Q32 68 55 74 T95 74 L95 94 Q95 96 93 96 L7 96 Q5 96 5 94 Z" fill="#a8d878"/>
  <path d="M22 46 L50 22 L78 46 L74 82 L26 82 Z" fill="#e55a54" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
  <path d="M16 49 L32 30 L50 18 L68 30 L84 49" fill="none" stroke="#fff8ec" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M16 49 L32 30 L50 18 L68 30 L84 49" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="43" y="34" width="14" height="12" rx="4" fill="#6b4464" stroke="#fff8ec" stroke-width="2.5"/>
  <rect x="43" y="34" width="14" height="12" rx="4" fill="none" stroke="#2d2142" stroke-width="2"/>
  <rect x="36" y="54" width="28" height="28" rx="3" fill="#c9403c" stroke="#fff8ec" stroke-width="3"/>
  <path d="M36 54 L64 82 M64 54 L36 82 M50 54 L50 82" stroke="#fff8ec" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="36" y="54" width="28" height="28" rx="3" fill="none" stroke="#2d2142" stroke-width="2.5"/>
</svg>`;

const backdropSvg = `<svg class="barnyard-backdrop" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="barnyard-sky-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9ebff"/>
      <stop offset="100%" stop-color="#eef9ff"/>
    </linearGradient>
  </defs>
  <rect width="800" height="420" fill="url(#barnyard-sky-grad)"/>
  <circle cx="690" cy="76" r="36" fill="#ffe074" stroke="#2d2142" stroke-width="3.5"/>
  <g fill="#ffffff" stroke="#c2e0f4" stroke-width="2">
    <path d="M78 88 a22 22 0 0 1 20 -24 a26 26 0 0 1 48 -4 a20 20 0 0 1 18 28 Z"/>
    <path d="M462 68 a18 18 0 0 1 18 -20 a22 22 0 0 1 42 -2 a17 17 0 0 1 14 22 Z"/>
  </g>
  <path d="M-20 250 Q180 185 400 228 T820 215 L820 420 L-20 420 Z" fill="#cde89e"/>
  <g transform="translate(88 94)">
    <path d="M18 68 L84 18 L150 68 L142 150 L26 150 Z" fill="#e55a54" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M8 74 L44 34 L84 10 L124 34 L160 74" fill="none" stroke="#fff8ec" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 74 L44 34 L84 10 L124 34 L160 74" fill="none" stroke="#2d2142" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="70" y="42" width="28" height="24" rx="7" fill="#6b4464" stroke="#fff8ec" stroke-width="3"/>
    <rect x="70" y="42" width="28" height="24" rx="7" fill="none" stroke="#2d2142" stroke-width="2.5"/>
    <rect x="52" y="84" width="64" height="66" rx="4" fill="#c9403c" stroke="#fff8ec" stroke-width="4"/>
    <path d="M52 84 L116 150 M116 84 L52 150 M84 84 L84 150" stroke="#fff8ec" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="52" y="84" width="64" height="66" rx="4" fill="none" stroke="#2d2142" stroke-width="3"/>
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
  cow: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M108 86 Q124 88 122 104" fill="none" stroke="#2d2142" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="122" cy="107" rx="5" ry="7" fill="#52465c" stroke="#2d2142" stroke-width="2.5"/>
    <ellipse cx="70" cy="94" rx="38" ry="28" fill="#fffaf0" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M44 82 Q58 76 56 96 Q44 104 38 92 Z" fill="#52465c"/>
    <path d="M84 88 Q98 82 100 100 Q88 108 80 96 Z" fill="#52465c"/>
    <rect x="44" y="108" width="12" height="20" rx="5" fill="#fffaf0" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="84" y="108" width="12" height="20" rx="5" fill="#fffaf0" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="44" y="120" width="12" height="8" rx="3" fill="#52465c" stroke="#2d2142" stroke-width="2.5"/>
    <rect x="84" y="120" width="12" height="8" rx="3" fill="#52465c" stroke="#2d2142" stroke-width="2.5"/>
    <path d="M46 32 Q38 14 52 18 Q50 28 56 32 Z" fill="#f7d58b" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M94 32 Q102 14 88 18 Q90 28 84 32 Z" fill="#f7d58b" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <ellipse cx="34" cy="48" rx="13" ry="8" transform="rotate(-18 34 48)" fill="#fffaf0" stroke="#2d2142" stroke-width="3.2"/>
    <ellipse cx="106" cy="48" rx="13" ry="8" transform="rotate(18 106 48)" fill="#fffaf0" stroke="#2d2142" stroke-width="3.2"/>
    <ellipse cx="34" cy="48" rx="7" ry="4" transform="rotate(-18 34 48)" fill="#f7b7c6"/>
    <ellipse cx="106" cy="48" rx="7" ry="4" transform="rotate(18 106 48)" fill="#f7b7c6"/>
    <rect x="41" y="28" width="58" height="52" rx="25" fill="#fffaf0" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M45 36 Q60 28 62 46 Q48 52 43 44 Z" fill="#52465c"/>
    <circle cx="56" cy="52" r="4.5" fill="#2d2142"/>
    <circle cx="84" cy="52" r="4.5" fill="#2d2142"/>
    <circle cx="54.5" cy="50.5" r="1.5" fill="#ffffff"/>
    <circle cx="82.5" cy="50.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="70" cy="69" rx="24" ry="15" fill="#f7bfd0" stroke="#2d2142" stroke-width="3.2"/>
    <circle cx="61" cy="67" r="3" fill="#2d2142"/>
    <circle cx="79" cy="67" r="3" fill="#2d2142"/>
    <path d="M64 75 Q70 80 76 75" fill="none" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`,
  duck: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M54 114 L46 128 L64 128 Z" fill="#f59a3d" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M84 114 L76 128 L94 128 Z" fill="#f59a3d" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M34 86 Q34 64 74 68 Q106 70 114 60 Q116 98 92 114 Q52 122 36 102 Z" fill="#ffe169" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M54 84 Q78 76 92 92 Q78 106 54 98 Z" fill="#f7cb4d" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M55 24 Q60 12 67 22 Q74 14 75 26" fill="none" stroke="#2d2142" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="60" cy="48" r="26" fill="#ffe169" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M36 46 Q18 46 18 55 Q18 64 40 62 Z" fill="#f59a3d" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M22 55 Q30 57 38 55" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="52" cy="44" r="4.8" fill="#2d2142"/>
    <circle cx="50.5" cy="42.5" r="1.6" fill="#ffffff"/>
    <ellipse cx="62" cy="54" rx="6" ry="3.8" fill="#f6a8b8" opacity="0.8"/>
  </svg>`,
  dog: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M104 92 Q124 78 122 64" fill="none" stroke="#2d2142" stroke-width="8" stroke-linecap="round"/>
    <path d="M104 92 Q124 78 122 64" fill="none" stroke="#e4a962" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="70" cy="96" rx="34" ry="26" fill="#e4a962" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="100" rx="18" ry="16" fill="#fff5df"/>
    <rect x="46" y="108" width="12" height="20" rx="6" fill="#e4a962" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="82" y="108" width="12" height="20" rx="6" fill="#e4a962" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="48" y="74" width="44" height="10" rx="5" fill="#e85d5a" stroke="#2d2142" stroke-width="3"/>
    <circle cx="70" cy="84" r="5" fill="#ffd966" stroke="#2d2142" stroke-width="2.5"/>
    <ellipse cx="36" cy="56" rx="13" ry="24" transform="rotate(14 36 56)" fill="#a8683a" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="104" cy="56" rx="13" ry="24" transform="rotate(-14 104 56)" fill="#a8683a" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="70" cy="50" r="28" fill="#e4a962" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="60" rx="18" ry="13" fill="#fff5df"/>
    <circle cx="57" cy="46" r="4.5" fill="#2d2142"/>
    <circle cx="83" cy="46" r="4.5" fill="#2d2142"/>
    <circle cx="55.5" cy="44.5" r="1.5" fill="#ffffff"/>
    <circle cx="81.5" cy="44.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="70" cy="56" rx="6.5" ry="4.8" fill="#2d2142"/>
    <path d="M62 64 Q70 70 78 64" fill="none" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M67 67 Q70 75 73 67" fill="#f58aa1" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  cat: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M100 104 Q124 98 122 72 Q120 60 112 64" fill="none" stroke="#2d2142" stroke-width="10" stroke-linecap="round"/>
    <path d="M100 104 Q124 98 122 72 Q120 60 112 64" fill="none" stroke="#f7b278" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="70" cy="98" rx="31" ry="26" fill="#f7b278" stroke="#2d2142" stroke-width="3.5"/>
    <ellipse cx="70" cy="102" rx="17" ry="15" fill="#fff3e2"/>
    <rect x="48" y="110" width="12" height="18" rx="6" fill="#f7b278" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="80" y="110" width="12" height="18" rx="6" fill="#f7b278" stroke="#2d2142" stroke-width="3.5"/>
    <polygon points="44,44 38,18 62,32" fill="#f7b278" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="96,44 102,18 78,32" fill="#f7b278" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="46,39 43,25 56,33" fill="#f8b4c4"/>
    <polygon points="94,39 97,25 84,33" fill="#f8b4c4"/>
    <ellipse cx="70" cy="54" rx="29" ry="25" fill="#f7b278" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M64 31 L64 40 M70 29 L70 40 M76 31 L76 40" stroke="#db8848" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="57" cy="52" r="4.5" fill="#2d2142"/>
    <circle cx="83" cy="52" r="4.5" fill="#2d2142"/>
    <circle cx="55.5" cy="50.5" r="1.5" fill="#ffffff"/>
    <circle cx="81.5" cy="50.5" r="1.5" fill="#ffffff"/>
    <polygon points="65,58 75,58 70,63" fill="#f0829c" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    <path d="M63 66 Q66.5 70 70 66 Q73.5 70 77 66" fill="none" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M46 56 L30 53 M46 61 L30 63 M94 56 L110 53 M94 61 L110 63" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  pig: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <path d="M106 94 Q120 92 118 82 Q112 78 112 86 Q116 90 124 84" fill="none" stroke="#2d2142" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="70" cy="95" rx="38" ry="28" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="46" y="110" width="12" height="18" rx="5" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="82" y="110" width="12" height="18" rx="5" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5"/>
    <path d="M44 38 Q30 20 48 22 Q56 28 54 36 Z" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M96 38 Q110 20 92 22 Q84 28 86 36 Z" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="70" cy="54" r="28" fill="#f9b9c8" stroke="#2d2142" stroke-width="3.5"/>
    <circle cx="56" cy="48" r="4.5" fill="#2d2142"/>
    <circle cx="84" cy="48" r="4.5" fill="#2d2142"/>
    <circle cx="54.5" cy="46.5" r="1.5" fill="#ffffff"/>
    <circle cx="82.5" cy="46.5" r="1.5" fill="#ffffff"/>
    <ellipse cx="48" cy="58" rx="5.5" ry="3.5" fill="#f28fa8" opacity="0.7"/>
    <ellipse cx="92" cy="58" rx="5.5" ry="3.5" fill="#f28fa8" opacity="0.7"/>
    <ellipse cx="70" cy="62" rx="15" ry="11" fill="#f495ae" stroke="#2d2142" stroke-width="3"/>
    <ellipse cx="64.5" cy="62" rx="2.5" ry="4" fill="#2d2142"/>
    <ellipse cx="75.5" cy="62" rx="2.5" ry="4" fill="#2d2142"/>
    <path d="M64 76 Q70 81 76 76" fill="none" stroke="#2d2142" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  sheep: `<svg class="barnyard-animal-svg" viewBox="0 0 140 140" aria-hidden="true">
    <rect x="48" y="108" width="11" height="20" rx="5" fill="#6b5c6e" stroke="#2d2142" stroke-width="3.5"/>
    <rect x="81" y="108" width="11" height="20" rx="5" fill="#6b5c6e" stroke="#2d2142" stroke-width="3.5"/>
    <g fill="#fffaf2" stroke="#2d2142" stroke-width="3.5">
      <circle cx="44" cy="92" r="18"/>
      <circle cx="96" cy="92" r="18"/>
      <circle cx="56" cy="78" r="20"/>
      <circle cx="84" cy="78" r="20"/>
      <circle cx="70" cy="100" r="22"/>
      <circle cx="70" cy="84" r="22"/>
    </g>
    <circle cx="56" cy="88" r="18" fill="#fffaf2"/>
    <circle cx="84" cy="88" r="18" fill="#fffaf2"/>
    <circle cx="70" cy="94" r="20" fill="#fffaf2"/>
    <ellipse cx="38" cy="54" rx="12" ry="7" transform="rotate(-18 38 54)" fill="#6b5c6e" stroke="#2d2142" stroke-width="3.2"/>
    <ellipse cx="102" cy="54" rx="12" ry="7" transform="rotate(18 102 54)" fill="#6b5c6e" stroke="#2d2142" stroke-width="3.2"/>
    <ellipse cx="70" cy="58" rx="24" ry="22" fill="#6b5c6e" stroke="#2d2142" stroke-width="3.5"/>
    <g fill="#fffaf2" stroke="#2d2142" stroke-width="3">
      <circle cx="57" cy="36" r="10"/>
      <circle cx="70" cy="33" r="11"/>
      <circle cx="83" cy="36" r="10"/>
    </g>
    <circle cx="70" cy="36" r="9" fill="#fffaf2"/>
    <circle cx="59" cy="55" r="4.2" fill="#ffffff"/>
    <circle cx="81" cy="55" r="4.2" fill="#ffffff"/>
    <circle cx="59" cy="55" r="2.3" fill="#2d2142"/>
    <circle cx="81" cy="55" r="2.3" fill="#2d2142"/>
    <ellipse cx="52" cy="63" rx="4.5" ry="2.8" fill="#f3a6b8" opacity="0.75"/>
    <ellipse cx="88" cy="63" rx="4.5" ry="2.8" fill="#f3a6b8" opacity="0.75"/>
    <path d="M64 66 Q70 71 76 66" fill="none" stroke="#fffaf2" stroke-width="2.6" stroke-linecap="round"/>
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
    piece.className = index % 3 === 0 ? "barnyard-sparkle barnyard-sparkle-star" : "barnyard-sparkle";
    const angle = (index / 20) * Math.PI * 2 + (Math.random() * 0.25 - 0.125);
    const distance = 46 + Math.random() * 52;
    piece.style.setProperty("--barnyard-sparkle-color", sparkleColors[index % sparkleColors.length]);
    piece.style.setProperty("--barnyard-sparkle-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--barnyard-sparkle-y", `${Math.sin(angle) * distance - 10}px`);
    piece.style.setProperty("--barnyard-sparkle-delay", `${(index % 5) * 45}ms`);
    piece.style.setProperty("--barnyard-sparkle-spin", `${Math.round(Math.random() * 360 - 180)}deg`);
    container.append(piece);
  }
}

export function renderBarnyardRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn, showAttiziTryAgain,
}) {
  const promptText = prompt?.text ?? `Who says “${answer.sound}”?`;
  board.innerHTML = `
    <div class="barnyard-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="barnyard-prompt">
      <h2 id="barnyard-prompt">${promptText}</h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="barnyard-scene">
      ${backdropSvg}
      <div class="barnyard-animals" role="group" aria-labelledby="barnyard-prompt"></div>
      <div class="barnyard-attizi" data-mood="hidden" aria-hidden="true">
        <div class="barnyard-attizi-bubble"></div>
        <img class="barnyard-attizi-img" src="./assets/images/attizi.webp" width="160" height="160" alt="">
      </div>
    </div>
    <p class="barnyard-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const animalsContainer = board.querySelector(".barnyard-animals");
  const attizi = board.querySelector(".barnyard-attizi");
  const attiziBubble = board.querySelector(".barnyard-attizi-bubble");
  const feedback = board.querySelector(".barnyard-feedback");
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
      const yayAudio = playClip("barnyard-yay.mp3");

      waitForClip(yayAudio, reducedMotion ? 750 : 1250, 2600, () => {
        button.dataset.speaking = "true";
        updateStars(stars, round + 1, total);
        const animalAudio = playClip(`barnyard-sound-${answer.id}.mp3`);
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
    slot.className = "barnyard-slot";
    const button = document.createElement("button");
    button.className = "barnyard-animal";
    button.type = "button";
    button.setAttribute("aria-label", option.label);
    button.innerHTML = `
      ${animalSvgs[option.id] ?? ""}
      <span class="barnyard-animal-label">${option.label}</span>`;
    const sparkles = document.createElement("div");
    sparkles.className = "barnyard-sparkles";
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
