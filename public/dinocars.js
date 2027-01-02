export const dinoCarOptions = [
  { id: "trex", label: "T. rex", color: "#57b954", shade: "#3e943b", accent: "#d9f0a3" },
  { id: "bronto", label: "Brontosaurus", color: "#4c91ec", shade: "#2f6ec4", accent: "#c5e2ff" },
  { id: "stego", label: "Stegosaurus", color: "#f78b32", shade: "#cf6814", accent: "#ffd84d" },
  { id: "tricera", label: "Triceratops", color: "#9c67d7", shade: "#7340b0", accent: "#e4d0fa" },
  { id: "ptero", label: "Pterodactyl", color: "#ed4b42", shade: "#c23129", accent: "#ffc2b8" },
];

const carPalettes = [
  { body: "#ed4b42", shade: "#c23129", stripe: "#ffd84d", seat: "#5e3d6e" },
  { body: "#4c91ec", shade: "#2c6bc0", stripe: "#fffdf8", seat: "#47345e" },
  { body: "#f4bd3f", shade: "#cc9114", stripe: "#ed4b42", seat: "#5e3d6e" },
  { body: "#35b8a0", shade: "#228b78", stripe: "#fffdf8", seat: "#47345e" },
  { body: "#9c67d7", shade: "#7340b0", stripe: "#ffd84d", seat: "#3f2b57" },
];

const confettiColors = ["#ed4b42", "#f4bd3f", "#4c91ec", "#9c67d7", "#57b954", "#f78b32"];

export const dinoCarsArt = `<span class="dinocars-card-art" aria-hidden="true">
  <svg viewBox="0 0 82 82" width="82" height="82" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="56" width="74" height="18" rx="9" fill="#6b6778" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M14 65H24M36 65H46M58 65H68" stroke="#ffd84d" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M27 38C27 28 31 19 37 16C42 13 49 15 51 20C53 24 49 28 45 28L41 28L40 42H27V38Z" fill="#57b954" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="44" cy="21" r="2.2" fill="#fffdf8" stroke="#2d2142" stroke-width="1.4"/>
    <circle cx="44.8" cy="21" r="1" fill="#2d2142"/>
    <path d="M12 43C12 39 16 37 22 37H27L31 44H50L54 37H64C69 37 72 41 72 46V55C72 57 70 59 68 59H14C12 59 10 57 10 55V47C10 45 11 44 12 43Z" fill="#ed4b42" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M51 37L56 26H60L57 37" fill="#bfe9ff" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="13" y="48" width="56" height="4.5" rx="2.2" fill="#ffd84d"/>
    <circle cx="24" cy="59" r="8.5" fill="#3a3548" stroke="#2d2142" stroke-width="2.6"/>
    <circle cx="24" cy="59" r="3.6" fill="#d9d5e6" stroke="#2d2142" stroke-width="1.8"/>
    <circle cx="59" cy="59" r="8.5" fill="#3a3548" stroke="#2d2142" stroke-width="2.6"/>
    <circle cx="59" cy="59" r="3.6" fill="#d9d5e6" stroke="#2d2142" stroke-width="1.8"/>
  </svg>
</span>`;

let sfxContext;

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function getSfxContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctx();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function trackNode(node, activeNodes, cleanupNodes = []) {
  activeNodes.add(node);
  node.addEventListener("ended", () => {
    activeNodes.delete(node);
    try { node.disconnect(); } catch {}
    for (const extra of cleanupNodes) {
      try { extra.disconnect(); } catch {}
    }
  }, { once: true });
}

function playHopPop(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(gain).connect(ctx.destination);
  trackNode(osc, activeNodes, [gain]);
  osc.start(now);
  osc.stop(now + 0.18);
}

function playCarHonk(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  for (const delay of [0, 0.15]) {
    const t0 = now + delay;
    for (const freq of [440, 554.37]) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.96, t0 + 0.1);
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, t0);
      filter.Q.value = 1.6;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.11, t0 + 0.012);
      gain.gain.setValueAtTime(0.1, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      trackNode(osc, activeNodes, [filter, gain]);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    }
  }
}

