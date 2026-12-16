export const fishColors = [
  { label: "Red", color: "#ed4b42", fin: "#c9332b", belly: "#ff9a94" },
  { label: "Blue", color: "#4c91ec", fin: "#2d6ec2", belly: "#9ac7ff" },
  { label: "Yellow", color: "#f4bd3f", fin: "#d69819", belly: "#ffe296" },
  { label: "Green", color: "#57b954", fin: "#3a9438", belly: "#9de39a" },
  { label: "Purple", color: "#9c67d7", fin: "#7640b2", belly: "#cfaef5" },
  { label: "Orange", color: "#f78b32", fin: "#d46814", belly: "#ffc085" },
  { label: "Pink", color: "#ef8cbb", fin: "#cc5f94", belly: "#ffc7e2" },
];

export const fishNumbers = Array.from({ length: 9 }, (_, index) => {
  const palette = fishColors[index % fishColors.length];
  return {
    label: String(index + 1),
    number: index + 1,
    color: palette.color,
    fin: palette.fin,
    belly: palette.belly,
  };
});

export const fishArt = `<span class="fish-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#bceeff" stroke="#8fd3ee" stroke-width="2.5"/>
    <path d="M12 58 Q27 52 42 58 T72 58 A38 38 0 0 1 12 58Z" fill="#82d6f4" opacity="0.65"/>
    <circle cx="63" cy="21" r="3.2" fill="#ffffff" stroke="#5eb7dc" stroke-width="1.3"/>
    <circle cx="69" cy="28" r="2.1" fill="#ffffff" stroke="#5eb7dc" stroke-width="1.2"/>
    <circle cx="21" cy="25" r="2.4" fill="#ffffff" stroke="#5eb7dc" stroke-width="1.2"/>
    <g transform="translate(8 14) scale(0.46)">
      <path d="M40 46 L14 26 Q10 46 14 66 Z" fill="#d46814" stroke="#382747" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 22 Q78 8 92 22 Z" fill="#d46814" stroke="#382747" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="80" cy="46" rx="40" ry="26" fill="#f78b32" stroke="#382747" stroke-width="4"/>
      <ellipse cx="75" cy="34" rx="18" ry="6" fill="#ffffff" opacity="0.32"/>
      <circle cx="101" cy="40" r="8" fill="#ffffff" stroke="#382747" stroke-width="3.5"/>
      <circle cx="103.5" cy="39.5" r="4" fill="#2d2142"/>
      <circle cx="105" cy="37.5" r="1.6" fill="#ffffff"/>
      <path d="M111 51 Q105 57 99 53" fill="none" stroke="#382747" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(76 41) scale(-0.37 0.37)">
      <path d="M40 46 L14 26 Q10 46 14 66 Z" fill="#2d6ec2" stroke="#382747" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M62 22 Q78 8 92 22 Z" fill="#2d6ec2" stroke="#382747" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="80" cy="46" rx="40" ry="26" fill="#4c91ec" stroke="#382747" stroke-width="4.5"/>
      <circle cx="101" cy="40" r="8.5" fill="#ffffff" stroke="#382747" stroke-width="4"/>
      <circle cx="103.5" cy="39.5" r="4.2" fill="#2d2142"/>
      <circle cx="105" cy="37.5" r="1.7" fill="#ffffff"/>
      <path d="M111 51 Q105 57 99 53" fill="none" stroke="#382747" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>
</span>`;

const matchesPerRound = 3;
const laneTops = [13, 35, 58, 80];
const laneDirections = [1, -1, 1, -1];
const sparkleColors = ["#ffe159", "#ff6b8b", "#57e3c2", "#ffffff", "#ffb347", "#a58bff"];
const colorPaletteMap = new Map(fishColors.map((item) => [item.color.toLowerCase(), item]));

