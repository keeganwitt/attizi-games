import { renderRexRound } from "./rex.js";
import { balloonArt, renderBalloonRound } from "./balloons.js";

const colors = [
  ["Red", "#ed4b42"], ["Blue", "#4c91ec"], ["Yellow", "#f4bd3f"],
  ["Green", "#57b954"], ["Purple", "#9c67d7"], ["Orange", "#f78b32"],
  ["Pink", "#ef8cbb"], ["Black", "#25232a"], ["White", "#ffffff"],
].map(([label, color]) => ({ label, color }));

const shapes = [
  ["Circle", "#a169d8"], ["Square", "#50b786"], ["Triangle", "#f4b83f"], ["Diamond", "#f66775"],
].map(([label, color]) => ({ label, color, kind: label.toLowerCase() }));

const numbers = Array.from({ length: 5 }, (_, index) => ({
  label: String(index + 1),
  picture: String(index + 1),
}));

const animals = [
  ["Cow", "🐮", "moo"], ["Duck", "🦆", "quack"], ["Dog", "🐶", "woof"],
  ["Cat", "🐱", "meow"], ["Pig", "🐷", "oink"], ["Sheep", "🐑", "baa"],
].map(([label, picture, sound]) => ({ label, picture, sound }));

const letters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (label) => ({ label, letter: label, color: "#f5bc64" }));
const balloonLetterColors = ["#ed4b42", "#4c91ec", "#f4bd3f", "#57b954", "#9c67d7", "#f78b32", "#ef8cbb"];
const balloonLetters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (label, index) => ({
  label,
  letter: label,
  color: balloonLetterColors[index % balloonLetterColors.length],
}));

const music = [
  { label: "Up", picture: "↗", notes: [262, 330, 392] },
  { label: "Down", picture: "↘", notes: [392, 330, 262] },
  { label: "Same", picture: "→", notes: [330, 330, 330] },
];