function playCarZoom(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const engineFilter = ctx.createBiquadFilter();
  engineFilter.type = "lowpass";
  engineFilter.Q.value = 2.6;
  engineFilter.frequency.setValueAtTime(280, now);
  engineFilter.frequency.exponentialRampToValueAtTime(1050, now + 0.18);
  engineFilter.frequency.exponentialRampToValueAtTime(520, now + 0.27);
  engineFilter.frequency.exponentialRampToValueAtTime(1850, now + 0.88);
  engineFilter.frequency.exponentialRampToValueAtTime(420, now + 1.08);

  const engineGain = ctx.createGain();
  engineGain.gain.setValueAtTime(0.001, now);
  engineGain.gain.linearRampToValueAtTime(0.28, now + 0.05);
  engineGain.gain.setValueAtTime(0.26, now + 0.72);
  engineGain.gain.exponentialRampToValueAtTime(0.001, now + 1.08);

  const chugLfo = ctx.createOscillator();
  const chugDepth = ctx.createGain();
  chugLfo.type = "sine";
  chugLfo.frequency.setValueAtTime(22, now);
  chugLfo.frequency.exponentialRampToValueAtTime(48, now + 0.92);
  chugDepth.gain.setValueAtTime(110, now);
  chugLfo.connect(chugDepth).connect(engineFilter.frequency);
  trackNode(chugLfo, activeNodes, [chugDepth]);
  chugLfo.start(now);
  chugLfo.stop(now + 1.1);

  engineFilter.connect(engineGain).connect(ctx.destination);

  const voices = [
    { type: "sawtooth", base: 58, rev: 112, shift: 82, peak: 225, level: 0.45 },
    { type: "sawtooth", base: 87, rev: 168, shift: 123, peak: 338, level: 0.32 },
    { type: "triangle", base: 44, rev: 84, shift: 62, peak: 168, level: 0.4 },
  ];
  voices.forEach(({ type, base, rev, shift, peak, level }, idx) => {
    const osc = ctx.createOscillator();
    const voiceGain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(rev, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(shift, now + 0.27);
    osc.frequency.exponentialRampToValueAtTime(peak, now + 0.92);
    osc.frequency.exponentialRampToValueAtTime(peak * 0.78, now + 1.08);
    voiceGain.gain.setValueAtTime(level, now);
    osc.connect(voiceGain).connect(engineFilter);
    trackNode(osc, activeNodes, idx === 0 ? [voiceGain, engineFilter, engineGain] : [voiceGain]);
    osc.start(now);
    osc.stop(now + 1.1);
  });

  const roarLen = Math.floor(ctx.sampleRate * 1.02);
  const buffer = ctx.createBuffer(1, roarLen, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < roarLen; i++) {
    const p = i / roarLen;
    data[i] = (Math.random() * 2 - 1) * Math.sin(p * Math.PI);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const exhaustFilter = ctx.createBiquadFilter();
  exhaustFilter.type = "bandpass";
  exhaustFilter.frequency.setValueAtTime(190, now);
  exhaustFilter.frequency.exponentialRampToValueAtTime(760, now + 0.88);
  exhaustFilter.Q.value = 1.1;
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.22, now + 0.08);
  noiseGain.gain.setValueAtTime(0.18, now + 0.65);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.02);
  noise.connect(exhaustFilter).connect(noiseGain).connect(ctx.destination);
  trackNode(noise, activeNodes, [exhaustFilter, noiseGain]);
  noise.start(now);
}

