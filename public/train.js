export const trainColorOptions = [
  { label: "Red", color: "#ed4b42", shade: "#c23129", mode: "colors" },
  { label: "Blue", color: "#4c91ec", shade: "#2c6bc0", mode: "colors" },
  { label: "Yellow", color: "#f4bd3f", shade: "#cc9114", mode: "colors" },
  { label: "Green", color: "#57b954", shade: "#369034", mode: "colors" },
  { label: "Purple", color: "#9c67d7", shade: "#7340b0", mode: "colors" },
  { label: "Orange", color: "#f78b32", shade: "#cf6814", mode: "colors" },
];

export const trainShapeOptions = [
  { label: "Circle", kind: "circle", color: "#ed4b42", shade: "#c23129", mode: "shapes" },
  { label: "Square", kind: "square", color: "#4c91ec", shade: "#2c6bc0", mode: "shapes" },
  { label: "Triangle", kind: "triangle", color: "#f4bd3f", shade: "#cc9114", mode: "shapes" },
  { label: "Star", kind: "star", color: "#9c67d7", shade: "#7340b0", mode: "shapes" },
  { label: "Diamond", kind: "diamond", color: "#57b954", shade: "#369034", mode: "shapes" },
  { label: "Heart", kind: "heart", color: "#ef6c9a", shade: "#c84676", mode: "shapes" },
];

export const trainNumberOptions = [
  { label: "1", count: 1, color: "#ed4b42", shade: "#c23129", mode: "numbers" },
  { label: "2", count: 2, color: "#4c91ec", shade: "#2c6bc0", mode: "numbers" },
  { label: "3", count: 3, color: "#57b954", shade: "#369034", mode: "numbers" },
  { label: "4", count: 4, color: "#f4bd3f", shade: "#cc9114", mode: "numbers" },
  { label: "5", count: 5, color: "#9c67d7", shade: "#7340b0", mode: "numbers" },
  { label: "6", count: 6, color: "#f78b32", shade: "#cf6814", mode: "numbers" },
];

export const trainArt = `<span class="train-card-art" aria-hidden="true">
  <svg viewBox="0 0 82 82" width="82" height="82" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="57" cy="14" r="6" fill="#fffdf8" stroke="#382747" stroke-width="2.4"/>
    <circle cx="65" cy="10" r="4.5" fill="#fffdf8" stroke="#382747" stroke-width="2.2"/>
    <rect x="49" y="20" width="11" height="16" rx="3" fill="#4c91ec" stroke="#382747" stroke-width="2.8"/>
    <rect x="46" y="18" width="17" height="5" rx="2.5" fill="#f4bd3f" stroke="#382747" stroke-width="2.6"/>
    <rect x="11" y="24" width="24" height="33" rx="5" fill="#4c91ec" stroke="#382747" stroke-width="2.8"/>
    <rect x="8" y="20" width="30" height="7" rx="3.5" fill="#f4bd3f" stroke="#382747" stroke-width="2.6"/>
    <rect x="16" y="30" width="14" height="12" rx="3" fill="#dff4ff" stroke="#382747" stroke-width="2.4"/>
    <rect x="33" y="34" width="32" height="23" rx="6" fill="#ed4b42" stroke="#382747" stroke-width="2.8"/>
    <rect x="36" y="42" width="26" height="4.5" rx="2.2" fill="#f4bd3f"/>
    <path d="M64 46L75 59H64V46Z" fill="#f4bd3f" stroke="#382747" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="66" cy="40" r="4.5" fill="#fff3b0" stroke="#382747" stroke-width="2.4"/>
    <rect x="9" y="55" width="60" height="6" rx="3" fill="#382747"/>
    <circle cx="22" cy="63" r="9" fill="#f4bd3f" stroke="#382747" stroke-width="2.8"/>
    <circle cx="22" cy="63" r="3.4" fill="#ed4b42"/>
    <circle cx="44" cy="64" r="7.5" fill="#f4bd3f" stroke="#382747" stroke-width="2.8"/>
    <circle cx="44" cy="64" r="2.8" fill="#ed4b42"/>
    <circle cx="60" cy="64" r="7.5" fill="#f4bd3f" stroke="#382747" stroke-width="2.8"/>
    <circle cx="60" cy="64" r="2.8" fill="#ed4b42"/>
  </svg>
</span>`;

