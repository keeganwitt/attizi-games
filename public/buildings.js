export const buildingColorOptions = [
  { label: "Red", color: "#ed4b42", shade: "#c9352d", light: "#ffd8d5", clip: "buildings-red.mp3", mode: "color" },
  { label: "Blue", color: "#4c91ec", shade: "#3270c5", light: "#d8ebff", clip: "buildings-blue.mp3", mode: "color" },
  { label: "Yellow", color: "#f4bd3f", shade: "#d4991a", light: "#fff3cc", clip: "buildings-yellow.mp3", mode: "color" },
  { label: "Green", color: "#57b954", shade: "#3c9439", light: "#dcf7db", clip: "buildings-green.mp3", mode: "color" },
  { label: "Purple", color: "#9c67d7", shade: "#7a46b5", light: "#efe2ff", clip: "buildings-purple.mp3", mode: "color" },
  { label: "Orange", color: "#f78b32", shade: "#d46a16", light: "#ffe5cc", clip: "buildings-orange.mp3", mode: "color" },
];

export const buildingSizeOptions = [
  { label: "Big", size: 3, widthPct: 100, windows: 3, color: "#ed4b42", shade: "#c9352d", light: "#ffd8d5", clip: "buildings-biggest.mp3", mode: "size" },
  { label: "Medium", size: 2, widthPct: 74, windows: 2, color: "#4c91ec", shade: "#3270c5", light: "#d8ebff", clip: "buildings-biggest.mp3", mode: "size" },
  { label: "Small", size: 1, widthPct: 50, windows: 1, color: "#f4bd3f", shade: "#d4991a", light: "#fff3cc", clip: "buildings-biggest.mp3", mode: "size" },
];

const sizeRoundPalettes = [
  [buildingColorOptions[0], buildingColorOptions[1], buildingColorOptions[2]],
  [buildingColorOptions[3], buildingColorOptions[4], buildingColorOptions[5]],
  [buildingColorOptions[1], buildingColorOptions[5], buildingColorOptions[3]],
];

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f78b32"];
const floorsPerTower = 3;
const dragThreshold = 10;
let sfxContext;

