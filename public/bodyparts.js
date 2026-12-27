import { renderAslInset } from "./asl.js";

export const bodyParts = [
  { id: "head", label: "Head" },
  { id: "eyes", label: "Eyes" },
  { id: "ears", label: "Ears" },
  { id: "nose", label: "Nose" },
  { id: "mouth", label: "Mouth" },
  { id: "hands", label: "Hands" },
  { id: "tummy", label: "Tummy" },
  { id: "feet", label: "Feet" },
].map(({ id, label }) => {
  const lower = label.toLowerCase();
  return {
    id,
    label,
    promptText: `Tickle my ${lower}!`,
    clip: `bodyparts-ask-${id}.mp3`,
    rightClip: `bodyparts-right-${id}.mp3`,
    wrongClip: `bodyparts-wrong-${id}.mp3`,
    rightText: `Haha! You tickled my ${lower}!`,
    wrongText: `Oops! That’s not my ${lower}!`,
  };
});

export const bodyPartsArt = `<svg class="bodyparts-card-art" viewBox="0 0 100 100" width="82" height="82" aria-hidden="true">
  <rect x="4" y="4" width="92" height="92" rx="22" fill="#f3e8ff" stroke="#2d2142" stroke-width="3"/>
  <circle cx="22" cy="54" r="10" fill="#be82f2" stroke="#2d2142" stroke-width="2.6"/>
  <circle cx="22" cy="54" r="5" fill="#f6a6c1"/>
  <circle cx="78" cy="54" r="10" fill="#be82f2" stroke="#2d2142" stroke-width="2.6"/>
  <circle cx="78" cy="54" r="5" fill="#f6a6c1"/>
  <path d="M29 33 Q23 19 34 20 Q39 24 37 32 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M71 33 Q77 19 66 20 Q61 24 63 32 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M24 58 C22 36 33 26 44 26 Q49 16 58 14 Q62 21 57 27 C69 29 77 39 76 58 C76 76 66 84 50 84 C34 84 24 76 24 58 Z" fill="#be82f2" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="50" cy="76" rx="16" ry="9" fill="#e2c8ff"/>
  <circle cx="40" cy="49" r="7.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="60" cy="49" r="7.5" fill="#ffffff" stroke="#2d2142" stroke-width="2.4"/>
  <circle cx="40.5" cy="49.5" r="4.2" fill="#2d2142"/>
  <circle cx="60.5" cy="49.5" r="4.2" fill="#2d2142"/>
  <circle cx="38.8" cy="47.6" r="1.6" fill="#ffffff"/>
  <circle cx="58.8" cy="47.6" r="1.6" fill="#ffffff"/>
  <ellipse cx="32" cy="59" rx="4.5" ry="2.8" fill="#f79ec0" opacity="0.85"/>
  <ellipse cx="68" cy="59" rx="4.5" ry="2.8" fill="#f79ec0" opacity="0.85"/>
  <ellipse cx="50" cy="57" rx="4.6" ry="3.2" fill="#f8a5c2" stroke="#2d2142" stroke-width="2"/>
  <path d="M41 63 Q50 74 59 63 Q50 66 41 63 Z" fill="#441c44" stroke="#2d2142" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M45 68 Q50 72 55 68 Q50 66 45 68 Z" fill="#f788b2"/>
  <polygon points="53,64 56,64 54.8,67.5" fill="#ffffff"/>
  <g transform="translate(74 14) rotate(22)">
    <path d="M8 22 C3 14 4 5 11 1 C16 5 17 14 11 22 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9.5 28 L10 5" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>`;

