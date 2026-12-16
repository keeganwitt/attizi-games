const BARS = [
  {
    note: "C",
    solfege: "Do",
    colorName: "Red",
    freq: 261.63,
    color: "#ed4b42",
    edge: "#b82d26",
    shine: "#ff8c85",
    height: 1,
    monster: "horns",
  },
  {
    note: "D",
    solfege: "Re",
    colorName: "Orange",
    freq: 293.66,
    color: "#f78b32",
    edge: "#c26215",
    shine: "#ffbc7d",
    height: 0.95,
    monster: "tuft",
  },
  {
    note: "E",
    solfege: "Mi",
    colorName: "Yellow",
    freq: 329.63,
    color: "#f4bd3f",
    edge: "#bf8b18",
    shine: "#ffe28a",
    height: 0.9,
    monster: "ears",
  },
  {
    note: "F",
    solfege: "Fa",
    colorName: "Green",
    freq: 349.23,
    color: "#57b954",
    edge: "#348532",
    shine: "#93e390",
    height: 0.85,
    monster: "antennae",
  },
  {
    note: "G",
    solfege: "So",
    colorName: "Blue",
    freq: 392.0,
    color: "#4c91ec",
    edge: "#2864b8",
    shine: "#8cc0ff",
    height: 0.81,
    monster: "floppy",
  },
  {
    note: "A",
    solfege: "La",
    colorName: "Purple",
    freq: 440.0,
    color: "#9c67d7",
    edge: "#6d3ca6",
    shine: "#cba6f5",
    height: 0.77,
    monster: "crown",
  },
  {
    note: "B",
    solfege: "Ti",
    colorName: "Pink",
    freq: 493.88,
    color: "#ef5fa7",
    edge: "#bd2e77",
    shine: "#ffa8d4",
    height: 0.73,
    monster: "bow",
  },
];

const DEMO_SONGS = [
  {
    name: "Twinkle Twinkle",
    tempoMs: 420,
    notes: [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0],
  },
  {
    name: "Mary Had a Little Lamb",
    tempoMs: 390,
    notes: [2, 1, 0, 1, 2, 2, 2, -1, 1, 1, 1, -1, 2, 4, 4],
  },
  {
    name: "Row Your Boat",
    tempoMs: 380,
    notes: [0, 0, 0, 1, 2, -1, 2, 1, 2, 3, 4],
  },
];

const NOTE_SYMBOLS = ["♪", "♫"];

export const xylophoneFreeOptions = [
  { id: "free", label: "Free Play", mode: "free" },
];

export const xylophoneCopyOptions = [
  { id: "copy-1", label: "Copy the Tune", mode: "copy", notes: [0, 2, 4] },
  { id: "copy-2", label: "Copy the Tune", mode: "copy", notes: [4, 5, 6] },
  { id: "copy-3", label: "Copy the Tune", mode: "copy", notes: [4, 2, 0] },
];

