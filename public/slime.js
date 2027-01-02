export const slimeColorOptions = [
  { id: "red", mode: "colors", label: "Red", fill: "#ef4b42", shade: "#bd2a24", light: "#ff9d97", clip: "slime-red.mp3", promptText: "Squish the red slimes!" },
  { id: "blue", mode: "colors", label: "Blue", fill: "#4c91ec", shade: "#2a62b5", light: "#a8d2ff", clip: "slime-blue.mp3", promptText: "Squish the blue slimes!" },
  { id: "yellow", mode: "colors", label: "Yellow", fill: "#f6c93b", shade: "#c79414", light: "#fff0a6", clip: "slime-yellow.mp3", promptText: "Squish the yellow slimes!" },
  { id: "green", mode: "colors", label: "Green", fill: "#59c954", shade: "#2f8f34", light: "#b6f5ad", clip: "slime-green.mp3", promptText: "Squish the green slimes!" },
  { id: "purple", mode: "colors", label: "Purple", fill: "#9c67d7", shade: "#6b3ba3", light: "#d9bfff", clip: "slime-purple.mp3", promptText: "Squish the purple slimes!" },
  { id: "orange", mode: "colors", label: "Orange", fill: "#f78b32", shade: "#c45b12", light: "#ffc896", clip: "slime-orange.mp3", promptText: "Squish the orange slimes!" },
  { id: "pink", mode: "colors", label: "Pink", fill: "#ef7db5", shade: "#bf4784", light: "#ffc7e2", clip: "slime-pink.mp3", promptText: "Squish the pink slimes!" },
];

export const slimeSizeOptions = [
  { id: "big-1", mode: "sizes", size: "big", label: "Big", clip: "slime-big.mp3", promptText: "Squish the big slimes!" },
  { id: "small-1", mode: "sizes", size: "small", label: "Little", clip: "slime-small.mp3", promptText: "Squish the little slimes!" },
  { id: "big-2", mode: "sizes", size: "big", label: "Big", clip: "slime-big.mp3", promptText: "Squish the big slimes!" },
  { id: "small-2", mode: "sizes", size: "small", label: "Little", clip: "slime-small.mp3", promptText: "Squish the little slimes!" },
];

const ewClip = "slime-ew.mp3";

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function slimeBlobSvg(fill, shade, light, className = "slime-blob-svg") {
  return `<svg class="${className}" viewBox="0 0 120 106" aria-hidden="true" focusable="false">
    <ellipse cx="60" cy="95" rx="42" ry="7" fill="#2d2142" opacity="0.14"/>
    <path d="M18 80 C12 63 20 47 28 36 C33 17 48 11 60 16 C72 11 87 17 92 36 C100 47 108 63 102 80 C96 92 78 93 60 91 C42 93 24 92 18 80 Z" fill="${fill}" stroke="#2d2142" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M23 76 C29 86 46 87 60 85 C74 87 91 86 97 76 C94 87 77 90 60 88 C43 90 26 87 23 76 Z" fill="${shade}" opacity="0.38"/>
    <path d="M35 37 C34 27 42 21 50 22" fill="none" stroke="${light}" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="84" cy="31" r="4" fill="${light}" opacity="0.85"/>
    <circle cx="44" cy="54" r="10.5" fill="#ffffff" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="74" cy="52" r="11.5" fill="#ffffff" stroke="#2d2142" stroke-width="3.6"/>
    <circle class="slime-pupil" cx="46" cy="55" r="4.8" fill="#2d2142"/>
    <circle class="slime-pupil" cx="72" cy="53" r="5.2" fill="#2d2142"/>
    <circle cx="44.5" cy="53" r="1.8" fill="#ffffff"/>
    <circle cx="70.5" cy="51" r="2" fill="#ffffff"/>
    <path d="M51 71 Q60 79 69 70" fill="none" stroke="#2d2142" stroke-width="4" stroke-linecap="round"/>
    <circle cx="31" cy="67" r="4.2" fill="${light}" opacity="0.7"/>
    <circle cx="89" cy="68" r="3.6" fill="${light}" opacity="0.7"/>
  </svg>`;
}