let sharedAudioContext;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  if (!sharedAudioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === "suspended") {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function playSplashChime(celebrate = false) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const totalDuration = celebrate ? 0.56 : 0.42;
  const sampleCount = Math.floor(ctx.sampleRate * totalDuration);

  const noiseBuffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index++) {
    const progress = index / sampleCount;
    const flutter = 0.65 + 0.35 * Math.sin(progress * Math.PI * 19);
    channel[index] = (Math.random() * 2 - 1) * Math.pow(1 - progress, 1.35) * flutter;
  }

  const surge = ctx.createBufferSource();
  surge.buffer = noiseBuffer;
  const surgeFilter = ctx.createBiquadFilter();
  surgeFilter.type = "bandpass";
  surgeFilter.frequency.setValueAtTime(340, now);
  surgeFilter.frequency.exponentialRampToValueAtTime(2400, now + 0.085);
  surgeFilter.frequency.exponentialRampToValueAtTime(850, now + totalDuration);
  surgeFilter.Q.value = 1.05;
  const surgeGain = ctx.createGain();
  surgeGain.gain.setValueAtTime(0.001, now);
  surgeGain.gain.linearRampToValueAtTime(celebrate ? 0.42 : 0.34, now + 0.025);
  surgeGain.gain.exponentialRampToValueAtTime(0.001, now + totalDuration);
  surge.connect(surgeFilter).connect(surgeGain).connect(ctx.destination);
  surge.start(now);
  surge.stop(now + totalDuration);

  const slosh = ctx.createBufferSource();
  slosh.buffer = noiseBuffer;
  const sloshFilter = ctx.createBiquadFilter();
  sloshFilter.type = "lowpass";
  sloshFilter.frequency.setValueAtTime(680, now);
  sloshFilter.frequency.exponentialRampToValueAtTime(240, now + 0.22);
  const sloshGain = ctx.createGain();
  sloshGain.gain.setValueAtTime(0.001, now);
  sloshGain.gain.linearRampToValueAtTime(0.28, now + 0.02);
  sloshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  slosh.connect(sloshFilter).connect(sloshGain).connect(ctx.destination);
  slosh.start(now);
  slosh.stop(now + 0.25);

  const spray = ctx.createBufferSource();
  spray.buffer = noiseBuffer;
  const sprayFilter = ctx.createBiquadFilter();
  sprayFilter.type = "highpass";
  sprayFilter.frequency.setValueAtTime(2100, now);
  const sprayGain = ctx.createGain();
  sprayGain.gain.setValueAtTime(0.001, now + 0.03);
  sprayGain.gain.linearRampToValueAtTime(0.16, now + 0.09);
  sprayGain.gain.exponentialRampToValueAtTime(0.001, now + totalDuration);
  spray.connect(sprayFilter).connect(sprayGain).connect(ctx.destination);
  spray.start(now + 0.02);
  spray.stop(now + totalDuration);

  const drops = celebrate
    ? [
      { delay: 0.11, from: 620, to: 1480, dur: 0.045 },
      { delay: 0.19, from: 820, to: 1850, dur: 0.042 },
      { delay: 0.27, from: 540, to: 1320, dur: 0.048 },
      { delay: 0.35, from: 920, to: 2050, dur: 0.04 },
    ]
    : [
      { delay: 0.1, from: 660, to: 1520, dur: 0.042 },
      { delay: 0.19, from: 860, to: 1880, dur: 0.04 },
      { delay: 0.28, from: 580, to: 1380, dur: 0.044 },
    ];
  for (const drop of drops) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = now + drop.delay;
    osc.type = "sine";
    osc.frequency.setValueAtTime(drop.from, t0);
    osc.frequency.exponentialRampToValueAtTime(drop.to, t0 + drop.dur);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.065, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + drop.dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + drop.dur + 0.01);
  }
}

function playBloopSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const bloops = [
    { start: 0, from: 220, to: 520, duration: 0.095 },
    { start: 0.085, from: 300, to: 680, duration: 0.11 },
  ];
  for (const { start, from, to, duration } of bloops) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = now + start;
    osc.type = "sine";
    osc.frequency.setValueAtTime(from, t0);
    osc.frequency.exponentialRampToValueAtTime(to, t0 + duration);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.16, t0 + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }
}

function resolvePalette(option) {
  if (option.fin && option.belly) return option;
  const match = option.color ? colorPaletteMap.get(option.color.toLowerCase()) : null;
  if (match) return { ...option, fin: match.fin, belly: match.belly };
  return {
    ...option,
    color: option.color || "#4c91ec",
    fin: "#2d6ec2",
    belly: "#9ac7ff",
  };
}