const carsPerTrain = 3;
const confettiColors = ["#ed4b42", "#f4bd3f", "#4c91ec", "#9c67d7", "#57b954", "#f78b32"];
const dotLayouts = {
  1: [[50, 50]],
  2: [[32, 34], [68, 66]],
  3: [[28, 30], [50, 50], [72, 70]],
  4: [[32, 32], [68, 32], [32, 68], [68, 68]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]],
};

let sfxContext;

function getSfxContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctx();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playCrateLoad(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = "triangle";
  thump.frequency.setValueAtTime(118, now);
  thump.frequency.exponentialRampToValueAtTime(42, now + 0.13);
  thumpGain.gain.setValueAtTime(0.001, now);
  thumpGain.gain.linearRampToValueAtTime(0.34, now + 0.008);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.145);
  thump.connect(thumpGain).connect(ctx.destination);
  activeNodes.add(thump);
  thump.addEventListener("ended", () => {
    activeNodes.delete(thump);
    thump.disconnect();
    thumpGain.disconnect();
  }, { once: true });
  thump.start(now);
  thump.stop(now + 0.15);

  for (const { freq, level, decay, delay } of [
    { freq: 342, level: 0.14, decay: 0.16, delay: 0 },
    { freq: 587, level: 0.11, decay: 0.13, delay: 0 },
    { freq: 912, level: 0.08, decay: 0.1, delay: 0 },
    { freq: 1360, level: 0.05, decay: 0.075, delay: 0 },
    { freq: 740, level: 0.06, decay: 0.06, delay: 0.07 },
  ]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = now + delay;
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, t0);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, t0);
    filter.Q.value = 3.2;
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(level, t0 + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + decay);
    osc.connect(filter).connect(gain).connect(ctx.destination);
    activeNodes.add(osc);
    osc.addEventListener("ended", () => {
      activeNodes.delete(osc);
      osc.disconnect();
      filter.disconnect();
      gain.disconnect();
    }, { once: true });
    osc.start(t0);
    osc.stop(t0 + decay + 0.01);
  }

  const hitSamples = Math.floor(ctx.sampleRate * 0.032);
  const hitBuffer = ctx.createBuffer(1, hitSamples, ctx.sampleRate);
  const channel = hitBuffer.getChannelData(0);
  for (let index = 0; index < hitSamples; index++) {
    channel[index] = (Math.random() * 2 - 1) * Math.pow(1 - index / hitSamples, 2);
  }
  const hit = ctx.createBufferSource();
  hit.buffer = hitBuffer;
  const hitFilter = ctx.createBiquadFilter();
  hitFilter.type = "highpass";
  hitFilter.frequency.setValueAtTime(1400, now);
  const hitGain = ctx.createGain();
  hitGain.gain.setValueAtTime(0.22, now);
  hitGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
  hit.connect(hitFilter).connect(hitGain).connect(ctx.destination);
  activeNodes.add(hit);
  hit.addEventListener("ended", () => {
    activeNodes.delete(hit);
    hit.disconnect();
    hitFilter.disconnect();
    hitGain.disconnect();
  }, { once: true });
  hit.start(now);
  hit.stop(now + 0.035);
}

