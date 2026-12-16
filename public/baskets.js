export const basketColorOptions = [
  { label: "Red", color: "#ed4b42", rim: "#c4332b", weave: "#b32a23" },
  { label: "Blue", color: "#4c91ec", rim: "#2f6ec4", weave: "#255ca8" },
  { label: "Yellow", color: "#f4bd3f", rim: "#cf9317", weave: "#b87f0d" },
  { label: "Green", color: "#57b954", rim: "#3a9437", weave: "#2d7a2b" },
  { label: "Purple", color: "#9c67d7", rim: "#7644b0", weave: "#603394" },
];

export const basketSizeOptions = [
  { label: "Big", size: "big", color: "#e39c4c", rim: "#b87124", weave: "#9c5c19" },
  { label: "Small", size: "small", color: "#e39c4c", rim: "#b87124", weave: "#9c5c19" },
  { label: "Big", size: "big", color: "#e39c4c", rim: "#b87124", weave: "#9c5c19" },
  { label: "Small", size: "small", color: "#e39c4c", rim: "#b87124", weave: "#9c5c19" },
];

export const basketsArt = `<span class="baskets-card-art" aria-hidden="true">
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M58 14L62.5 23L72 24.4L65 31L66.8 40.5L58 36L49.2 40.5L51 31L44 24.4L53.5 23L58 14Z" fill="#f4bd3f" stroke="#382747" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="29" cy="48" r="11" fill="#ed4b42" stroke="#382747" stroke-width="3.2"/>
    <path d="M29 37C31 33 35 32 37 34C36 37 32 38 29 37Z" fill="#57b954" stroke="#382747" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="91" cy="48" r="11" fill="#4c91ec" stroke="#382747" stroke-width="3.2"/>
    <path d="M84 41C89 45 92 50 93 58" stroke="#fffdf8" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    <path d="M12 64H46L41 96C40.4 99.5 37.5 102 34 102H24C20.5 102 17.6 99.5 17 96L12 64Z" fill="#ed4b42" stroke="#382747" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="9" y="57" width="40" height="10" rx="5" fill="#c4332b" stroke="#382747" stroke-width="3.2"/>
    <path d="M17 77H41M19 88H39" stroke="#382747" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
    <path d="M74 64H108L103 96C102.4 99.5 99.5 102 96 102H86C82.5 102 79.6 99.5 79 96L74 64Z" fill="#4c91ec" stroke="#382747" stroke-width="3.4" stroke-linejoin="round"/>
    <rect x="71" y="57" width="40" height="10" rx="5" fill="#2f6ec4" stroke="#382747" stroke-width="3.2"/>
    <path d="M79 77H103M81 88H101" stroke="#382747" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
    <path d="M39 58H81L75.5 99C74.8 103 71.4 106 67.4 106H52.6C48.6 106 45.2 103 44.5 99L39 58Z" fill="#f4bd3f" stroke="#382747" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="35" y="50" width="50" height="11" rx="5.5" fill="#cf9317" stroke="#382747" stroke-width="3.4"/>
    <path d="M44 73H76M46 86H74M54 61L56 104M66 61L64 104" stroke="#382747" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>
  </svg>
</span>`;

const itemsPerRound = 3;
const confettiColors = ["#ed4b42", "#f4bd3f", "#4c91ec", "#9c67d7", "#57b954", "#f78b32"];
const sizeItemPalette = ["#ed4b42", "#4c91ec", "#f4bd3f", "#57b954", "#9c67d7", "#f78b32"];