const promptFeatherSvg = `<svg class="bodyparts-prompt-feather" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
  <path d="M9 28 C12 20 19 9 30 6 C29 17 21 25 11 27 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M5 31 C12 24 20 15 28 8" fill="none" stroke="#2d2142" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M18 17 L15 12 M23 13 L21 9" stroke="#2d2142" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

const attiziSvg = `<svg class="bodyparts-attizi-svg" viewBox="0 0 360 400" aria-hidden="true">
  <ellipse cx="180" cy="382" rx="102" ry="12" fill="#2d21421a"/>

  <g class="bp-whole">
    <g class="bp-part" data-part="feet">
      <ellipse cx="132" cy="364" rx="34" ry="20" fill="#be82f2" stroke="#2d2142" stroke-width="6"/>
      <path d="M110 360 Q114 352 122 353" fill="none" stroke="#e9d2ff" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="228" cy="364" rx="34" ry="20" fill="#be82f2" stroke="#2d2142" stroke-width="6"/>
      <path d="M206 360 Q210 352 218 353" fill="none" stroke="#e9d2ff" stroke-width="4.5" stroke-linecap="round"/>
    </g>

    <g class="bp-part bp-hand-left" data-part="hands">
      <path d="M98 226 C72 222 52 212 34 198 C22 190 15 202 24 212 C14 214 14 226 26 229 C18 236 25 247 37 244 C36 254 48 258 58 250 C72 254 88 252 102 246 Z" fill="#be82f2" stroke="#2d2142" stroke-width="6" stroke-linejoin="round"/>
      <path d="M40 220 Q46 214 55 217" fill="none" stroke="#e9d2ff" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <g class="bp-part bp-hand-right" data-part="hands">
      <path d="M262 226 C288 222 308 212 326 198 C338 190 345 202 336 212 C346 214 346 226 334 229 C342 236 335 247 323 244 C324 254 312 258 302 250 C288 254 272 252 258 246 Z" fill="#be82f2" stroke="#2d2142" stroke-width="6" stroke-linejoin="round"/>
      <path d="M320 220 Q314 214 305 217" fill="none" stroke="#e9d2ff" stroke-width="4.5" stroke-linecap="round"/>
    </g>

    <g class="bp-part bp-ear-left" data-part="ears">
      <circle cx="72" cy="122" r="26" fill="#be82f2" stroke="#2d2142" stroke-width="6"/>
      <circle cx="73" cy="123" r="14" fill="#f7a8c4"/>
    </g>
    <g class="bp-part bp-ear-right" data-part="ears">
      <circle cx="288" cy="122" r="26" fill="#be82f2" stroke="#2d2142" stroke-width="6"/>
      <circle cx="287" cy="123" r="14" fill="#f7a8c4"/>
    </g>

    <g class="bp-part bp-head-top" data-part="head">
      <path d="M126 78 C110 62 110 38 124 34 C135 32 140 52 148 64 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="6" stroke-linejoin="round"/>
      <path d="M122 58 Q121 46 127 42" fill="none" stroke="#fff4c4" stroke-width="4" stroke-linecap="round"/>
      <path d="M234 78 C250 62 250 38 236 34 C225 32 220 52 212 64 Z" fill="#ffd95e" stroke="#2d2142" stroke-width="6" stroke-linejoin="round"/>
      <path d="M238 58 Q239 46 233 42" fill="none" stroke="#fff4c4" stroke-width="4" stroke-linecap="round"/>
    </g>

    <path class="bp-body-shell" d="
      M180 356
      C128 356 90 338 78 302
      Q66 296 76 280
      C72 260 76 244 82 224
      Q70 212 84 198
      C82 174 88 152 94 134
      C100 94 124 70 152 62
      Q158 34 184 26
      Q178 44 184 52
      Q206 32 204 14
      Q228 24 226 52
      Q224 62 218 68
      C246 78 264 102 268 134
      C276 152 280 174 276 198
      Q290 212 278 224
      C284 244 288 262 284 280
      Q294 296 282 302
      C270 338 232 356 180 356 Z"
      fill="#be82f2" stroke="#2d2142" stroke-width="6.5" stroke-linejoin="round"/>

    <path d="M108 118 Q116 96 134 86" fill="none" stroke="#e9d2ff" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
    <path d="M192 52 Q208 42 213 30" fill="none" stroke="#e9d2ff" stroke-width="6" stroke-linecap="round" opacity="0.85"/>

    <g class="bp-part bp-tummy" data-part="tummy">
      <ellipse cx="180" cy="292" rx="68" ry="48" fill="#e2c8ff"/>
      <path d="M134 286 Q142 262 168 256" fill="none" stroke="#f5ebff" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
    </g>

    <ellipse cx="116" cy="176" rx="15" ry="9" fill="#f79ec0" opacity="0.85"/>
    <ellipse cx="244" cy="176" rx="15" ry="9" fill="#f79ec0" opacity="0.85"/>

    <g class="bp-part bp-eyes" data-part="eyes">
      <g class="bp-eyes-open">
        <circle cx="142" cy="120" r="24" fill="#ffffff" stroke="#2d2142" stroke-width="5.5"/>
        <circle cx="218" cy="120" r="24" fill="#ffffff" stroke="#2d2142" stroke-width="5.5"/>
        <circle cx="144" cy="121" r="13.5" fill="#2d2142"/>
        <circle cx="220" cy="121" r="13.5" fill="#2d2142"/>
        <circle cx="138" cy="115" r="5" fill="#ffffff"/>
        <circle cx="214" cy="115" r="5" fill="#ffffff"/>
        <circle cx="149" cy="126" r="2.2" fill="#ffffff"/>
        <circle cx="225" cy="126" r="2.2" fill="#ffffff"/>
      </g>
      <g class="bp-eyes-giggle">
        <path d="M122 124 Q142 102 162 124" fill="none" stroke="#2d2142" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M198 124 Q218 102 238 124" fill="none" stroke="#2d2142" stroke-width="6.5" stroke-linecap="round"/>
      </g>
      <g class="bp-eyes-oops">
        <path d="M122 92 Q140 84 156 90" fill="none" stroke="#2d2142" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M204 90 Q220 84 238 92" fill="none" stroke="#2d2142" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="142" cy="120" r="25" fill="#ffffff" stroke="#2d2142" stroke-width="5.5"/>
        <circle cx="218" cy="120" r="25" fill="#ffffff" stroke="#2d2142" stroke-width="5.5"/>
        <circle cx="145" cy="122" r="10.5" fill="#2d2142"/>
        <circle cx="215" cy="122" r="10.5" fill="#2d2142"/>
        <circle cx="141" cy="117" r="4" fill="#ffffff"/>
        <circle cx="211" cy="117" r="4" fill="#ffffff"/>
      </g>
    </g>

    <g class="bp-part bp-nose" data-part="nose">
      <ellipse cx="180" cy="165" rx="16" ry="11" fill="#f8a5c2" stroke="#2d2142" stroke-width="4.8"/>
      <ellipse cx="176" cy="161" rx="5.5" ry="2.8" fill="#ffd9e6"/>
    </g>

    <g class="bp-part bp-mouth" data-part="mouth">
      <g class="bp-mouth-smile">
        <path d="M144 196 Q180 236 216 196 Q180 207 144 196 Z" fill="#441c44" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
        <path d="M158 214 Q180 229 202 214 Q180 206 158 214 Z" fill="#f788b2"/>
        <path d="M194 201 L204 199 L200 211 Q196 212 194 201 Z" fill="#ffffff"/>
      </g>
      <g class="bp-mouth-giggle">
        <path d="M138 192 Q180 246 222 192 Q180 204 138 192 Z" fill="#441c44" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
        <path d="M154 216 Q180 237 206 216 Q180 205 154 216 Z" fill="#f788b2"/>
        <path d="M196 198 L207 196 L203 209 Q198 210 196 198 Z" fill="#ffffff"/>
      </g>
      <g class="bp-mouth-oops">
        <ellipse cx="180" cy="208" rx="14" ry="16" fill="#441c44" stroke="#2d2142" stroke-width="5"/>
        <ellipse cx="180" cy="216" rx="8" ry="6" fill="#f788b2"/>
      </g>
    </g>
  </g>