function slimeSplatSvg(fill, shade, light) {
  return `<svg class="slime-splat-svg" viewBox="0 0 136 106" aria-hidden="true" focusable="false">
    <path d="M26 62 C9 58 9 41 26 39 C22 23 40 16 52 28 C60 12 82 13 85 30 C100 20 118 31 107 47 C124 52 122 70 105 72 C109 86 93 95 80 84 C72 98 51 96 47 82 C32 91 16 80 26 62 Z" fill="${fill}" stroke="#2d2142" stroke-width="4.2" stroke-linejoin="round"/>
    <ellipse cx="52" cy="46" rx="13" ry="6.5" fill="${light}" opacity="0.65" transform="rotate(-12 52 46)"/>
    <circle cx="84" cy="64" r="6" fill="${shade}" opacity="0.4"/>
    <circle cx="15" cy="24" r="5.5" fill="${fill}" stroke="#2d2142" stroke-width="3"/>
    <circle cx="119" cy="28" r="5" fill="${fill}" stroke="#2d2142" stroke-width="2.8"/>
    <circle cx="116" cy="85" r="4.5" fill="${fill}" stroke="#2d2142" stroke-width="2.8"/>
  </svg>`;
}

export const slimeArt = `<span class="slime-card-art" aria-hidden="true">
  <svg viewBox="0 0 96 96" width="82" height="82" focusable="false">
    <rect x="6" y="6" width="84" height="84" rx="22" fill="#e9fae6" stroke="#bee8b8" stroke-width="2.5"/>
    <g transform="translate(8 10) scale(0.67)">${slimeBlobSvg("#59c954", "#2f8f34", "#b6f5ad", "")}</g>
  </svg>
</span>`;

