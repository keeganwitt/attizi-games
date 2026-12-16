export const bridgeColorOptions = [
  { label: "Red", color: "#ed4b42", shade: "#c23129", mode: "colors" },
  { label: "Blue", color: "#4c91ec", shade: "#2c6bc0", mode: "colors" },
  { label: "Yellow", color: "#f4bd3f", shade: "#cc9114", mode: "colors" },
  { label: "Green", color: "#57b954", shade: "#369034", mode: "colors" },
  { label: "Purple", color: "#9c67d7", shade: "#7340b0", mode: "colors" },
  { label: "Orange", color: "#f78b32", shade: "#cf6814", mode: "colors" },
];

export const bridgeShapeOptions = [
  { label: "Circle", kind: "circle", color: "#ed4b42", shade: "#c23129", mode: "shapes" },
  { label: "Square", kind: "square", color: "#4c91ec", shade: "#2c6bc0", mode: "shapes" },
  { label: "Triangle", kind: "triangle", color: "#f4bd3f", shade: "#cc9114", mode: "shapes" },
  { label: "Star", kind: "star", color: "#9c67d7", shade: "#7340b0", mode: "shapes" },
  { label: "Diamond", kind: "diamond", color: "#57b954", shade: "#369034", mode: "shapes" },
  { label: "Heart", kind: "heart", color: "#ef6c9a", shade: "#c84676", mode: "shapes" },
];

export const bridgeArt = `<span class="bridge-card-art" aria-hidden="true">
  <svg viewBox="0 0 82 82" width="82" height="82" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="54" width="74" height="22" rx="10" fill="#6ac6f7" stroke="#2d2142" stroke-width="2.6"/>
    <path d="M12 65C17 62 22 68 27 65C32 62 37 68 42 65C47 62 52 68 57 65C62 62 67 68 71 65" stroke="#fffdf8" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
    <path d="M4 50C12 45 20 46 26 52V62H4V50Z" fill="#77c75b" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M56 52C62 46 70 45 78 50V62H56V52Z" fill="#77c75b" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="6" y="42" width="21" height="10" rx="3" fill="#d99752" stroke="#2d2142" stroke-width="2.4"/>
    <rect x="55" y="42" width="21" height="10" rx="3" fill="#d99752" stroke="#2d2142" stroke-width="2.4"/>
    <rect x="29" y="42" width="24" height="10" rx="3.5" fill="#ed4b42" stroke="#2d2142" stroke-width="2.4"/>
    <path d="M10 33H24M58 33H72" stroke="#b87433" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M11 33V42M23 33V42M59 33V42M71 33V42" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M36 10C37 6 41 6 42 10C44 7 47 9 45 12" stroke="#f4bd3f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="41" cy="24" r="13" fill="#ffd84d" stroke="#2d2142" stroke-width="2.6"/>
    <ellipse cx="36" cy="22" rx="4.2" ry="4.8" fill="#fffdf8" stroke="#2d2142" stroke-width="2"/>
    <ellipse cx="46" cy="22" rx="4.2" ry="4.8" fill="#fffdf8" stroke="#2d2142" stroke-width="2"/>
    <circle cx="37" cy="22.5" r="2.1" fill="#2d2142"/>
    <circle cx="47" cy="22.5" r="2.1" fill="#2d2142"/>
    <circle cx="37.8" cy="21.4" r=".8" fill="#fffdf8"/>
    <circle cx="47.8" cy="21.4" r=".8" fill="#fffdf8"/>
    <path d="M38.5 28L41 31.5L43.5 28H38.5Z" fill="#f78b32" stroke="#2d2142" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="32.5" cy="27.5" r="2.1" fill="#f79bb4" opacity=".8"/>
    <circle cx="49.5" cy="27.5" r="2.1" fill="#f79bb4" opacity=".8"/>
    <path d="M36 36.5V41M46 36.5V41" stroke="#f78b32" stroke-width="2.6" stroke-linecap="round"/>
  </svg>
</span>`;

const confettiColors = ["#ed4b42", "#f4bd3f", "#4c91ec", "#9c67d7", "#57b954", "#f78b32"];
const allGags = ["seesaw", "hangtime", "spring", "skid"];
let gagQueue = [];
let sfxContext;

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextGag() {
  if (!gagQueue.length) gagQueue = shuffled(allGags);
  return gagQueue.pop();
}

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function optionKey(item) {
  return item.kind ?? item.label;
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

function playWoodClunk(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = "triangle";
  thump.frequency.setValueAtTime(165, now);
  thump.frequency.exponentialRampToValueAtTime(58, now + 0.12);
  thumpGain.gain.setValueAtTime(0.001, now);
  thumpGain.gain.linearRampToValueAtTime(0.32, now + 0.008);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  thump.connect(thumpGain).connect(ctx.destination);
  trackNode(thump, activeNodes, [thumpGain]);
  thump.start(now);
  thump.stop(now + 0.15);

  for (const { freq, delay, decay, level } of [
    { freq: 390, delay: 0, decay: 0.09, level: 0.16 },
    { freq: 640, delay: 0.012, decay: 0.075, level: 0.11 },
    { freq: 295, delay: 0.055, decay: 0.08, level: 0.1 },
  ]) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const t0 = now + delay;
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, t0);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, t0);
    filter.Q.value = 3.6;
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(level, t0 + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + decay);
    osc.connect(filter).connect(gain).connect(ctx.destination);
    trackNode(osc, activeNodes, [filter, gain]);
    osc.start(t0);
    osc.stop(t0 + decay + 0.01);
  }
}