function renderDinoSvg(dino) {
  switch (dino.id) {
    case "trex":
      return `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 66C20 62 29 63 36 58C38 42 44 32 54 24C56 15 64 11 76 11H96C104 11 108 17 108 24C108 31 103 36 95 36H83V40H92C96 40 98 43 96 46C93 49 85 49 77 48C78 52 79 56 79 62L88 61C91 61 93 64 91 67C89 69 84 69 78 69C77 78 74 86 70 92H56L54 80H44L41 92H27C29 83 31 76 31 72C22 75 13 73 10 69C9 68 10 66.5 12 66Z" fill="${dino.color}" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
        <path class="dino-detail" d="M62 49C69 52 73 61 71 75H55C57 65 57 56 62 49Z" fill="${dino.accent}"/>
        <path class="dino-detail" d="M84 36L88 41L92 36" fill="#fffdf8" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
        <circle class="dino-detail" cx="76" cy="22" r="6" fill="#fffdf8" stroke="#2d2142" stroke-width="2.6"/>
        <circle class="dino-detail" cx="78" cy="22" r="2.7" fill="#2d2142"/>
        <circle class="dino-detail" cx="79" cy="20.8" r="1" fill="#fffdf8"/>
        <circle class="dino-detail" cx="98" cy="20" r="1.8" fill="#2d2142"/>
        <circle class="dino-detail" cx="70" cy="30" r="3.4" fill="#f79bb4" opacity=".65"/>
      </svg>`;

    case "bronto":
      return `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 76C18 76 26 70 32 61C38 52 49 48 61 50C67 36 72 20 82 12C88 8 98 8 104 13C109 17 109 25 103 29C98 32 91 31 87 28C81 36 79 49 77 63C76 74 73 84 70 92H57L56 79H45L43 92H30C30 84 30 78 30 75C22 81 12 83 8 80C6 78.5 6.5 76 8 76Z" fill="${dino.color}" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
        <path class="dino-detail" d="M40 69C46 61 60 60 68 68V78H41C40 75 40 72 40 69Z" fill="${dino.accent}"/>
        <circle class="dino-detail" cx="94" cy="18" r="5" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
        <circle class="dino-detail" cx="95.8" cy="18" r="2.3" fill="#2d2142"/>
        <circle class="dino-detail" cx="96.6" cy="17" r=".9" fill="#fffdf8"/>
        <path class="dino-detail" d="M97 25C100 26.5 103 25.5 105 23.5" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
        <circle class="dino-detail" cx="89" cy="24" r="3" fill="#f79bb4" opacity=".65"/>
        <circle class="dino-detail" cx="48" cy="58" r="3.4" fill="${dino.shade}" opacity=".55"/>
        <circle class="dino-detail" cx="58" cy="56" r="2.6" fill="${dino.shade}" opacity=".55"/>
      </svg>`;

    case "stego":
      return `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M35 45L30 27L46 37L51 16L63 32L74 16L79 37L92 28L87 47Z" fill="${dino.accent}" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M10 61L20 53L16 66L26 57L23 68" fill="${dino.accent}" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M12 71C22 65 30 57 36 47C45 34 65 31 79 41C87 46 92 52 98 53C106 54 111 59 111 65C111 71 105 75 97 75C90 75 85 73 82 72C81 80 79 86 76 92H63L62 80H47L45 92H32C32 84 32 78 32 74C23 78 14 78 10 75C8.5 74 9.5 72 12 71Z" fill="${dino.color}" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
        <path class="dino-detail" d="M40 72C48 66 64 66 74 73V80H41L40 72Z" fill="#ffe4b5"/>
        <circle class="dino-detail" cx="98" cy="61" r="4.8" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
        <circle class="dino-detail" cx="99.6" cy="61" r="2.2" fill="#2d2142"/>
        <circle class="dino-detail" cx="100.4" cy="60" r=".8" fill="#fffdf8"/>
        <path class="dino-detail" d="M100 68C103 69.5 106 68.5 108 67" stroke="#2d2142" stroke-width="2.2" stroke-linecap="round"/>
        <circle class="dino-detail" cx="92" cy="67" r="3" fill="#f79bb4" opacity=".65"/>
      </svg>`;

    case "tricera":
      return `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M84 38L108 22L94 46Z" fill="#fffdf8" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M98 51L113 43L105 58Z" fill="#fffdf8" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M62 21C69 14 79 16 83 24C89 23 94 29 91 36C96 41 94 50 86 52L65 55L57 38C55 30 57 24 62 21Z" fill="${dino.accent}" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M12 72C21 68 27 60 33 52C41 42 56 39 70 43C77 38 89 40 97 48C105 55 108 63 106 69C104 75 96 77 88 76C84 76 81 75 78 74C77 81 75 87 72 92H59L58 80H44L42 92H29C29 84 29 78 29 75C21 79 13 78 10 75C8.5 74 9.5 73 12 72Z" fill="${dino.color}" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
        <path d="M77 35L97 19L86 43Z" fill="#fffdf8" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
        <circle class="dino-detail" cx="87" cy="55" r="5" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
        <circle class="dino-detail" cx="88.8" cy="55" r="2.3" fill="#2d2142"/>
        <circle class="dino-detail" cx="89.6" cy="54" r=".9" fill="#fffdf8"/>
        <path class="dino-detail" d="M92 67C96 68.5 100 67.5 103 65" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
        <circle class="dino-detail" cx="81" cy="63" r="3.2" fill="#f79bb4" opacity=".65"/>
      </svg>`;

    case "ptero":
      return `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M58 51C46 28 24 14 8 18C16 32 14 48 26 58C36 66 47 64 56 61Z" fill="${dino.shade}" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M62 50C74 26 95 14 112 19C103 33 105 49 93 58C83 66 72 64 63 61Z" fill="${dino.color}" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M35 28L58 31C64 29 72 32 76 38L108 42L78 51C77 56 74 60 71 63C71 74 68 83 65 90H54L53 76C48 72 46 64 47 56C47 48 50 42 54 38L35 28Z" fill="${dino.color}" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
        <ellipse class="dino-detail" cx="59" cy="64" rx="8" ry="11" fill="${dino.accent}"/>
        <circle class="dino-detail" cx="68" cy="41" r="4.8" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
        <circle class="dino-detail" cx="69.6" cy="41" r="2.2" fill="#2d2142"/>
        <circle class="dino-detail" cx="70.4" cy="40" r=".8" fill="#fffdf8"/>
        <circle class="dino-detail" cx="62" cy="48" r="2.8" fill="#f79bb4" opacity=".65"/>
      </svg>`;

    default:
      return "";
  }
}