const toyKinds = [
  {
    name: "star",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 8L61.8 31.8L88 35.6L69 54.1L73.5 80.2L50 67.9L26.5 80.2L31 54.1L12 35.6L38.2 31.8L50 8Z" fill="${color}" stroke="#382747" stroke-width="5" stroke-linejoin="round"/>
      <path d="M42 25L47 16L51 23" stroke="#fffdf8" stroke-width="3.5" stroke-linecap="round" opacity=".65"/>
      <circle cx="40" cy="49" r="3.6" fill="#382747"/>
      <circle cx="60" cy="49" r="3.6" fill="#382747"/>
      <path d="M44 58C46.8 61.5 53.2 61.5 56 58" stroke="#382747" stroke-width="3.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    name: "apple",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 28C50 18 54 12 60 10" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 22C58 12 72 12 74 20C67 26 57 26 52 22Z" fill="#57b954" stroke="#382747" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 31C40 24 20 30 20 53C20 74 34 88 45 88C48 88 49 86 50 86C51 86 52 88 55 88C66 88 80 74 80 53C80 30 60 24 50 31Z" fill="${color}" stroke="#382747" stroke-width="5" stroke-linejoin="round"/>
      <path d="M31 45C31 39 35 35 40 34" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      <circle cx="40" cy="56" r="3.6" fill="#382747"/>
      <circle cx="60" cy="56" r="3.6" fill="#382747"/>
      <path d="M44 65C47 68.5 53 68.5 56 65" stroke="#382747" stroke-width="3.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    name: "ball",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="37" fill="${color}" stroke="#382747" stroke-width="5"/>
      <path d="M24 24C36 37 36 63 24 76" stroke="#fffdf8" stroke-width="5.5" stroke-linecap="round" opacity=".65"/>
      <path d="M76 24C64 37 64 63 76 76" stroke="#382747" stroke-width="4.5" stroke-linecap="round" opacity=".25"/>
      <circle cx="38" cy="34" r="6" fill="#fffdf8" opacity=".45"/>
      <circle cx="42" cy="50" r="3.6" fill="#382747"/>
      <circle cx="58" cy="50" r="3.6" fill="#382747"/>
      <path d="M45 59C47.5 62 52.5 62 55 59" stroke="#382747" stroke-width="3.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    name: "heart",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 84C50 84 14 62 14 37C14 23 25 14 37 14C44.5 14 48.5 18.5 50 23C51.5 18.5 55.5 14 63 14C75 14 86 23 86 37C86 62 50 84 50 84Z" fill="${color}" stroke="#382747" stroke-width="5" stroke-linejoin="round"/>
      <path d="M26 33C26 27 30 23 36 22" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      <circle cx="40" cy="45" r="3.6" fill="#382747"/>
      <circle cx="60" cy="45" r="3.6" fill="#382747"/>
      <path d="M44 54C47 57.5 53 57.5 56 54" stroke="#382747" stroke-width="3.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    name: "flower",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="24" r="16" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="75" cy="42" r="16" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="66" cy="71" r="16" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="34" cy="71" r="16" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="25" cy="42" r="16" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="50" cy="50" r="18" fill="#fff3c4" stroke="#382747" stroke-width="4.5"/>
      <circle cx="44" cy="48" r="3" fill="#382747"/>
      <circle cx="56" cy="48" r="3" fill="#382747"/>
      <path d="M45 55C47.5 58 52.5 58 55 55" stroke="#382747" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    name: "butterfly",
    render: (color) => `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="40" rx="19" ry="17" transform="rotate(-18 30 40)" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <ellipse cx="70" cy="40" rx="19" ry="17" transform="rotate(18 70 40)" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <ellipse cx="34" cy="64" rx="14" ry="13" transform="rotate(14 34 64)" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <ellipse cx="66" cy="64" rx="14" ry="13" transform="rotate(-14 66 64)" fill="${color}" stroke="#382747" stroke-width="4.5"/>
      <circle cx="28" cy="38" r="5" fill="#fffdf8" opacity=".55"/>
      <circle cx="72" cy="38" r="5" fill="#fffdf8" opacity=".55"/>
      <rect x="44" y="28" width="12" height="46" rx="6" fill="#5c3d6e" stroke="#382747" stroke-width="4"/>
      <path d="M46 28C43 20 38 17 35 18M54 28C57 20 62 17 65 18" stroke="#382747" stroke-width="3.6" stroke-linecap="round"/>
    </svg>`,
  },
];

let sfxContext;

function getSfxContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctx();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playChime(soundEnabled, activeNodes) {
  if (!soundEnabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const duration = 0.28;
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index++) {
    const progress = index / sampleCount;
    const grain = 0.45 + 0.55 * Math.abs(Math.sin(progress * Math.PI * 26));
    const envelope = Math.sin(Math.min(1, progress * 5) * Math.PI * 0.5) * Math.pow(1 - progress, 1.4);
    channel[index] = (Math.random() * 2 - 1) * grain * envelope;
  }

  for (const { delay, freq, q, level } of [
    { delay: 0, freq: 2100, q: 1.4, level: 0.26 },
    { delay: 0.055, freq: 3400, q: 1.8, level: 0.18 },
  ]) {
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, now + delay);
    filter.frequency.exponentialRampToValueAtTime(freq * 0.65, now + delay + duration);
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, now + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    activeNodes.add(noise);
    noise.addEventListener("ended", () => {
      activeNodes.delete(noise);
      noise.disconnect();
      filter.disconnect();
      gain.disconnect();
    }, { once: true });
    noise.start(now + delay);
    noise.stop(now + delay + duration);
  }

  const settle = ctx.createOscillator();
  const settleGain = ctx.createGain();
  settle.type = "triangle";
  settle.frequency.setValueAtTime(140, now + 0.04);
  settle.frequency.exponentialRampToValueAtTime(64, now + 0.12);
  settleGain.gain.setValueAtTime(0.001, now + 0.04);
  settleGain.gain.linearRampToValueAtTime(0.16, now + 0.052);
  settleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
  settle.connect(settleGain).connect(ctx.destination);
  activeNodes.add(settle);
  settle.addEventListener("ended", () => {
    activeNodes.delete(settle);
    settle.disconnect();
    settleGain.disconnect();
  }, { once: true });
  settle.start(now + 0.04);
  settle.stop(now + 0.14);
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

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function basketSvg(option) {
  const body = option.color ?? "#e39c4c";
  const rim = option.rim ?? "#b87124";
  const weave = option.weave ?? "#8f5114";
  return `<svg class="baskets-basket-svg" viewBox="0 0 140 106" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 32C10 32 8 42 15 47" stroke="#382747" stroke-width="5" stroke-linecap="round"/>
    <path d="M122 32C130 32 132 42 125 47" stroke="#382747" stroke-width="5" stroke-linecap="round"/>
    <path d="M17 28H123L112 88C110.5 96 103.5 101 95.5 101H44.5C36.5 101 29.5 96 28 88L17 28Z" fill="${body}" stroke="#382747" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M23 48H117M26 65H114M30 82H110" stroke="${weave}" stroke-width="3.6" stroke-linecap="round" opacity=".55"/>
    <path d="M44 30L49 98M70 30V98M96 30L91 98" stroke="${weave}" stroke-width="3.6" stroke-linecap="round" opacity=".5"/>
    <path d="M23 48H117" stroke="#fffdf8" stroke-width="2" stroke-linecap="round" opacity=".28"/>
    <rect x="11" y="16" width="118" height="18" rx="9" fill="${rim}" stroke="#382747" stroke-width="4.5"/>
    <path d="M26 22H114" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" opacity=".32"/>
  </svg>`;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateDots(dots, sortedCount, answer) {
  dots.setAttribute("aria-label", `${sortedCount} of ${itemsPerRound} items sorted into the ${answer.label.toLowerCase()} basket`);
  for (let index = 0; index < dots.children.length; index++) {
    dots.children[index].dataset.sorted = String(index < sortedCount);
  }
}

function spawnConfetti(container) {
  container.innerHTML = "";
  for (let index = 0; index < 20; index++) {
    const piece = document.createElement("span");
    const angle = (index / 20) * Math.PI * 2;
    const distance = 42 + Math.random() * 54;
    piece.className = "baskets-confetti-piece";
    piece.style.setProperty("--confetti-color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${(Math.cos(angle) * distance).toFixed(1)}px`);
    piece.style.setProperty("--burst-y", `${(Math.sin(angle) * distance - 24).toFixed(1)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 540 - 270)}deg`);
    container.append(piece);
  }
}

function normalizeBaskets(options, answer, isSizeMode) {
  if (isSizeMode) {
    const seen = new Set();
    const list = [];
    for (const option of options) {
      const key = option.size ?? option.label.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(option);
    }
    if (!seen.has("big")) list.unshift(basketSizeOptions[0]);
    if (!seen.has("small")) list.push(basketSizeOptions[1]);
    return list.slice(0, 2);
  }
  const seen = new Set();
  const list = [];
  for (const option of options) {
    const key = option.label.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(option);
  }
  return list.slice(0, 3);
}

function isMatchingBasket(basketOption, answer, isSizeMode) {
  if (isSizeMode) {
    return (basketOption.size ?? basketOption.label.toLowerCase()) === (answer.size ?? answer.label.toLowerCase());
  }
  return basketOption.label.toLowerCase() === answer.label.toLowerCase();
}

export function renderBasketsRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn, showAttiziTryAgain,
}) {
  const isSizeMode = Boolean(answer.size) || options.some((option) => Boolean(option.size));
  const baskets = normalizeBaskets(options, answer, isSizeMode);
  const roundToys = shuffled(toyKinds).slice(0, itemsPerRound);
  const roundColors = isSizeMode ? shuffled(sizeItemPalette).slice(0, itemsPerRound) : Array(itemsPerRound).fill(answer.color);
  const dotColor = isSizeMode ? "#6933ad" : answer.color;
  const promptBadge = isSizeMode
    ? `<span class="baskets-size-badge" data-size="${answer.size}" aria-hidden="true"></span>`
    : `<span class="baskets-color-swatch" style="--basket-color:${answer.color}" aria-hidden="true"></span>`;
  const promptText = prompt?.text ?? (isSizeMode
    ? `Put the ${answer.label.toLowerCase()} one in the ${answer.label.toLowerCase()} basket!`
    : `Put this in the ${answer.label.toLowerCase()} basket!`);

  board.innerHTML = `
    <div class="baskets-playfield" data-mode="${isSizeMode ? "size" : "color"}">
      <div class="baskets-heading">
        <h1 id="game-title" tabindex="-1">${title}</h1>
        <div class="progress-stars" role="img"></div>
      </div>
      <div class="baskets-prompt">
        <h2 id="baskets-prompt">
          ${promptBadge}
          <span>${promptText}</span>
          <span class="baskets-dots" style="--dot-color:${dotColor}" role="img">
            ${'<span class="baskets-dot" aria-hidden="true"></span>'.repeat(itemsPerRound)}
          </span>
        </h2>
        <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      </div>
      <div class="baskets-stage">
        <div class="baskets-item-zone">
          <div class="baskets-spotlight" aria-hidden="true"></div>
          <div class="baskets-item" role="img" tabindex="-1"></div>
          <p class="baskets-hint">Drag into a basket or tap a basket</p>
        </div>
        <div class="baskets-row" data-count="${baskets.length}" role="group" aria-labelledby="baskets-prompt"></div>
      </div>
      <p class="baskets-feedback" role="status"></p>
    </div>`;

  const stars = board.querySelector(".progress-stars");
  const dots = board.querySelector(".baskets-dots");
  const repeat = board.querySelector(".repeat-button");
  const stage = board.querySelector(".baskets-stage");
  const itemEl = board.querySelector(".baskets-item");
  const row = board.querySelector(".baskets-row");
  const feedback = board.querySelector(".baskets-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();
  const activeNodes = new Set();
  const animations = new Set();
  const basketEntries = [];

  let sortedCount = 0;
  let busy = false;
  let finishing = false;
  let dragState = null;

  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);

  updateStars(stars, round, total);
  updateDots(dots, 0, answer);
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

  function trackAnimation(anim) {
    animations.add(anim);
    anim.addEventListener("finish", () => animations.delete(anim), { once: true });
    anim.addEventListener("cancel", () => animations.delete(anim), { once: true });
    return anim;
  }

  function setControlsDisabled(disabled) {
    repeat.disabled = disabled;
    for (const entry of basketEntries) {
      entry.button.disabled = disabled;
    }
  }

  function clearHover() {
    for (const entry of basketEntries) {
      delete entry.button.dataset.hovered;
    }
  }

  function renderCurrentItem() {
    const toy = roundToys[sortedCount];
    const color = roundColors[sortedCount];
    const sizeClass = isSizeMode ? answer.size : "normal";
    itemEl.dataset.size = sizeClass;
    itemEl.dataset.state = "ready";
    itemEl.style.transform = "";
    itemEl.innerHTML = `<span class="baskets-toy-art">${toy.render(color)}</span>`;
    const itemDesc = isSizeMode
      ? `${answer.label} ${toy.name}`
      : `${answer.label} ${toy.name}`;
    itemEl.setAttribute("aria-label", `${itemDesc} ready to sort`);
    if (!reducedMotion) {
      trackAnimation(itemEl.animate([
        { opacity: 0, transform: "scale(0.55) translateY(-16px)" },
        { opacity: 1, transform: "scale(1.06) translateY(0)" },
        { opacity: 1, transform: "scale(1) translateY(0)" },
      ], { duration: 320, easing: "cubic-bezier(.22, 1.2, .36, 1)" }));
    }
  }

  function findHoveredBasket(clientX, clientY) {
    const pad = 18;
    for (const entry of basketEntries) {
      const rect = entry.button.getBoundingClientRect();
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        return entry;
      }
    }
    return null;
  }

  function findSwipedBasket(startX, startY, endX, endY) {
    const dx = endX - startX;
    const dy = endY - startY;
    if (dy < 36 || Math.hypot(dx, dy) < 42) return null;
    const rowRect = row.getBoundingClientRect();
    const rowCenterY = rowRect.top + rowRect.height * 0.45;
    const scale = Math.max(1, (rowCenterY - startY) / Math.max(dy, 1));
    const projectedX = startX + dx * Math.min(scale, 2.2);
    let closest = null;
    let bestDistance = Infinity;
    for (const entry of basketEntries) {
      const rect = entry.button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dist = Math.abs(projectedX - centerX);
      if (dist < bestDistance) {
        bestDistance = dist;
        closest = entry;
      }
    }
    return bestDistance <= rowRect.width * 0.45 ? closest : null;
  }

  function springBack(fromX, fromY) {
    itemEl.classList.remove("is-dragging");
    if (reducedMotion || (fromX === 0 && fromY === 0)) {
      itemEl.style.transform = "";
      return;
    }
    itemEl.style.transform = "";
    trackAnimation(itemEl.animate([
      { transform: `translate3d(${fromX}px, ${fromY}px, 0) scale(1.06)` },
      { transform: "translate3d(0, 0, 0) scale(1)" },
    ], { duration: 260, easing: "cubic-bezier(.22, 1.15, .36, 1)" }));
  }

  function addCaughtToy(entry, toy, color) {
    const mini = document.createElement("span");
    mini.className = "baskets-caught-toy";
    mini.innerHTML = toy.render(color);
    entry.caught.append(mini);
  }

  function waitForAudio(audio, minDelay, done) {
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

  function attemptSort(entry, startOffset = { x: 0, y: 0 }) {
    if (busy || finishing) return;
    busy = true;
    clearHover();
    itemEl.classList.remove("is-dragging");
    setControlsDisabled(true);

    const correct = isMatchingBasket(entry.option, answer, isSizeMode);
    const itemRect = itemEl.getBoundingClientRect();
    const basketRect = entry.button.getBoundingClientRect();
    const originX = itemRect.left + itemRect.width / 2 - startOffset.x;
    const originY = itemRect.top + itemRect.height / 2 - startOffset.y;
    const targetX = basketRect.left + basketRect.width / 2 - originX;
    const targetY = basketRect.top + basketRect.height * 0.34 - originY;

    if (correct) {
      const toy = roundToys[sortedCount];
      const color = roundColors[sortedCount];
      playChime(soundEnabled(), activeNodes);

      const finishDrop = () => {
        itemEl.dataset.state = "hidden";
        itemEl.style.transform = "";
        addCaughtToy(entry, toy, color);
        entry.button.dataset.result = "correct";
        spawnConfetti(entry.confetti);
        sortedCount++;
        updateDots(dots, sortedCount, answer);

        if (sortedCount >= itemsPerRound) {
          finishing = true;
          updateStars(stars, round + 1, total);
          feedback.textContent = "Nice sorting!";
          const clip = playClip("baskets-yay.mp3");
          waitForAudio(clip, reducedMotion ? 850 : 1200, advanceRound);
          return;
        }

        feedback.textContent = `Yay! ${sortedCount} of ${itemsPerRound}!`;
        schedule(() => {
          delete entry.button.dataset.result;
          renderCurrentItem();
          busy = false;
          setControlsDisabled(false);
        }, reducedMotion ? 320 : 620);
      };

      if (reducedMotion) {
        finishDrop();
        return;
      }

      itemEl.style.transform = "";
      const midX = (startOffset.x + targetX) / 2;
      const midY = Math.min(startOffset.y, targetY) - 44;
      const fly = trackAnimation(itemEl.animate([
        { transform: `translate3d(${startOffset.x}px, ${startOffset.y}px, 0) scale(1.06)`, opacity: 1 },
        { transform: `translate3d(${midX}px, ${midY}px, 0) scale(0.92) rotate(10deg)`, opacity: 1 },
        { transform: `translate3d(${targetX}px, ${targetY}px, 0) scale(0.45) rotate(18deg)`, opacity: 0.25 },
      ], { duration: 360, easing: "ease-in-out", fill: "forwards" }));
      fly.addEventListener("finish", () => {
        fly.cancel();
        finishDrop();
      }, { once: true });
      return;
    }

    entry.button.dataset.result = "wrong";
    feedback.textContent = "Oops, try another basket!";
    playBoing(soundEnabled(), activeNodes);
    schedule(() => {
      if (!finishing) showAttiziTryAgain?.("Oops, try another basket!");
    }, 180);

    if (reducedMotion) {
      itemEl.style.transform = "";
      schedule(() => {
        delete entry.button.dataset.result;
        busy = false;
        setControlsDisabled(false);
      }, 600);
      return;
    }

    itemEl.style.transform = "";
    const bounceX = startOffset.x || targetX * 0.48;
    const bounceY = startOffset.y || targetY * 0.48;
    const bounce = trackAnimation(itemEl.animate([
      { transform: `translate3d(${startOffset.x}px, ${startOffset.y}px, 0) scale(1)` },
      { transform: `translate3d(${bounceX}px, ${bounceY}px, 0) scale(0.96) rotate(-8deg)`, offset: 0.35 },
      { transform: "translate3d(0, 0, 0) scale(1.04)", offset: 0.8 },
      { transform: "translate3d(0, 0, 0) scale(1)" },
    ], { duration: 480, easing: "ease-out" }));
    bounce.addEventListener("finish", () => {
      schedule(() => {
        delete entry.button.dataset.result;
        busy = false;
        setControlsDisabled(false);
      }, 220);
    }, { once: true });
  }

  for (const option of baskets) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "baskets-basket";
    if (isSizeMode) button.dataset.size = option.size;
    button.setAttribute("aria-label", `${option.label} basket`);
    button.innerHTML = `
      <span class="baskets-confetti" aria-hidden="true"></span>
      <span class="baskets-caught" aria-hidden="true"></span>
      <span class="baskets-basket-wrap">${basketSvg(option)}</span>
      <span class="baskets-basket-label">${option.label}</span>`;
    const entry = {
      option,
      button,
      confetti: button.querySelector(".baskets-confetti"),
      caught: button.querySelector(".baskets-caught"),
    };
    button.addEventListener("click", () => attemptSort(entry));
    row.append(button);
    basketEntries.push(entry);
  }

  function onPointerDown(event) {
    if (busy || finishing || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    itemEl.setPointerCapture?.(event.pointerId);
    dragState = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      dy: 0,
    };
    itemEl.classList.add("is-dragging");
  }

  function onPointerMove(event) {
    if (!dragState || event.pointerId !== dragState.id) return;
    dragState.dx = event.clientX - dragState.startX;
    dragState.dy = event.clientY - dragState.startY;
    itemEl.style.transform = `translate3d(${dragState.dx}px, ${dragState.dy}px, 0) scale(1.08)`;
    clearHover();
    const hovered = findHoveredBasket(event.clientX, event.clientY);
    if (hovered) hovered.button.dataset.hovered = "true";
  }

  function endDrag(event, cancelled = false) {
    if (!dragState || event.pointerId !== dragState.id) return;
    const { startX, startY, dx, dy } = dragState;
    dragState = null;
    clearHover();
    itemEl.releasePointerCapture?.(event.pointerId);

    if (cancelled) {
      springBack(dx, dy);
      return;
    }

    const target =
      findHoveredBasket(event.clientX, event.clientY) ??
      findSwipedBasket(startX, startY, event.clientX, event.clientY);

    if (target) {
      attemptSort(target, { x: dx, y: dy });
      return;
    }
    springBack(dx, dy);
  }

  function cancelOnPinch(event) {
    if (event.touches.length > 1 && dragState) {
      const { dx, dy } = dragState;
      dragState = null;
      clearHover();
      springBack(dx, dy);
    }
  }

  itemEl.addEventListener("pointerdown", onPointerDown);
  itemEl.addEventListener("pointermove", onPointerMove);
  itemEl.addEventListener("pointerup", (event) => endDrag(event, false));
  itemEl.addEventListener("pointercancel", (event) => endDrag(event, true));
  window.addEventListener("touchstart", cancelOnPinch, { passive: true });

  renderCurrentItem();
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const anim of animations) anim.cancel();
    animations.clear();
    for (const osc of activeNodes) {
      try { osc.stop(); } catch {}
    }
    activeNodes.clear();
    window.removeEventListener("touchstart", cancelOnPinch);
    stage.replaceChildren();
  };
}