function playBoing(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime;
  osc.type = "sine";
  osc.frequency.setValueAtTime(220, start);
  osc.frequency.exponentialRampToValueAtTime(140, start + 0.1);
  osc.frequency.exponentialRampToValueAtTime(185, start + 0.2);
  osc.frequency.exponentialRampToValueAtTime(155, start + 0.28);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(0.16, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
  osc.connect(gain).connect(ctx.destination);
  activeNodes.add(osc);
  osc.addEventListener("ended", () => {
    activeNodes.delete(osc);
    osc.disconnect();
    gain.disconnect();
  }, { once: true });
  osc.start(start);
  osc.stop(start + 0.31);
}

function playTrainWhistle(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const chord = [587.33, 739.99, 880];
  const blasts = [
    { offset: 0, duration: 0.24 },
    { offset: 0.33, duration: 0.46 },
  ];
  for (const blast of blasts) {
    chord.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + blast.offset;
      const peak = index === 0 ? 0.095 : 0.07;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq * 0.98, start);
      osc.frequency.linearRampToValueAtTime(freq, start + 0.035);
      osc.frequency.setValueAtTime(freq, start + blast.duration - 0.06);
      osc.frequency.linearRampToValueAtTime(freq * 0.96, start + blast.duration);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.04);
      gain.gain.setValueAtTime(peak * 0.9, start + blast.duration - 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, start + blast.duration);
      osc.connect(gain).connect(ctx.destination);
      activeNodes.add(osc);
      osc.addEventListener("ended", () => {
        activeNodes.delete(osc);
        osc.disconnect();
        gain.disconnect();
      }, { once: true });
      osc.start(start);
      osc.stop(start + blast.duration + 0.02);
    });
  }
}

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function detectMode(answer, options) {
  const sample = [answer, ...(options ?? [])].filter(Boolean);
  for (const item of sample) {
    if (item.mode) return item.mode;
    if (item.kind) return "shapes";
    if (item.count != null || /^[1-6]$/.test(String(item.label ?? ""))) return "numbers";
  }
  return "colors";
}

function optionKey(item) {
  return String(item.kind ?? item.count ?? item.label).toLowerCase();
}

function normalizeTargets(options, answer, mode) {
  const fallbackPool =
    mode === "shapes" ? trainShapeOptions
    : mode === "numbers" ? trainNumberOptions
    : trainColorOptions;
  const fallbackByKey = new Map(fallbackPool.map((item) => [optionKey(item), item]));
  const seen = new Set();
  const list = [];

  for (const raw of [...(options ?? []), answer, ...shuffled(fallbackPool)]) {
    if (!raw) continue;
    const key = optionKey(raw);
    if (seen.has(key)) continue;
    seen.add(key);
    const enriched = fallbackByKey.get(key) ? { ...fallbackByKey.get(key), ...raw } : raw;
    list.push(enriched);
    if (list.length === carsPerTrain) break;
  }
  return list;
}

function shapePathSvg(kind, fill, stroke = "#382747") {
  switch (kind) {
    case "circle":
      return `<circle cx="50" cy="50" r="34" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`;
    case "square":
      return `<rect x="18" y="18" width="64" height="64" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`;
    case "triangle":
      return `<path d="M50 14L85 80H15L50 14Z" fill="${fill}" stroke="${stroke}" stroke-width="6" stroke-linejoin="round"/>`;
    case "star":
      return `<path d="M50 11L61.2 33.8L86.4 37.5L68.2 55.2L72.5 80.3L50 68.5L27.5 80.3L31.8 55.2L13.6 37.5L38.8 33.8L50 11Z" fill="${fill}" stroke="${stroke}" stroke-width="5.5" stroke-linejoin="round"/>`;
    case "diamond":
      return `<path d="M50 12L84 50L50 88L16 50L50 12Z" fill="${fill}" stroke="${stroke}" stroke-width="6" stroke-linejoin="round"/>`;
    case "heart":
      return `<path d="M50 85C44 80 14 60 14 37C14 23 24 14 36 14C43 14 47.5 18.5 50 26.5C52.5 18.5 57 14 64 14C76 14 86 23 86 37C86 60 56 80 50 85Z" fill="${fill}" stroke="${stroke}" stroke-width="6" stroke-linejoin="round"/>`;
    default:
      return `<circle cx="50" cy="50" r="34" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`;
  }
}

function dotsSvg(count, dotColor = "#382747") {
  const coords = dotLayouts[count] ?? dotLayouts[1];
  const radius = count >= 5 ? 9.2 : 10.5;
  const circles = coords.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${dotColor}"/>`).join("");
  return `<svg class="train-dots-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${circles}</svg>`;
}

