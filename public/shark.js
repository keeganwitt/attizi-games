export const sharkFruits = [
  { id: "apple", label: "Apple", color: "#ef4b4b", promptText: "Feed me the apple!", clip: "shark-apple.mp3" },
  { id: "banana", label: "Banana", color: "#f6c93b", promptText: "Feed me the banana!", clip: "shark-banana.mp3" },
  { id: "strawberry", label: "Strawberry", color: "#f44e63", promptText: "Feed me the strawberry!", clip: "shark-strawberry.mp3" },
  { id: "grapes", label: "Grapes", color: "#9a5ce6", promptText: "Feed me the grapes!", clip: "shark-grapes.mp3" },
  { id: "orange", label: "Orange", color: "#ff9333", promptText: "Feed me the orange!", clip: "shark-orange.mp3" },
  { id: "watermelon", label: "Watermelon", color: "#ff5c77", promptText: "Feed me the watermelon!", clip: "shark-watermelon.mp3" },
];

export const sharkVeggies = [
  { id: "carrot", label: "Carrot", color: "#ff882e", promptText: "Feed me the carrot!", clip: "shark-carrot.mp3" },
  { id: "broccoli", label: "Broccoli", color: "#44ad4f", promptText: "Feed me the broccoli!", clip: "shark-broccoli.mp3" },
  { id: "corn", label: "Corn", color: "#ffd23f", promptText: "Feed me the corn!", clip: "shark-corn.mp3" },
  { id: "peas", label: "Peas", color: "#53b854", promptText: "Feed me the peas!", clip: "shark-peas.mp3" },
  { id: "pepper", label: "Bell Pepper", color: "#f24d47", promptText: "Feed me the bell pepper!", clip: "shark-pepper.mp3" },
  { id: "cucumber", label: "Cucumber", color: "#4cb35b", promptText: "Feed me the cucumber!", clip: "shark-cucumber.mp3" },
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

function produceSvgMarkup(id, className = "shark-produce-svg") {
  return `<svg class="${className}" viewBox="0 0 96 90" aria-hidden="true" focusable="false">${produceArtMap[id] ?? ""}</svg>`;
}

export const sharkArt = `<span class="shark-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#c5efff" stroke="#8cd1ef" stroke-width="2.5"/>
    <path d="M36 16 Q44 6 51 20 Z" fill="#4893d4" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    <path d="M20 56 C18 33 27 18 42 18 C57 18 66 33 64 56 Z" fill="#63b0ec" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M29 56 C30 41 35 34 42 34 C49 34 54 41 55 56 Z" fill="#eaf6ff"/>
    <circle cx="32" cy="33" r="5" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
    <circle cx="33.5" cy="33" r="2.4" fill="#2d2142"/>
    <circle cx="52" cy="33" r="5" fill="#ffffff" stroke="#2d2142" stroke-width="2.6"/>
    <circle cx="50.5" cy="33" r="2.4" fill="#2d2142"/>
    <path d="M30 44 Q42 54 54 44 Z" fill="#6d2742" stroke="#2d2142" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M34 44 L37 48 L40 44 L44 48 L47 44 L50 47" fill="#fffdf8" stroke="#2d2142" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M8 56 Q20 49 32 56 T56 56 T76 56 A38 38 0 0 1 8 56 Z" fill="#4db5e6" stroke="#2d2142" stroke-width="2.4"/>
  </svg>
</span>`;

export const sharkFruitsArt = `<span class="shark-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#fff3dc" stroke="#f0d5a8" stroke-width="2.5"/>
    <g transform="translate(8 14) scale(0.46)">${produceArtMap.banana}</g>
    <g transform="translate(36 10) scale(0.44)">${produceArtMap.strawberry}</g>
    <g transform="translate(18 32) scale(0.48)">${produceArtMap.apple}</g>
  </svg>
</span>`;

export const sharkVeggiesArt = `<span class="shark-card-art" aria-hidden="true">
  <svg viewBox="0 0 84 84" width="82" height="82" focusable="false">
    <circle cx="42" cy="42" r="38" fill="#e6f7df" stroke="#bfe3b6" stroke-width="2.5"/>
    <g transform="translate(36 8) scale(0.44)">${produceArtMap.broccoli}</g>
    <g transform="translate(8 24) scale(0.46)">${produceArtMap.carrot}</g>
    <g transform="translate(34 34) scale(0.44)">${produceArtMap.corn}</g>
  </svg>
</span>`;

function sharkSvgMarkup() {
  return `<svg class="shark-svg" viewBox="0 0 260 210" aria-hidden="true" focusable="false">
    <path class="shark-dorsal" d="M112 42 Q128 8 152 38 Z" fill="#4893d4" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
    <path class="shark-fin-left" d="M54 148 Q20 132 16 156 Q28 176 62 170 Z" fill="#4893d4" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
    <path class="shark-fin-right" d="M206 148 Q240 132 244 156 Q232 176 198 170 Z" fill="#4893d4" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
    <path d="M56 188 C50 104 72 34 130 34 C188 34 210 104 204 188 Z" fill="#63b0ec" stroke="#2d2142" stroke-width="5" stroke-linejoin="round"/>
    <path d="M84 188 C84 128 100 96 130 96 C160 96 176 128 176 188 Z" fill="#eaf6ff"/>
    <ellipse cx="105" cy="54" rx="22" ry="8" fill="#ffffff" opacity="0.28" transform="rotate(-14 105 54)"/>
    <path d="M68 118 Q76 122 72 132 M64 132 Q72 136 69 144" fill="none" stroke="#3b7db8" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M192 118 Q184 122 188 132 M196 132 Q188 136 191 144" fill="none" stroke="#3b7db8" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="83" cy="108" rx="11" ry="6.5" fill="#ffa6bc" opacity="0.72"/>
    <ellipse cx="177" cy="108" rx="11" ry="6.5" fill="#ffa6bc" opacity="0.72"/>

    <g class="shark-face shark-face-ready">
      <circle cx="96" cy="84" r="14" fill="#ffffff" stroke="#2d2142" stroke-width="4.5"/>
      <circle cx="93" cy="85" r="7" fill="#2d2142"/>
      <circle cx="96" cy="81" r="2.8" fill="#ffffff"/>
      <circle cx="164" cy="84" r="14" fill="#ffffff" stroke="#2d2142" stroke-width="4.5"/>
      <circle cx="161" cy="85" r="7" fill="#2d2142"/>
      <circle cx="164" cy="81" r="2.8" fill="#ffffff"/>
      <path d="M84 122 Q130 112 176 122 C178 160 156 174 130 174 C104 174 82 160 84 122 Z" fill="#6d2742" stroke="#2d2142" stroke-width="4.8" stroke-linejoin="round"/>
      <ellipse cx="130" cy="162" rx="26" ry="11" fill="#ff84a0"/>
      <path d="M92 122 L101 134 L110 121 L120 135 L130 120 L140 135 L150 121 L159 134 L168 122" fill="#fffdf8" stroke="#2d2142" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M100 166 L108 156 L116 168 M144 168 L152 156 L160 166" fill="#fffdf8" stroke="#2d2142" stroke-width="3" stroke-linejoin="round"/>
    </g>

    <g class="shark-face shark-face-chomp">
      <path d="M82 88 Q96 72 110 88" fill="none" stroke="#2d2142" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M150 88 Q164 72 178 88" fill="none" stroke="#2d2142" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M88 126 Q130 156 172 126 Q130 138 88 126 Z" fill="#fffdf8" stroke="#2d2142" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M88 126 Q130 158 172 126" fill="none" stroke="#2d2142" stroke-width="4.8" stroke-linecap="round"/>
      <path d="M114 140 Q130 156 146 140" fill="#ff84a0" stroke="#2d2142" stroke-width="3.6" stroke-linejoin="round"/>
    </g>

    <g class="shark-face shark-face-spit">
      <path d="M84 76 L104 86 L84 96" fill="none" stroke="#2d2142" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M176 76 L156 86 L176 96" fill="none" stroke="#2d2142" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 134 Q112 124 130 134 Q148 144 164 132" fill="none" stroke="#2d2142" stroke-width="5" stroke-linecap="round"/>
      <path d="M118 134 C116 154 134 160 140 142 Z" fill="#ff84a0" stroke="#2d2142" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M128 138 L127 148" stroke="#c94b6a" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </svg>`;
}

const yumDuration = 2200;
const yuckDuration = 2600;
const spitDelay = 520;
const burstPalette = ["#ffe159", "#ff7495", "#6be6d2", "#ffffff", "#ffb347"];

let sharedAudioContext;

function getAudioContext() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return null;
  if (!sharedAudioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === "suspended") {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function createNoiseBuffer(ctx, duration) {
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index++) {
    const progress = index / sampleCount;
    channel[index] = (Math.random() * 2 - 1) * Math.pow(1 - progress, 1.3);
  }
  return buffer;
}

function playCrunchSplash() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const crunchTimes = [0, 0.13];
  for (let index = 0; index < crunchTimes.length; index++) {
    const t0 = now + crunchTimes[index];
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.11);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(index === 0 ? 1550 : 2100, t0);
    filter.Q.value = 1.35;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.4, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.1);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(t0);
    noise.stop(t0 + 0.11);

    const bite = ctx.createOscillator();
    const biteGain = ctx.createGain();
    bite.type = "triangle";
    bite.frequency.setValueAtTime(index === 0 ? 210 : 240, t0);
    bite.frequency.exponentialRampToValueAtTime(85, t0 + 0.08);
    biteGain.gain.setValueAtTime(0.001, t0);
    biteGain.gain.linearRampToValueAtTime(0.24, t0 + 0.01);
    biteGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.085);
    bite.connect(biteGain).connect(ctx.destination);
    bite.start(t0);
    bite.stop(t0 + 0.09);
  }

  const splashStart = now + 0.06;
  const splash = ctx.createBufferSource();
  splash.buffer = createNoiseBuffer(ctx, 0.44);
  const splashFilter = ctx.createBiquadFilter();
  splashFilter.type = "bandpass";
  splashFilter.frequency.setValueAtTime(420, splashStart);
  splashFilter.frequency.exponentialRampToValueAtTime(2200, splashStart + 0.09);
  splashFilter.frequency.exponentialRampToValueAtTime(820, splashStart + 0.42);
  splashFilter.Q.value = 1.0;
  const splashGain = ctx.createGain();
  splashGain.gain.setValueAtTime(0.001, splashStart);
  splashGain.gain.linearRampToValueAtTime(0.3, splashStart + 0.03);
  splashGain.gain.exponentialRampToValueAtTime(0.001, splashStart + 0.43);
  splash.connect(splashFilter).connect(splashGain).connect(ctx.destination);
  splash.start(splashStart);
  splash.stop(splashStart + 0.44);

  const drops = [
    { delay: 0.16, from: 640, to: 1480, dur: 0.045 },
    { delay: 0.25, from: 820, to: 1820, dur: 0.042 },
    { delay: 0.33, from: 700, to: 1600, dur: 0.046 },
  ];
  for (const drop of drops) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = now + drop.delay;
    osc.type = "sine";
    osc.frequency.setValueAtTime(drop.from, t0);
    osc.frequency.exponentialRampToValueAtTime(drop.to, t0 + drop.dur);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.075, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + drop.dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + drop.dur + 0.01);
  }
}