function playVictoryFanfare(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const whistle = ctx.createOscillator();
  const whistleGain = ctx.createGain();
  whistle.type = "sine";
  whistle.frequency.setValueAtTime(620, now);
  whistle.frequency.exponentialRampToValueAtTime(1180, now + 0.16);
  whistle.frequency.exponentialRampToValueAtTime(980, now + 0.24);
  whistle.frequency.exponentialRampToValueAtTime(1320, now + 0.36);
  whistleGain.gain.setValueAtTime(0.001, now);
  whistleGain.gain.linearRampToValueAtTime(0.11, now + 0.03);
  whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.39);
  whistle.connect(whistleGain).connect(ctx.destination);
  trackNode(whistle, activeNodes, [whistleGain]);
  whistle.start(now);
  whistle.stop(now + 0.4);

  const notes = [
    { freq: 523.25, delay: 0.18, dur: 0.14 },
    { freq: 659.25, delay: 0.3, dur: 0.14 },
    { freq: 783.99, delay: 0.42, dur: 0.16 },
    { freq: 1046.5, delay: 0.56, dur: 0.38 },
  ];
  for (const { freq, delay, dur } of notes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = now + delay;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.14, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    trackNode(osc, activeNodes, [gain]);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }
}

function playSeesawCatapult(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const sproing = ctx.createOscillator();
  const sproingGain = ctx.createGain();
  sproing.type = "sawtooth";
  sproing.frequency.setValueAtTime(140, now);
  sproing.frequency.exponentialRampToValueAtTime(420, now + 0.09);
  sproing.frequency.exponentialRampToValueAtTime(210, now + 0.19);
  const sproingFilter = ctx.createBiquadFilter();
  sproingFilter.type = "lowpass";
  sproingFilter.frequency.setValueAtTime(950, now);
  sproingGain.gain.setValueAtTime(0.001, now);
  sproingGain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  sproingGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  sproing.connect(sproingFilter).connect(sproingGain).connect(ctx.destination);
  trackNode(sproing, activeNodes, [sproingFilter, sproingGain]);
  sproing.start(now);
  sproing.stop(now + 0.24);

  const slide = ctx.createOscillator();
  const slideGain = ctx.createGain();
  slide.type = "sine";
  slide.frequency.setValueAtTime(340, now + 0.06);
  slide.frequency.exponentialRampToValueAtTime(1480, now + 0.42);
  slide.frequency.exponentialRampToValueAtTime(290, now + 0.78);
  slideGain.gain.setValueAtTime(0.001, now + 0.06);
  slideGain.gain.linearRampToValueAtTime(0.14, now + 0.11);
  slideGain.gain.setValueAtTime(0.12, now + 0.62);
  slideGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
  slide.connect(slideGain).connect(ctx.destination);
  trackNode(slide, activeNodes, [slideGain]);
  slide.start(now + 0.06);
  slide.stop(now + 0.82);

  const poofDur = 0.22;
  const samples = Math.floor(ctx.sampleRate * poofDur);
  const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
  const ch = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / samples, 1.8);
  }
  const poof = ctx.createBufferSource();
  poof.buffer = buffer;
  const poofFilter = ctx.createBiquadFilter();
  poofFilter.type = "bandpass";
  poofFilter.frequency.setValueAtTime(900, now + 0.72);
  poofFilter.Q.value = 1.1;
  const poofGain = ctx.createGain();
  poofGain.gain.setValueAtTime(0.18, now + 0.72);
  poofGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72 + poofDur);
  poof.connect(poofFilter).connect(poofGain).connect(ctx.destination);
  trackNode(poof, activeNodes, [poofFilter, poofGain]);
  poof.start(now + 0.72);
  poof.stop(now + 0.72 + poofDur);
}

