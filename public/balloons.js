function balloonMarkup(letter = "") {
  return `<span class="balloon-shape" aria-hidden="true">
  <span class="balloon-body">${letter ? `<span class="balloon-letter">${letter}</span>` : ""}</span><span class="balloon-string"></span>
</span>`;
}

export const balloonArt = `<span class="balloon-card-art" aria-hidden="true">${balloonMarkup().repeat(3)}</span>`;

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f88abe"];
const popsPerRound = 3;
const lanes = [18, 50, 82];

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
}

function updatePops(dots, popped, answer) {
  const target = answer.letter ? `letter ${answer.letter}` : answer.label.toLowerCase();
  dots.setAttribute("aria-label", `${popped} of ${popsPerRound} ${target} balloons popped`);
  for (let index = 0; index < dots.children.length; index++) {
    dots.children[index].dataset.popped = String(index < popped);
  }
}

function burst(container) {
  for (let index = 0; index < 24; index++) {
    const piece = document.createElement("span");
    const angle = index * Math.PI / 12;
    const distance = 52 + Math.random() * 65;
    piece.style.setProperty("--confetti-color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    piece.style.setProperty("--spin", `${Math.random() * 600 - 300}deg`);
    container.append(piece);
  }
}

export function renderBalloonRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound,
}) {
  const badge = answer.letter
    ? `<span class="balloon-letter-badge" style="--balloon-color:${answer.color}" aria-hidden="true">${answer.letter}</span>`
    : `<span class="balloon-swatch" style="--balloon-color:${answer.color}" aria-hidden="true"></span>`;
  board.innerHTML = `
    <div class="balloon-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="balloon-prompt">
      <h2 id="balloon-prompt">
        ${badge}
        <span>${prompt.text}</span>
        <span class="balloon-pops" style="--balloon-color:${answer.color}" role="img">
          ${'<span class="balloon-pop-dot" aria-hidden="true"></span>'.repeat(popsPerRound)}
        </span>
      </h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="balloon-sky">
      <div class="balloon-field" role="group" aria-labelledby="balloon-prompt"></div>
    </div>
    <p class="balloon-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const popDots = board.querySelector(".balloon-pops");
  const repeat = board.querySelector(".repeat-button");
  const sky = board.querySelector(".balloon-sky");
  const field = board.querySelector(".balloon-field");
  const feedback = board.querySelector(".balloon-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const distractors = options.filter((option) => option !== answer);
  const active = [];
  const timers = new Set();
  let popped = 0;
  let finishing = false;
  let frameId;
  let lastTime;
  let elapsed = 0;
  let spawnTimer = 0;
  let lastLane = -1;
  let sinceTarget = 0;

  updateStars(stars, round, total);
  updatePops(popDots, 0, answer);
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

  function pickLane() {
    const candidates = [0, 1, 2].filter((lane) => lane !== lastLane);
    const lane = candidates[Math.floor(Math.random() * candidates.length)];
    lastLane = lane;
    return lane;
  }

  function removeBalloon(item) {
    item.slot.remove();
    const index = active.indexOf(item);
    if (index !== -1) active.splice(index, 1);
  }

  function handleTap(item) {
    if (finishing || item.done) return;
    item.done = true;
    item.button.disabled = true;
    const correct = item.option === answer;
    item.slot.dataset.result = correct ? "pop" : "poot";
    playClip(correct ? "balloon-pop" : "balloon-poot");

    if (correct) {
      popped++;
      updatePops(popDots, popped, answer);
      burst(item.slot.lastElementChild);

      if (popped >= popsPerRound) {
        finishing = true;
        repeat.disabled = true;
        feedback.textContent = `Pop! All ${popsPerRound}!`;
        for (const other of active) other.button.disabled = true;
        updateStars(stars, round + 1, total);
        schedule(advanceRound, reducedMotion ? 850 : 1200);
        return;
      }

      feedback.textContent = `Pop! ${popped} of ${popsPerRound}!`;
      schedule(() => {
        removeBalloon(item);
        if (reducedMotion && !finishing) spawnStaticBalloon(item.lane);
      }, reducedMotion ? 300 : 1150);
      return;
    }

    feedback.textContent = `Poot! Look for ${answer.letter ? answer.letter : answer.label.toLowerCase()}.`;
    schedule(() => {
      removeBalloon(item);
      if (reducedMotion && !finishing) spawnStaticBalloon(item.lane);
    }, reducedMotion ? 300 : 820);
  }

  function createBalloon(option, lane, startY) {
    const slot = document.createElement("div");
    slot.className = "balloon-slot";
    const tilt = Math.round(Math.random() * 18 - 9);
    slot.style.setProperty("--balloon-tilt", `${tilt}deg`);
    const buttonLabel = option.letter ? `Letter ${option.letter} balloon` : `${option.label} balloon`;
    slot.innerHTML = `<button class="balloon-choice" type="button" aria-label="${buttonLabel}">${balloonMarkup(option.letter)}</button>
      <div class="balloon-confetti" aria-hidden="true"></div>`;
    const button = slot.firstElementChild;
    button.style.setProperty("--balloon-color", option.color);

    const jitter = reducedMotion ? 0 : Math.random() * 10 - 5;
    slot.style.left = `${lanes[lane] + jitter}%`;

    const item = {
      slot,
      button,
      option,
      lane,
      y: startY,
      speed: 44 + Math.random() * 20,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 8 + Math.random() * 8,
      done: false,
    };

    if (!reducedMotion) {
      slot.style.transform = `translate3d(-50%, ${item.y}px, 0)`;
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

  function spawnStaticBalloon(lane, forceTarget = false) {
    const hasTarget = active.some((item) => !item.done && item.option === answer);
    const option = pickOption(forceTarget || !hasTarget);
    createBalloon(option, lane, 0);
  }

  function step(now) {
    if (finishing) return;
    if (lastTime === undefined) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;
    spawnTimer += dt;

    const skyHeight = sky.clientHeight || 260;
    const exitY = -190;

    for (let index = active.length - 1; index >= 0; index--) {
      const item = active[index];
      if (item.done) continue;
      item.y -= item.speed * dt;
      const sway = Math.sin(elapsed * 1.4 + item.swayPhase) * item.swayAmp;
      item.slot.style.transform = `translate3d(calc(-50% + ${sway.toFixed(1)}px), ${item.y.toFixed(1)}px, 0)`;
      if (item.y < exitY) removeBalloon(item);
    }

    const liveCount = active.filter((item) => !item.done).length;
    if (spawnTimer >= 1.25 && liveCount < 6) {
      spawnTimer = 0;
      const hasTarget = active.some((item) => !item.done && item.option === answer);
      createBalloon(pickOption(!hasTarget), pickLane(), skyHeight + 12);
    }

    frameId = requestAnimationFrame(step);
  }

  if (reducedMotion) {
    field.classList.add("is-static");
    const targetLane = Math.floor(Math.random() * 3);
    for (let lane = 0; lane < 3; lane++) {
      spawnStaticBalloon(lane, lane === targetLane);
    }
  } else {
    const skyHeight = sky.clientHeight || 260;
    const initialLanes = [0, 1, 2].sort(() => Math.random() - 0.5);
    createBalloon(answer, initialLanes[0], skyHeight * 0.48);
    createBalloon(pickOption(), initialLanes[1], skyHeight * 0.78);
    createBalloon(pickOption(), initialLanes[2], skyHeight * 1.02);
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