</svg>`;

const hotspots = [
  { partId: "head", label: "Tickle Attizi’s head", left: 30.5, top: 2.5, width: 39, height: 19, cx: 50, cy: 13 },
  { partId: "ears", label: "Tickle Attizi’s left ear", left: 9.5, top: 22, width: 18.5, height: 16.5, cx: 20, cy: 30.5 },
  { partId: "ears", label: "Tickle Attizi’s right ear", left: 72, top: 22, width: 18.5, height: 16.5, cx: 80, cy: 30.5 },
  { partId: "eyes", label: "Tickle Attizi’s eyes", left: 29.5, top: 22, width: 41, height: 14, cx: 50, cy: 30 },
  { partId: "nose", label: "Tickle Attizi’s nose", left: 39.5, top: 36.5, width: 21, height: 10, cx: 50, cy: 41.5 },
  { partId: "mouth", label: "Tickle Attizi’s mouth", left: 35.5, top: 47, width: 29, height: 12, cx: 50, cy: 53 },
  { partId: "hands", label: "Tickle Attizi’s left hand", left: 2.5, top: 43, width: 24.5, height: 22.5, cx: 15, cy: 54 },
  { partId: "hands", label: "Tickle Attizi’s right hand", left: 73, top: 43, width: 24.5, height: 22.5, cx: 85, cy: 54 },
  { partId: "tummy", label: "Tickle Attizi’s tummy", left: 29.5, top: 60, width: 41, height: 24.5, cx: 50, cy: 73 },
  { partId: "feet", label: "Tickle Attizi’s left foot", left: 24.5, top: 85.5, width: 24, height: 13, cx: 36.5, cy: 91 },
  { partId: "feet", label: "Tickle Attizi’s right foot", left: 51.5, top: 85.5, width: 24, height: 13, cx: 63.5, cy: 91 },
];

const sparkleColors = ["#ffd84d", "#ff7eb6", "#6ee0ff", "#a78bfa", "#7ef29a", "#fff7b2"];
let sfxContext;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  sfxContext ??= new Ctor();
  if (sfxContext.state === "suspended") sfxContext.resume().catch(() => {});
  return sfxContext;
}

function playTickleChime(soundEnabled) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [587.33, 739.99, 880, 1174.66].forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + index * 0.055;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.06, start + 0.12);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.22);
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
  osc.frequency.setValueAtTime(250, now);
  osc.frequency.exponentialRampToValueAtTime(145, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(260, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.28);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.31);
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function spawnTickleBurst(layer, cx, cy) {
  layer.innerHTML = "";
  layer.style.left = `${cx}%`;
  layer.style.top = `${cy}%`;

  const feather = document.createElement("span");
  feather.className = "bodyparts-burst-feather";
  feather.innerHTML = promptFeatherSvg;
  layer.append(feather);

  const giggle = document.createElement("span");
  giggle.className = "bodyparts-burst-giggle";
  giggle.textContent = "Hehe!";
  layer.append(giggle);

  for (let index = 0; index < 14; index++) {
    const piece = document.createElement("span");
    piece.className = index % 2 === 0 ? "bodyparts-sparkle bodyparts-sparkle-star" : "bodyparts-sparkle";
    const angle = (index / 14) * Math.PI * 2 + (Math.random() * 0.3 - 0.15);
    const distance = 36 + Math.random() * 48;
    piece.style.setProperty("--bp-sparkle-color", sparkleColors[index % sparkleColors.length]);
    piece.style.setProperty("--bp-sparkle-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--bp-sparkle-y", `${Math.sin(angle) * distance - 12}px`);
    piece.style.setProperty("--bp-sparkle-delay", `${(index % 4) * 35}ms`);
    layer.append(piece);
  }
}

export function renderBodyPartsRound(board, {
  title,
  round,
  total,
  answer,
  prompt,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn,
}) {
  const promptText = prompt?.text ?? answer.promptText;
  board.innerHTML = `
    <div class="bodyparts-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="bodyparts-prompt">
      <h2 id="bodyparts-prompt">
        ${promptFeatherSvg}
        <span>${promptText}</span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="bodyparts-scene" data-mood="ready">
      <div class="bodyparts-asl-slot">${renderAslInset(answer.id, { label: answer.label })}</div>
      <div class="bodyparts-rug" aria-hidden="true"></div>
      <div class="bodyparts-bubble" data-state="hidden" aria-hidden="true"></div>
      <div class="bodyparts-stage">
        <div class="bodyparts-character-box">
          ${attiziSvg}
          <div class="bodyparts-hotspots" role="group" aria-labelledby="bodyparts-prompt"></div>
          <div class="bodyparts-burst" aria-hidden="true"></div>
        </div>
      </div>
    </div>
    <p class="bodyparts-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const scene = board.querySelector(".bodyparts-scene");
  const bubble = board.querySelector(".bodyparts-bubble");
  const hotspotsWrap = board.querySelector(".bodyparts-hotspots");
  const burstLayer = board.querySelector(".bodyparts-burst");
  const feedback = board.querySelector(".bodyparts-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();
  const buttons = [];
  let busy = false;
  let disposed = false;

  updateStars(stars, round, total);
  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  const aslInset = board.querySelector(".bodyparts-asl-slot .asl-inset");
  const handleAslInsetClick = () => {
    if (busy || disposed) return;
    readPrompt();
    aslInset.classList.remove("is-pulsing");
    void aslInset.offsetWidth;
    aslInset.classList.add("is-pulsing");
  };
  aslInset?.addEventListener("click", handleAslInsetClick);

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

  function clearTickledParts() {
    for (const part of board.querySelectorAll(".bp-part.is-tickled")) {
      part.classList.remove("is-tickled");
    }
  }

  function handleTap(spot, button) {
    if (busy || disposed) return;
    setBusy(true);
    clearTickledParts();

    if (spot.partId === answer.id) {
      button.dataset.result = "correct";
      scene.dataset.mood = "giggle";
      for (const el of board.querySelectorAll(`.bp-part[data-part="${answer.id}"]`)) {
        el.classList.add("is-tickled");
      }
      if (!reducedMotion) spawnTickleBurst(burstLayer, spot.cx, spot.cy);
      bubble.textContent = answer.rightText;
      bubble.dataset.state = "right";
      feedback.textContent = answer.rightText;
      updateStars(stars, round + 1, total);
      playTickleChime(soundEnabled());

      const rightAudio = playClip(answer.rightClip);
      waitForClip(rightAudio, reducedMotion ? 800 : 1350, 2600, () => {
        schedule(advanceRound, reducedMotion ? 200 : 350);
      });
      return;
    }

    button.dataset.result = "wrong";
    scene.dataset.mood = "oops";
    bubble.textContent = answer.wrongText;
    bubble.dataset.state = "wrong";
    feedback.textContent = `${answer.wrongText} Try again!`;
    playBoing(soundEnabled());

    const wrongAudio = playClip(answer.wrongClip);
    waitForClip(wrongAudio, reducedMotion ? 850 : 1400, 2600, () => {
      delete button.dataset.result;
      scene.dataset.mood = "ready";
      bubble.dataset.state = "hidden";
      feedback.textContent = "";
      setBusy(false);
      readPrompt();
    });
  }

  for (const spot of hotspots) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bodyparts-hotspot";
    button.dataset.part = spot.partId;
    button.setAttribute("aria-label", spot.label);
    button.style.left = `${spot.left}%`;
    button.style.top = `${spot.top}%`;
    button.style.width = `${spot.width}%`;
    button.style.height = `${spot.height}%`;
    button.addEventListener("click", () => handleTap(spot, button));
    hotspotsWrap.append(button);
    buttons.push(button);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    repeat.removeEventListener("click", readPrompt);
    aslInset?.removeEventListener("click", handleAslInsetClick);
    for (const id of timers) clearTimeout(id);
    timers.clear();
  };
}
