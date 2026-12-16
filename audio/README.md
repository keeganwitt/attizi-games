# Attizi audio sources & voice guide

This directory holds uncompressed `.wav` masters for recorded and synthesized audio. Shipped clips live in [public/assets](../public/assets) as mono `.mp3` files (64–96 kbps) and must be listed in [public/sw.js](../public/sw.js) for offline play.

## Voice catalog

All TTS clips below were generated with [`msedge-tts`](https://www.npmjs.com/package/msedge-tts) using `OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3` (24 kHz, 96 kbps, mono MP3).

| Game / Character | Clip prefix | Engine / Source | Voice model | Prosody / Transform |
| --- | --- | --- | --- | --- |
| **Attizi** (shared try-again, Barnyard, Zoo, Tickle Attizi, At Home) | `attizi-try-again.mp3`, `barnyard-*.mp3`, `zoo-*.mp3`, `bodyparts-*.mp3`, `athome-*.mp3` | `msedge-tts` | `en-US-AnaNeural` | `pitch: "+4%"`, `rate: "+2%"` |
| **Feed the T. rex** | `rex-*.mp3` | Gemini TTS (`.wav` masters in `audio/`) | `Fenrir` | `ffmpeg -ac 1 -b:a 96k` |
| **Balloon Pop** (prompts & finish) | `balloon-*.mp3` (excluding `pop`/`poot`) | `msedge-tts` | `en-GB-SoniaNeural` | Default (`pitch: "0%"`, `rate: "0%"`) |
| **Catch Fireflies** | `fireflies-*.mp3` | `msedge-tts` | `en-US-ChristopherNeural` | Default |
| **Swimming Fish** | `fish-*.mp3` | `msedge-tts` | `en-NZ-MollyNeural` | Default |
| **Sorting Baskets** | `baskets-*.mp3` | `msedge-tts` | `en-CA-LiamNeural` | Default |
| **Monster Band / Xylophone** | `xylophone-*.mp3` | `msedge-tts` | `en-GB-HollieNeural` | Default |
| **Stack Buildings** | `buildings-*.mp3` | `msedge-tts` | `en-IE-ConnorNeural` | Default |
| **Load the Train** | `train-*.mp3` | `msedge-tts` | `en-ZA-LeahNeural` | Default |
| **Fix the Bridge** | `bridge-*.mp3` | `msedge-tts` | `en-AU-WilliamMultilingualNeural` | Default |
| **Dress Up** | `dressup-*.mp3` | `msedge-tts` | `en-AU-NatashaNeural` | Default |
| **Hungry Shark** | `shark-*.mp3` | `msedge-tts` | `en-US-GuyNeural` | `pitch: "-6%"`, `rate: "+0%"` |
| **Dino Cars** | `dinocars-*.mp3` | `msedge-tts` | `en-US-AriaNeural` | Default |

### Barnyard animal sound clips

Generated with `msedge-tts` (`en-US-AnaNeural`, `AUDIO_24KHZ_96KBITRATE_MONO_MP3`) using per-animal prosody:

| File | Text | Pitch | Rate |
| --- | --- | --- | --- |
| `barnyard-sound-cow.mp3` | `Moooo!` | `-18%` | `-18%` |
| `barnyard-sound-duck.mp3` | `Quack, quack, quack!` | `+18%` | `+14%` |
| `barnyard-sound-dog.mp3` | `Woof, woof!` | `-12%` | `+6%` |
| `barnyard-sound-cat.mp3` | `Meee-ow!` | `+20%` | `-10%` |
| `barnyard-sound-pig.mp3` | `Oink, oink!` | `-4%` | `+8%` |
| `barnyard-sound-sheep.mp3` | `Baaaa!` | `+12%` | `-14%` |

### Zoo animal sound clips

Generated with `msedge-tts` (`en-US-AnaNeural`, `AUDIO_24KHZ_96KBITRATE_MONO_MP3`) using per-animal prosody:

| File | Text | Pitch | Rate |
| --- | --- | --- | --- |
| `zoo-sound-lion.mp3` | `Roooar!` | `-22%` | `-18%` |
| `zoo-sound-elephant.mp3` | `Tooooot! Toot!` | `+16%` | `-10%` |
| `zoo-sound-monkey.mp3` | `Ooh, ooh, ah, ah!` | `+22%` | `+16%` |
| `zoo-sound-frog.mp3` | `Ribbit, ribbit!` | `-8%` | `+8%` |
| `zoo-sound-snake.mp3` | `Hissssss!` | `+6%` | `-22%` |
| `zoo-sound-owl.mp3` | `Hoo, hooo!` | `-14%` | `-16%` |

## Sound effects catalog

### Bundled SFX (`.wav` masters in `audio/`, mono 96 kbps `.mp3` in `public/assets/`)

| Game | Trigger | Files | Synthesis / Source |
| --- | --- | --- | --- |
| **Balloon Pop** | Pop correct balloon | `audio/balloon-pop.wav` → `balloon-pop.mp3` | Synthesized latex pop (240 ms): supersonic noise snap + bandpass crack (`1800 Hz`) + downward air-cavity thump (`380 → 75 Hz`) + low-passed air puff |
| **Balloon Pop** | Tap wrong balloon | `audio/balloon-poot.wav` → `balloon-poot.mp3` | Cartoon balloon deflation "poot" WAV master, encoded with `ffmpeg -ac 1 -b:a 96k` |

### Runtime Web Audio API SFX

| Game | Trigger | Function & File | Synthesis recipe |
| --- | --- | --- | --- |
| **Swimming Fish** | Tap correct fish | `playSplashChime` in `public/fish.js` | Layered water splash (420–560 ms): bandpass surface-break surge (`340 → 2400 → 850 Hz`) + low-pass water slosh (`680 → 240 Hz`) + high-pass spray (`2100 Hz`) + 3–4 short sine droplet chirps |
| **Swimming Fish** | Tap wrong fish | `playBloopSound` in `public/fish.js` | Double upward sine bubble bloop (`220 → 520 Hz`, `300 → 680 Hz`) |
| **Sorting Baskets** | Drop in right basket | `playChime` in `public/baskets.js` | Dry woven wicker basket rustle: two layered grainy bandpass noise swishes (`2100 Hz`, `3400 Hz`) + soft triangle settle thump (`140 → 64 Hz`) |
| **Sorting Baskets** | Drop in wrong basket | `playBoing` in `public/baskets.js` | Cartoon pitch-bent spring boing |
| **Stack Buildings** | Stack correct floor | `playStackSound` in `public/buildings.js` | Chunky wood block clunk/thud: low triangle thud (`135 → 52 Hz`) + hollow dual-partial sine wood knock (`290 Hz`, `475 Hz`, shifted slightly per floor) + 28 ms bandpass impact click (`1500 Hz`) |
| **Stack Buildings** | Finish 3-floor tower | `playTowerFanfare` in `public/buildings.js` | Short ascending celebratory fanfare when the roof pops on |
| **Stack Buildings** | Pick wrong floor | `playBoingSound` in `public/buildings.js` | Soft cartoon boing |
| **Load the Train** | Load matching crate | `playCrateLoad` in `public/train.js` | Metal crate thunk: heavy low thump (`118 → 42 Hz`) + damped bandpass-filtered inharmonic metallic partials (`342`, `587`, `912`, `1360 Hz`) + 32 ms high-pass hit + latch settle clack (`740 Hz`) |
| **Load the Train** | Load all 3 cars | `playTrainWhistle` in `public/train.js` | Dual-blast steam train whistle |
| **Load the Train** | Pick wrong crate | `playBoing` in `public/train.js` | Soft cartoon boing |
| **Catch Fireflies** | Catch a firefly | `playSparkleChime` in `public/fireflies.js` | Soft fingertip-on-glass jar tap: brief pad thud (`220 → 115 Hz`) + tightly damped hollow jar partials (`660`, `1090`, `1640 Hz`, slight pitch rise per catch) + 16 ms low-passed skin contact brush |
| **Monster Band** | Tap rainbow bar / finish | `playTone`, `playCelebrationChord` in `public/xylophone.js` | Warm marimba/xylophone synthesis (C4–A4) + celebratory chord |
| **Fix the Bridge** | Snap right piece / cross | `playWoodClunk`, `playVictoryFanfare` in `public/bridge.js` | Wooden plank clunk (triangle thump + bandpass square knocks) + cartoon slide-up whistle & 4-note major triad fanfare |
| **Fix the Bridge** | Slapstick wrong gags (4) | `playSeesawCatapult`, `playHangtimeSplash`, `playSpringRicochet`, `playWindmillSkid` in `public/bridge.js` | Seesaw sproing + slide whistle + hay poof; falling slide whistle + river splash + bubble bloops; 3× LFO spring boings; 8-tap bongo-feet patter + whoosh + double bird chirp |
| **Dress Up** | Put on right clothing | `playDressPop` in `public/dressup.js` | Soft cloth swish (80 ms bandpass noise `1400 → 2600 Hz`) + upward triangle pop (`420 → 680 Hz`) |
| **Dress Up** | Finish 4-piece outfit | `playOutfitFanfare` in `public/dressup.js` | Short 4-note ascending triangle fanfare (C5–C6) |
| **Dress Up** | Pick wrong clothing | `playBoing` in `public/dressup.js` | Soft cartoon pitch-bent sine boing |
| **Tickle Attizi** | Tickle right body part | `playTickleChime` in `public/bodyparts.js` | 4-note ascending triangle sparkle arpeggio (D5–F#5–A5–D6) with slight upward pitch bend |
| **Tickle Attizi** | Tickle wrong body part | `playBoing` in `public/bodyparts.js` | Soft cartoon pitch-bent sine boing (`250 → 145 → 260 → 160 Hz`) |
| **Dino Cars** | Dino hops into car | `playHopPop` in `public/dinocars.js` | Upward triangle hop pop (`280 → 640 Hz`) + soft seat thump |
| **Dino Cars** | Car speeds off | `playCarZoom` in `public/dinocars.js` | Bandpass-filtered dual-sawtooth engine rev (`95 → 270 Hz`), cheerful horn toot, and high-pass wind whoosh |
| **Dino Cars** | Wrong dino bounces back | `playCarHonk` in `public/dinocars.js` | Playful cartoon double horn (`440 Hz` + `554 Hz` bandpass-filtered sawtooth, two short blasts) |
| **At Home** | Tap right object (bubbles / splash / crunch / chime) | `playBubblesSfx`, `playSplashSfx`, `playCrunchSfx`, `playCozyChime` in `public/athome.js` | Rising 3-pop sine bubbles (`360–980 Hz`); bandpass water splash + droplet chirp; playful 2-note triangle nibble pop; warm 3-note triangle sparkle chime (C5–G5) |
| **At Home** | Finish routine / need round | `playRoutineFanfare` in `public/athome.js` | 4-note ascending triangle celebration fanfare (C5–C6) |
| **At Home** | Tap wrong object | `playBoing` in `public/athome.js` | Soft cartoon pitch-bent sine boing (`240 → 140 → 250 → 155 Hz`) |
| **Hungry Shark** | Feed right fruit/veggie | `playCrunchSplash` in `public/shark.js` | Dual crisp crunch bursts (bandpass noise `1550 Hz` & `2100 Hz` + triangle bite thumps `210–240 → 85 Hz`) layered with bandpass water splash (`420 → 2200 → 820 Hz`) and 3 sine droplet chirps |
| **Hungry Shark** | Feed wrong fruit/veggie | `playSpitSplash` in `public/shark.js` | Goofy pitch-bent sine spit bloop (`360 → 165 → 280 Hz`) + short bandpass splash (`520 → 1450 Hz`) + double upward bubble bloops (`240 → 520 Hz`, `310 → 650 Hz`) |

## Generating new clips

### From `msedge-tts`

```js
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const tts = new MsEdgeTTS();
await tts.setMetadata("en-US-AnaNeural", OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
const { audioFilePath } = await tts.toFile("./tmp-out", "Yay! That's right!", {
  pitch: "+4%",
  rate: "+2%",
});
```

### From a `.wav` master

```sh
ffmpeg -y -i audio/example.wav -ac 1 -b:a 96k public/assets/example.mp3
```

After adding or replacing clips in `public/assets/`, add any new paths to [public/sw.js](../public/sw.js), bump the service worker cache version, and sync Capacitor native bundles when building mobile apps.