export const buildingsArt = `<svg class="buildings-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="2" y="2" width="78" height="78" rx="18" fill="#d9f2ff"/>
  <circle cx="64" cy="18" r="7" fill="#ffd95a"/>
  <path d="M2 64 Q24 55 46 62 T80 62 V66 A14 14 0 0 1 66 80 H16 A14 14 0 0 1 2 66 Z" fill="#89cf67"/>
  <rect x="13" y="66" width="56" height="8" rx="3" fill="#c7c2d0" stroke="#382747" stroke-width="2.2"/>
  <rect x="17" y="50" width="48" height="17" rx="3" fill="#ed4b42" stroke="#382747" stroke-width="2.2"/>
  <rect x="35" y="55" width="12" height="12" rx="6" fill="#ffd8d5" stroke="#382747" stroke-width="2"/>
  <rect x="22" y="54" width="8" height="7" rx="2" fill="#fff7d1" stroke="#382747" stroke-width="1.8"/>
  <rect x="52" y="54" width="8" height="7" rx="2" fill="#fff7d1" stroke="#382747" stroke-width="1.8"/>
  <rect x="21" y="34" width="40" height="17" rx="3" fill="#4c91ec" stroke="#382747" stroke-width="2.2"/>
  <rect x="27" y="39" width="9" height="8" rx="2" fill="#fff7d1" stroke="#382747" stroke-width="1.8"/>
  <rect x="46" y="39" width="9" height="8" rx="2" fill="#fff7d1" stroke="#382747" stroke-width="1.8"/>
  <rect x="26" y="19" width="30" height="16" rx="3" fill="#f4bd3f" stroke="#382747" stroke-width="2.2"/>
  <circle cx="41" cy="27" r="4.5" fill="#fff7d1" stroke="#382747" stroke-width="1.8"/>
  <polygon points="22,20 41,7 60,20" fill="#9c67d7" stroke="#382747" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="41" y1="7" x2="41" y2="2" stroke="#382747" stroke-width="2" stroke-linecap="round"/>
  <polygon points="41,2 51,5 41,8" fill="#57b954" stroke="#382747" stroke-width="1.5" stroke-linejoin="round"/>
</svg>`;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctor();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playStackSound(stepIndex, soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const pitchShift = 1 + (stepIndex % 3) * 0.08;

  const thud = ctx.createOscillator();
  const thudGain = ctx.createGain();
  thud.type = "triangle";
  thud.frequency.setValueAtTime(135 * pitchShift, now);
  thud.frequency.exponentialRampToValueAtTime(52, now + 0.11);
  thudGain.gain.setValueAtTime(0.001, now);
  thudGain.gain.linearRampToValueAtTime(0.32, now + 0.008);
  thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.125);
  thud.connect(thudGain).connect(ctx.destination);
  thud.start(now);
  thud.stop(now + 0.13);

  for (const { freq, level, decay } of [
    { freq: 290 * pitchShift, level: 0.22, decay: 0.075 },
    { freq: 475 * pitchShift, level: 0.12, decay: 0.055 },
  ]) {
    const knock = ctx.createOscillator();
    const knockGain = ctx.createGain();
    knock.type = "sine";
    knock.frequency.setValueAtTime(freq, now);
    knock.frequency.exponentialRampToValueAtTime(freq * 0.86, now + decay);
    knockGain.gain.setValueAtTime(0.001, now);
    knockGain.gain.linearRampToValueAtTime(level, now + 0.004);
    knockGain.gain.exponentialRampToValueAtTime(0.001, now + decay);
    knock.connect(knockGain).connect(ctx.destination);
    knock.start(now);
    knock.stop(now + decay + 0.01);
  }

  const clickSamples = Math.floor(ctx.sampleRate * 0.028);
  const clickBuffer = ctx.createBuffer(1, clickSamples, ctx.sampleRate);
  const channel = clickBuffer.getChannelData(0);
  for (let index = 0; index < clickSamples; index++) {
    channel[index] = (Math.random() * 2 - 1) * Math.pow(1 - index / clickSamples, 2.2);
  }
  const click = ctx.createBufferSource();
  click.buffer = clickBuffer;
  const clickFilter = ctx.createBiquadFilter();
  clickFilter.type = "bandpass";
  clickFilter.frequency.setValueAtTime(1500 * pitchShift, now);
  clickFilter.Q.value = 1.8;
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.24, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
  click.connect(clickFilter).connect(clickGain).connect(ctx.destination);
  click.start(now);
  click.stop(now + 0.03);
}

function playTowerFanfare(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + index * 0.075;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.32);
  });
}