function playHangtimeSplash(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const whistle = ctx.createOscillator();
  const whistleGain = ctx.createGain();
  whistle.type = "sine";
  whistle.frequency.setValueAtTime(1180, now);
  whistle.frequency.exponentialRampToValueAtTime(220, now + 0.34);
  whistleGain.gain.setValueAtTime(0.001, now);
  whistleGain.gain.linearRampToValueAtTime(0.14, now + 0.03);
  whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  whistle.connect(whistleGain).connect(ctx.destination);
  trackNode(whistle, activeNodes, [whistleGain]);
  whistle.start(now);
  whistle.stop(now + 0.36);

  const splashStart = now + 0.31;
  const splashDur = 0.34;
  const samples = Math.floor(ctx.sampleRate * splashDur);
  const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
  const ch = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    const p = i / samples;
    ch[i] = (Math.random() * 2 - 1) * Math.sin(Math.min(1, p * 6) * Math.PI * 0.5) * Math.pow(1 - p, 1.3);
  }
  const splash = ctx.createBufferSource();
  splash.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1400, splashStart);
  filter.frequency.exponentialRampToValueAtTime(420, splashStart + splashDur);
  filter.Q.value = 0.9;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.26, splashStart);
  gain.gain.exponentialRampToValueAtTime(0.001, splashStart + splashDur);
  splash.connect(filter).connect(gain).connect(ctx.destination);
  trackNode(splash, activeNodes, [filter, gain]);
  splash.start(splashStart);
  splash.stop(splashStart + splashDur);

  for (const { delay, startFreq, endFreq } of [
    { delay: 0.42, startFreq: 320, endFreq: 760 },
    { delay: 0.56, startFreq: 420, endFreq: 960 },
  ]) {
    const bloop = ctx.createOscillator();
    const bloopGain = ctx.createGain();
    const t0 = now + delay;
    bloop.type = "sine";
    bloop.frequency.setValueAtTime(startFreq, t0);
    bloop.frequency.exponentialRampToValueAtTime(endFreq, t0 + 0.09);
    bloopGain.gain.setValueAtTime(0.001, t0);
    bloopGain.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
    bloopGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.1);
    bloop.connect(bloopGain).connect(ctx.destination);
    trackNode(bloop, activeNodes, [bloopGain]);
    bloop.start(t0);
    bloop.stop(t0 + 0.11);
  }
}

function playSpringRicochet(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const bounces = [
    { delay: 0, base: 190, peak: 620, dur: 0.28 },
    { delay: 0.26, base: 250, peak: 820, dur: 0.26 },
    { delay: 0.5, base: 310, peak: 980, dur: 0.3 },
  ];
  for (const { delay, base, peak, dur } of bounces) {
    const t0 = now + delay;
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(base, t0);
    osc.frequency.exponentialRampToValueAtTime(peak, t0 + dur * 0.6);
    osc.frequency.exponentialRampToValueAtTime(base * 1.25, t0 + dur);

    lfo.type = "sine";
    lfo.frequency.setValueAtTime(28, t0);
    lfoGain.gain.setValueAtTime(48, t0);
    lfo.connect(lfoGain).connect(osc.frequency);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.17, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

    osc.connect(gain).connect(ctx.destination);
    trackNode(osc, activeNodes, [gain, lfoGain]);
    trackNode(lfo, activeNodes);
    osc.start(t0);
    lfo.start(t0);
    osc.stop(t0 + dur + 0.01);
    lfo.stop(t0 + dur + 0.01);
  }
}

function playWindmillSkid(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const patterFreqs = [260, 340, 290, 390, 310, 420, 350, 460];
  patterFreqs.forEach((freq, idx) => {
    const t0 = now + idx * 0.058;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.58, t0 + 0.048);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.16, t0 + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
    osc.connect(gain).connect(ctx.destination);
    trackNode(osc, activeNodes, [gain]);
    osc.start(t0);
    osc.stop(t0 + 0.055);
  });

  const whooshStart = now + 0.48;
  const whooshDur = 0.24;
  const samples = Math.floor(ctx.sampleRate * whooshDur);
  const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
  const ch = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) {
    const p = i / samples;
    ch[i] = (Math.random() * 2 - 1) * Math.sin(p * Math.PI);
  }
  const whoosh = ctx.createBufferSource();
  whoosh.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(600, whooshStart);
  filter.frequency.exponentialRampToValueAtTime(2200, whooshStart + whooshDur);
  filter.Q.value = 1.4;
  const whooshGain = ctx.createGain();
  whooshGain.gain.setValueAtTime(0.2, whooshStart);
  whooshGain.gain.exponentialRampToValueAtTime(0.001, whooshStart + whooshDur);
  whoosh.connect(filter).connect(whooshGain).connect(ctx.destination);
  trackNode(whoosh, activeNodes, [filter, whooshGain]);
  whoosh.start(whooshStart);
  whoosh.stop(whooshStart + whooshDur);

  for (const offset of [0.82, 0.96]) {
    const t0 = now + offset;
    const chirp = ctx.createOscillator();
    const chirpGain = ctx.createGain();
    chirp.type = "sine";
    chirp.frequency.setValueAtTime(1120, t0);
    chirp.frequency.exponentialRampToValueAtTime(1780, t0 + 0.065);
    chirp.frequency.exponentialRampToValueAtTime(1320, t0 + 0.11);
    chirpGain.gain.setValueAtTime(0.001, t0);
    chirpGain.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
    chirpGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
    chirp.connect(chirpGain).connect(ctx.destination);
    trackNode(chirp, activeNodes, [chirpGain]);
    chirp.start(t0);
    chirp.stop(t0 + 0.13);
  }
}

