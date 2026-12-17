export const rexFruits = [
  { id: "apple", label: "Apple", voice: "apple", color: "#ef4b4b" },
  { id: "banana", label: "Banana", voice: "banana", color: "#f6c93b" },
  { id: "strawberry", label: "Strawberry", voice: "strawberry", color: "#f44e63" },
  { id: "grapes", label: "Grapes", voice: "grapes", color: "#9a5ce6" },
  { id: "orange", label: "Orange", voice: "orange", color: "#ff9333" },
  { id: "watermelon", label: "Watermelon", voice: "watermelon", color: "#ff5c77" },
];

export const rexVeggies = [
  { id: "carrot", label: "Carrot", voice: "carrot", color: "#ff882e" },
  { id: "broccoli", label: "Broccoli", voice: "broccoli", color: "#44ad4f" },
  { id: "corn", label: "Corn", voice: "corn", color: "#ffd23f" },
  { id: "peas", label: "Peas", voice: "peas", color: "#53b854" },
  { id: "pepper", label: "Bell Pepper", voice: "pepper", color: "#f24d47" },
  { id: "cucumber", label: "Cucumber", voice: "cucumber", color: "#4cb35b" },
];

const produceArtMap = {
  apple: `<path d="M46 21 C47 13 52 9 57 9" fill="none" stroke="#6e4425" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M51 17 C59 10 69 12 68 20 C62 24 55 23 51 17 Z" fill="#5ec258" stroke="#2d2142" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M48 25 C34 19 18 29 19 49 C20 69 34 80 44 77 C47 76 49 76 52 77 C62 80 76 69 77 49 C78 29 62 19 48 25 Z" fill="#ef4b4b" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M31 36 C27 42 27 51 30 57" fill="none" stroke="#ff9c9c" stroke-width="4.5" stroke-linecap="round"/>`,
  banana: `<path d="M20 62 C34 74 62 72 75 51 C82 39 81 26 76 19 C73 16 69 18 68 22 C65 37 52 52 28 53 C21 53 16 58 20 62 Z" fill="#ffd447" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M75 18 L79 13" stroke="#6e4425" stroke-width="5" stroke-linecap="round"/>
    <circle cx="20" cy="59" r="3" fill="#6e4425"/>
    <path d="M35 61 C51 62 65 52 71 38" fill="none" stroke="#fff0a6" stroke-width="4" stroke-linecap="round"/>`,
  strawberry: `<path d="M48 26 C31 25 20 38 25 56 C30 71 42 79 48 79 C54 79 66 71 71 56 C76 38 65 25 48 26 Z" fill="#f44e63" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 28 C36 20 43 22 48 16 C53 22 60 20 66 28 C58 31 53 28 48 33 C43 28 38 31 30 28 Z" fill="#54be52" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M48 16 L48 10" stroke="#3c8e3c" stroke-width="4" stroke-linecap="round"/>
    <g fill="#ffe47a">
      <ellipse cx="37" cy="43" rx="2.4" ry="3.5" transform="rotate(-12 37 43)"/>
      <ellipse cx="48" cy="46" rx="2.4" ry="3.5"/>
      <ellipse cx="59" cy="43" rx="2.4" ry="3.5" transform="rotate(12 59 43)"/>
      <ellipse cx="40" cy="58" rx="2.4" ry="3.5" transform="rotate(-8 40 58)"/>
      <ellipse cx="55" cy="58" rx="2.4" ry="3.5" transform="rotate(8 55 58)"/>
      <ellipse cx="48" cy="69" rx="2.3" ry="3.3"/>
    </g>`,
  grapes: `<path d="M48 22 C48 14 53 10 59 10" fill="none" stroke="#6e4425" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M48 18 C40 11 30 14 31 22 C37 25 44 23 48 18 Z" fill="#5ec258" stroke="#2d2142" stroke-width="3.3" stroke-linejoin="round"/>
    <g fill="#9a5ce6" stroke="#2d2142" stroke-width="3.6">
      <circle cx="34" cy="36" r="10.5"/>
      <circle cx="48" cy="35" r="10.5"/>
      <circle cx="62" cy="36" r="10.5"/>
      <circle cx="40" cy="51" r="10.5"/>
      <circle cx="56" cy="51" r="10.5"/>
      <circle cx="48" cy="66" r="10.5"/>
    </g>
    <g fill="#d5b6ff">
      <circle cx="31" cy="33" r="2.7"/>
      <circle cx="45" cy="32" r="2.7"/>
      <circle cx="59" cy="33" r="2.7"/>
      <circle cx="37" cy="48" r="2.7"/>
      <circle cx="53" cy="48" r="2.7"/>
      <circle cx="45" cy="63" r="2.7"/>
    </g>`,
  orange: `<path d="M48 22 L48 14" stroke="#6e4425" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M49 18 C57 11 67 13 66 21 C60 25 53 23 49 18 Z" fill="#54be52" stroke="#2d2142" stroke-width="3.3" stroke-linejoin="round"/>
    <circle cx="48" cy="51" r="27" fill="#ff9333" stroke="#2d2142" stroke-width="4"/>
    <path d="M32 39 C29 45 29 53 33 59" fill="none" stroke="#ffc885" stroke-width="4.5" stroke-linecap="round"/>
    <g fill="#d96b14">
      <circle cx="59" cy="44" r="2"/>
      <circle cx="64" cy="53" r="2"/>
      <circle cx="57" cy="62" r="2"/>
    </g>`,
  watermelon: `<path d="M16 56 A38 38 0 0 0 80 56 L48 16 Z" fill="#45b357" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M22 53 A32 32 0 0 0 74 53 L48 20 Z" fill="#e8f7d8"/>
    <path d="M25 50 A28 28 0 0 0 71 50 L48 20 Z" fill="#ff5c77" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#2d2142">
      <ellipse cx="48" cy="39" rx="2.4" ry="4"/>
      <ellipse cx="38" cy="49" rx="2.3" ry="3.8" transform="rotate(18 38 49)"/>
      <ellipse cx="58" cy="49" rx="2.3" ry="3.8" transform="rotate(-18 58 49)"/>
      <ellipse cx="48" cy="56" rx="2.3" ry="3.8"/>
    </g>`,
  carrot: `<path d="M56 28 C58 16 66 11 71 14 C72 20 66 25 60 30" fill="#4db853" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M52 26 C48 14 55 8 61 11 C63 17 58 22 55 27" fill="#5ec963" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M61 32 C72 26 79 30 77 36 C71 39 65 36 60 35" fill="#4db853" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M51 25 C61 24 68 32 64 43 L34 75 C28 80 20 75 23 68 L41 33 C44 27 47 25 51 25 Z" fill="#ff882e" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M43 38 L52 44 M36 51 L45 56 M30 62 L37 66" stroke="#c95a12" stroke-width="3.4" stroke-linecap="round"/>`,
  broccoli: `<path d="M41 50 L39 76 C39 79 57 79 57 76 L55 50 Z" fill="#8ad87e" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 52 L35 45 M52 52 L61 45" stroke="#2d2142" stroke-width="4" stroke-linecap="round"/>
    <path d="M26 48 C18 44 19 31 28 29 C28 19 40 14 48 20 C56 14 68 19 68 29 C77 31 78 44 70 48 C68 55 58 56 53 52 C49 55 47 55 43 52 C38 56 28 55 26 48 Z" fill="#44ad4f" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="38" cy="31" r="6" fill="#68cf6c"/>
    <circle cx="55" cy="29" r="5.5" fill="#68cf6c"/>
    <circle cx="62" cy="40" r="4.5" fill="#68cf6c"/>`,
  corn: `<ellipse cx="48" cy="43" rx="16" ry="27" fill="#ffd23f" stroke="#2d2142" stroke-width="4"/>
    <path d="M36 30 H60 M33 41 H63 M34 52 H62 M42 19 V65 M54 19 V65" stroke="#d99a16" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M25 41 C22 58 31 74 48 77 C41 64 36 52 25 41 Z" fill="#58bd56" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M71 41 C74 58 65 74 48 77 C55 64 60 52 71 41 Z" fill="#58bd56" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>`,
  peas: `<path d="M18 52 C26 76 62 78 78 45 C81 39 78 33 74 36 C61 55 37 56 24 46 C20 43 16 46 18 52 Z" fill="#45a649" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="35" cy="51" r="9.5" fill="#8be36b" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="52" cy="54" r="9.5" fill="#8be36b" stroke="#2d2142" stroke-width="3.6"/>
    <circle cx="67" cy="46" r="9" fill="#8be36b" stroke="#2d2142" stroke-width="3.6"/>
    <g fill="#d6ffbe">
      <circle cx="32" cy="48" r="2.6"/>
      <circle cx="49" cy="51" r="2.6"/>
      <circle cx="64" cy="43" r="2.4"/>
    </g>`,
  pepper: `<path d="M48 25 C48 16 53 11 59 12" fill="none" stroke="#45a649" stroke-width="5" stroke-linecap="round"/>
    <path d="M39 27 C44 21 52 21 57 27" fill="#54be52" stroke="#2d2142" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M35 28 C22 28 19 45 23 62 C26 73 35 77 41 74 C45 77 51 77 55 74 C61 77 70 73 73 62 C77 45 74 28 61 28 C55 28 52 31 48 31 C44 31 41 28 35 28 Z" fill="#f24d47" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M38 34 C37 48 38 61 41 72 M58 34 C59 48 58 61 55 72" fill="none" stroke="#c42c27" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M29 41 C27 48 28 55 31 60" fill="none" stroke="#ff9c97" stroke-width="4" stroke-linecap="round"/>`,
  cucumber: `<path d="M25 65 C18 58 22 46 34 34 L50 20 C59 12 71 15 74 25 C77 33 73 41 64 49 L47 64 C38 72 30 71 25 65 Z" fill="#4cb35b" stroke="#2d2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M36 42 L56 25 M43 52 L63 35" stroke="#85e08c" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="31" cy="60" r="10.5" fill="#d9f5c8" stroke="#2d2142" stroke-width="3.6"/>
    <g fill="#73b85e">
      <circle cx="28" cy="58" r="1.7"/>
      <circle cx="34" cy="58" r="1.7"/>
      <circle cx="31" cy="64" r="1.7"/>
    </g>`,
};