export function renderSlimeRound(board, {
  title, round, total, answer, prompt, readPrompt, playClip, updatePromptControl,
  advanceRound, isSoundOn = () => true, showAttiziTryAgain,
}) {
  const isSizes = answer.mode === "sizes";
  const targetCount = 3;
  const promptText = prompt?.text ?? answer.promptText;

  let slimes;
  if (isSizes) {
    const palette = shuffled(slimeColorOptions).slice(0, 6);
    slimes = shuffled([
      ...palette.slice(0, targetCount).map((color, index) => ({
        key: `target-${index}`,
        color,
        size: answer.size,
        isTarget: true,
        ariaLabel: `Squish ${answer.size === "big" ? "big" : "little"} ${color.label.toLowerCase()} slime`,
      })),
      ...palette.slice(targetCount, 6).map((color, index) => ({
        key: `other-${index}`,
        color,
        size: answer.size === "big" ? "small" : "big",
        isTarget: false,
        ariaLabel: `${answer.size === "big" ? "Little" : "Big"} ${color.label.toLowerCase()} slime`,
      })),
    ]);
  } else {
    const distractors = shuffled(slimeColorOptions.filter((item) => item.id !== answer.id)).slice(0, 3);
    slimes = shuffled([
      ...Array.from({ length: targetCount }, (_, index) => ({
        key: `target-${index}`,
        color: answer,
        size: "normal",
        isTarget: true,
        ariaLabel: `Squish ${answer.label.toLowerCase()} slime`,
      })),
      ...distractors.map((color, index) => ({
        key: `other-${index}`,
        color,
        size: "normal",
        isTarget: false,
        ariaLabel: `${color.label} slime`,
      })),
    ]);
  }

  const cueMarkup = isSizes
    ? `<span class="slime-cue slime-cue-size" aria-hidden="true">
        <span class="slime-cue-dot slime-cue-dot-big" data-active="${answer.size === "big"}"></span>
        <span class="slime-cue-dot slime-cue-dot-small" data-active="${answer.size === "small"}"></span>
      </span>`
    : `<span class="slime-cue" aria-hidden="true">${slimeBlobSvg(answer.fill, answer.shade, answer.light, "slime-cue-svg")}</span>`;

  board.innerHTML = `
    <div class="slime-playfield" data-mode="${isSizes ? "sizes" : "colors"}">
      <div class="slime-heading">
        <h1 id="game-title" tabindex="-1">${title}</h1>
        <div class="progress-stars" role="img"></div>
      </div>
      <div class="slime-prompt">
        <h2 id="slime-prompt-heading">
          ${cueMarkup}
          <span>${promptText}</span>
        </h2>
        <div class="slime-prompt-actions">
          <div class="slime-pips" role="img" aria-label="0 of ${targetCount} slimes squished">
            ${Array.from({ length: targetCount }, () => `<span class="slime-pip"></span>`).join("")}
          </div>
          <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
        </div>
      </div>
      <div class="slime-mat">
        <div class="slime-ew-banner" aria-hidden="true">Eeeeeewwww!</div>
        <div class="slime-field" role="group" aria-labelledby="slime-prompt-heading"></div>
      </div>
      <p class="slime-feedback" role="status">Tap a wiggling slime to squish it!</p>
    </div>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const field = board.querySelector(".slime-field");
  const pipsWrap = board.querySelector(".slime-pips");
  const pips = [...pipsWrap.querySelectorAll(".slime-pip")];
  const ewBanner = board.querySelector(".slime-ew-banner");
  const feedback = board.querySelector(".slime-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const timers = new Set();
  const actors = [];
  const squishAudio = new Audio("./assets/audio/slime/slime-squish.mp3");
  squishAudio.preload = "auto";
  let disposed = false;
  let finishing = false;
  let squished = 0;
  let audioCtx;
  let activeEwVoice;
  let pendingEwTimer;
  let squishOnEnd;
  let frameId;
  let lastTime;
  let lastBoingAt = 0;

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

  function ensureAudioContext() {
    if (!isSoundOn() || !("AudioContext" in window)) return null;
    try {
      audioCtx ??= new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch {
      return null;
    }
  }

  function clearPendingEw() {
    if (pendingEwTimer) {
      clearTimeout(pendingEwTimer);
      timers.delete(pendingEwTimer);
      pendingEwTimer = undefined;
    }
    if (squishOnEnd) {
      squishAudio.removeEventListener("ended", squishOnEnd);
      squishOnEnd = undefined;
    }
  }

  function playSquishSfx(onDone) {
    clearPendingEw();
    if (!isSoundOn()) {
      if (onDone) pendingEwTimer = schedule(onDone, 320);
      return;
    }
    if (onDone) {
      squishOnEnd = () => {
        clearPendingEw();
        pendingEwTimer = schedule(onDone, 120);
      };
      squishAudio.addEventListener("ended", squishOnEnd, { once: true });
      pendingEwTimer = schedule(() => {
        clearPendingEw();
        onDone();
      }, 1050);
    }
    try {
      squishAudio.pause();
      squishAudio.currentTime = 0;
      squishAudio.play().catch(() => {});
    } catch {}
  }

  function playBoingSfx() {
    const nowMs = performance.now();
    if (nowMs - lastBoingAt < 300) return;
    lastBoingAt = nowMs;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(145, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.17);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.27);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);
      osc.addEventListener("ended", () => {
        osc.disconnect();
        gain.disconnect();
      }, { once: true });
    } catch {}
  }

  function waitForVoice(voice, minDelay, done) {
    const deadline = performance.now() + minDelay + 2200;
    function check() {
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        schedule(check, 80);
        return;
      }
      done();
    }
    schedule(check, minDelay);
  }

  function triggerEwBanner(color) {
    ewBanner.style.setProperty("--ew-bg", color.light);
    ewBanner.classList.remove("is-popping");
    void ewBanner.offsetWidth;
    ewBanner.classList.add("is-popping");
  }

  function fieldBounds() {
    return {
      width: field.clientWidth || 640,
      height: field.clientHeight || 320,
    };
  }

  function actorRadius(actor) {
    const base = Math.min(fieldBounds().width, fieldBounds().height) < 340 ? 46 : 56;
    if (actor.slime.size === "big") return base * 1.18;
    if (actor.slime.size === "small") return base * 0.78;
    return base;
  }

  function placeActor(actor) {
    const facing = actor.vx < -2 ? -1 : 1;
    const pulse = actor.squished || reducedMotion ? 0 : Math.sin(actor.crawlPhase);
    const sx = actor.squished ? 1 : (1 + pulse * 0.085) * facing;
    const sy = actor.squished ? 1 : 1 - pulse * 0.08;
    actor.button.style.transform = `translate3d(${actor.x.toFixed(1)}px, ${actor.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    actor.whole.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  }

  function stepCrawl(timestamp) {
    if (disposed) return;
    const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : 0.016;
    lastTime = timestamp;
    const { width, height } = fieldBounds();

    for (const actor of actors) {
      if (actor.squished) continue;
      actor.crawlPhase += dt * actor.crawlFreq;
      actor.turnTimer -= dt;
      if (actor.turnTimer <= 0) {
        actor.turnTimer = 1.6 + Math.random() * 2.2;
        const speed = Math.hypot(actor.vx, actor.vy) || actor.baseSpeed;
        const angle = Math.atan2(actor.vy, actor.vx) + (Math.random() - 0.5) * 1.4;
        actor.vx = Math.cos(angle) * speed;
        actor.vy = Math.sin(angle) * speed;
      }

      const surge = 0.45 + 0.55 * Math.max(0, Math.sin(actor.crawlPhase));
      const mult = actor.boingUntil > timestamp ? 0.15 : surge;
      actor.x += actor.vx * dt * mult;
      actor.y += actor.vy * dt * mult;

      const pad = actorRadius(actor);
      if (actor.x < pad) {
        actor.x = pad;
        actor.vx = Math.abs(actor.vx);
      } else if (actor.x > width - pad) {
        actor.x = width - pad;
        actor.vx = -Math.abs(actor.vx);
      }
      if (actor.y < pad) {
        actor.y = pad;
        actor.vy = Math.abs(actor.vy);
      } else if (actor.y > height - pad) {
        actor.y = height - pad;
        actor.vy = -Math.abs(actor.vy);
      }
    }

    for (let i = 0; i < actors.length; i++) {
      const a = actors[i];
      if (a.squished) continue;
      for (let j = i + 1; j < actors.length; j++) {
        const b = actors[j];
        if (b.squished) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const minDist = (actorRadius(a) + actorRadius(b)) * 0.96;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
          a.vx -= nx * 18;
          a.vy -= ny * 18;
          b.vx += nx * 18;
          b.vy += ny * 18;
        }
      }
    }

    for (const actor of actors) {
      if (actor.squished) continue;
      const speed = Math.hypot(actor.vx, actor.vy);
      if (speed > actor.baseSpeed * 1.45) {
        actor.vx = (actor.vx / speed) * actor.baseSpeed;
        actor.vy = (actor.vy / speed) * actor.baseSpeed;
      }
      placeActor(actor);
    }

    frameId = requestAnimationFrame(stepCrawl);
  }

  function handleTap(actor) {
    const { button, slime } = actor;
    if (finishing || actor.squished) return;

    if (!slime.isTarget) {
      playBoingSfx();
      actor.boingUntil = performance.now() + 450;
      actor.vx = -actor.vx;
      actor.vy = -actor.vy;
      button.classList.remove("is-wrong");
      void button.offsetWidth;
      button.classList.add("is-wrong");
      feedback.textContent = isSizes
        ? `That one is ${slime.size === "big" ? "big" : "little"}—try again!`
        : `That one is ${slime.color.label.toLowerCase()}—try again!`;
      showAttiziTryAgain?.("Oops, not that one!");
      return;
    }

    actor.squished = true;
    button.dataset.squished = "true";
    button.disabled = true;
    button.tabIndex = -1;
    button.setAttribute("aria-hidden", "true");
    placeActor(actor);

    squished += 1;
    pips[squished - 1]?.classList.add("is-filled");
    pips[squished - 1]?.style.setProperty("--pip-fill", slime.color.fill);
    pipsWrap.setAttribute("aria-label", `${squished} of ${targetCount} slimes squished`);

    const isFinal = squished >= targetCount;
    const ewPlaying = Boolean(activeEwVoice && !activeEwVoice.paused && !activeEwVoice.ended);
    const shouldEw = !ewPlaying && Math.random() < 1 / 3;

    if (isFinal) {
      finishing = true;
      for (const item of field.children) item.disabled = true;
      updateStars(stars, round + 1, total);
      feedback.textContent = shouldEw
        ? "Eeeeeewwww! You squished them all!"
        : "Squish! You squished them all!";
      playSquishSfx(() => {
        if (shouldEw) {
          triggerEwBanner(slime.color);
          activeEwVoice = playClip(ewClip);
          waitForVoice(activeEwVoice, reducedMotion ? 600 : 1000, advanceRound);
        } else {
          waitForVoice(activeEwVoice, reducedMotion ? 450 : 750, advanceRound);
        }
      });
    } else {
      const left = targetCount - squished;
      feedback.textContent = shouldEw
        ? `Eeeeeewwww! ${left} more to squish!`
        : `Squish! ${left} more to squish!`;
      if (shouldEw) {
        playSquishSfx(() => {
          triggerEwBanner(slime.color);
          activeEwVoice = playClip(ewClip);
        });
      } else {
        playSquishSfx();
      }
    }
  }

  const { width: initW, height: initH } = fieldBounds();
  const cols = initW < 520 ? 2 : 3;
  const rows = Math.ceil(slimes.length / cols);

  slimes.forEach((slime, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slime-btn";
    button.dataset.size = slime.size;
    button.setAttribute("aria-label", slime.ariaLabel);
    button.style.setProperty("--slime-fill", slime.color.fill);
    button.innerHTML = `
      <span class="slime-body">
        <span class="slime-whole">${slimeBlobSvg(slime.color.fill, slime.color.shade, slime.color.light)}</span>
        <span class="slime-splat" aria-hidden="true">${slimeSplatSvg(slime.color.fill, slime.color.shade, slime.color.light)}</span>
        <span class="slime-droplets" aria-hidden="true">
          <span class="slime-drop slime-drop-1"></span>
          <span class="slime-drop slime-drop-2"></span>
          <span class="slime-drop slime-drop-3"></span>
          <span class="slime-drop slime-drop-4"></span>
        </span>
      </span>`;
    field.append(button);

    const col = index % cols;
    const row = Math.floor(index / cols);
    const angle = Math.random() * Math.PI * 2;
    const baseSpeed = slime.size === "big" ? 26 : slime.size === "small" ? 42 : 34;
    const actor = {
      slime,
      button,
      whole: button.querySelector(".slime-whole"),
      x: ((col + 0.5) / cols) * initW + (Math.random() - 0.5) * 28,
      y: ((row + 0.5) / rows) * initH + (Math.random() - 0.5) * 22,
      vx: Math.cos(angle) * baseSpeed,
      vy: Math.sin(angle) * baseSpeed,
      baseSpeed,
      crawlPhase: Math.random() * Math.PI * 2,
      crawlFreq: 4.2 + Math.random() * 1.8,
      turnTimer: 1.2 + Math.random() * 2.2,
      boingUntil: 0,
      squished: false,
    };
    placeActor(actor);
    button.addEventListener("click", () => handleTap(actor));
    actors.push(actor);
  });

  if (!reducedMotion) {
    frameId = requestAnimationFrame(stepCrawl);
  }

  return () => {
    disposed = true;
    clearPendingEw();
    squishAudio.pause();
    if (frameId) cancelAnimationFrame(frameId);
    for (const id of timers) clearTimeout(id);
    timers.clear();
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = undefined;
    }
  };
}