function shapePathMarkup(kind, fill, stroke, strokeWidth = 5) {
  switch (kind) {
    case "circle":
      return `<circle cx="50" cy="50" r="34" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case "square":
      return `<rect x="18" y="18" width="64" height="64" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case "triangle":
      return `<path d="M50 14L85 80H15L50 14Z" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
    case "star":
      return `<path d="M50 11L61.2 33.8L86.4 37.4L68.2 55.2L72.5 80.3L50 68.4L27.5 80.3L31.8 55.2L13.6 37.4L38.8 33.8L50 11Z" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
    case "diamond":
      return `<path d="M50 12L85 50L50 88L15 50L50 12Z" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
    case "heart":
      return `<path d="M50 85C44 80 14 60 14 37C14 23 24 14 36 14C43 14 47.5 18.5 50 26.5C52.5 18.5 57 14 64 14C76 14 86 23 86 37C86 60 56 80 50 85Z" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
    default:
      return "";
  }
}

function renderPieceVisual(item, mode) {
  if (mode === "shapes") {
    return `<svg class="bridge-piece-svg" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="88" height="80" rx="18" fill="#f3d299" stroke="#2d2142" stroke-width="4.5"/>
      <rect x="11" y="15" width="78" height="70" rx="14" fill="#fae6be"/>
      ${shapePathMarkup(item.kind, item.color, "#2d2142", 4.5)}
      <path d="M36 33C40 28 45 27 49 27" stroke="#fffdf8" stroke-width="3.6" stroke-linecap="round" opacity=".6"/>
    </svg>`;
  }
  return `<svg class="bridge-piece-svg bridge-plank-svg" viewBox="0 0 120 64" fill="none" aria-hidden="true">
    <rect x="5" y="12" width="110" height="40" rx="12" fill="${item.shade}" stroke="#2d2142" stroke-width="4.5"/>
    <rect x="5" y="7" width="110" height="36" rx="12" fill="${item.color}" stroke="#2d2142" stroke-width="4.5"/>
    <path d="M22 18H98" stroke="#fffdf8" stroke-width="3.5" stroke-linecap="round" opacity=".45"/>
    <path d="M28 31H84" stroke="#2d2142" stroke-width="2.5" stroke-linecap="round" opacity=".2"/>
    <circle cx="17" cy="25" r="4.2" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
    <circle cx="103" cy="25" r="4.2" fill="#fffdf8" stroke="#2d2142" stroke-width="2.4"/>
  </svg>`;
}

function renderPromptBadge(answer, mode) {
  if (mode === "shapes") {
    return `<span class="bridge-prompt-badge" aria-hidden="true">
      <svg viewBox="0 0 100 100" width="26" height="26" fill="none">
        ${shapePathMarkup(answer.kind, answer.color, "#2d2142", 6)}
      </svg>
    </span>`;
  }
  return `<span class="bridge-prompt-swatch" style="--swatch:${answer.color}" aria-hidden="true"></span>`;
}

function renderGapCue(answer, mode) {
  if (mode === "shapes") {
    return `<svg class="bridge-gap-cue-svg" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      ${shapePathMarkup(answer.kind, `${answer.color}38`, answer.color, 5.5)}
    </svg>`;
  }
  return `<span class="bridge-gap-color-cue" style="--cue:${answer.color}" aria-hidden="true"></span>`;
}