const games = [
  { id: "rex", title: "Feed the T. rex", topic: "Colors & Letters", tint: "#eaf5d8", edge: "#d2e5ba",
    listed: true, image: "rex-ready", submenuPrompt: "What should Rex eat?", submenu: ["colors", "letters"] },
  { id: "colors", title: "Feed the T. rex", topic: "Colors", tint: "#eaf5d8", edge: "#d2e5ba", options: colors,
    image: "colors", parent: "rex", rex: true, prompt: (item) => ({ voice: item.label.toLowerCase() }) },
  { id: "letters", title: "T. rex ABCs", topic: "Letters", tint: "#f1e8fc", edge: "#e5d5f6", options: letters,
    image: "letters", parent: "rex", rex: true, prompt: (item) => ({ voice: item.label.toLowerCase() }) },
  { id: "balloons", title: "Balloon Pop", topic: "Colors & Letters", tint: "#eaf7ff", edge: "#c8e4f4",
    listed: true, art: balloonArt, submenuPrompt: "What should we pop?", submenu: ["balloons-colors", "balloons-letters"] },
  { id: "balloons-colors", title: "Balloon Pop", topic: "Colors", tint: "#eaf7ff", edge: "#c8e4f4", options: colors,
    image: "colors", parent: "balloons", renderRound: renderBalloonRound, finishClip: "balloon-all-done.mp3",
    prompt: (item) => ({
      text: `Pop the ${item.label.toLowerCase()} balloons!`,
      clip: `balloon-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "balloons-letters", title: "Balloon ABCs", topic: "Letters", tint: "#f1e8fc", edge: "#e5d5f6", options: balloonLetters,
    image: "letters", parent: "balloons", renderRound: renderBalloonRound, finishClip: "balloon-all-done.mp3",
    prompt: (item) => ({
      text: `Pop the letter ${item.label} balloons!`,
      clip: `balloon-letter-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "shapes", title: "Shape Match", topic: "Shapes", tint: "#e7f5e8", edge: "#d0e9d6", options: shapes,
    prompt: (item) => ({ text: `Where’s the ${item.label.toLowerCase()}?` }) },
  { id: "counting", title: "Count Stars", topic: "Numbers", tint: "#fff1cc", edge: "#f1e1ae", options: numbers,
    prompt: (item) => ({ text: "How many stars?", picture: "★ ".repeat(Number(item.label)).trim(), description: `${item.label} stars` }) },
  { id: "animals", title: "Animal Friends", topic: "Animals", tint: "#e8f3ff", edge: "#d1e4f7", options: animals,
    prompt: (item) => ({ text: `Who says “${item.sound}”?` }) },
  { id: "music", title: "Music Play", topic: "Sounds", tint: "#fde9ef", edge: "#f1d5e1", options: music,
    prompt: (item) => ({
      text: "Which way do the notes go?",
      picture: { Up: "▂ ▄ ▆", Down: "▆ ▄ ▂", Same: "▄ ▄ ▄" }[item.label],
      description: `Notes go ${item.label.toLowerCase()}`,
    }) },
];

const home = document.querySelector("#home");
const brand = document.querySelector(".brand");
const backButton = document.querySelector("#back-button");
const playArea = document.querySelector("#play-area");
const board = document.querySelector("#board");
const soundToggle = document.querySelector("#sound-toggle");
const installButton = document.querySelector("#install-button");
const installDialog = document.querySelector("#install-dialog");
const dialog = document.querySelector("#grownups-dialog");
const nativeApp = window.Capacitor?.isNativePlatform?.() === true;
const gameAudio = new Audio();
gameAudio.crossOrigin = "anonymous";
const roundCount = 3;
let soundOn = true;
let game;
let answers;
let round;
let promptClip;
let audioContext;
let activeNotes = [];
let installPrompt;
let installed = nativeApp || navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
let lastGameLink;
let disposeRound;
let pendingUpdate = false;
let backHash = "games";

try {
  soundOn = localStorage.getItem("attizi-sound") !== "off";
} catch {}

function paintSoundToggle() {
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  document.querySelector("#sound-label").textContent = soundOn ? "Sound on" : "Sound off";
  const repeat = board.querySelector(".repeat-button");
  if (repeat) updatePromptControl(repeat);
}

function updatePromptControl(button) {
  const soundAvailable = promptClip.voice || promptClip.clip || (promptClip.notes ? "AudioContext" in window : "speechSynthesis" in window);
  button.hidden = !soundOn || !soundAvailable;
}

function stopSound() {
  gameAudio.pause();
  window.speechSynthesis?.cancel();
  for (const note of activeNotes) note.stop();
  activeNotes = [];
}

function playClip(clip) {
  if (!soundOn) return;
  stopSound();
  gameAudio.src = `./assets/${clip.includes(".") ? clip : `${clip}.wav`}`;
  gameAudio.play().catch(() => {});
  return gameAudio;
}

function playRexVoice(clip) {
  return playClip(`rex-${clip}`);
}

function say(text) {
  if (!soundOn || !("speechSynthesis" in window)) return;
  stopSound();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en";
  speech.rate = 0.85;
  window.speechSynthesis.speak(speech);
}

function playNotes(notes) {
  if (!soundOn || !("AudioContext" in window)) return;
  stopSound();
  audioContext ??= new AudioContext();
  audioContext.resume().catch(() => {});
  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + index * 0.23;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.03);
    gain.gain.linearRampToValueAtTime(0, start + 0.2);
    oscillator.connect(gain).connect(audioContext.destination);
    activeNotes.push(oscillator);
    oscillator.addEventListener("ended", () => {
      activeNotes = activeNotes.filter((note) => note !== oscillator);
      oscillator.disconnect();
      gain.disconnect();
    }, { once: true });
    oscillator.start(start);
    oscillator.stop(start + 0.21);
  });
}

function readPrompt() {
  if (promptClip.voice) {
    playRexVoice(promptClip.voice);
  } else if (promptClip.clip) {
    playClip(promptClip.clip);
  } else if (promptClip.notes) {
    playNotes(promptClip.notes);
  } else {
    say(promptClip.text);
  }
}

soundToggle.addEventListener("click", () => {
  soundOn = !soundOn;
  if (!soundOn) stopSound();
  try {
    localStorage.setItem("attizi-sound", soundOn ? "on" : "off");
  } catch {}
  paintSoundToggle();
});
paintSoundToggle();

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function setPalette(element, { tint, edge }) {
  element.style.setProperty("--tint", tint);
  element.style.setProperty("--edge", edge);
}

