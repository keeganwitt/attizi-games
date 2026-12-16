const yumDuration = 2400;
const yuckDuration = 3000;
const spitDelay = 1000;

export function renderRexRound(board, {
  title, round, total, answer, options, readPrompt, playVoice, updatePromptControl, advanceRound,
}) {
  const swatch = answer.letter ? "" :
    `<span class="rex-swatch" style="--nugget-color:${answer.color}" aria-hidden="true"></span>`;
  const request = `${swatch}<strong>${answer.label}, please!</strong>`;
  board.innerHTML = `
    <div class="rex-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" aria-label="${round} of ${total} stars">${"★".repeat(round)}${"☆".repeat(total - round)}</div>
    </div>
    <div class="rex-landscape">
      <div class="rex-bubble">
        <h2 class="rex-message" role="status">${request}</h2>
        <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear Rex</button>
      </div>
      <div class="rex-character" data-pose="ready" role="img" aria-label="Rex waits with his mouth open">
        <img class="rex-ready" src="./assets/rex-ready.webp" alt="" width="448" height="448">
        <img class="rex-chomp" src="./assets/rex-chomp.webp" alt="" width="448" height="448">
        <img class="rex-spit" src="./assets/rex-spit.webp" alt="" width="448" height="448">
        <span class="rex-mouth" aria-hidden="true"></span>
      </div>
    </div>
    <p class="rex-tray-label" id="rex-tray-label">Tap a nugget or swipe it up</p>
    <div class="rex-tray" role="group" aria-labelledby="rex-tray-label"></div>
    <span class="nugget rex-flying" hidden aria-hidden="true"></span>`;

  const repeat = board.querySelector(".repeat-button");
  const tray = board.querySelector(".rex-tray");
  const rex = board.querySelector(".rex-character");
  const mouth = board.querySelector(".rex-mouth");
  const flying = board.querySelector(".rex-flying");
  const message = board.querySelector(".rex-message");
  const stars = board.querySelector(".progress-stars");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flight;
  let timer;
  let feeding = false;
  let swipeStart;

  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  function cancelSwipeOnPinch(event) {
    if (event.touches.length > 1) swipeStart = undefined;
  }

  window.addEventListener("touchstart", cancelSwipeOnPinch, { passive: true });

  function setFeeding(active) {
    feeding = active;
    repeat.disabled = active;
    for (const choice of tray.children) {
      choice.setAttribute("aria-disabled", String(active));
    }
  }

  function moveNugget(points, duration, delay = 0) {
    flight?.cancel();
    flying.hidden = false;
    flight = flying.animate(points.map(([x, y, angle, size]) => ({
      transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${size})`,
    })), { duration, delay, fill: "both", easing: "ease-in-out" });
  }

  function react(correct, button, from, to, width) {
    rex.dataset.pose = correct ? "chomp" : "spit";
    rex.setAttribute("aria-label", correct ? "Rex chomps the nugget" : "Rex spits the nugget back out");
    message.textContent = correct ? "Mmm, yum!" : "Yuck!";
    const voice = playVoice(correct ? "yum" : "yuck");

    if (correct) {
      flying.hidden = true;
      stars.textContent = "★".repeat(round + 1) + "☆".repeat(total - round - 1);
      stars.setAttribute("aria-label", `${round + 1} of ${total} stars`);
      waitForReaction(voice, yumDuration, advanceRound);
      return;
    }

    if (!reducedMotion) {
      moveNugget([to, [to[0] - width, to[1] - width / 2, -46, 0.7], from], 580, spitDelay);
    }
    waitForReaction(voice, yuckDuration, () => {
      flying.hidden = true;
      flight?.cancel();
      delete button.dataset.feeding;
      rex.dataset.pose = "ready";
      rex.setAttribute("aria-label", "Rex waits with his mouth open");
      message.innerHTML = request;
      setFeeding(false);
      readPrompt();
    });
  }

  function waitForReaction(voice, duration, done) {
    const deadline = performance.now() + duration + 1000;
    function afterReaction() {
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        timer = setTimeout(afterReaction, 75);
        return;
      }
      done();
    }
    timer = setTimeout(afterReaction, duration);
  }

  for (const option of options) {
    const button = document.createElement("button");
    button.className = "rex-choice";
    button.type = "button";
    const nuggetLabel = option.letter ? `letter ${option.letter}` : `${option.label.toLowerCase()} nugget`;
    button.setAttribute("aria-label", `Feed Rex the ${nuggetLabel}`);
    button.style.setProperty("--nugget-color", option.color);
    button.innerHTML = `<span class="nugget${option.letter ? " nugget-letter" : ""}" aria-hidden="true">${option.letter ?? ""}</span>
      ${option.letter ? "" : `<span>${option.label}</span>`}`;
    function feed() {
      if (feeding) return;
      setFeeding(true);
      button.dataset.feeding = "";
      const piece = button.firstElementChild.getBoundingClientRect();
      const target = mouth.getBoundingClientRect();
      const bounds = board.getBoundingClientRect();
      const from = [piece.left - bounds.left, piece.top - bounds.top, 0, 1];
      const to = [target.left - bounds.left - piece.width / 2, target.top - bounds.top - piece.height / 2, 25, 0.36];
      const correct = option === answer;

      if (reducedMotion) {
        react(correct, button, from, to, piece.width);
        return;
      }

      flying.style.setProperty("--nugget-color", option.color);
      flying.classList.toggle("nugget-letter", Boolean(option.letter));
      flying.textContent = option.letter ?? "";
      flying.style.width = `${piece.width}px`;
      flying.style.height = `${piece.height}px`;
      const arc = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - piece.width / 2, -18, 0.77];
      moveNugget([from, arc, to], 410);
      timer = setTimeout(() => react(correct, button, from, to, piece.width), 400);
    }

    button.addEventListener("click", feed);
    button.addEventListener("pointerdown", (event) => {
      if (feeding || !event.isPrimary || event.pointerType === "mouse") return;
      swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });
    button.addEventListener("pointerup", (event) => {
      if (swipeStart?.id !== event.pointerId) return;
      const rise = swipeStart.y - event.clientY;
      const sideways = Math.abs(swipeStart.x - event.clientX);
      swipeStart = undefined;
      if (rise >= 24 && rise >= sideways * 0.45) feed();
    });
    button.addEventListener("pointercancel", (event) => {
      if (swipeStart?.id === event.pointerId) swipeStart = undefined;
    });
    tray.append(button);
  }
  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    clearTimeout(timer);
    flight?.cancel();
    window.removeEventListener("touchstart", cancelSwipeOnPinch);
  };
}