function playSpitSplash() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const bloop = ctx.createOscillator();
  const bloopGain = ctx.createGain();
  bloop.type = "sine";
  bloop.frequency.setValueAtTime(360, now);
  bloop.frequency.exponentialRampToValueAtTime(165, now + 0.12);
  bloop.frequency.exponentialRampToValueAtTime(280, now + 0.22);
  bloopGain.gain.setValueAtTime(0.001, now);
  bloopGain.gain.linearRampToValueAtTime(0.2, now + 0.02);
  bloopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  bloop.connect(bloopGain).connect(ctx.destination);
  bloop.start(now);
  bloop.stop(now + 0.25);

  const splash = ctx.createBufferSource();
  splash.buffer = createNoiseBuffer(ctx, 0.26);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(520, now + 0.05);
  filter.frequency.exponentialRampToValueAtTime(1450, now + 0.18);
  filter.Q.value = 1.2;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now + 0.05);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.09);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  splash.connect(filter).connect(gain).connect(ctx.destination);
  splash.start(now + 0.05);
  splash.stop(now + 0.31);

  const bubbles = [
    { start: 0.14, from: 240, to: 520, dur: 0.08 },
    { start: 0.22, from: 310, to: 650, dur: 0.09 },
  ];
  for (const item of bubbles) {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    const t0 = now + item.start;
    osc.type = "sine";
    osc.frequency.setValueAtTime(item.from, t0);
    osc.frequency.exponentialRampToValueAtTime(item.to, t0 + item.dur);
    oscGain.gain.setValueAtTime(0.001, t0);
    oscGain.gain.linearRampToValueAtTime(0.14, t0 + 0.015);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t0 + item.dur);
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + item.dur + 0.01);
  }
}