for (const entry of games.filter((item) => item.listed)) {
  const link = document.createElement("a");
  link.className = "game-card";
  link.href = `#play-${entry.id}`;
  setPalette(link, entry);
  link.innerHTML = `
    ${entry.art ?? `<img src="./assets/${entry.image ?? entry.id}.png" width="82" height="82" alt="">`}
    <span><strong>${entry.title}</strong><small>${entry.topic}</small></span>
    <span class="card-arrow" aria-hidden="true">›</span>`;
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastGameLink = link;
    history.pushState(null, "", link.href);
    route(true);
  });
  document.querySelector("#game-grid").append(link);
}

function leaveRound() {
  disposeRound?.();
  disposeRound = undefined;
}

function advanceRound() {
  round++;
  if (round === roundCount) {
    leaveRound();
    showFinish();
    return;
  }
  showRound();
  readPrompt();
}

function showRound() {
  leaveRound();
  const answer = answers[round];
  const prompt = game.prompt(answer);
  promptClip = { ...prompt, notes: answer.notes };
  const options = shuffled([answer, ...shuffled(game.options.filter((option) => option !== answer)).slice(0, 2)]);
  if (game.rex) {
    disposeRound = renderRexRound(board, {
      title: game.title, round, total: roundCount, answer, options, readPrompt,
      playVoice: playRexVoice, updatePromptControl, advanceRound,
    });
    return;
  }
  if (game.renderRound) {
    disposeRound = game.renderRound(board, {
      title: game.title, round, total: roundCount, answer, options, prompt,
      readPrompt, playClip, updatePromptControl, advanceRound,
    });
    return;
  }
  board.innerHTML = `
    <div class="progress-stars" aria-label="${round} of ${roundCount} stars">${"★".repeat(round)}${"☆".repeat(roundCount - round)}</div>
    <h1 id="game-title" tabindex="-1">${game.title}</h1>
    <h2>${prompt.text}</h2>
    <div class="prompt-image" ${prompt.description ? `role="img" aria-label="${prompt.description}"` : ""}>${prompt.picture ?? ""}</div>
    <div class="choices"></div>
    <p class="feedback" role="status"></p>
    <div class="round-actions">
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      <button class="primary next-button" type="button" hidden>${round + 1 === roundCount ? "Finish" : "Next"} <span aria-hidden="true">→</span></button>
    </div>`;

  const choices = board.querySelector(".choices");
  const feedback = board.querySelector(".feedback");
  const next = board.querySelector(".next-button");
  const repeat = board.querySelector(".repeat-button");

  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);
  next.addEventListener("click", advanceRound);

  for (const option of options) {
    const button = document.createElement("button");
    const shape = option.kind ? ` data-kind="${option.kind}" style="--choice-color:${option.color}"` : "";
    const showLabel = option.picture !== option.label;
    button.type = "button";
    button.className = "choice";
    button.setAttribute("aria-label", option.label);
    button.innerHTML = `<span class="choice-picture"${shape} aria-hidden="true">${option.picture ?? ""}</span>
      ${showLabel ? `<span class="choice-label">${option.label}</span>` : ""}`;
    button.addEventListener("click", () => {
      if (option !== answer) {
        choices.querySelector('[data-result="wrong"]')?.removeAttribute("data-result");
        button.dataset.result = "wrong";
        feedback.textContent = "Try another one!";
        say(feedback.textContent);
        return;
      }
      button.dataset.result = "correct";
      for (const choice of choices.children) choice.disabled = true;
      const stars = board.querySelector(".progress-stars");
      stars.textContent = "★".repeat(round + 1) + "☆".repeat(roundCount - round - 1);
      stars.setAttribute("aria-label", `${round + 1} of ${roundCount} stars`);
      feedback.textContent = `You found it! ${option.label}.`;
      say(feedback.textContent);
      next.hidden = false;
      next.focus();
    });
    choices.append(button);
  }
  board.querySelector("#game-title").focus();
}

