const balloon = `<span class="balloon-shape" aria-hidden="true">
  <span class="balloon-body"></span><span class="balloon-string"></span>
</span>`;

export const balloonArt = `<span class="balloon-card-art" aria-hidden="true">${balloon.repeat(3)}</span>`;

const confettiColors = ["#ee565d", "#ffc539", "#3fafe5", "#8b57d5", "#61be74", "#f88abe"];

function updateStars(stars, earned, total) {
  stars.textContent = "★".repeat(earned) + "☆".repeat(total - earned);
  stars.setAttribute("aria-label", `${earned} of ${total} stars`);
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
  board.innerHTML = `
    <div class="balloon-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" role="img"></div>
    </div>
    <div class="balloon-prompt">
      <h2 id="balloon-prompt"><span class="balloon-swatch" style="--balloon-color:${answer.color}" aria-hidden="true"></span>${prompt.text}</h2>
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
    </div>
    <div class="balloon-sky">
      <div class="balloon-choices" role="group" aria-labelledby="balloon-prompt"></div>
    </div>
    <p class="balloon-feedback" role="status"></p>`;

  const stars = board.querySelector(".progress-stars");
  const repeat = board.querySelector(".repeat-button");
  const choices = board.querySelector(".balloon-choices");
  const feedback = board.querySelector(".balloon-feedback");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let reacting = false;
  let timer;

  updateStars(stars, round, total);
  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);

  for (const option of options) {
    const slot = document.createElement("div");
    slot.className = "balloon-slot";
    slot.innerHTML = `<button class="balloon-choice" type="button" aria-label="${option.label} balloon">${balloon}</button>
      <div class="balloon-confetti" aria-hidden="true"></div>`;
    const button = slot.firstElementChild;
    button.style.setProperty("--balloon-color", option.color);
    button.addEventListener("click", () => {
      if (reacting || button.disabled) return;
      const correct = option === answer;
      const hadFocus = document.activeElement === button;
      reacting = true;
      button.disabled = true;
      repeat.disabled = true;
      slot.dataset.result = correct ? "pop" : "poot";
      feedback.textContent = correct ? "Pop!" : "Poot! Try another balloon.";
      playClip(correct ? "balloon-pop" : "balloon-poot");

      if (correct) {
        for (const choice of choices.querySelectorAll("button")) choice.disabled = true;
        burst(slot.lastElementChild);
        updateStars(stars, round + 1, total);
        timer = setTimeout(advanceRound, reducedMotion ? 850 : 1250);
        return;
      }

      timer = setTimeout(() => {
        button.hidden = true;
        reacting = false;
        repeat.disabled = false;
        if (hadFocus && document.activeElement === document.body) {
          choices.querySelector("button:not(:disabled)").focus({ preventScroll: true });
        }
      }, reducedMotion ? 300 : 850);
    });
    choices.append(slot);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });
  return () => clearTimeout(timer);
}