function renderTargetBadge(item, mode) {
  if (mode === "shapes") {
    return `<span class="train-badge train-badge-shape">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${shapePathSvg(item.kind, item.color)}
      </svg>
    </span>`;
  }
  if (mode === "numbers") {
    const count = Number(item.count ?? item.label);
    return `<span class="train-badge train-badge-number" style="--badge-color:${item.color}">
      <span class="train-numeral">${count}</span>
      ${dotsSvg(count, "#382747")}
    </span>`;
  }
  return `<span class="train-badge train-badge-color" style="--badge-color:${item.color};--badge-shade:${item.shade ?? item.color}"></span>`;
}

function renderCrateVisual(item, mode) {
  if (mode === "shapes") {
    return `<div class="train-crate-box train-crate-box-wood">
      <svg class="train-crate-shape" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${shapePathSvg(item.kind, item.color)}
      </svg>
    </div>
    <span class="train-crate-label">${item.label}</span>`;
  }
  if (mode === "numbers") {
    const count = Number(item.count ?? item.label);
    return `<div class="train-crate-box train-crate-box-number" style="--crate-color:${item.color};--crate-shade:${item.shade ?? item.color}">
      <span class="train-crate-numeral">${count}</span>
      ${dotsSvg(count, "#fffdf8")}
    </div>
    <span class="train-crate-label">${count}</span>`;
  }
  return `<div class="train-crate-box train-crate-box-color" style="--crate-color:${item.color};--crate-shade:${item.shade ?? item.color}">
    <span class="train-crate-slats" aria-hidden="true"></span>
  </div>
  <span class="train-crate-label">${item.label}</span>`;
}

function renderEngineSvg() {
  return `<svg class="train-engine-svg" viewBox="0 0 156 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="88" y="16" width="22" height="32" rx="5" fill="#4c91ec" stroke="#382747" stroke-width="4"/>
    <rect x="82" y="11" width="34" height="10" rx="5" fill="#f4bd3f" stroke="#382747" stroke-width="3.8"/>
    <rect x="10" y="20" width="48" height="66" rx="9" fill="#4c91ec" stroke="#382747" stroke-width="4.2"/>
    <rect x="4" y="13" width="60" height="13" rx="6.5" fill="#f4bd3f" stroke="#382747" stroke-width="4"/>
    <rect x="19" y="33" width="30" height="24" rx="6" fill="#dff4ff" stroke="#382747" stroke-width="3.6"/>
    <path d="M24 38L32 38" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <rect x="54" y="40" width="64" height="46" rx="11" fill="#ed4b42" stroke="#382747" stroke-width="4.2"/>
    <rect x="58" y="55" width="56" height="9" rx="4.5" fill="#f4bd3f"/>
    <path d="M116 64L145 88H116V64Z" fill="#f4bd3f" stroke="#382747" stroke-width="4.2" stroke-linejoin="round"/>
    <circle cx="121" cy="52" r="9" fill="#fff3b0" stroke="#382747" stroke-width="3.6"/>
    <circle cx="123" cy="50" r="2.8" fill="#fffdf8"/>
    <circle cx="101" cy="49" r="3" fill="#382747"/>
    <path d="M97 71C101 75 107 75 111 71" stroke="#382747" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="6" y="83" width="122" height="11" rx="5.5" fill="#382747"/>
    <g class="train-wheel-spin" style="transform-origin: 34px 96px">
      <circle cx="34" cy="96" r="17" fill="#f4bd3f" stroke="#382747" stroke-width="4.2"/>
      <line x1="34" y1="81" x2="34" y2="111" stroke="#382747" stroke-width="2.6"/>
      <line x1="19" y1="96" x2="49" y2="96" stroke="#382747" stroke-width="2.6"/>
      <circle cx="34" cy="96" r="6" fill="#ed4b42" stroke="#382747" stroke-width="2.6"/>
    </g>
    <g class="train-wheel-spin" style="transform-origin: 76px 99px">
      <circle cx="76" cy="99" r="14" fill="#f4bd3f" stroke="#382747" stroke-width="4"/>
      <line x1="76" y1="87" x2="76" y2="111" stroke="#382747" stroke-width="2.4"/>
      <line x1="64" y1="99" x2="88" y2="99" stroke="#382747" stroke-width="2.4"/>
      <circle cx="76" cy="99" r="5" fill="#ed4b42" stroke="#382747" stroke-width="2.4"/>
    </g>
    <g class="train-wheel-spin" style="transform-origin: 108px 99px">
      <circle cx="108" cy="99" r="14" fill="#f4bd3f" stroke="#382747" stroke-width="4"/>
      <line x1="108" y1="87" x2="108" y2="111" stroke="#382747" stroke-width="2.4"/>
      <line x1="96" y1="99" x2="120" y2="99" stroke="#382747" stroke-width="2.4"/>
      <circle cx="108" cy="99" r="5" fill="#ed4b42" stroke="#382747" stroke-width="2.4"/>
    </g>
  </svg>`;
}