function renderCarBackSvg(palette) {
  return `<svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M66 56C66 42 75 34 86 34H98C104 34 109 39 109 45V74H66V56Z" fill="${palette.seat}" stroke="#2d2142" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M168 58L182 26C184 22 188 20 192 22L196 24L183 62H168V58Z" fill="#bfe9ff" stroke="#2d2142" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M162 58L174 44" stroke="#2d2142" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="160" cy="54" rx="5" ry="11" transform="rotate(-24 160 54)" fill="none" stroke="#2d2142" stroke-width="4.5"/>
  </svg>`;
}

function renderCarFrontSvg(palette) {
  return `<svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M26 60C26 52 34 46 46 46H74L84 62H168L182 46H228C246 46 258 56 260 72V86C260 92 255 96 248 96H34C27 96 22 92 22 86V68C22 64 23.5 61.5 26 60Z" fill="${palette.body}" stroke="#2d2142" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M26 78H256V86C256 90 253 93 248 93H34C29 93 26 90 26 86V78Z" fill="${palette.shade}"/>
    <rect x="30" y="69" width="222" height="9" rx="4.5" fill="${palette.stripe}"/>
    <rect x="242" y="59" width="16" height="10" rx="5" fill="#fff7b8" stroke="#2d2142" stroke-width="3.2"/>
    <rect x="19" y="61" width="10" height="10" rx="4" fill="#ff7d75" stroke="#2d2142" stroke-width="3"/>
    <path d="M18 82H30M250 82H264" stroke="#d9d5e6" stroke-width="6" stroke-linecap="round"/>
    <path d="M18 82H30M250 82H264" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
}

function renderWheelSvg() {
  return `<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="25" fill="#3a3548" stroke="#2d2142" stroke-width="4.5"/>
    <circle cx="30" cy="30" r="13" fill="#e6e2f2" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="30" cy="30" r="4.5" fill="#5e5773"/>
    <path d="M30 18V23M30 37V42M18 30H23M37 30H42" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function spawnBurst(container, count, className, configure) {
  container.replaceChildren();
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.className = className;
    configure(bit, i);
    container.append(bit);
  }
}