function spawnBurst(container, kind) {
  container.replaceChildren();
  const count = kind === "chomp" ? 12 : 7;
  for (let index = 0; index < count; index++) {
    const piece = document.createElement("span");
    const spread = kind === "chomp"
      ? (index / count) * Math.PI * 2
      : (-Math.PI * 0.85) + (index / (count - 1)) * (Math.PI * 0.7);
    const distance = kind === "chomp" ? 42 + (index % 3) * 18 : 34 + (index % 2) * 16;
    if (kind === "chomp") {
      piece.className = index % 3 === 0 ? "shark-burst-heart" : index % 2 === 0 ? "shark-burst-star" : "shark-burst-drop";
      piece.style.setProperty("--burst-color", index % 2 === 0 ? burstPalette[index % burstPalette.length] : "#8be6ff");
    } else {
      piece.className = "shark-burst-drop";
      piece.style.setProperty("--burst-color", index % 2 === 0 ? "#ffffff" : "#8be6ff");
    }
    piece.style.setProperty("--burst-x", `${(Math.cos(spread) * distance).toFixed(1)}px`);
    piece.style.setProperty("--burst-y", `${(Math.sin(spread) * distance).toFixed(1)}px`);
    container.append(piece);
  }
}

export function renderSharkRound(board, {
  title, round, total, answer, options, prompt, readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn,
}) {
  const promptText = prompt?.text ?? `Feed me the ${answer.label.toLowerCase()}!`;
  const soundEnabled = () => (typeof isSoundOn === "function" ? isSoundOn() : true);

  board.innerHTML = `
    <div class="shark-heading">
      <h1 id="game-title" tabindex="-1">${title}</h1>
      <div class="progress-stars" aria-label="${round} of ${total} stars">${"★".repeat(round)}${"☆".repeat(total - round)}</div>
    </div>
    <div class="shark-ocean">
      <div class="shark-sky" aria-hidden="true">
        <span class="shark-sun"></span>
        <span class="shark-cloud shark-cloud-1"></span>
        <span class="shark-cloud shark-cloud-2"></span>
      </div>
      <div class="shark-thought">
        <div class="shark-thought-pic" aria-hidden="true">${produceSvgMarkup(answer.id, "shark-thought-svg")}</div>
        <div class="shark-thought-body">
          <h2 class="shark-message" role="status">${promptText}</h2>
          <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear Shark</button>
        </div>
        <span class="shark-thought-dot shark-thought-dot-1" aria-hidden="true"></span>
        <span class="shark-thought-dot shark-thought-dot-2" aria-hidden="true"></span>
      </div>
      <svg class="shark-wave shark-wave-back" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 36 Q100 10 200 36 T400 36 T600 36 T800 36 L800 90 L0 90 Z" fill="#5fc2ec"/>
      </svg>
      <div class="shark-character" data-pose="ready" role="img" aria-label="Hungry Shark waits with his mouth open">
        ${sharkSvgMarkup()}
        <span class="shark-mouth" aria-hidden="true"></span>
        <div class="shark-burst" aria-hidden="true"></div>
      </div>
      <svg class="shark-wave shark-wave-front" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 44 Q100 18 200 44 T400 44 T600 44 T800 44 L800 90 L0 90 Z" fill="#3da5dc"/>
        <path d="M0 44 Q100 18 200 44 T400 44 T600 44 T800 44" fill="none" stroke="#d9f6ff" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <span class="shark-ripple shark-ripple-1" aria-hidden="true"></span>
      <span class="shark-ripple shark-ripple-2" aria-hidden="true"></span>
      <span class="shark-bubble shark-bubble-1" aria-hidden="true"></span>
      <span class="shark-bubble shark-bubble-2" aria-hidden="true"></span>
      <span class="shark-bubble shark-bubble-3" aria-hidden="true"></span>
    </div>
    <p class="shark-raft-label" id="shark-raft-label">Tap a snack or swipe it up</p>
    <div class="shark-raft" role="group" aria-labelledby="shark-raft-label"></div>
    <span class="shark-flying" hidden aria-hidden="true"></span>`;

  const repeat = board.querySelector(".repeat-button");
  const raft = board.querySelector(".shark-raft");
  const shark = board.querySelector(".shark-character");
  const mouth = board.querySelector(".shark-mouth");
  const burst = board.querySelector(".shark-burst");
  const flying = board.querySelector(".shark-flying");
  const message = board.querySelector(".shark-message");
  const stars = board.querySelector(".progress-stars");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();

  let flight;
  let feeding = false;
  let swipeStart;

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

  function cancelSwipeOnPinch(event) {
    if (event.touches.length > 1) swipeStart = undefined;
  }

  window.addEventListener("touchstart", cancelSwipeOnPinch, { passive: true });

  function setFeeding(active) {
    feeding = active;
    repeat.disabled = active;
    for (const choice of raft.children) {
      choice.setAttribute("aria-disabled", String(active));
    }
  }

  function moveSnack(points, duration, delay = 0) {
    flight?.cancel();
    flying.hidden = false;
    flight = flying.animate(points.map(([x, y, angle, size]) => ({
      transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${size})`,
    })), { duration, delay, fill: "both", easing: "ease-in-out" });
  }

  function waitForReaction(voice, duration, done) {
    const deadline = performance.now() + duration + 1000;
    function afterReaction() {
      if (voice && !voice.paused && !voice.ended && performance.now() < deadline) {
        schedule(afterReaction, 75);
        return;
      }
      done();
    }
    schedule(afterReaction, duration);
  }

  function react(correct, button, from, to, width) {
    shark.dataset.pose = correct ? "chomp" : "spit";
    shark.setAttribute("aria-label", correct
      ? "Hungry Shark chomps the yummy snack happily"
      : "Hungry Shark spits the wrong snack back out");
    message.textContent = correct ? "Crunch! Yum!" : "Bleh! Not that one!";

    if (correct) {
      flying.hidden = true;
      if (soundEnabled()) playCrunchSplash();
      if (!reducedMotion) spawnBurst(burst, "chomp");
      const voice = playClip("shark-yum.mp3");
      stars.textContent = "★".repeat(round + 1) + "☆".repeat(total - round - 1);
      stars.setAttribute("aria-label", `${round + 1} of ${total} stars`);
      waitForReaction(voice, yumDuration, advanceRound);
      return;
    }

    if (soundEnabled()) playSpitSplash();
    if (!reducedMotion) {
      spawnBurst(burst, "spit");
      moveSnack([to, [to[0] - width * 0.8, to[1] - width * 0.55, -52, 0.78], from], 540, spitDelay);
    }
    const voice = playClip("shark-yuck.mp3");
    waitForReaction(voice, yuckDuration, () => {
      flying.hidden = true;
      flight?.cancel();
      burst.replaceChildren();
      delete button.dataset.feeding;
      shark.dataset.pose = "ready";
      shark.setAttribute("aria-label", "Hungry Shark waits with his mouth open");
      message.textContent = promptText;
      setFeeding(false);
      readPrompt();
    });
  }

  for (const option of options) {
    const button = document.createElement("button");
    button.className = "shark-choice";
    button.type = "button";
    button.setAttribute("aria-label", `Feed Shark the ${option.label.toLowerCase()}`);
    button.innerHTML = `<span class="shark-produce" aria-hidden="true">${produceSvgMarkup(option.id)}</span>
      <span class="shark-choice-label">${option.label}</span>`;

    function feed() {
      if (feeding) return;
      setFeeding(true);
      button.dataset.feeding = "";
      const piece = button.firstElementChild.getBoundingClientRect();
      const target = mouth.getBoundingClientRect();
      const bounds = board.getBoundingClientRect();
      const from = [piece.left - bounds.left, piece.top - bounds.top, 0, 1];
      const to = [target.left - bounds.left - piece.width / 2, target.top - bounds.top - piece.height / 2, 22, 0.42];
      const correct = option === answer;

      if (reducedMotion) {
        react(correct, button, from, to, piece.width);
        return;
      }

      flying.innerHTML = produceSvgMarkup(option.id);
      flying.style.width = `${piece.width}px`;
      flying.style.height = `${piece.height}px`;
      const arc = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - piece.width * 0.6, -16, 0.82];
      moveSnack([from, arc, to], 380);
      schedule(() => react(correct, button, from, to, piece.width), 370);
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
    raft.append(button);
  }

  board.querySelector("#game-title").focus({ preventScroll: true });

  return () => {
    for (const id of timers) clearTimeout(id);
    timers.clear();
    flight?.cancel();
    window.removeEventListener("touchstart", cancelSwipeOnPinch);
  };
}
