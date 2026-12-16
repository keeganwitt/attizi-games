export const fireflyCounts = Array.from({ length: 10 }, (_, index) => ({
  label: String(index + 1),
  count: index + 1,
}));

export const firefliesArt = `<svg class="fireflies-card-art" viewBox="0 0 96 96" aria-hidden="true">
  <defs>
    <radialGradient id="ff-jar-glow" cx="50%" cy="56%" r="48%">
      <stop offset="0%" stop-color="#fff49a" stop-opacity=".95"/>
      <stop offset="55%" stop-color="#ffd24d" stop-opacity=".42"/>
      <stop offset="100%" stop-color="#7ec8ff" stop-opacity=".16"/>
    </radialGradient>
    <radialGradient id="ff-dot-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fffef0"/>
      <stop offset="55%" stop-color="#ffe663"/>
      <stop offset="100%" stop-color="#f7b729" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect x="6" y="6" width="84" height="84" rx="22" fill="#18264e"/>
  <circle cx="22" cy="21" r="1.8" fill="#fff5cc" opacity=".8"/>
  <circle cx="74" cy="19" r="1.5" fill="#fff5cc" opacity=".7"/>
  <circle cx="78" cy="34" r="1.4" fill="#fff5cc" opacity=".6"/>
  <rect x="33" y="18" width="30" height="8" rx="3" fill="#dca15d" stroke="#5b3617" stroke-width="2"/>
  <rect x="36" y="25" width="24" height="5" fill="#c7e8ff" fill-opacity=".45"/>
  <rect x="26" y="30" width="44" height="50" rx="13" fill="url(#ff-jar-glow)" stroke="#d9f0ff" stroke-width="2.5"/>
  <path d="M32 38v28" stroke="#ffffff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
  <circle cx="38" cy="45" r="7" fill="url(#ff-dot-glow)"/>
  <circle cx="58" cy="45" r="7" fill="url(#ff-dot-glow)"/>
  <circle cx="48" cy="56" r="7.5" fill="url(#ff-dot-glow)"/>
  <circle cx="38" cy="67" r="7" fill="url(#ff-dot-glow)"/>
  <circle cx="58" cy="67" r="7" fill="url(#ff-dot-glow)"/>
  <circle cx="19" cy="39" r="6" fill="url(#ff-dot-glow)"/>
  <circle cx="77" cy="52" r="5.5" fill="url(#ff-dot-glow)"/>
</svg>`;

const dominoPips = {
  1: [[50, 50]],
  2: [[32, 32], [68, 68]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[30, 30], [70, 30], [30, 70], [70, 70]],
  5: [[28, 26], [72, 26], [50, 50], [28, 74], [72, 74]],
  6: [[30, 22], [70, 22], [30, 50], [70, 50], [30, 78], [70, 78]],
  7: [[26, 22], [74, 22], [26, 50], [50, 50], [74, 50], [26, 78], [74, 78]],
  8: [[24, 22], [50, 22], [76, 22], [24, 50], [76, 50], [24, 78], [50, 78], [76, 78]],
  9: [[24, 22], [50, 22], [76, 22], [24, 50], [50, 50], [76, 50], [24, 78], [50, 78], [76, 78]],
  10: [
    [30, 14], [70, 14],
    [30, 32], [70, 32],
    [30, 50], [70, 50],
    [30, 68], [70, 68],
    [30, 86], [70, 86],
  ],
};