function showFinish() {
  const parent = game.parent ? games.find(({ id }) => id === game.parent) : undefined;
  board.innerHTML = `
    <div class="progress-stars" aria-label="3 of 3 stars">★★★</div>
    <img class="finish-mascot" src="./assets/${game.rex ? "rex-chomp" : "attizi"}.png" alt="">
    <h1 id="game-title" tabindex="-1">${game.rex ? "Rex is full!" : "Great job!"}</h1>
    <p class="finish-copy">${game.rex ? "Thanks for feeding Rex!" : "You found all three stars!"}</p>
    <div class="round-actions">
      <button class="primary replay-button" type="button">Play again</button>
      ${parent ? `<a class="pill" href="#play-${parent.id}">${parent.topic}</a>` : ""}
      <a class="pill" href="#games">${parent ? "All games" : "Pick another game"}</a>
    </div>`;
  board.querySelector(".replay-button").addEventListener("click", () => {
    startGame(game);
    readPrompt();
  });
  board.querySelector("#game-title").focus({ preventScroll: true });
  if (game.rex) {
    playRexVoice("all-done");
  } else if (game.finishClip) {
    playClip(game.finishClip);
  } else {
    say("Great job! You found all three stars!");
  }
}

function showSubmenu(entry) {
  leaveRound();
  setPalette(board, entry);
  const mascot = entry.art
    ? `<div class="submenu-mascot submenu-art" aria-hidden="true">${entry.art}</div>`
    : `<img class="submenu-mascot" src="./assets/${entry.image}.png" alt="">`;
  board.innerHTML = `
    <div class="submenu">
      ${mascot}
      <h1 id="game-title" tabindex="-1">${entry.title}</h1>
      <p class="submenu-copy">${entry.submenuPrompt}</p>
      <div class="submenu-choices"></div>
    </div>`;
  const list = board.querySelector(".submenu-choices");
  for (const childId of entry.submenu) {
    const child = games.find(({ id }) => id === childId);
    const link = document.createElement("a");
    link.className = "game-card submenu-card";
    link.href = `#play-${child.id}`;
    setPalette(link, child);
    link.innerHTML = `
      <img src="./assets/${child.image ?? child.id}.png" width="82" height="82" alt="">
      <span><strong>${child.topic}</strong><small>${child.title}</small></span>
      <span class="card-arrow" aria-hidden="true">›</span>`;
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState(null, "", link.href);
      route(true);
    });
    list.append(link);
  }
  board.querySelector("#game-title").focus({ preventScroll: true });
}

function startGame(entry) {
  game = entry;
  answers = shuffled(entry.options).slice(0, roundCount);
  round = 0;
  setPalette(board, entry);
  showRound();
}

function updateInstallButton() {
  installButton.hidden = home.hidden || installed;
}

function route(playOnEntry = false) {
  const entry = games.find(({ id }) => location.hash === `#play-${id}`);
  const parent = entry?.parent ? games.find(({ id }) => id === entry.parent) : undefined;
  const returning = !playArea.hidden && !entry;
  stopSound();
  playArea.hidden = !entry;
  backButton.hidden = !entry;
  backHash = parent ? `play-${parent.id}` : "games";
  backButton.innerHTML = `<span aria-hidden="true">←</span> ${parent ? parent.title : "All games"}`;
  brand.hidden = Boolean(entry);
  home.hidden = Boolean(entry);
  updateInstallButton();
  if (entry?.submenu) {
    showSubmenu(entry);
    window.scrollTo(0, 0);
    return;
  }
  if (entry) {
    startGame(entry);
    window.scrollTo(0, 0);
    if (playOnEntry || navigator.userActivation?.hasBeenActive) readPrompt();
    return;
  }
  if (returning) {
    leaveRound();
    if (pendingUpdate) {
      location.reload();
      return;
    }
    (lastGameLink ?? document.querySelector(".game-card")).focus();
  }
}

backButton.addEventListener("click", () => { location.hash = backHash; });
window.addEventListener("hashchange", () => route());
route();

window.addEventListener("gesturestart", (event) => {
  if (!playArea.hidden) event.preventDefault();
}, { passive: false });

document.querySelector("#grownups").addEventListener("click", () => dialog.showModal());
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  updateInstallButton();
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    installDialog.showModal();
    return;
  }
  const pendingPrompt = installPrompt;
  installPrompt = undefined;
  updateInstallButton();
  await pendingPrompt.prompt();
});
window.addEventListener("appinstalled", () => {
  installed = true;
  updateInstallButton();
});

if (!nativeApp && "serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    if (!playArea.hidden) {
      pendingUpdate = true;
      return;
    }
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch((error) => {
    console.error("Attizi could not set up offline play.", error);
  });
}