function playBoingSound(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(230, now);
  osc.frequency.exponentialRampToValueAtTime(135, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(245, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(150, now + 0.28);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.31);
}

function floorSvg(item, { level = -1, widthPct = 100 } = {}) {
  const w = Math.round(180 * (widthPct / 100));
  const h = 56;
  const isGround = level === 0;
  const isTop = level === 2;
  const windowCount = item.windows ?? (w >= 150 ? 3 : w >= 115 ? 2 : 1);
  const innerW = w - 16;
  const color = item.color;
  const shade = item.shade ?? color;
  const light = item.light ?? "#fff7d1";

  let details = "";
  if (isGround) {
    const doorW = 24;
    const doorX = Math.round((w - doorW) / 2);
    const awningW = doorW + 12;
    const awningX = Math.round((w - awningW) / 2);
    details += `<path d="M${doorX} ${h - 3} V${h - 24} A${doorW / 2} ${doorW / 2} 0 0 1 ${doorX + doorW} ${h - 24} V${h - 3} Z" fill="#8b5a3c" stroke="#382747" stroke-width="2.4"/>`;
    details += `<circle cx="${doorX + doorW - 6}" cy="${h - 14}" r="2.2" fill="#ffd95a"/>`;
    details += `<path d="M${awningX} ${h - 28} H${awningX + awningW} L${awningX + awningW + 3} ${h - 20} H${awningX - 3} Z" fill="${light}" stroke="#382747" stroke-width="2" stroke-linejoin="round"/>`;
    if (w >= 120) {
      const sideSpace = doorX - 10;
      const winW = Math.min(24, Math.max(16, sideSpace - 14));
      const leftX = Math.round(8 + (sideSpace - winW) / 2);
      const rightX = w - leftX - winW;
      details += windowMarkup(leftX, 18, winW, 20);
      details += windowMarkup(rightX, 18, winW, 20);
    }
  } else if (isTop && windowCount === 1) {
    const cx = Math.round(w / 2);
    details += `<circle cx="${cx}" cy="30" r="12" fill="#fff7d1" stroke="#382747" stroke-width="2.4"/>`;
    details += `<line x1="${cx}" y1="18" x2="${cx}" y2="42" stroke="#382747" stroke-width="2"/>`;
    details += `<line x1="${cx - 12}" y1="30" x2="${cx + 12}" y2="30" stroke="#382747" stroke-width="2"/>`;
  } else {
    const winW = Math.min(26, Math.floor((innerW - (windowCount + 1) * 10) / windowCount));
    const gap = (innerW - winW * windowCount) / (windowCount + 1);
    for (let i = 0; i < windowCount; i++) {
      const x = Math.round(8 + gap + i * (winW + gap));
      details += windowMarkup(x, 18, winW, 21, level === 1);
    }
  }

  return `<svg class="buildings-floor-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
    <rect x="4" y="8" width="${w - 8}" height="${h - 11}" rx="6" fill="${color}" stroke="#382747" stroke-width="3"/>
    <rect x="${w - 18}" y="9.5" width="12.5" height="${h - 14}" rx="4" fill="${shade}" opacity="0.45"/>
    <rect x="1.5" y="4" width="${w - 3}" height="8" rx="4" fill="${light}" stroke="#382747" stroke-width="2.6"/>
    ${details}
  </svg>`;
}

function windowMarkup(x, y, w, h, flowerBox = false) {
  const midX = x + w / 2;
  const midY = y + h / 2;
  const box = flowerBox
    ? `<rect x="${x - 2}" y="${y + h - 2}" width="${w + 4}" height="5" rx="2" fill="#57b954" stroke="#382747" stroke-width="1.8"/>`
    : "";
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff7d1" stroke="#382747" stroke-width="2.2"/>
    <line x1="${midX}" y1="${y}" x2="${midX}" y2="${y + h}" stroke="#382747" stroke-width="1.8"/>
    <line x1="${x}" y1="${midY}" x2="${x + w}" y2="${midY}" stroke="#382747" stroke-width="1.8"/>
    ${box}`;
}

function roofSvg(widthPct) {
  const w = Math.round(180 * (widthPct / 100)) + 20;
  const h = 68;
  const mid = Math.round(w / 2);
  return `<svg class="buildings-roof-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
    <g class="buildings-flag-group">
      <line x1="${mid}" y1="24" x2="${mid}" y2="4" stroke="#382747" stroke-width="3" stroke-linecap="round"/>
      <path class="buildings-flag" d="M${mid} 5 Q${mid + 12} 2 ${mid + 24} 7 Q${mid + 12} 13 ${mid} 16 Z" fill="#ff5a6e" stroke="#382747" stroke-width="2.2" stroke-linejoin="round"/>
    </g>
    <rect x="${w - 38}" y="22" width="12" height="22" rx="2" fill="#d96b43" stroke="#382747" stroke-width="2.6"/>
    <polygon points="4,${h - 4} ${mid},22 ${w - 4},${h - 4}" fill="#8c54cc" stroke="#382747" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="16,${h - 4} ${mid},30 ${w - 16},${h - 4}" fill="#a56de0" opacity="0.5"/>
    <circle cx="${mid}" cy="46" r="7" fill="#fff7d1" stroke="#382747" stroke-width="2.2"/>
  </svg>`;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateFloorDots(dots, count) {
  dots.setAttribute("aria-label", `${count} of ${floorsPerTower} floors stacked`);
  for (let i = 0; i < dots.children.length; i++) {
    dots.children[i].dataset.filled = String(i < count);
  }
}

function burstConfetti(container) {
  container.innerHTML = "";
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement("span");
    const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const distance = 58 + Math.random() * 88;
    piece.style.setProperty("--confetti-color", confettiColors[i % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance - 24}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 640 - 320)}deg`);
    container.append(piece);
  }
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function renderBuildingsRound(board, {
  title,
  round,
  total,
  answer,
  options,
  prompt,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn = () => true,
  showAttiziTryAgain,
}) {
  const isSizeMode = answer?.mode === "size" || options.some((opt) => typeof opt.size === "number");
  const palette = sizeRoundPalettes[round % sizeRoundPalettes.length];

  const trayItems = options.map((opt) => {
    if (!isSizeMode) {
      return {
        source: opt,
        label: opt.label,
        color: opt.color,
        shade: opt.shade,
        light: opt.light,
        widthPct: 92,
        windows: 3,
        clip: opt.clip ?? `buildings-${opt.label.toLowerCase()}.mp3`,
        stacked: false,
      };
    }
    const paletteIndex = Math.max(0, Math.min(2, 3 - (opt.size ?? 1)));
    const theme = palette[paletteIndex] ?? opt;
    return {
      source: opt,
      label: opt.label,
      size: opt.size,
      widthPct: opt.widthPct ?? (opt.size === 3 ? 100 : opt.size === 2 ? 74 : 50),
      windows: opt.windows ?? opt.size ?? 2,
      color: theme.color,
      shade: theme.shade,
      light: theme.light,
      clip: opt.clip ?? "buildings-biggest.mp3",
      stacked: false,
    };
  });

  const targetOrder = isSizeMode
    ? [...trayItems].sort((a, b) => (b.size ?? 0) - (a.size ?? 0))
    : (() => {
        const first = trayItems.find((item) => item.source === answer) ?? trayItems[0];
        const rest = shuffled(trayItems.filter((item) => item !== first));
        return [first, ...rest];
      })();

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
    return targetOrder[stepIndex];
  }

  function promptTextFor(target) {
    if (isSizeMode) return prompt?.text ?? "Stack the biggest floor next!";
    return `Stack the ${target.label.toLowerCase()} floor!`;
  }

  function badgeMarkup(target) {
    if (isSizeMode) {
      return `<span class="buildings-size-badge" aria-hidden="true"><span></span><span></span><span></span></span>`;
    }
    return `<span class="buildings-swatch" style="--floor-color:${target.color}" aria-hidden="true"></span>`;
  }

  board.innerHTML = `
    <div class="buildings-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="buildings-prompt">
      <h2 id="buildings-prompt">
        <span class="buildings-prompt-badge">${badgeMarkup(targetOrder[0])}</span>
        <span class="buildings-prompt-text">${promptTextFor(targetOrder[0])}</span>
        <span class="buildings-dots" role="img">
          ${'<span class="buildings-dot" aria-hidden="true"></span>'.repeat(floorsPerTower)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="buildings-scene">
      <div class="buildings-sun" aria-hidden="true"></div>
      <div class="buildings-cloud buildings-cloud-left" aria-hidden="true"></div>
      <div class="buildings-cloud buildings-cloud-right" aria-hidden="true"></div>
      <div class="buildings-hills" aria-hidden="true"></div>
      <div class="buildings-lot">
        <div class="buildings-confetti" aria-hidden="true"></div>
        <div class="buildings-roof-slot" aria-hidden="true"></div>
        <div class="buildings-drop-hint" aria-hidden="true"></div>
        <div class="buildings-stack" aria-live="polite"></div>
        <div class="buildings-foundation" aria-hidden="true"></div>
      </div>
    </div>
    <p class="buildings-tray-label" id="buildings-tray-label">Tap a floor or drag it onto the tower</p>
    <div class="buildings-tray" role="group" aria-labelledby="buildings-tray-label"></div>
    <p class="buildings-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const promptBadge = board.querySelector(".buildings-prompt-badge");
  const promptText = board.querySelector(".buildings-prompt-text");
  const dots = board.querySelector(".buildings-dots");
  const repeat = board.querySelector(".repeat-button");
  const scene = board.querySelector(".buildings-scene");
  const stack = board.querySelector(".buildings-stack");
  const roofSlot = board.querySelector(".buildings-roof-slot");
  const dropHint = board.querySelector(".buildings-drop-hint");
  const confetti = board.querySelector(".buildings-confetti");
  const tray = board.querySelector(".buildings-tray");
  const feedback = board.querySelector(".buildings-feedback");

  updateStars(stars, round, total);
  updateFloorDots(dots, 0);
  updatePromptControl(repeat);

  function speakCurrentPrompt() {
    const target = currentTarget();
    if (!target) return;
    if (stepIndex === 0 && readPrompt && !isSizeMode && target.source === answer) {
      readPrompt();
      return;
    }
    playClip(target.clip);
  }

  repeat.addEventListener("click", () => {
    if (!finishing) speakCurrentPrompt();
  });

  function updatePromptDisplay() {
    const target = currentTarget();
    if (!target) return;
    promptBadge.innerHTML = badgeMarkup(target);
    promptText.textContent = promptTextFor(target);
  }

  function waitForClip(audio, minDelay, done) {
    const deadline = performance.now() + minDelay + 1200;
    function check() {
      if (audio && !audio.paused && !audio.ended && performance.now() < deadline) {
        schedule(check, 80);
        return;
      }
      done();
    }
    schedule(check, minDelay);
  }

  function clearDragGhost() {
    if (!activeDrag) return;
    activeDrag.ghost?.remove();
    delete activeDrag.button.dataset.dragging;
    delete scene.dataset.dropActive;
    activeDrag = null;
  }

  function attemptStack(item, button) {
    if (busy || finishing || item.stacked) return;
    const expected = currentTarget();
    const correct = item === expected;

    if (!correct) {
      busy = true;
      delete button.dataset.result;
      void button.offsetWidth;
      button.dataset.result = "wrong";
      playBoingSound(isSoundOn());
      showAttiziTryAgain?.("Oops, try another floor!", () => {
        if (!finishing) speakCurrentPrompt();
      });
      feedback.textContent = isSizeMode
        ? "Try the biggest floor left!"
        : `Oops! Look for the ${expected.label.toLowerCase()} floor!`;
      schedule(() => {
        delete button.dataset.result;
        busy = false;
      }, reducedMotion ? 260 : 520);
      return;
    }

    busy = true;
    item.stacked = true;
    button.disabled = true;
    button.dataset.stacked = "true";

    const placedLevel = stepIndex;
    const floorEl = document.createElement("div");
    floorEl.className = "buildings-stacked-floor";
    floorEl.style.setProperty("--floor-width", `${item.widthPct}%`);
    floorEl.innerHTML = floorSvg(item, { level: placedLevel, widthPct: item.widthPct });
    stack.append(floorEl);

    playStackSound(placedLevel, isSoundOn());
    stepIndex++;
    updateFloorDots(dots, stepIndex);

    if (stepIndex >= floorsPerTower) {
      finishing = true;
      repeat.disabled = true;
      dropHint.hidden = true;
      for (const child of tray.children) child.disabled = true;
      updateStars(stars, round + 1, total);
      feedback.textContent = "Awesome tower!";

      schedule(() => {
        roofSlot.innerHTML = roofSvg(item.widthPct);
        roofSlot.dataset.visible = "true";
        if (!reducedMotion) burstConfetti(confetti);
        playTowerFanfare(isSoundOn());
        const yayAudio = playClip("buildings-yay.mp3");
        waitForClip(yayAudio, reducedMotion ? 900 : 1450, advanceRound);
      }, reducedMotion ? 150 : 340);
      return;
    }

    feedback.textContent = `Nice! ${stepIndex} of ${floorsPerTower} stacked!`;
    updatePromptDisplay();
    schedule(() => {
      busy = false;
      if (!isSizeMode) {
        playClip(currentTarget().clip);
      }
    }, reducedMotion ? 160 : 380);
  }

  function isOverDropZone(clientX, clientY, startY) {
    const rect = scene.getBoundingClientRect();
    const insideScene =
      clientX >= rect.left - 16 &&
      clientX <= rect.right + 16 &&
      clientY >= rect.top - 24 &&
      clientY <= rect.bottom + 24;
    const swipedUp = startY - clientY >= 40;
    return insideScene || swipedUp;
  }

  for (const item of trayItems) {
    const button = document.createElement("button");
    button.className = "buildings-choice";
    button.type = "button";
    const ariaLabel = isSizeMode
      ? `Stack the ${item.label.toLowerCase()} floor`
      : `Stack the ${item.label.toLowerCase()} floor`;
    button.setAttribute("aria-label", ariaLabel);
    button.innerHTML = `
      <span class="buildings-choice-floor" style="--floor-width:${item.widthPct}%">${floorSvg(item, { level: -1, widthPct: item.widthPct })}</span>
      <span class="buildings-choice-label">${item.label}</span>`;

    button.addEventListener("pointerdown", (event) => {
      if (busy || finishing || item.stacked || !event.isPrimary) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      button.setPointerCapture(event.pointerId);
      activeDrag = {
        pointerId: event.pointerId,
        item,
        button,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false,
        ghost: null,
      };
    });

    button.addEventListener("pointermove", (event) => {
      if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
      const dx = event.clientX - activeDrag.startX;
      const dy = event.clientY - activeDrag.startY;
      if (!activeDrag.dragging && Math.hypot(dx, dy) >= dragThreshold) {
        activeDrag.dragging = true;
        button.dataset.dragging = "true";
        const ghost = document.createElement("div");
        ghost.className = "buildings-drag-ghost";
        ghost.style.setProperty("--floor-width", `${item.widthPct}%`);
        ghost.innerHTML = floorSvg(item, { level: stepIndex, widthPct: item.widthPct });
        document.body.append(ghost);
        activeDrag.ghost = ghost;
      }
      if (activeDrag.dragging && activeDrag.ghost) {
        activeDrag.ghost.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%) scale(1.06)`;
        const active = isOverDropZone(event.clientX, event.clientY, activeDrag.startY);
        scene.dataset.dropActive = String(active);
      }
    });

    button.addEventListener("pointerup", (event) => {
      if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
      const wasDragging = activeDrag.dragging;
      const startY = activeDrag.startY;
      clearDragGhost();
      suppressClickUntil = performance.now() + 400;
      if (!wasDragging) {
        attemptStack(item, button);
        return;
      }
      if (isOverDropZone(event.clientX, event.clientY, startY)) {
        attemptStack(item, button);
      }
    });

    button.addEventListener("pointercancel", (event) => {
      if (activeDrag?.pointerId === event.pointerId) clearDragGhost();
    });

    button.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      attemptStack(item, button);
    });

    tray.append(button);
  }

  function cancelOnMultiTouch(event) {
    if (event.touches.length > 1) clearDragGhost();
  }
  window.addEventListener("touchstart", cancelOnMultiTouch, { passive: true });

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    for (const id of timers) clearTimeout(id);
    timers.clear();
    clearDragGhost();
    window.removeEventListener("touchstart", cancelOnMultiTouch);
  };
}