function produceSvgMarkup(id, className = "rex-produce-svg") {
  return `<svg class="${className}" viewBox="0 0 96 90" aria-hidden="true" focusable="false">${produceArtMap[id] ?? ""}</svg>`;
}

export const rexFruitsArt = `<span class="rex-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#fff3dc" stroke="#f0d5a8" stroke-width="2.5"/>
    <g transform="translate(8 14) scale(0.46)">${produceArtMap.banana}</g>
    <g transform="translate(36 10) scale(0.44)">${produceArtMap.strawberry}</g>
    <g transform="translate(18 32) scale(0.48)">${produceArtMap.apple}</g>
  </svg>
</span>`;

export const rexVeggiesArt = `<span class="rex-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#e6f7df" stroke="#bfe3b6" stroke-width="2.5"/>
    <g transform="translate(36 8) scale(0.44)">${produceArtMap.broccoli}</g>
    <g transform="translate(8 24) scale(0.46)">${produceArtMap.carrot}</g>
    <g transform="translate(34 34) scale(0.44)">${produceArtMap.corn}</g>
  </svg>
</span>`;

export const rexFoodArt = `<span class="rex-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#eaf5d8" stroke="#c8e1aa" stroke-width="2.5"/>
    <g transform="translate(35 9) scale(0.44)">${produceArtMap.broccoli}</g>
    <g transform="translate(8 14) scale(0.44)">${produceArtMap.apple}</g>
    <g transform="translate(12 36) scale(0.44)">${produceArtMap.carrot}</g>
    <g transform="translate(37 34) scale(0.44)">${produceArtMap.banana}</g>
  </svg>
</span>`;