export const xylophoneArt = `<svg class="xylophone-card-art" viewBox="0 0 82 82" width="82" height="82" aria-hidden="true">
  <rect x="6" y="45" width="70" height="24" rx="8" fill="#e6c496" stroke="#b98e5b" stroke-width="2"/>
  <rect x="10.5" y="34" width="7" height="36" rx="3.5" fill="#ed4b42" stroke="#b82d26" stroke-width="1.5"/>
  <rect x="19.5" y="36" width="7" height="34" rx="3.5" fill="#f78b32" stroke="#c26215" stroke-width="1.5"/>
  <rect x="28.5" y="38" width="7" height="32" rx="3.5" fill="#f4bd3f" stroke="#bf8b18" stroke-width="1.5"/>
  <rect x="37.5" y="40" width="7" height="30" rx="3.5" fill="#57b954" stroke="#348532" stroke-width="1.5"/>
  <rect x="46.5" y="42" width="7" height="28" rx="3.5" fill="#4c91ec" stroke="#2864b8" stroke-width="1.5"/>
  <rect x="55.5" y="44" width="7" height="26" rx="3.5" fill="#9c67d7" stroke="#6d3ca6" stroke-width="1.5"/>
  <rect x="64.5" y="46" width="7" height="24" rx="3.5" fill="#ef5fa7" stroke="#bd2e77" stroke-width="1.5"/>
  <circle cx="31" cy="24" r="12" fill="#9c67d7" stroke="#6d3ca6" stroke-width="2"/>
  <path d="M22 15 L19 9 L26 13 Z" fill="#9c67d7" stroke="#6d3ca6" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M40 15 L43 9 L36 13 Z" fill="#9c67d7" stroke="#6d3ca6" stroke-width="1.5" stroke-linejoin="round"/>
  <circle cx="27" cy="23" r="2.6" fill="#fff"/>
  <circle cx="35" cy="23" r="2.6" fill="#fff"/>
  <circle cx="27.6" cy="23.2" r="1.3" fill="#2d2142"/>
  <circle cx="35.6" cy="23.2" r="1.3" fill="#2d2142"/>
  <path d="M27 28 Q31 32 35 28" fill="none" stroke="#2d2142" stroke-width="2" stroke-linecap="round"/>
  <path d="M58 26 V12 L68 10 V22" fill="none" stroke="#ed4b42" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="55.5" cy="26" r="3" fill="#ed4b42"/>
  <circle cx="65.5" cy="22" r="3" fill="#ed4b42"/>
</svg>`;