function fishSvgMarkup(option, showNumber) {
  const palette = resolvePalette(option);
  const finMarkup = showNumber
    ? ""
    : `<path class="fish-pectoral" d="M72 52 Q62 60 66 67 Q77 65 81 55 Z" fill="${palette.fin}" stroke="#382747" stroke-width="3" stroke-linejoin="round"/>`;
  return `<svg class="fish-svg" viewBox="0 0 140 92" aria-hidden="true" focusable="false">
    <g class="fish-body-flip">
      <g class="fish-tail">
        <path d="M44 46 L14 22 Q8 46 14 70 Z" fill="${palette.fin}" stroke="#382747" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <path d="M58 21 Q76 4 95 21 Z" fill="${palette.fin}" stroke="#382747" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M64 71 Q75 84 88 71 Z" fill="${palette.fin}" stroke="#382747" stroke-width="3.6" stroke-linejoin="round"/>
      <ellipse cx="84" cy="46" rx="44" ry="28" fill="${palette.color}" stroke="#382747" stroke-width="4"/>
      <path d="M52 57 Q84 72 114 57 Q84 78 52 57 Z" fill="${palette.belly}" opacity="0.65"/>
      <ellipse cx="77" cy="31" rx="20" ry="6.5" fill="#ffffff" opacity="0.32"/>
      ${finMarkup}
      <circle cx="108" cy="39" r="9.2" fill="#ffffff" stroke="#382747" stroke-width="3.5"/>
      <circle cx="110.8" cy="38.5" r="4.6" fill="#2d2142"/>
      <circle cx="112.5" cy="36.2" r="1.9" fill="#ffffff"/>
      <ellipse cx="103" cy="51.5" rx="5" ry="2.8" fill="#ff9db8" opacity="0.65"/>
      <path d="M119 51 Q113 58 106 54" fill="none" stroke="#382747" stroke-width="3.5" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateProgress(dots, matched, answer, isNumberMode) {
  const target = isNumberMode ? `number ${answer.label}` : answer.label.toLowerCase();
  dots.setAttribute("aria-label", `${matched} of ${matchesPerRound} ${target} fish tapped`);
  for (let index = 0; index < dots.children.length; index++) {
    dots.children[index].dataset.filled = String(index < matched);
  }
}

function spawnSparkles(container) {
  for (let index = 0; index < 14; index++) {
    const piece = document.createElement("span");
    const angle = (index / 14) * Math.PI * 2 + (Math.random() * 0.25 - 0.125);
    const distance = 36 + Math.random() * 44;
    piece.className = index % 3 === 0 ? "fish-sparkle-star" : "fish-sparkle-drop";
    piece.style.setProperty("--sparkle-color", sparkleColors[index % sparkleColors.length]);
    piece.style.setProperty("--burst-x", `${(Math.cos(angle) * distance).toFixed(1)}px`);
    piece.style.setProperty("--burst-y", `${(Math.sin(angle) * distance).toFixed(1)}px`);
    container.append(piece);
  }
}

function spawnBloopBubbles(container) {
  const offsets = [
    { x: -10, y: -38, size: 14, delay: 0 },
    { x: 10, y: -56, size: 19, delay: 60 },
    { x: -4, y: -74, size: 11, delay: 120 },
    { x: 16, y: -32, size: 9, delay: 40 },
    { x: -16, y: -58, size: 13, delay: 90 },
  ];
  for (const { x, y, size, delay } of offsets) {
    const bubble = document.createElement("span");
    bubble.className = "fish-bloop-bubble";
    bubble.style.setProperty("--bubble-x", `${x}px`);
    bubble.style.setProperty("--bubble-y", `${y}px`);
    bubble.style.setProperty("--bubble-size", `${size}px`);
    bubble.style.animationDelay = `${delay}ms`;
    container.append(bubble);
  }
}

export function renderFishRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn, showAttiziTryAgain,
}) {
  const isNumberMode = answer.number !== undefined || /^\d+$/.test(String(answer.label));
  const targetLabel = isNumberMode ? `number ${answer.label}` : answer.label.toLowerCase();
  const promptText = prompt?.text ?? `Tap the ${targetLabel} fish!`;
  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);

  const badge = isNumberMode
    ? `<span class="fish-number-badge" style="--fish-color:${answer.color}" aria-hidden="true">${answer.label}</span>`
    : `<span class="fish-swatch" style="--fish-color:${answer.color}" aria-hidden="true"></span>`;

  board.innerHTML = `
    <div class="fish-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="fish-prompt">
      <h2 id="fish-prompt">
        ${badge}
        <span>${promptText}</span>
        <span class="fish-progress" style="--fish-color:${answer.color}" role="img">
          ${'<span class="fish-progress-dot" aria-hidden="true"></span>'.repeat(matchesPerRound)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="fish-pond">
      <div class="fish-scenery" aria-hidden="true">
        <span class="fish-ray fish-ray-1"></span>
        <span class="fish-ray fish-ray-2"></span>
        <span class="fish-ray fish-ray-3"></span>
        <span class="fish-ambient-bubble fish-ambient-bubble-1"></span>
        <span class="fish-ambient-bubble fish-ambient-bubble-2"></span>
        <span class="fish-ambient-bubble fish-ambient-bubble-3"></span>
        <svg class="fish-seabed" viewBox="0 0 800 90" preserveAspectRatio="none" focusable="false">
          <path d="M0 54 Q180 28 380 52 T800 44 L800 90 L0 90 Z" fill="#f3d89c"/>
          <path d="M0 68 Q220 48 440 66 T800 58 L800 90 L0 90 Z" fill="#e6c47e"/>
          <g class="fish-seaweed" stroke="#2d7a4f" stroke-width="3" fill="#4cb572" stroke-linecap="round">
            <path d="M68 84 Q56 54 70 30 Q84 52 74 84 Z"/>
            <path d="M92 86 Q104 60 90 38 Q78 60 86 86 Z"/>
            <path d="M698 84 Q686 52 702 26 Q716 50 706 84 Z"/>
            <path d="M724 86 Q738 60 722 40 Q710 62 718 86 Z"/>
            <path d="M396 86 Q388 64 400 46 Q410 64 402 86 Z"/>
          </g>
          <ellipse cx="176" cy="76" rx="18" ry="8" fill="#c9a568"/>
          <ellipse cx="204" cy="80" rx="11" ry="5" fill="#d9b77c"/>
          <ellipse cx="602" cy="78" rx="16" ry="7" fill="#c9a568"/>
        </svg>
      </div>
      <div class="fish-field" role="group" aria-labelledby="fish-prompt"></div>
    </div>
    <p class="fish-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const progressDots = board.querySelector(".fish-progress");
  const repeat = board.querySelector(".repeat-button");
  const pond = board.querySelector(".fish-pond");
  const field = board.querySelector(".fish-field");
  const feedback = board.querySelector(".fish-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const distractors = options.filter((option) => option !== answer);
  const active = [];
  const timers = new Set();

  let matched = 0;
  let finishing = false;
  let frameId;
  let lastTime;
  let elapsed = 0;
  let spawnTimer = 0;
  let lastLane = -1;
  let sinceTarget = 0;
  let repeatTimerId = null;
  let lastRepeatAt = 0;

  updateStars(stars, round, total);
  updateProgress(progressDots, 0, answer, isNumberMode);
  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function pickOption(forceTarget = false) {
    if (forceTarget || sinceTarget >= 2 || Math.random() < 0.45) {
      sinceTarget = 0;
      return answer;
    }
    sinceTarget++;
    return distractors[Math.floor(Math.random() * distractors.length)] ?? answer;
  }

  function pickLane(pondWidth) {
    const openLanes = [0, 1, 2, 3].filter((lane) => {
      const dir = laneDirections[lane];
      const spawnX = dir === 1 ? -140 : pondWidth + 140;
      return !active.some((item) => !item.done && item.lane === lane && Math.abs(item.x - spawnX) < 200);
    });
    const candidates = openLanes.length > 0 ? openLanes : [0, 1, 2, 3];
    const filtered = candidates.filter((lane) => lane !== lastLane);
    const pool = filtered.length > 0 ? filtered : candidates;
    const lane = pool[Math.floor(Math.random() * pool.length)];
    lastLane = lane;
    return lane;
  }

  function removeFish(item) {
    item.slot.remove();
    const index = active.indexOf(item);
    if (index !== -1) active.splice(index, 1);
  }

  function handleTap(item) {
    if (finishing || item.done) return;
    item.done = true;
    item.button.disabled = true;
    const correct = item.option === answer;
    item.slot.dataset.result = correct ? "correct" : "wrong";

    if (correct) {
      matched++;
      updateProgress(progressDots, matched, answer, isNumberMode);
      spawnSparkles(item.effects);

      if (matched >= matchesPerRound) {
        finishing = true;
        repeat.disabled = true;
        if (repeatTimerId !== null) {
          clearTimeout(repeatTimerId);
          timers.delete(repeatTimerId);
          repeatTimerId = null;
        }
        if (soundEnabled()) playSplashChime(true);
        feedback.textContent = `Splash! All ${matchesPerRound}!`;
        for (const other of active) other.button.disabled = true;
        updateStars(stars, round + 1, total);
        schedule(advanceRound, reducedMotion ? 850 : 1200);
        return;
      }

      if (soundEnabled()) playSplashChime(false);
      feedback.textContent = `Splash! ${matched} of ${matchesPerRound}!`;
      schedule(() => {
        removeFish(item);
        if (reducedMotion && !finishing) spawnStaticFish(item.lane);
      }, reducedMotion ? 320 : 920);
      return;
    }

    if (soundEnabled()) playBloopSound();
    spawnBloopBubbles(item.bubbles);
    feedback.textContent = `Bloop! Look for the ${targetLabel} fish.`;

    const now = Date.now();
    if (now - lastRepeatAt > 2200) {
      lastRepeatAt = now;
      if (repeatTimerId !== null) {
        clearTimeout(repeatTimerId);
        timers.delete(repeatTimerId);
        repeatTimerId = null;
      }
      showAttiziTryAgain?.("Oops, not that fish!");
    }

    schedule(() => {
      removeFish(item);
      if (reducedMotion && !finishing) spawnStaticFish(item.lane);
    }, reducedMotion ? 320 : 840);
  }

  function createFish(option, lane, startX) {
    const dir = laneDirections[lane];
    const slot = document.createElement("div");
    slot.className = "fish-slot";
    slot.dataset.dir = dir === 1 ? "right" : "left";
    slot.style.setProperty("--fish-dir", String(dir));
    slot.style.setProperty("--tail-speed", `${(0.42 + Math.random() * 0.22).toFixed(2)}s`);

    const buttonLabel = isNumberMode ? `Number ${option.label} fish` : `${option.label} fish`;
    const numberMarkup = isNumberMode
      ? `<span class="fish-number" aria-hidden="true">${option.label}</span>`
      : "";

    slot.innerHTML = `<button class="fish-choice" type="button" aria-label="${buttonLabel}">
        <span class="fish-sprite">${fishSvgMarkup(option, isNumberMode)}${numberMarkup}</span>
      </button>
      <div class="fish-effects" aria-hidden="true"></div>
      <div class="fish-bubbles" aria-hidden="true"></div>`;

    const button = slot.children[0];
    const effects = slot.children[1];
    const bubbles = slot.children[2];

    if (!reducedMotion) {
      slot.style.top = `${laneTops[lane]}%`;
    }

    const item = {
      slot,
      button,
      effects,
      bubbles,
      option,
      lane,
      dir,
      x: startX,
      speed: 58 + Math.random() * 26,
      bobPhase: Math.random() * Math.PI * 2,
      bobAmp: 5 + Math.random() * 5,
      bobFreq: 1.7 + Math.random() * 0.6,
      done: false,
    };

    if (!reducedMotion) {
      slot.style.transform = `translate3d(${item.x.toFixed(1)}px, -50%, 0)`;
    }

    button.addEventListener("pointerdown", (event) => {
      if (event.button && event.button !== 0) return;
      handleTap(item);
    });
    button.addEventListener("click", () => handleTap(item));

    field.append(slot);
    active.push(item);
    return item;
  }

  function spawnStaticFish(lane, forceTarget = false) {
    const hasTarget = active.some((item) => !item.done && item.option === answer);
    const option = pickOption(forceTarget || !hasTarget);
    createFish(option, lane, 0);
  }

  function step(now) {
    if (finishing) return;
    if (lastTime === undefined) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;
    spawnTimer += dt;

    const pondWidth = pond.clientWidth || 640;
    const margin = 165;

    for (let index = active.length - 1; index >= 0; index--) {
      const item = active[index];
      if (item.done) continue;
      item.x += item.dir * item.speed * dt;
      const bob = Math.sin(elapsed * item.bobFreq + item.bobPhase) * item.bobAmp;
      item.slot.style.transform = `translate3d(${item.x.toFixed(1)}px, calc(-50% + ${bob.toFixed(1)}px), 0)`;
      if ((item.dir === 1 && item.x > pondWidth + margin) || (item.dir === -1 && item.x < -margin)) {
        removeFish(item);
      }
    }

    const liveCount = active.filter((item) => !item.done).length;
    if (spawnTimer >= 1.15 && liveCount < 6) {
      spawnTimer = 0;
      const hasTarget = active.some((item) => !item.done && item.option === answer);
      const lane = pickLane(pondWidth);
      const startX = laneDirections[lane] === 1 ? -135 : pondWidth + 135;
      createFish(pickOption(!hasTarget), lane, startX);
    }

    frameId = requestAnimationFrame(step);
  }

  if (reducedMotion) {
    field.classList.add("is-static");
    const targetLane = Math.floor(Math.random() * 3);
    for (let lane = 0; lane < 3; lane++) {
      spawnStaticFish(lane, lane === targetLane);
    }
  } else {
    const pondWidth = pond.clientWidth || 640;
    const initialLanes = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    createFish(answer, initialLanes[0], pondWidth * 0.34);
    createFish(pickOption(), initialLanes[1], pondWidth * 0.68);
    createFish(pickOption(), initialLanes[2], laneDirections[initialLanes[2]] === 1 ? pondWidth * 0.14 : pondWidth * 0.84);
    lastLane = initialLanes[2];
    frameId = requestAnimationFrame(step);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    cancelAnimationFrame(frameId);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}