const yumDuration = 2400;
const yuckDuration = 3000;
const spitDelay = 1000;

export function renderRexRound(board, {
  title, round, total, answer, options, readPrompt, playVoice, updatePromptControl, advanceRound,
}) {
  const isProduce = Boolean(answer.id && produceArtMap[answer.id]);
  const promptVisual = isProduce
    ? `<span class="rex-prompt-produce" aria-hidden="true">${produceSvgMarkup(answer.id)}</span>`
    : (answer.letter ? "" : `<span class="rex-swatch" style="--nugget-color:${answer.color}" aria-hidden="true"></span>`);
  const request = `${promptVisual}<strong>${answer.label}, please!</strong>`;
  const trayHint = isProduce ? "Tap a snack or swipe it up" : "Tap a nugget or swipe it up";
  const foodNoun = isProduce ? "snack" : "nugget";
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
        <img class="rex-ready" src="./assets/images/rex-ready.webp" alt="" width="448" height="448">
        <img class="rex-chomp" src="./assets/images/rex-chomp.webp" alt="" width="448" height="448">
        <img class="rex-spit" src="./assets/images/rex-spit.webp" alt="" width="448" height="448">
        <span class="rex-mouth" aria-hidden="true"></span>
      </div>
    </div>
    <p class="rex-tray-label" id="rex-tray-label">${trayHint}</p>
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
    rex.setAttribute("aria-label", correct ? `Rex chomps the ${foodNoun}` : `Rex spits the ${foodNoun} back out`);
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
    const optionIsProduce = Boolean(option.id && produceArtMap[option.id]);
    const button = document.createElement("button");
    button.className = "rex-choice";
    button.type = "button";
    const nuggetLabel = optionIsProduce
      ? option.label.toLowerCase()
      : (option.letter ? `letter ${option.letter}` : `${option.label.toLowerCase()} nugget`);
    button.setAttribute("aria-label", `Feed Rex the ${nuggetLabel}`);
    button.style.setProperty("--nugget-color", option.color);
    const nuggetClass = optionIsProduce
      ? "nugget nugget-produce"
      : `nugget${option.letter ? " nugget-letter" : ""}`;
    const nuggetContent = optionIsProduce ? produceSvgMarkup(option.id) : (option.letter ?? "");
    button.innerHTML = `<span class="${nuggetClass}" aria-hidden="true">${nuggetContent}</span>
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
      flying.classList.toggle("nugget-produce", optionIsProduce);
      if (optionIsProduce) {
        flying.innerHTML = produceSvgMarkup(option.id);
      } else {
        flying.textContent = option.letter ?? "";
      }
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