let sharedAudioContext;

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioContext || sharedAudioContext.state === "closed") {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === "suspended") {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function monsterSvg(bar) {
  const tops = {
    horns: `<path d="M17 16 L11 4 L25 11 Z" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M47 16 L53 4 L39 11 Z" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.5" stroke-linejoin="round"/>`,
    tuft: `<path d="M25 12 Q32 1 39 12 Q34 8 32 13 Q29 8 25 12 Z" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.2" stroke-linejoin="round"/>`,
    ears: `<circle cx="15" cy="14" r="6.5" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.5"/>
      <circle cx="49" cy="14" r="6.5" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.5"/>
      <circle cx="15" cy="14" r="3" fill="${bar.shine}"/>
      <circle cx="49" cy="14" r="3" fill="${bar.shine}"/>`,
    antennae: `<path d="M23 13 Q20 5 16 5" fill="none" stroke="${bar.edge}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M41 13 Q44 5 48 5" fill="none" stroke="${bar.edge}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="15" cy="5" r="3.8" fill="${bar.shine}" stroke="${bar.edge}" stroke-width="2"/>
      <circle cx="49" cy="5" r="3.8" fill="${bar.shine}" stroke="${bar.edge}" stroke-width="2"/>`,
    floppy: `<ellipse cx="11" cy="24" rx="5" ry="9" transform="rotate(-18 11 24)" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.4"/>
      <ellipse cx="53" cy="24" rx="5" ry="9" transform="rotate(18 53 24)" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.4"/>`,
    crown: `<path d="M21 13 L24 4 L32 10 L40 4 L43 13 Z" fill="${bar.shine}" stroke="${bar.edge}" stroke-width="2.2" stroke-linejoin="round"/>`,
    bow: `<path d="M32 8 L21 2 Q17 7 22 12 Z M32 8 L43 2 Q47 7 42 12 Z" fill="${bar.shine}" stroke="${bar.edge}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="7.5" r="3.2" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.2"/>`,
  };

  const mouths = {
    horns: `<path d="M23 35 Q32 43 41 35" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>`,
    tuft: `<path d="M23 35 Q32 43 41 35" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>
      <rect x="29" y="36" width="5" height="4.5" rx="1.5" fill="#fff"/>`,
    ears: `<path d="M24 35 Q32 42 40 35" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>`,
    antennae: `<path d="M24 34 Q32 43 40 34 Z" fill="#2d2142"/>
      <path d="M28 38 Q32 41 36 38" fill="none" stroke="#ff8fa3" stroke-width="2.5" stroke-linecap="round"/>`,
    floppy: `<path d="M24 36 Q32 42 40 36" fill="none" stroke="#2d2142" stroke-width="3" stroke-linecap="round"/>`,
    crown: `<circle cx="32" cy="37" r="4.2" fill="#2d2142"/>
      <circle cx="32" cy="38.2" r="1.8" fill="#ff8fa3"/>`,
    bow: `<path d="M24 35 Q28 40 32 36 Q36 40 40 35" fill="none" stroke="#2d2142" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  };

  return `<svg class="xylophone-monster-svg" viewBox="0 0 64 54" aria-hidden="true">
    ${tops[bar.monster]}
    <rect x="10" y="10" width="44" height="39" rx="19" fill="${bar.color}" stroke="${bar.edge}" stroke-width="2.8"/>
    <ellipse cx="22" cy="18" rx="6" ry="3.2" transform="rotate(-18 22 18)" fill="${bar.shine}" opacity="0.65"/>
    <circle cx="24" cy="27" r="5.5" fill="#fff"/>
    <circle cx="40" cy="27" r="5.5" fill="#fff"/>
    <circle cx="25" cy="27.3" r="2.8" fill="#2d2142"/>
    <circle cx="41" cy="27.3" r="2.8" fill="#2d2142"/>
    <circle cx="26.2" cy="25.8" r="1.1" fill="#fff"/>
    <circle cx="42.2" cy="25.8" r="1.1" fill="#fff"/>
    <circle cx="17.5" cy="33.5" r="3" fill="#ff8fa3" opacity="0.55"/>
    <circle cx="46.5" cy="33.5" r="3" fill="#ff8fa3" opacity="0.55"/>
    ${mouths[bar.monster]}
  </svg>`;
}

function updateStars(starsEl, earned, total) {
  starsEl.textContent = "★".repeat(earned) + "☆".repeat(Math.max(0, total - earned));
  starsEl.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updateTuneDots(dotsEl, matched, length) {
  dotsEl.setAttribute("aria-label", `${matched} of ${length} notes matched`);
  for (let i = 0; i < dotsEl.children.length; i++) {
    dotsEl.children[i].dataset.matched = String(i < matched);
  }
}

export function renderXylophoneRound(board, {
  title,
  round = 0,
  total = 3,
  answer,
  prompt,
  readPrompt,
  playClip,
  updatePromptControl,
  advanceRound,
  isSoundOn,
  showAttiziTryAgain,
}) {
  const isCopyMode = answer?.mode === "copy";
  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();
  const activeNodes = new Set();

  const targetLength = round === 0 ? 1 : round === 1 ? 2 : 3;
  const rawSequence = Array.isArray(answer?.notes) && answer.notes.length
    ? answer.notes
    : [0, 2, 4];
  const sequence = rawSequence.slice(0, targetLength);

  let stepIndex = 0;
  let finishing = false;
  let playingDemo = false;
  let demoTimers = [];
  let songIndex = 0;
  let lastWrongClipAt = 0;

  const headingText = prompt?.text ?? (isCopyMode
    ? "Listen, then tap the glowing monster!"
    : "Tap the rainbow bars to make music!");

  board.innerHTML = `
    <div class="xylophone-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      ${isCopyMode
        ? `<div class="progress-stars" role="img"></div>`
        : `<div class="xylophone-mode-badge" aria-hidden="true">♪ ♫ ♪</div>`}
    </div>
    <div class="xylophone-prompt">
      <h2 id="xylophone-prompt">
        <span>${headingText}</span>
        ${isCopyMode
          ? `<span class="xylophone-tune-dots" role="img">${'<span class="xylophone-tune-dot" aria-hidden="true">♪</span>'.repeat(sequence.length)}</span>`
          : ""}
      </h2>
      <div class="xylophone-controls">
        ${isCopyMode
          ? `<button class="pill xylophone-replay-btn" type="button"><span class="speaker" aria-hidden="true"></span>Play tune</button>`
          : `<button class="pill xylophone-song-btn" type="button"><span aria-hidden="true">🎵</span> Play a song</button>
             <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
             <button class="primary xylophone-done-btn" type="button">All done <span aria-hidden="true">★</span></button>`}
      </div>
    </div>
    <div class="xylophone-stage" role="group" aria-labelledby="xylophone-prompt">
      <div class="xylophone-frame" aria-hidden="true"></div>
      <div class="xylophone-bars"></div>
    </div>
    <p class="xylophone-feedback" role="status"></p>`;

  const starsEl = board.querySelector(".progress-stars");
  const tuneDotsEl = board.querySelector(".xylophone-tune-dots");
  const repeatBtn = board.querySelector(".repeat-button");
  const replayBtn = board.querySelector(".xylophone-replay-btn");
  const songBtn = board.querySelector(".xylophone-song-btn");
  const doneBtn = board.querySelector(".xylophone-done-btn");
  const barsContainer = board.querySelector(".xylophone-bars");
  const stageEl = board.querySelector(".xylophone-stage");
  const feedbackEl = board.querySelector(".xylophone-feedback");

  if (starsEl) updateStars(starsEl, round, total);
  if (tuneDotsEl) updateTuneDots(tuneDotsEl, 0, sequence.length);
  if (repeatBtn && updatePromptControl) updatePromptControl(repeatBtn);

  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearDemoTimers() {
    for (const id of demoTimers) {
      clearTimeout(id);
      timers.delete(id);
    }
    demoTimers = [];
    playingDemo = false;
    stageEl.removeAttribute("data-demo");
    if (songBtn) {
      songBtn.setAttribute("aria-pressed", "false");
      songBtn.innerHTML = `<span aria-hidden="true">🎵</span> Play a song`;
    }
  }

  function playTone(freq, { velocity = 1, duration = 0.62, delay = 0 } = {}) {
    if (!soundEnabled()) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.32 * velocity, now + 0.005);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    masterGain.connect(ctx.destination);

    const fundamental = ctx.createOscillator();
    fundamental.type = "sine";
    fundamental.frequency.setValueAtTime(freq, now);
    fundamental.connect(masterGain);

    const warmHarmonic = ctx.createOscillator();
    const warmGain = ctx.createGain();
    warmHarmonic.type = "triangle";
    warmHarmonic.frequency.setValueAtTime(freq * 2, now);
    warmGain.gain.setValueAtTime(0.06 * velocity, now);
    warmGain.gain.exponentialRampToValueAtTime(0.0005, now + duration * 0.4);
    warmHarmonic.connect(warmGain).connect(ctx.destination);

    const malletPing = ctx.createOscillator();
    const pingGain = ctx.createGain();
    malletPing.type = "sine";
    malletPing.frequency.setValueAtTime(freq * 4, now);
    pingGain.gain.setValueAtTime(0.075 * velocity, now);
    pingGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.085);
    malletPing.connect(pingGain).connect(ctx.destination);

    const group = [fundamental, warmHarmonic, malletPing, masterGain, warmGain, pingGain];
    activeNodes.add(group);

    fundamental.addEventListener("ended", () => {
      activeNodes.delete(group);
      for (const node of group) {
        try { node.disconnect(); } catch {}
      }
    }, { once: true });

    fundamental.start(now);
    warmHarmonic.start(now);
    malletPing.start(now);
    fundamental.stop(now + duration + 0.02);
    warmHarmonic.stop(now + duration * 0.42);
    malletPing.stop(now + 0.1);
  }

  function playCelebrationChord() {
    const chord = [261.63, 329.63, 392.0, 523.25];
    chord.forEach((freq, idx) => {
      playTone(freq, { velocity: 0.72, duration: 0.75, delay: idx * 0.07 });
    });
  }

  const barButtons = [];

  function spawnFloatingNotes(button, barColor) {
    if (reducedMotion) return;
    const count = 2;
    for (let i = 0; i < count; i++) {
      const noteEl = document.createElement("span");
      noteEl.className = "xylophone-float-note";
      noteEl.setAttribute("aria-hidden", "true");
      noteEl.textContent = NOTE_SYMBOLS[(i + Math.floor(Math.random() * 2)) % NOTE_SYMBOLS.length];
      noteEl.style.setProperty("--note-color", barColor);
      noteEl.style.setProperty("--note-drift", `${(i === 0 ? -1 : 1) * (10 + Math.random() * 14)}px`);
      noteEl.style.setProperty("--note-delay", `${i * 75}ms`);
      button.append(noteEl);
      schedule(() => noteEl.remove(), 860);
    }
  }

  function triggerBarVisual(index, { velocity = 1, wobble = false } = {}) {
    const bar = BARS[index];
    const button = barButtons[index];
    if (!bar || !button) return;

    playTone(bar.freq, { velocity });
    spawnFloatingNotes(button, bar.color);

    button.dataset.playing = "false";
    void button.offsetWidth;
    button.dataset.playing = wobble ? "wobble" : "true";
    schedule(() => {
      if (button.dataset.playing === "true" || button.dataset.playing === "wobble") {
        button.dataset.playing = "false";
      }
    }, 340);
  }

  function setTargetGlow(targetBarIndex) {
    barButtons.forEach((btn, idx) => {
      if (idx === targetBarIndex) {
        btn.dataset.target = "true";
      } else {
        btn.removeAttribute("data-target");
      }
    });
  }

  function danceAllMonsters() {
    barButtons.forEach((btn, idx) => {
      schedule(() => {
        btn.dataset.playing = "true";
        spawnFloatingNotes(btn, BARS[idx].color);
        schedule(() => {
          btn.dataset.playing = "false";
        }, 420);
      }, idx * 75);
    });
  }

  function playCopyDemo() {
    if (finishing) return;
    clearDemoTimers();
    setTargetGlow(-1);
    playingDemo = true;
    stageEl.dataset.demo = "true";
    feedbackEl.textContent = "Listen closely…";

    const stepMs = reducedMotion ? 480 : 580;
    sequence.forEach((barIdx, idx) => {
      const id = schedule(() => {
        triggerBarVisual(barIdx);
      }, idx * stepMs);
      demoTimers.push(id);
    });

    const endId = schedule(() => {
      playingDemo = false;
      stageEl.removeAttribute("data-demo");
      setTargetGlow(sequence[stepIndex]);
      feedbackEl.textContent = "Your turn! Tap the glowing monster!";
    }, sequence.length * stepMs + 180);
    demoTimers.push(endId);
  }

  function toggleFreeSong() {
    if (finishing) return;
    if (playingDemo) {
      clearDemoTimers();
      feedbackEl.textContent = "Tap any rainbow bar!";
      return;
    }

    const song = DEMO_SONGS[songIndex % DEMO_SONGS.length];
    songIndex++;
    playingDemo = true;
    stageEl.dataset.demo = "true";
    if (songBtn) {
      songBtn.setAttribute("aria-pressed", "true");
      songBtn.innerHTML = `<span aria-hidden="true">⏹</span> Stop song`;
    }
    feedbackEl.textContent = `Playing ${song.name}!`;

    song.notes.forEach((barIdx, idx) => {
      if (barIdx < 0) return;
      const id = schedule(() => {
        triggerBarVisual(barIdx);
      }, idx * song.tempoMs);
      demoTimers.push(id);
    });

    const endId = schedule(() => {
      clearDemoTimers();
      feedbackEl.textContent = "Your turn to play!";
    }, song.notes.length * song.tempoMs + 260);
    demoTimers.push(endId);
  }

  function handleBarPress(index) {
    if (finishing) return;

    if (!isCopyMode) {
      if (playingDemo) clearDemoTimers();
      triggerBarVisual(index);
      const bar = BARS[index];
      feedbackEl.textContent = `${bar.colorName} ${bar.note}!`;
      return;
    }

    if (playingDemo) return;

    const expected = sequence[stepIndex];
    if (index === expected) {
      triggerBarVisual(index);
      stepIndex++;
      if (tuneDotsEl) updateTuneDots(tuneDotsEl, stepIndex, sequence.length);

      if (stepIndex >= sequence.length) {
        finishing = true;
        setTargetGlow(-1);
        if (replayBtn) replayBtn.disabled = true;
        if (starsEl) updateStars(starsEl, round + 1, total);
        feedbackEl.textContent = "What a great tune!";
        schedule(() => {
          playCelebrationChord();
          danceAllMonsters();
          playClip?.("xylophone-yay.mp3");
        }, 220);
        schedule(() => {
          advanceRound?.();
        }, reducedMotion ? 1100 : 1850);
        return;
      }

      feedbackEl.textContent = "Nice! Tap the next glowing monster!";
      setTargetGlow(sequence[stepIndex]);
      return;
    }

    triggerBarVisual(index, { velocity: 0.65, wobble: true });
    feedbackEl.textContent = "Try tapping the glowing monster!";
    const now = Date.now();
    if (now - lastWrongClipAt > 950) {
      lastWrongClipAt = now;
      showAttiziTryAgain?.("Try the glowing one!");
    }
    setTargetGlow(expected);
    schedule(() => {
      if (!finishing && !playingDemo && sequence[stepIndex] === expected) {
        triggerBarVisual(expected, { velocity: 0.8 });
      }
    }, 520);
  }

  BARS.forEach((bar, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "xylophone-bar";
    button.dataset.index = String(index);
    button.style.setProperty("--bar-color", bar.color);
    button.style.setProperty("--bar-edge", bar.edge);
    button.style.setProperty("--bar-shine", bar.shine);
    button.style.setProperty("--bar-height", String(bar.height));
    button.setAttribute("aria-label", `${bar.colorName} bar, note ${bar.note}`);
    button.innerHTML = `
      <span class="xylophone-monster" aria-hidden="true">${monsterSvg(bar)}</span>
      <span class="xylophone-bar-body" aria-hidden="true">
        <span class="xylophone-rivet"></span>
        <span class="xylophone-note-label">${bar.note}</span>
        <span class="xylophone-rivet"></span>
      </span>`;

    button.addEventListener("pointerdown", (event) => {
      if (event.button && event.button !== 0) return;
      handleBarPress(index);
    });

    button.addEventListener("click", (event) => {
      // Touch and mouse already played on pointerdown; detail === 0 handles keyboard Enter/Space.
      if (event.detail !== 0) return;
      handleBarPress(index);
    });

    barsContainer.append(button);
    barButtons.push(button);
  });

  if (repeatBtn) {
    repeatBtn.addEventListener("click", () => readPrompt?.());
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => playCopyDemo());
  }

  if (songBtn) {
    songBtn.setAttribute("aria-pressed", "false");
    songBtn.addEventListener("click", toggleFreeSong);
  }

  if (doneBtn) {
    doneBtn.addEventListener("click", () => {
      if (finishing) return;
      finishing = true;
      clearDemoTimers();
      doneBtn.disabled = true;
      if (songBtn) songBtn.disabled = true;
      feedbackEl.textContent = "Bravo! You're a music star!";
      playCelebrationChord();
      danceAllMonsters();
      playClip?.("xylophone-all-done.mp3");
      schedule(() => {
        advanceRound?.();
      }, reducedMotion ? 900 : 1650);
    });
  }

  function handleKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
    const keyNum = Number(event.key);
    if (keyNum >= 1 && keyNum <= BARS.length) {
      event.preventDefault();
      barButtons[keyNum - 1]?.focus({ preventScroll: true });
      handleBarPress(keyNum - 1);
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  if (isCopyMode) {
    schedule(() => {
      playCopyDemo();
    }, soundEnabled() ? 1700 : 500);
  }

  board.querySelector("#game-title")?.focus({ preventScroll: true });

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
    clearDemoTimers();
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const group of activeNodes) {
      for (const node of group) {
        try {
          if (typeof node.stop === "function") node.stop();
        } catch {}
        try { node.disconnect(); } catch {}
      }
    }
    activeNodes.clear();
  };
}