function renderChickSvg() {
  return `<svg class="bridge-chick-svg" viewBox="0 0 120 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="bridge-parachute">
      <path d="M24 26C24 6 96 6 96 26Z" fill="#f78b32" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M40 26C40 10 80 10 80 26Z" fill="#ffd84d" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M52 26C52 12 68 12 68 26Z" fill="#4c91ec" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M30 26L46 54M60 26V50M90 26L74 54" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="bridge-dizzy-stars">
      <path d="M32 34L34.5 39L40 39.8L36 43.5L37 49L32 46.2L27 49L28 43.5L24 39.8L29.5 39L32 34Z" fill="#ffd84d" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
      <path d="M60 24L62.5 29L68 29.8L64 33.5L65 39L60 36.2L55 39L56 33.5L52 29.8L57.5 29L60 24Z" fill="#f78b32" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
      <path d="M88 34L90.5 39L96 39.8L92 43.5L93 49L88 46.2L83 49L84 43.5L80 39.8L85.5 39L88 34Z" fill="#ffd84d" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <g class="bridge-chick-body-group">
      <g class="bridge-feet">
        <g class="bridge-foot-l">
          <path d="M48 106V117M48 117L41 121M48 117L48 122M48 117L54 120" stroke="#f78b32" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g class="bridge-foot-r">
          <path d="M72 106V117M72 117L66 120M72 117L72 122M72 117L79 121" stroke="#f78b32" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
      <g class="bridge-windmill">
        <circle cx="60" cy="113" r="14" stroke="#f78b32" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <circle cx="60" cy="113" r="8" stroke="#ffd84d" stroke-width="3.5" stroke-dasharray="6 7" stroke-linecap="round"/>
      </g>
      <path class="bridge-wing-l" d="M32 76C17 72 14 88 26 95C31 98 35 93 36 86Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
      <path class="bridge-wing-r" d="M88 76C103 72 106 88 94 95C89 98 85 93 84 86Z" fill="#f4bd3f" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M51 46C50 36 58 34 60 44C63 35 71 39 67 47" fill="#ffd84d" stroke="#2d2142" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="60" cy="79" rx="31" ry="31" fill="#ffd84d" stroke="#2d2142" stroke-width="4"/>
      <ellipse cx="60" cy="91" rx="20" ry="13" fill="#ffe98e"/>
      <g class="bridge-eyes-normal">
        <ellipse cx="48" cy="70" rx="9.5" ry="11" fill="#fffdf8" stroke="#2d2142" stroke-width="3.2"/>
        <ellipse cx="72" cy="70" rx="9.5" ry="11" fill="#fffdf8" stroke="#2d2142" stroke-width="3.2"/>
        <circle cx="51" cy="70.5" r="4.5" fill="#2d2142"/>
        <circle cx="75" cy="70.5" r="4.5" fill="#2d2142"/>
        <circle cx="52.6" cy="68.4" r="1.7" fill="#fffdf8"/>
        <circle cx="76.6" cy="68.4" r="1.7" fill="#fffdf8"/>
      </g>
      <g class="bridge-eyes-wide">
        <ellipse cx="48" cy="70" rx="11.5" ry="13" fill="#fffdf8" stroke="#2d2142" stroke-width="3.2"/>
        <ellipse cx="72" cy="70" rx="11.5" ry="13" fill="#fffdf8" stroke="#2d2142" stroke-width="3.2"/>
        <circle cx="48" cy="73" r="3.4" fill="#2d2142"/>
        <circle cx="72" cy="73" r="3.4" fill="#2d2142"/>
        <circle cx="49.2" cy="71.5" r="1.3" fill="#fffdf8"/>
        <circle cx="73.2" cy="71.5" r="1.3" fill="#fffdf8"/>
      </g>
      <g class="bridge-eyes-happy">
        <path d="M40 72C43 65 53 65 56 72" stroke="#2d2142" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M64 72C67 65 77 65 80 72" stroke="#2d2142" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <ellipse cx="37" cy="83" rx="5.2" ry="3.4" fill="#f79bb4" opacity=".82"/>
      <ellipse cx="83" cy="83" rx="5.2" ry="3.4" fill="#f79bb4" opacity=".82"/>
      <path d="M53 81L60 91L67 81C63 79 57 79 53 81Z" fill="#f78b32" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
      <g class="bridge-head-leaf">
        <path d="M60 44C66 30 82 30 84 39C76 47 65 48 60 44Z" fill="#57b954" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
        <path d="M63 43C70 39 76 38 80 39" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
    <g class="bridge-bubble">
      <circle cx="60" cy="78" r="46" fill="#bfe9ff66" stroke="#fffdf8" stroke-width="3.6"/>
      <circle cx="60" cy="78" r="46" stroke="#4c91ec" stroke-width="2" opacity=".55"/>
      <path d="M32 52C38 43 47 39 55 39" stroke="#fffdf8" stroke-width="4.5" stroke-linecap="round" opacity=".9"/>
      <circle cx="29" cy="61" r="3.5" fill="#fffdf8" opacity=".85"/>
    </g>
  </svg>`;
}

function renderSpringSvg() {
  return `<svg class="bridge-spring-svg" viewBox="0 0 90 60" fill="none" aria-hidden="true">
    <path d="M18 52H72M24 44L66 36L24 28L66 20L24 12H66" stroke="#2d2142" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 44L66 36L24 28L66 20L24 12H66" stroke="#9fb3c8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="16" y="4" width="58" height="10" rx="5" fill="#ed4b42" stroke="#2d2142" stroke-width="3.2"/>
  </svg>`;
}