function renderCarChassisSvg(accentColor) {
  return `<svg class="train-car-chassis" viewBox="0 0 132 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="4" width="128" height="14" rx="7" fill="${accentColor}" stroke="#382747" stroke-width="3.8"/>
    <rect x="122" y="8" width="10" height="6" rx="3" fill="#382747"/>
    <g class="train-wheel-spin" style="transform-origin: 32px 24px">
      <circle cx="32" cy="24" r="13.5" fill="#f4bd3f" stroke="#382747" stroke-width="3.8"/>
      <line x1="32" y1="12" x2="32" y2="36" stroke="#382747" stroke-width="2.4"/>
      <line x1="20" y1="24" x2="44" y2="24" stroke="#382747" stroke-width="2.4"/>
      <circle cx="32" cy="24" r="4.8" fill="#4c91ec" stroke="#382747" stroke-width="2.2"/>
    </g>
    <g class="train-wheel-spin" style="transform-origin: 100px 24px">
      <circle cx="100" cy="24" r="13.5" fill="#f4bd3f" stroke="#382747" stroke-width="3.8"/>
      <line x1="100" y1="12" x2="100" y2="36" stroke="#382747" stroke-width="2.4"/>
      <line x1="88" y1="24" x2="112" y2="24" stroke="#382747" stroke-width="2.4"/>
      <circle cx="100" cy="24" r="4.8" fill="#4c91ec" stroke="#382747" stroke-width="2.2"/>
    </g>
  </svg>`;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateProgressDots(dots, loadedCount) {
  dots.setAttribute("aria-label", `${loadedCount} of ${carsPerTrain} train cars loaded`);
  for (let index = 0; index < dots.children.length; index++) {
    dots.children[index].dataset.loaded = String(index < loadedCount);
  }
}

function spawnConfetti(container) {
  container.innerHTML = "";
  for (let index = 0; index < 26; index++) {
    const piece = document.createElement("span");
    const angle = (index / 26) * Math.PI * 2;
    const distance = 60 + Math.random() * 90;
    piece.className = "train-confetti-piece";
    piece.style.setProperty("--confetti-color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${(Math.cos(angle) * distance).toFixed(1)}px`);
    piece.style.setProperty("--burst-y", `${(Math.sin(angle) * distance - 36).toFixed(1)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 540 - 270)}deg`);
    container.append(piece);
  }
}

function spawnSteam(container) {
  container.innerHTML = "";
  for (let index = 0; index < 6; index++) {
    const puff = document.createElement("span");
    puff.className = "train-steam-puff";
    puff.style.setProperty("--puff-delay", `${index * 0.16}s`);
    puff.style.setProperty("--puff-drift", `${-18 - index * 9}px`);
    container.append(puff);
  }
}

export function renderTrainRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn, showAttiziTryAgain,
}) {
  const mode = detectMode(answer, options);
  const carTargets = normalizeTargets(options, answer, mode);
  let crateTargets = shuffled(carTargets);
  if (crateTargets.every((item, index) => optionKey(item) === optionKey(carTargets[index]))) {
    crateTargets = [crateTargets[1], crateTargets[2], crateTargets[0]];
  }

  const defaultPrompt =
    mode === "shapes" ? "Load the matching shapes onto the train!"
    : mode === "numbers" ? "Load the matching numbers onto the train!"
    : "Load the matching colors onto the train!";
  const promptText = prompt?.text ?? defaultPrompt;
  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  const timers = new Set();
  const animations = new Set();
  const activeNodes = new Set();
  let disposed = false;
  let busy = false;
  let finishing = false;
  let loadedCount = 0;
  let activeCarIndex = 0;
  let dragState = null;

  function later(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) callback();
    }, delay);
    timers.add(id);
    return id;
  }

  board.innerHTML = `
    <div class="train-playfield" data-mode="${mode}">
      <div class="train-heading">
        <h1 id="game-title" tabindex="-1">${title}</h1>
        <div class="progress-stars" role="img"></div>
      </div>
      <div class="train-prompt">
        <h2 id="train-prompt">
          <span>${promptText}</span>
          <span class="train-dots" role="img">
            ${'<span class="train-dot" aria-hidden="true"></span>'.repeat(carsPerTrain)}
          </span>
        </h2>
        <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      </div>
      <div class="train-stage">
        <div class="train-sky" aria-hidden="true">
          <span class="train-sun"></span>
          <span class="train-cloud train-cloud-1"></span>
          <span class="train-cloud train-cloud-2"></span>
        </div>
        <div class="train-hills" aria-hidden="true">
          <span class="train-hill train-hill-back"></span>
          <span class="train-hill train-hill-front"></span>
        </div>
        <div class="train-confetti" aria-hidden="true"></div>
        <div class="train-consist" data-phase="enter">
          <div class="train-cars" role="group" aria-label="Train cargo cars"></div>
          <div class="train-engine" aria-hidden="true">
            <div class="train-steam"></div>
            ${renderEngineSvg()}
          </div>
        </div>
        <div class="train-track" aria-hidden="true">
          <div class="train-ties"></div>
          <div class="train-rail"></div>
        </div>
      </div>
      <div class="train-tray-wrap">
        <div class="train-tray" role="group" aria-labelledby="train-prompt"></div>
      </div>
      <p class="train-feedback" role="status"></p>
    </div>`;

  const starsEl = board.querySelector(".progress-stars");
  const dotsEl = board.querySelector(".train-dots");
  const repeatButton = board.querySelector(".repeat-button");
  const stageEl = board.querySelector(".train-stage");
  const consistEl = board.querySelector(".train-consist");
  const carsEl = board.querySelector(".train-cars");
  const steamEl = board.querySelector(".train-steam");
  const confettiEl = board.querySelector(".train-confetti");
  const trayEl = board.querySelector(".train-tray");
  const feedbackEl = board.querySelector(".train-feedback");

  updateStars(starsEl, round, total);
  updateProgressDots(dotsEl, 0);
  updatePromptControl(repeatButton);
  repeatButton.addEventListener("click", readPrompt);

  const carEntries = carTargets.map((item, index) => {
    const carButton = document.createElement("button");
    carButton.type = "button";
    carButton.className = "train-car";
    carButton.dataset.index = String(index);
    carButton.dataset.loaded = "false";
    carButton.setAttribute("aria-label", `${item.label} train car`);
    carButton.innerHTML = `
      <span class="train-car-pointer" aria-hidden="true">▼</span>
      <span class="train-car-bay">
        <span class="train-car-slot">
          ${renderTargetBadge(item, mode)}
        </span>
        <span class="train-car-loaded" aria-hidden="true"></span>
      </span>
      <span class="train-car-tag">${item.label}</span>
      ${renderCarChassisSvg(mode === "colors" ? item.color : "#6e4e39")}`;

    const entry = {
      index,
      item,
      key: optionKey(item),
      el: carButton,
      loadedSlot: carButton.querySelector(".train-car-loaded"),
      loaded: false,
    };

    carButton.addEventListener("click", () => {
      if (finishing || entry.loaded) return;
      setActiveCar(index);
    });

    carsEl.append(carButton);
    return entry;
  });

  function setActiveCar(index) {
    activeCarIndex = index;
    for (const car of carEntries) {
      car.el.dataset.active = String(!car.loaded && car.index === activeCarIndex);
    }
  }

  function advanceActiveCar() {
    const nextUnloaded = carEntries.find((car) => !car.loaded);
    if (nextUnloaded) {
      setActiveCar(nextUnloaded.index);
    } else {
      for (const car of carEntries) car.el.dataset.active = "false";
    }
  }

  function clearHover() {
    for (const car of carEntries) car.el.removeAttribute("data-hovered");
  }

  function findHoveredCar(clientX, clientY) {
    const pad = 28;
    let best = null;
    let bestDist = Infinity;
    for (const car of carEntries) {
      if (car.loaded) continue;
      const rect = car.el.getBoundingClientRect();
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        const cx = (rect.left + rect.right) / 2;
        const cy = (rect.top + rect.bottom) / 2;
        const dist = Math.hypot(clientX - cx, clientY - cy);
        if (dist < bestDist) {
          bestDist = dist;
          best = car;
        }
      }
    }
    return best;
  }

  function wobbleCrate(crateEntry) {
    crateEntry.el.removeAttribute("data-result");
    void crateEntry.el.offsetWidth;
    crateEntry.el.dataset.result = "wrong";
    playBoing(soundEnabled(), activeNodes);
    showAttiziTryAgain?.("Oops, try another crate!");
    feedbackEl.textContent = "Oops, try another crate!";
    later(() => {
      if (crateEntry.el.dataset.result === "wrong") {
        crateEntry.el.removeAttribute("data-result");
      }
    }, 440);
  }

  function springCrateBack(crateEntry, dx, dy, wobbleAfter = false) {
    crateEntry.el.classList.remove("is-dragging");
    if (reducedMotion() || (Math.abs(dx) < 2 && Math.abs(dy) < 2)) {
      crateEntry.el.style.transform = "";
      if (wobbleAfter) wobbleCrate(crateEntry);
      return;
    }
    const anim = crateEntry.el.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(1.06)` },
        { transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      { duration: 240, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    animations.add(anim);
    anim.onfinish = () => {
      animations.delete(anim);
      crateEntry.el.style.transform = "";
      if (wobbleAfter) wobbleCrate(crateEntry);
    };
    anim.oncancel = () => {
      animations.delete(anim);
      crateEntry.el.style.transform = "";
    };
  }

  function finishRound() {
    finishing = true;
    updateStars(starsEl, round + 1, total);
    feedbackEl.textContent = "Choo choo! All aboard!";
    playTrainWhistle(soundEnabled(), activeNodes);
    later(() => playClip?.("train-yay.mp3"), 420);
    spawnSteam(steamEl);
    spawnConfetti(confettiEl);

    const departDelay = reducedMotion() ? 500 : 750;
    const advanceDelay = reducedMotion() ? 1400 : 2450;

    later(() => {
      consistEl.dataset.phase = "depart";
    }, departDelay);

    later(() => {
      advanceRound();
    }, advanceDelay);
  }

  function loadCrateIntoCar(crateEntry, carEntry, startOffset = { x: 0, y: 0 }) {
    if (busy || finishing || crateEntry.loaded || carEntry.loaded) return;
    busy = true;
    crateEntry.loaded = true;
    carEntry.loaded = true;
    crateEntry.el.classList.remove("is-dragging");
    crateEntry.el.disabled = true;
    carEntry.el.disabled = true;

    const finalize = () => {
      crateEntry.el.style.transform = "";
      crateEntry.el.dataset.loaded = "true";
      carEntry.el.dataset.loaded = "true";
      carEntry.el.dataset.result = "correct";
      carEntry.loadedSlot.innerHTML = renderCrateVisual(crateEntry.item, mode);
      playCrateLoad(soundEnabled(), activeNodes);
      loadedCount++;
      updateProgressDots(dotsEl, loadedCount);
      feedbackEl.textContent = `Loaded ${crateEntry.item.label}!`;
      advanceActiveCar();
      busy = false;
      if (loadedCount === carsPerTrain) {
        finishRound();
      }
    };

    if (reducedMotion()) {
      finalize();
      return;
    }

    const crateRect = crateEntry.el.getBoundingClientRect();
    const carRect = carEntry.el.querySelector(".train-car-bay").getBoundingClientRect();
    const targetDx = startOffset.x + (carRect.left + carRect.width / 2) - (crateRect.left + crateRect.width / 2);
    const targetDy = startOffset.y + (carRect.top + carRect.height / 2) - (crateRect.top + crateRect.height / 2);

    const anim = crateEntry.el.animate(
      [
        { transform: `translate3d(${startOffset.x}px, ${startOffset.y}px, 0) scale(1.06)`, opacity: 1 },
        { transform: `translate3d(${targetDx}px, ${targetDy - 24}px, 0) scale(0.92)`, opacity: 1, offset: 0.65 },
        { transform: `translate3d(${targetDx}px, ${targetDy}px, 0) scale(0.72)`, opacity: 0.2 },
      ],
      { duration: 310, easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    animations.add(anim);
    anim.onfinish = () => {
      animations.delete(anim);
      finalize();
    };
    anim.oncancel = () => {
      animations.delete(anim);
      finalize();
    };
  }

  function handleTapCrate(crateEntry) {
    if (busy || finishing || crateEntry.loaded) return;
    const activeCar = carEntries[activeCarIndex];
    if (!activeCar || activeCar.loaded) return;
    if (crateEntry.key === activeCar.key) {
      loadCrateIntoCar(crateEntry, activeCar);
    } else {
      wobbleCrate(crateEntry);
    }
  }

  const crateEntries = crateTargets.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "train-crate";
    button.dataset.loaded = "false";
    button.setAttribute("aria-label", `${item.label} crate`);
    button.innerHTML = renderCrateVisual(item, mode);

    const entry = {
      item,
      key: optionKey(item),
      el: button,
      loaded: false,
      handledPointer: false,
    };

    button.addEventListener("pointerdown", (event) => {
      if (busy || finishing || entry.loaded || !event.isPrimary) return;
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
        clearHover();
        const hovered = findHoveredCar(event.clientX, event.clientY);
        if (hovered) hovered.el.dataset.hovered = "true";
      }
    });

    function finishPointer(event, cancelled) {
      if (!dragState || dragState.entry !== entry || event.pointerId !== dragState.id) return;
      const { dx, dy, moved } = dragState;
      dragState = null;
      clearHover();
      button.releasePointerCapture?.(event.pointerId);

      if (cancelled) {
        springCrateBack(entry, dx, dy, false);
        return;
      }

      entry.handledPointer = true;
      later(() => {
        entry.handledPointer = false;
      }, 0);

      if (!moved) {
        handleTapCrate(entry);
        return;
      }

      const targetCar = findHoveredCar(event.clientX, event.clientY);
      if (targetCar) {
        if (targetCar.key === entry.key) {
          loadCrateIntoCar(entry, targetCar, { x: dx, y: dy });
        } else {
          springCrateBack(entry, dx, dy, true);
        }
        return;
      }
      springCrateBack(entry, dx, dy, false);
    }

    button.addEventListener("pointerup", (event) => finishPointer(event, false));
    button.addEventListener("pointercancel", (event) => finishPointer(event, true));
    button.addEventListener("click", () => {
      if (entry.handledPointer) return;
      handleTapCrate(entry);
    });

    trayEl.append(button);
    return entry;
  });

  function cancelOnPinch(event) {
    if (event.touches.length > 1 && dragState) {
      const { entry, dx, dy } = dragState;
      dragState = null;
      clearHover();
      springCrateBack(entry, dx, dy, false);
    }
  }

  window.addEventListener("touchstart", cancelOnPinch, { passive: true });
  setActiveCar(0);

  if (reducedMotion()) {
    consistEl.dataset.phase = "parked";
  } else {
    later(() => {
      consistEl.dataset.phase = "parked";
    }, 760);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const anim of animations) anim.cancel();
    animations.clear();
    for (const osc of activeNodes) {
      try { osc.stop(); } catch {}
    }
    activeNodes.clear();
    window.removeEventListener("touchstart", cancelOnPinch);
    stageEl.replaceChildren();
    trayEl.replaceChildren();
  };
}