export function renderDinoCarsRound(board, {
  title,
  round,
  total,
  answer,
  options,
  prompt,
  readPrompt,
  updatePromptControl,
  advanceRound,
  isSoundOn,
  showAttiziTryAgain,
}) {
  let disposed = false;
  let busy = false;
  let solved = false;
  let dragState = null;
  const timers = new Set();
  const animations = new Set();
  const activeNodes = new Set();
  const palette = carPalettes[round % carPalettes.length];

  function soundEnabled() {
    return isSoundOn?.() ?? true;
  }

  function later(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, ms);
    timers.add(id);
    return id;
  }

  board.innerHTML = `
    <div class="dinocars-playfield">
      <div class="dinocars-heading">
        <h1 id="game-title" tabindex="-1">${title}</h1>
        <div class="progress-stars" aria-label="${round} of ${total} stars">${"★".repeat(round)}${"☆".repeat(total - round)}</div>
      </div>
      <div class="dinocars-prompt">
        <h2>${prompt.text}</h2>
        <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      </div>
      <div class="dinocars-stage">
        <div class="dinocars-sky" aria-hidden="true">
          <div class="dinocars-sun"></div>
          <div class="dinocars-cloud dinocars-cloud-1"></div>
          <div class="dinocars-cloud dinocars-cloud-2"></div>
        </div>
        <div class="dinocars-hills" aria-hidden="true">
          <div class="dinocars-hill dinocars-hill-1"></div>
          <div class="dinocars-hill dinocars-hill-2"></div>
        </div>
        <div class="dinocars-road" aria-hidden="true">
          <div class="dinocars-road-dashes"></div>
        </div>
        <div class="dinocars-car" data-state="entering" data-hovered="false" aria-hidden="true">
          <div class="dinocars-exhaust"></div>
          <div class="dinocars-car-back">${renderCarBackSvg(palette)}</div>
          <div class="dinocars-seat" data-filled="false">
            <div class="dinocars-silhouette">${renderDinoSvg(answer)}</div>
            <div class="dinocars-driver"></div>
          </div>
          <div class="dinocars-car-front">${renderCarFrontSvg(palette)}</div>
          <div class="dinocars-wheel dinocars-wheel-back">${renderWheelSvg()}</div>
          <div class="dinocars-wheel dinocars-wheel-front">${renderWheelSvg()}</div>
        </div>
        <div class="dinocars-confetti" aria-hidden="true"></div>
      </div>
      <div class="dinocars-tray" role="group" aria-label="Dinosaur choices"></div>
      <p class="feedback dinocars-feedback" role="status"></p>
    </div>`;

  const starsEl = board.querySelector(".progress-stars");
  const repeatBtn = board.querySelector(".repeat-button");
  const stageEl = board.querySelector(".dinocars-stage");
  const carEl = board.querySelector(".dinocars-car");
  const seatEl = board.querySelector(".dinocars-seat");
  const driverEl = board.querySelector(".dinocars-driver");
  const exhaustEl = board.querySelector(".dinocars-exhaust");
  const confettiEl = board.querySelector(".dinocars-confetti");
  const trayEl = board.querySelector(".dinocars-tray");
  const feedbackEl = board.querySelector(".dinocars-feedback");

  updatePromptControl(repeatBtn);
  repeatBtn.addEventListener("click", readPrompt);

  later(() => {
    carEl.dataset.state = "idle";
  }, reducedMotion() ? 0 : 540);

  function setTrayDisabled(disabled) {
    for (const entry of choiceEntries) {
      entry.el.disabled = disabled || entry.used;
    }
  }

  function isOverCar(clientX, clientY) {
    const rect = carEl.getBoundingClientRect();
    const pad = 28;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  }

  function springBack(entry, dx, dy) {
    entry.el.classList.remove("is-dragging");
    if (reducedMotion() || (Math.abs(dx) < 2 && Math.abs(dy) < 2)) {
      entry.el.style.transform = "";
      return;
    }
    const anim = entry.el.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(1.06)` },
        { transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      { duration: 220, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    animations.add(anim);
    anim.onfinish = () => {
      animations.delete(anim);
      entry.el.style.transform = "";
    };
    anim.oncancel = () => {
      animations.delete(anim);
      entry.el.style.transform = "";
    };
  }

  function flyDinoToSeat(entry, startOffset, onArrive) {
    entry.el.classList.remove("is-dragging");
    if (reducedMotion()) {
      entry.el.style.transform = "";
      onArrive();
      return;
    }
    const dinoRect = entry.el.getBoundingClientRect();
    const seatRect = seatEl.getBoundingClientRect();
    const targetDx = startOffset.x + (seatRect.left + seatRect.width / 2) - (dinoRect.left + dinoRect.width / 2);
    const targetDy = startOffset.y + (seatRect.top + seatRect.height / 2) - (dinoRect.top + dinoRect.height / 2);

    const anim = entry.el.animate(
      [
        { transform: `translate3d(${startOffset.x}px, ${startOffset.y}px, 0) scale(1.06)`, opacity: 1 },
        { transform: `translate3d(${targetDx}px, ${targetDy - 24}px, 0) scale(0.95)`, opacity: 1, offset: 0.72 },
        { transform: `translate3d(${targetDx}px, ${targetDy}px, 0) scale(0.84)`, opacity: 0.2 },
      ],
      { duration: 280, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    animations.add(anim);
    anim.onfinish = () => {
      animations.delete(anim);
      entry.el.style.transform = "";
      onArrive();
    };
    anim.oncancel = () => {
      animations.delete(anim);
      entry.el.style.transform = "";
      onArrive();
    };
  }

  function triggerWin(entry) {
    solved = true;
    entry.used = true;
    entry.el.dataset.used = "true";
    seatEl.dataset.filled = "true";
    driverEl.innerHTML = renderDinoSvg(answer);
    carEl.dataset.state = "seated";
    playHopPop(soundEnabled(), activeNodes);
    feedbackEl.textContent = "Zoom, zoom!";

    starsEl.textContent = "★".repeat(round + 1) + "☆".repeat(total - round - 1);
    starsEl.setAttribute("aria-label", `${round + 1} of ${total} stars`);

    spawnBurst(confettiEl, 18, "dinocars-confetti-bit", (bit, i) => {
      bit.style.background = confettiColors[i % confettiColors.length];
      bit.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
      bit.style.setProperty("--dy", `${-40 - Math.random() * 120}px`);
      bit.style.setProperty("--rot", `${(Math.random() - 0.5) * 520}deg`);
      bit.style.animationDelay = `${(i % 5) * 28}ms`;
    });

    later(() => {
      carEl.dataset.state = "zooming";
      playCarZoom(soundEnabled(), activeNodes);
      spawnBurst(exhaustEl, 6, "dinocars-puff", (puff, i) => {
        puff.style.setProperty("--py", `${-10 - (i % 3) * 14}px`);
        puff.style.animationDelay = `${i * 70}ms`;
      });
    }, reducedMotion() ? 180 : 320);

    later(() => {
      advanceRound();
    }, reducedMotion() ? 700 : 1450);
  }

  function triggerWrong(entry, startOffset) {
    playCarHonk(soundEnabled(), activeNodes);
    carEl.dataset.state = "honk";
    entry.el.dataset.result = "wrong";
    feedbackEl.textContent = "Oops, try another dinosaur!";
    springBack(entry, startOffset.x, startOffset.y);

    if (typeof showAttiziTryAgain === "function") {
      showAttiziTryAgain("Oops, not that one!", () => {
        readPrompt?.();
      });
    }

    later(() => {
      if (carEl.dataset.state === "honk") carEl.dataset.state = "idle";
      delete entry.el.dataset.result;
      busy = false;
      setTrayDisabled(false);
    }, 620);
  }

  function submitChoice(entry, startOffset = { x: 0, y: 0 }) {
    if (busy || solved || entry.used) return;
    busy = true;
    setTrayDisabled(true);

    if (entry.item.id === answer.id) {
      flyDinoToSeat(entry, startOffset, () => {
        if (!disposed) triggerWin(entry);
      });
    } else {
      triggerWrong(entry, startOffset);
    }
  }

  const choiceEntries = options.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dinocars-choice";
    button.dataset.used = "false";
    button.setAttribute("aria-label", item.label);
    button.innerHTML = `<span class="dinocars-choice-art" aria-hidden="true">${renderDinoSvg(item)}</span>`;

    const entry = {
      item,
      el: button,
      used: false,
      handledPointer: false,
    };

    button.addEventListener("pointerdown", (event) => {
      if (busy || solved || entry.used || !event.isPrimary) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      button.setPointerCapture?.(event.pointerId);
      dragState = {
        id: event.pointerId,
        entry,
        startX: event.clientX,
        startY: event.clientY,
        dx: 0,
        dy: 0,
        moved: false,
      };
    });

    button.addEventListener("pointermove", (event) => {
      if (!dragState || dragState.entry !== entry || event.pointerId !== dragState.id) return;
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      dragState.dx = dx;
      dragState.dy = dy;
      if (!dragState.moved && Math.hypot(dx, dy) > 8) {
        dragState.moved = true;
        button.classList.add("is-dragging");
      }
      if (dragState.moved) {
        button.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.08)`;
        carEl.dataset.hovered = String(isOverCar(event.clientX, event.clientY));
      }
    });

    function finishPointer(event, cancelled) {
      if (!dragState || dragState.entry !== entry || event.pointerId !== dragState.id) return;
      const { dx, dy, moved } = dragState;
      dragState = null;
      carEl.dataset.hovered = "false";
      button.releasePointerCapture?.(event.pointerId);

      if (cancelled) {
        springBack(entry, dx, dy);
        return;
      }

      entry.handledPointer = true;
      later(() => {
        entry.handledPointer = false;
      }, 0);

      if (!moved) {
        submitChoice(entry);
        return;
      }

      if (isOverCar(event.clientX, event.clientY)) {
        submitChoice(entry, { x: dx, y: dy });
        return;
      }
      springBack(entry, dx, dy);
    }

    button.addEventListener("pointerup", (event) => finishPointer(event, false));
    button.addEventListener("pointercancel", (event) => finishPointer(event, true));
    button.addEventListener("click", () => {
      if (entry.handledPointer) return;
      submitChoice(entry);
    });

    trayEl.append(button);
    return entry;
  });

  function cancelOnPinch(event) {
    if (event.touches.length > 1 && dragState) {
      const { entry, dx, dy } = dragState;
      dragState = null;
      carEl.dataset.hovered = "false";
      springBack(entry, dx, dy);
    }
  }

  window.addEventListener("touchstart", cancelOnPinch, { passive: true });
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const anim of animations) anim.cancel();
    animations.clear();
    for (const node of activeNodes) {
      try { node.stop(); } catch {}
    }
    activeNodes.clear();
    window.removeEventListener("touchstart", cancelOnPinch);
    stageEl.replaceChildren();
    trayEl.replaceChildren();
  };
}