const chimeFrequencies = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
const jarDropPadding = 34;

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function renderFirefliesRound(board, {
  title, round, total, answer, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn = () => true,
}) {
  const target = clamp(Number(answer?.count ?? answer?.label) || 1, 1, 10);
  const promptText = prompt?.text ?? (target === 1 ? "Catch 1 firefly!" : `Catch ${target} fireflies!`);

  board.innerHTML = `
    <div class="fireflies-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="fireflies-prompt">
      <h2 id="fireflies-prompt">
        <span class="fireflies-goal-badge" aria-hidden="true">${target}</span>
        <span>${promptText}</span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="fireflies-meadow">
      <div class="fireflies-moon" aria-hidden="true"></div>
      <div class="fireflies-hill fireflies-hill-back" aria-hidden="true"></div>
      <div class="fireflies-hill fireflies-hill-front" aria-hidden="true"></div>
      <div class="fireflies-field" role="group" aria-labelledby="fireflies-prompt"></div>
      <div class="fireflies-jar-zone">
        <div class="fireflies-jar" role="img" aria-label="Firefly jar with 0 of ${target} fireflies">
          <div class="fireflies-jar-lid" aria-hidden="true"></div>
          <div class="fireflies-jar-neck" aria-hidden="true"></div>
          <div class="fireflies-jar-body" aria-hidden="true">
            <div class="fireflies-jar-pips"></div>
            <div class="fireflies-jar-badge">
              <span class="fireflies-jar-count">0</span>
              <span class="fireflies-jar-goal">/ ${target}</span>
            </div>
          </div>
          <div class="fireflies-jar-sparkles" aria-hidden="true"></div>
        </div>
      </div>
    </div>
    <p class="fireflies-feedback" role="status">Tap or drag a firefly into the jar!</p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const meadow = board.querySelector(".fireflies-meadow");
  const field = board.querySelector(".fireflies-field");
  const jar = board.querySelector(".fireflies-jar");
  const jarPips = board.querySelector(".fireflies-jar-pips");
  const jarCount = board.querySelector(".fireflies-jar-count");
  const jarSparkles = board.querySelector(".fireflies-jar-sparkles");
  const feedback = board.querySelector(".fireflies-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bugs = [];
  const timers = new Set();
  const activeAnimations = new Set();
  let caught = 0;
  let finishing = false;
  let disposed = false;
  let frameId;
  let lastTime;
  let elapsed = 0;
  let audioCtx;
  let bugSerial = 0;

  updateStars(stars, round, total);
  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!disposed) callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function playSparkleChime(stepNumber) {
    if (!isSoundOn() || !("AudioContext" in window)) return;
    try {
      audioCtx ??= new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const scale = 1 + ((stepNumber - 1) % 5) * 0.03;

      const thud = audioCtx.createOscillator();
      const thudGain = audioCtx.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(220 * scale, now);
      thud.frequency.exponentialRampToValueAtTime(115 * scale, now + 0.025);
      thudGain.gain.setValueAtTime(0.0001, now);
      thudGain.gain.linearRampToValueAtTime(0.18, now + 0.003);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      thud.connect(thudGain).connect(audioCtx.destination);
      thud.start(now);
      thud.stop(now + 0.05);
      thud.addEventListener("ended", () => {
        thud.disconnect();
        thudGain.disconnect();
      }, { once: true });

      for (const { freq, level, decay } of [
        { freq: 660 * scale, level: 0.2, decay: 0.052 },
        { freq: 1090 * scale, level: 0.09, decay: 0.036 },
        { freq: 1640 * scale, level: 0.035, decay: 0.022 },
      ]) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(level, now + 0.0025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + decay + 0.008);
        osc.addEventListener("ended", () => {
          osc.disconnect();
          gain.disconnect();
        }, { once: true });
      }

      const brushSamples = Math.floor(audioCtx.sampleRate * 0.016);
      const brushBuffer = audioCtx.createBuffer(1, brushSamples, audioCtx.sampleRate);
      const channel = brushBuffer.getChannelData(0);
      for (let index = 0; index < brushSamples; index++) {
        channel[index] = (Math.random() * 2 - 1) * Math.pow(1 - index / brushSamples, 2.2);
      }
      const brush = audioCtx.createBufferSource();
      brush.buffer = brushBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, now);
      const brushGain = audioCtx.createGain();
      brushGain.gain.setValueAtTime(0.12, now);
      brushGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
      brush.connect(filter).connect(brushGain).connect(audioCtx.destination);
      brush.start(now);
      brush.stop(now + 0.018);
      brush.addEventListener("ended", () => {
        brush.disconnect();
        filter.disconnect();
        brushGain.disconnect();
      }, { once: true });
    } catch {}
  }

  function meadowSize() {
    return {
      width: meadow.clientWidth || 640,
      height: meadow.clientHeight || 340,
    };
  }

  function jarCenterInMeadow() {
    const meadowRect = meadow.getBoundingClientRect();
    const jarRect = jar.getBoundingClientRect();
    return {
      x: jarRect.left - meadowRect.left + jarRect.width / 2,
      y: jarRect.top - meadowRect.top + jarRect.height * 0.54,
      width: jarRect.width,
      height: jarRect.height,
    };
  }

  function isOverJar(clientX, clientY) {
    const rect = jar.getBoundingClientRect();
    return (
      clientX >= rect.left - jarDropPadding &&
      clientX <= rect.right + jarDropPadding &&
      clientY >= rect.top - jarDropPadding &&
      clientY <= rect.bottom + jarDropPadding
    );
  }

  function renderJarPips(count) {
    const coords = dominoPips[count] ?? [];
    while (jarPips.children.length < coords.length) {
      const pip = document.createElement("span");
      pip.className = "fireflies-pip";
      pip.setAttribute("aria-hidden", "true");
      pip.style.left = "50%";
      pip.style.top = "14%";
      jarPips.append(pip);
    }
    coords.forEach(([x, y], index) => {
      const pip = jarPips.children[index];
      pip.style.left = `${x}%`;
      pip.style.top = `${y}%`;
    });
  }

  function spawnSparkles(count) {
    jarSparkles.innerHTML = "";
    if (reducedMotion) return;
    for (let index = 0; index < count; index++) {
      const dot = document.createElement("span");
      dot.className = "fireflies-sparkle";
      const angle = (index / count) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 42 + Math.random() * 44;
      dot.style.setProperty("--sx", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--sy", `${Math.sin(angle) * distance}px`);
      dot.style.animationDelay = `${(index % 4) * 45}ms`;
      jarSparkles.append(dot);
    }
  }

  function waitForVoice(voice, minDelay, done) {
    const deadline = performance.now() + minDelay + 1400;
    function check() {
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        schedule(check, 80);
        return;
      }
      done();
    }
    schedule(check, minDelay);
  }

  function positionBug(bug) {
    bug.button.style.transform = `translate3d(${bug.x.toFixed(1)}px, ${bug.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }

  function removeBug(bug) {
    bug.button.remove();
    const index = bugs.indexOf(bug);
    if (index !== -1) bugs.splice(index, 1);
  }

  function onJarEntry(countNumber) {
    jarCount.textContent = String(countNumber);
    jar.style.setProperty("--jar-glow", String(countNumber / target));
    jar.setAttribute("aria-label", `Firefly jar with ${countNumber} of ${target} fireflies`);
    renderJarPips(countNumber);

    jar.classList.remove("is-caught-pulse");
    void jar.offsetWidth;
    jar.classList.add("is-caught-pulse");

    const voice = playClip(`fireflies-count-${countNumber}.mp3`);

    if (countNumber >= target) {
      jar.classList.add("is-celebrating");
      spawnSparkles(14);
      updateStars(stars, round + 1, total);
      feedback.textContent = target === 1 ? "1 glowing firefly!" : `${target} glowing fireflies!`;
      waitForVoice(voice, reducedMotion ? 750 : 1050, advanceRound);
      return;
    }

    spawnSparkles(5);
    feedback.textContent = `${countNumber} of ${target}!`;
  }

  function catchFirefly(bug) {
    if (disposed || finishing || bug.caught || caught >= target) return;
    bug.caught = true;
    bug.drag = null;
    bug.button.disabled = true;
    bug.button.classList.remove("is-dragging");
    bug.button.classList.add("is-zipping");
    jar.classList.remove("is-drop-ready");

    caught++;
    const countNumber = caught;
    playSparkleChime(countNumber);

    if (countNumber >= target) {
      finishing = true;
      repeat.disabled = true;
      for (const other of bugs) {
        if (!other.caught) {
          other.button.disabled = true;
          other.button.classList.add("is-fading");
        }
      }
    }

    if (reducedMotion) {
      removeBug(bug);
      onJarEntry(countNumber);
      return;
    }

    const dest = jarCenterInMeadow();
    const midX = (bug.x + dest.x) / 2;
    const midY = Math.min(bug.y, dest.y) - 36;
    const anim = bug.button.animate([
      { transform: `translate3d(${bug.x}px, ${bug.y}px, 0) translate(-50%, -50%) scale(1.1)`, opacity: 1 },
      { transform: `translate3d(${midX}px, ${midY}px, 0) translate(-50%, -50%) scale(.9)`, opacity: 1 },
      { transform: `translate3d(${dest.x}px, ${dest.y}px, 0) translate(-50%, -50%) scale(.35)`, opacity: 0.25 },
    ], { duration: 240, easing: "ease-in", fill: "forwards" });
    activeAnimations.add(anim);
    anim.finished.then(() => {
      activeAnimations.delete(anim);
      if (disposed) return;
      removeBug(bug);
      onJarEntry(countNumber);
    }).catch(() => {
      activeAnimations.delete(anim);
    });
  }

  function pickSpawnPosition(existing) {
    const { width, height } = meadowSize();
    const narrow = width < 560;
    const minX = 40;
    const maxX = narrow ? width - 40 : Math.max(120, width - 195);
    const minY = 44;
    const maxY = narrow ? Math.max(110, height - 180) : height - 48;

    let best = { x: minX + Math.random() * (maxX - minX), y: minY + Math.random() * (maxY - minY) };
    let bestClearance = -1;
    for (let attempt = 0; attempt < 14; attempt++) {
      const x = minX + Math.random() * (maxX - minX);
      const y = minY + Math.random() * (maxY - minY);
      let nearest = Infinity;
      for (const other of existing) {
        nearest = Math.min(nearest, Math.hypot(other.x - x, other.y - y));
      }
      if (nearest > bestClearance) {
        bestClearance = nearest;
        best = { x, y };
      }
    }
    return best;
  }

  function createBug(position) {
    bugSerial++;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fireflies-bug";
    button.setAttribute("aria-label", `Catch firefly ${bugSerial}`);
    button.innerHTML = `<span class="fireflies-bug-visual" aria-hidden="true">
      <span class="fireflies-bug-halo"></span>
      <span class="fireflies-bug-wing fireflies-bug-wing-left"></span>
      <span class="fireflies-bug-wing fireflies-bug-wing-right"></span>
      <span class="fireflies-bug-body"></span>
    </span>`;

    const angle = Math.random() * Math.PI * 2;
    const speed = 26 + Math.random() * 24;
    const bug = {
      button,
      x: position.x,
      y: position.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      bobPhase: Math.random() * Math.PI * 2,
      bobSpeed: 1.5 + Math.random() * 1.1,
      caught: false,
      drag: null,
    };

    button.addEventListener("pointerdown", (event) => {
      if (finishing || bug.caught || !event.isPrimary) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      try {
        button.setPointerCapture(event.pointerId);
      } catch {}
      bug.drag = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        bugStartX: bug.x,
        bugStartY: bug.y,
        moved: false,
      };
    });

    button.addEventListener("pointermove", (event) => {
      if (!bug.drag || bug.drag.id !== event.pointerId || bug.caught) return;
      const dx = event.clientX - bug.drag.startX;
      const dy = event.clientY - bug.drag.startY;
      if (!bug.drag.moved && Math.hypot(dx, dy) > 10) {
        bug.drag.moved = true;
        button.classList.add("is-dragging");
      }
      if (!bug.drag.moved) return;
      const { width, height } = meadowSize();
      bug.x = clamp(bug.drag.bugStartX + dx, 24, width - 24);
      bug.y = clamp(bug.drag.bugStartY + dy, 24, height - 24);
      positionBug(bug);
      jar.classList.toggle("is-drop-ready", isOverJar(event.clientX, event.clientY));
    });

    function finishPointer(event, cancelled) {
      if (!bug.drag || bug.drag.id !== event.pointerId) return;
      const wasMoved = bug.drag.moved;
      bug.drag = null;
      button.classList.remove("is-dragging");
      jar.classList.remove("is-drop-ready");
      try {
        if (button.hasPointerCapture(event.pointerId)) {
          button.releasePointerCapture(event.pointerId);
        }
      } catch {}
      if (cancelled || bug.caught || finishing) return;
      if (!wasMoved || isOverJar(event.clientX, event.clientY)) {
        catchFirefly(bug);
      }
    }

    button.addEventListener("pointerup", (event) => finishPointer(event, false));
    button.addEventListener("pointercancel", (event) => finishPointer(event, true));
    button.addEventListener("click", (event) => {
      if (event.detail === 0) catchFirefly(bug);
    });

    positionBug(bug);
    field.append(button);
    bugs.push(bug);
    return bug;
  }

  function step(now) {
    if (disposed || finishing) return;
    if (lastTime === undefined) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    const { width, height } = meadowSize();
    const narrow = width < 560;
    const minX = 36;
    const maxX = narrow ? width - 36 : Math.max(120, width - 175);
    const minY = 38;
    const maxY = narrow ? Math.max(110, height - 165) : height - 42;

    for (const bug of bugs) {
      if (bug.caught || bug.drag) continue;
      bug.x += bug.vx * dt;
      bug.y += (bug.vy + Math.sin(elapsed * bug.bobSpeed + bug.bobPhase) * 16) * dt;

      if (bug.x < minX) {
        bug.x = minX;
        bug.vx = Math.abs(bug.vx);
      } else if (bug.x > maxX) {
        bug.x = maxX;
        bug.vx = -Math.abs(bug.vx);
      }

      if (bug.y < minY) {
        bug.y = minY;
        bug.vy = Math.abs(bug.vy);
      } else if (bug.y > maxY) {
        bug.y = maxY;
        bug.vy = -Math.abs(bug.vy);
      }

      positionBug(bug);
    }

    const liveCount = bugs.filter((bug) => !bug.caught).length;
    if (liveCount < target - caught) {
      createBug(pickSpawnPosition(bugs));
    }

    frameId = requestAnimationFrame(step);
  }

  function handleResize() {
    const { width, height } = meadowSize();
    for (const bug of bugs) {
      if (bug.caught) continue;
      bug.x = clamp(bug.x, 34, width - 34);
      bug.y = clamp(bug.y, 34, height - 34);
      positionBug(bug);
    }
  }

  const initialCount = Math.min(12, target + 2);
  for (let index = 0; index < initialCount; index++) {
    createBug(pickSpawnPosition(bugs));
  }

  window.addEventListener("resize", handleResize);
  if (!reducedMotion) {
    frameId = requestAnimationFrame(step);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    disposed = true;
    cancelAnimationFrame(frameId);
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const anim of activeAnimations) anim.cancel();
    activeAnimations.clear();
    window.removeEventListener("resize", handleResize);
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = undefined;
    }
  };
}