function renderHaystackSvg() {
  return `<svg class="bridge-haystack-svg" viewBox="0 0 110 80" fill="none" aria-hidden="true">
    <path d="M12 72C14 34 32 14 55 14C78 14 96 34 98 72Z" fill="#f3c653" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M24 64C28 42 40 28 55 28C70 28 82 42 86 64" stroke="#d49724" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 48L42 44M66 42L80 46M36 58L52 54M60 56L76 60M46 24L56 32" stroke="#b87b14" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function renderBushSvg() {
  return `<svg class="bridge-bush-svg" viewBox="0 0 120 88" fill="none" aria-hidden="true">
    <circle cx="32" cy="56" r="24" fill="#57b954" stroke="#2d2142" stroke-width="3.8"/>
    <circle cx="88" cy="56" r="24" fill="#57b954" stroke="#2d2142" stroke-width="3.8"/>
    <circle cx="60" cy="40" r="28" fill="#63c95f" stroke="#2d2142" stroke-width="3.8"/>
    <rect x="18" y="54" width="84" height="26" rx="12" fill="#57b954"/>
    <path d="M16 76H104" stroke="#2d2142" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="48" cy="34" r="5" fill="#8ae082" opacity=".75"/>
    <circle cx="76" cy="46" r="4.5" fill="#ed4b42" stroke="#2d2142" stroke-width="2"/>
    <circle cx="34" cy="52" r="4.5" fill="#ffd84d" stroke="#2d2142" stroke-width="2"/>
  </svg>`;
}

function updateStars(starsEl, earned, total) {
  starsEl.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  starsEl.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function spawnParticles(container, count, className, factory) {
  container.replaceChildren();
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = className;
    factory(el, i);
    container.append(el);
  }
}

export function renderBridgeRound(board, {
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
}) {
  const mode = answer.mode ?? (answer.kind ? "shapes" : "colors");
  const answerKey = optionKey(answer);
  const timers = new Set();
  const animations = new Set();
  const activeNodes = new Set();
  let disposed = false;
  let busy = false;
  let solved = false;
  let dragState = null;

  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);
  const later = (fn, delay) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) fn();
    }, delay);
    timers.add(id);
    return id;
  };

  board.innerHTML = `
    <div class="bridge-playfield" data-mode="${mode}">
      <div class="bridge-heading">
        <h1 id="game-title" tabindex="-1">${title}</h1>
        <div class="progress-stars" aria-label="${round} of ${total} stars">${"★".repeat(round)}${"☆".repeat(total - round)}</div>
      </div>
      <div class="bridge-prompt">
        <h2>${renderPromptBadge(answer, mode)}<span>${prompt?.text ?? `Fix the bridge with the ${answer.label.toLowerCase()} piece!`}</span></h2>
        <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      </div>
      <div class="bridge-stage" data-gag="" data-solved="false">
        <div class="bridge-sky" aria-hidden="true">
          <div class="bridge-sun"></div>
          <div class="bridge-cloud bridge-cloud-1"></div>
          <div class="bridge-cloud bridge-cloud-2"></div>
        </div>
        <div class="bridge-hills" aria-hidden="true">
          <div class="bridge-hill bridge-hill-1"></div>
          <div class="bridge-hill bridge-hill-2"></div>
        </div>
        <div class="bridge-river" aria-hidden="true">
          <div class="bridge-wave bridge-wave-1"></div>
          <div class="bridge-wave bridge-wave-2"></div>
          <div class="bridge-splash"></div>
        </div>
        <div class="bridge-bank bridge-bank-left" aria-hidden="true">
          <div class="bridge-haystack">
            ${renderHaystackSvg()}
            <div class="bridge-straw-burst"></div>
          </div>
        </div>
        <div class="bridge-bank bridge-bank-right" aria-hidden="true">
          <div class="bridge-bush">
            ${renderBushSvg()}
            <div class="bridge-leaf-burst"></div>
          </div>
        </div>
        <div class="bridge-structure" aria-hidden="true">
          <div class="bridge-deck bridge-deck-left">
            <div class="bridge-rail"></div>
            <div class="bridge-planks"></div>
            <div class="bridge-post bridge-post-a"></div>
            <div class="bridge-post bridge-post-b"></div>
          </div>
          <div class="bridge-gap" data-hovered="false" data-filled="false" style="--target-color:${answer.color}">
            <div class="bridge-gap-cue">${renderGapCue(answer, mode)}</div>
            <div class="bridge-gap-slot"></div>
            <div class="bridge-gap-spring">${renderSpringSvg()}</div>
          </div>
          <div class="bridge-deck bridge-deck-right">
            <div class="bridge-rail"></div>
            <div class="bridge-planks"></div>
            <div class="bridge-post bridge-post-a"></div>
            <div class="bridge-post bridge-post-b"></div>
          </div>
        </div>
        <div class="bridge-chick" data-state="idle" aria-hidden="true">
          ${renderChickSvg()}
        </div>
        <div class="bridge-confetti" aria-hidden="true"></div>
      </div>
      <div class="bridge-tray" role="group" aria-label="Bridge pieces"></div>
      <p class="feedback bridge-feedback" role="status"></p>
    </div>`;

  const starsEl = board.querySelector(".progress-stars");
  const repeatBtn = board.querySelector(".repeat-button");
  const stageEl = board.querySelector(".bridge-stage");
  const gapEl = board.querySelector(".bridge-gap");
  const gapSlotEl = board.querySelector(".bridge-gap-slot");
  const chickEl = board.querySelector(".bridge-chick");
  const haystackEl = board.querySelector(".bridge-haystack");
  const strawBurstEl = board.querySelector(".bridge-straw-burst");
  const bushEl = board.querySelector(".bridge-bush");
  const leafBurstEl = board.querySelector(".bridge-leaf-burst");
  const splashEl = board.querySelector(".bridge-splash");
  const confettiEl = board.querySelector(".bridge-confetti");
  const trayEl = board.querySelector(".bridge-tray");
  const feedbackEl = board.querySelector(".bridge-feedback");

  updatePromptControl(repeatBtn);
  repeatBtn.addEventListener("click", readPrompt);

  function setTrayDisabled(disabled) {
    for (const entry of pieceEntries) {
      entry.el.disabled = disabled || entry.used;
    }
  }

  function clearGagVisuals() {
    stageEl.dataset.gag = "";
    chickEl.dataset.state = "idle";
    gapEl.dataset.filled = "false";
    gapSlotEl.replaceChildren();
    haystackEl.classList.remove("is-boing");
    bushEl.classList.remove("is-rustle");
    strawBurstEl.replaceChildren();
    leafBurstEl.replaceChildren();
    splashEl.replaceChildren();
  }

  function isOverGap(clientX, clientY) {
    const rect = gapEl.getBoundingClientRect();
    const pad = 36;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  }

  function springPieceBack(entry, dx, dy) {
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

  function flyPieceToGap(entry, startOffset, onArrive) {
    entry.el.classList.remove("is-dragging");
    if (reducedMotion()) {
      entry.el.style.transform = "";
      onArrive();
      return;
    }
    const pieceRect = entry.el.getBoundingClientRect();
    const gapRect = gapEl.getBoundingClientRect();
    const targetDx = startOffset.x + (gapRect.left + gapRect.width / 2) - (pieceRect.left + pieceRect.width / 2);
    const targetDy = startOffset.y + (gapRect.top + gapRect.height / 2) - (pieceRect.top + pieceRect.height / 2);

    const anim = entry.el.animate(
      [
        { transform: `translate3d(${startOffset.x}px, ${startOffset.y}px, 0) scale(1.05)`, opacity: 1 },
        { transform: `translate3d(${targetDx}px, ${targetDy - 18}px, 0) scale(0.92)`, opacity: 1, offset: 0.7 },
        { transform: `translate3d(${targetDx}px, ${targetDy}px, 0) scale(0.78)`, opacity: 0.25 },
      ],
      { duration: 260, easing: "cubic-bezier(.22, 1, .36, 1)" },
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
    gapEl.dataset.filled = "true";
    stageEl.dataset.solved = "true";
    gapSlotEl.innerHTML = renderPieceVisual(entry.item, mode);
    playWoodClunk(soundEnabled(), activeNodes);
    updateStars(starsEl, round + 1, total);
    feedbackEl.textContent = "Yay! You fixed the bridge!";

    later(() => {
      chickEl.dataset.state = "cross";
      playVictoryFanfare(soundEnabled(), activeNodes);
    }, reducedMotion() ? 120 : 240);

    later(() => {
      spawnParticles(confettiEl, 18, "bridge-confetti-bit", (el, i) => {
        el.style.setProperty("--color", confettiColors[i % confettiColors.length]);
        el.style.setProperty("--dx", `${(Math.random() - 0.5) * 200}px`);
        el.style.setProperty("--dy", `${-50 - Math.random() * 110}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 520}deg`);
        el.style.animationDelay = `${(i % 5) * 30}ms`;
      });
    }, reducedMotion() ? 220 : 880);

    later(() => {
      advanceRound();
    }, reducedMotion() ? 1050 : 1950);
  }

  function triggerSlapstickGag(entry) {
    const gag = nextGag();
    stageEl.dataset.gag = gag;
    gapSlotEl.innerHTML = renderPieceVisual(entry.item, mode);

    if (reducedMotion()) {
      const reducedMessages = {
        seesaw: "Boing! Into the haystack! Try another piece!",
        hangtime: "Splash! Bubble rescue! Try another piece!",
        spring: "Boing! Parachute time! Try another piece!",
        skid: "Whoosh! Into the bush! Try another piece!",
      };
      feedbackEl.textContent = reducedMessages[gag];
      if (gag === "seesaw") playSeesawCatapult(soundEnabled(), activeNodes);
      if (gag === "hangtime") playHangtimeSplash(soundEnabled(), activeNodes);
      if (gag === "spring") playSpringRicochet(soundEnabled(), activeNodes);
      if (gag === "skid") playWindmillSkid(soundEnabled(), activeNodes);
      chickEl.dataset.state = `reduced-${gag}`;
      later(() => {
        clearGagVisuals();
        busy = false;
        setTrayDisabled(false);
        readPrompt?.();
      }, 1150);
      return;
    }

    if (gag === "seesaw") {
      feedbackEl.textContent = "Whoa! Boing into the haystack!";
      chickEl.dataset.state = "seesaw";
      later(() => playSeesawCatapult(soundEnabled(), activeNodes), 280);
      later(() => {
        haystackEl.classList.add("is-boing");
        spawnParticles(strawBurstEl, 10, "bridge-straw-bit", (el, i) => {
          el.style.setProperty("--dx", `${(Math.random() - 0.5) * 110}px`);
          el.style.setProperty("--dy", `${-30 - Math.random() * 70}px`);
          el.style.setProperty("--rot", `${(Math.random() - 0.5) * 320}deg`);
          el.style.animationDelay = `${(i % 4) * 25}ms`;
        });
      }, 940);
      later(() => {
        clearGagVisuals();
        busy = false;
        setTrayDisabled(false);
        readPrompt?.();
      }, 2000);
      return;
    }

    if (gag === "hangtime") {
      feedbackEl.textContent = "Uh-oh! Splash! Bubble rescue!";
      chickEl.dataset.state = "hangtime";
      later(() => playHangtimeSplash(soundEnabled(), activeNodes), 780);
      later(() => {
        spawnParticles(splashEl, 10, "bridge-splash-drop", (el, i) => {
          el.style.setProperty("--dx", `${(i - 4.5) * 18}px`);
          el.style.setProperty("--dy", `${-42 - Math.random() * 48}px`);
          el.style.animationDelay = `${(i % 3) * 25}ms`;
        });
      }, 1080);
      later(() => {
        clearGagVisuals();
        busy = false;
        setTrayDisabled(false);
        readPrompt?.();
      }, 2080);
      return;
    }

    if (gag === "spring") {
      feedbackEl.textContent = "Boing-boing-boing! Parachute time!";
      chickEl.dataset.state = "spring";
      later(() => playSpringRicochet(soundEnabled(), activeNodes), 220);
      later(() => {
        clearGagVisuals();
        busy = false;
        setTrayDisabled(false);
        readPrompt?.();
      }, 2050);
      return;
    }

    feedbackEl.textContent = "Whoosh! Peek-a-boo in the bush!";
    chickEl.dataset.state = "skid";
    later(() => playWindmillSkid(soundEnabled(), activeNodes), 170);
    later(() => {
      bushEl.classList.add("is-rustle");
      spawnParticles(leafBurstEl, 10, "bridge-leaf-bit", (el, i) => {
        el.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
        el.style.setProperty("--dy", `${-35 - Math.random() * 75}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 360}deg`);
        el.style.animationDelay = `${(i % 4) * 25}ms`;
      });
    }, 940);
    later(() => {
      clearGagVisuals();
      busy = false;
      setTrayDisabled(false);
      readPrompt?.();
    }, 2000);
  }

  function submitPiece(entry, startOffset = { x: 0, y: 0 }) {
    if (busy || solved || entry.used) return;
    busy = true;
    setTrayDisabled(true);
    flyPieceToGap(entry, startOffset, () => {
      if (disposed) return;
      if (entry.key === answerKey) {
        triggerWin(entry);
      } else {
        triggerSlapstickGag(entry);
      }
    });
  }

  const pieceEntries = options.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bridge-piece";
    button.dataset.used = "false";
    button.setAttribute("aria-label", `${item.label} bridge piece`);
    button.innerHTML = `${renderPieceVisual(item, mode)}<span class="bridge-piece-label">${item.label}</span>`;

    const entry = {
      item,
      key: optionKey(item),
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
        gapEl.dataset.hovered = String(isOverGap(event.clientX, event.clientY));
      }
    });

    function finishPointer(event, cancelled) {
      if (!dragState || dragState.entry !== entry || event.pointerId !== dragState.id) return;
      const { dx, dy, moved } = dragState;
      dragState = null;
      gapEl.dataset.hovered = "false";
      button.releasePointerCapture?.(event.pointerId);

      if (cancelled) {
        springPieceBack(entry, dx, dy);
        return;
      }

      entry.handledPointer = true;
      later(() => {
        entry.handledPointer = false;
      }, 0);

      if (!moved) {
        submitPiece(entry);
        return;
      }

      if (isOverGap(event.clientX, event.clientY)) {
        submitPiece(entry, { x: dx, y: dy });
        return;
      }
      springPieceBack(entry, dx, dy);
    }

    button.addEventListener("pointerup", (event) => finishPointer(event, false));
    button.addEventListener("pointercancel", (event) => finishPointer(event, true));
    button.addEventListener("click", () => {
      if (entry.handledPointer) return;
      submitPiece(entry);
    });

    trayEl.append(button);
    return entry;
  });

  function cancelOnPinch(event) {
    if (event.touches.length > 1 && dragState) {
      const { entry, dx, dy } = dragState;
      dragState = null;
      gapEl.dataset.hovered = "false";
      springPieceBack(entry, dx, dy);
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
