# Attizi

Attizi is a static web app for toddler learning games.

- **Feed the T. rex**. Rex asks for a color, then children tap or swipe a nugget from his tray.
- **T. rex ABCs**. Feed Rex the letter he asks for, from A to Z. His voice clips are bundled for offline play.
- **Balloon Pop**. Match the color shown to pop a balloon in a burst of confetti. A wrong balloon makes a “Poot!” sound and deflates as it falls. Both sound effects are bundled for offline play.

The web version uses plain HTML, CSS, and JavaScript and runs directly from `public/`.

[Play Attizi](https://keeganwitt.github.io/attizi-games/)

## Play locally

Run `node serve.mjs` with Node.js installed and open [Attizi](http://127.0.0.1:4173/). Run `node serve.mjs /attizi-games/` to preview under a GitHub Pages project subpath.

If port 4173 is already in use, pass another port as the second argument, for example `node serve.mjs / 4174`.

## Publish on GitHub Pages

Push this project to a GitHub repository with a `main` branch. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source. Run **Deploy Attizi to GitHub Pages** from the **Actions** tab or push to `main` after Pages is configured. The workflow publishes only `public/` and gives each deployment its own offline cache.

The web manifest and service worker use relative paths so the app works under a GitHub Pages project URL.

## Build the native apps

Run `npm ci` with Node.js 24 or later to install the Capacitor dependencies. Both native projects use the application ID `io.github.keeganwitt.attizi`.

**Android** requires Android Studio 2026.1.4 or later and Android SDK Platform 37. The app supports Android 8 and later.

```sh
npm run sync:android
npx cap open android
```

Run the app on an emulator or device from Android Studio. To assemble a debug APK from PowerShell with the Android SDK configured, run `.\android\gradlew.bat -p android :app:assembleDebug`. The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

**iOS and iPadOS** require macOS with Xcode 27 or later. The project uses Swift Package Manager and targets iOS 16 and later.

```sh
npm run sync:ios
npx cap open ios
```

Run the App scheme in Xcode. For a physical device or App Store archive, select your Apple development team in **Signing & Capabilities**.

Run the platform’s sync command after editing shared web files. It packages the current `public/` files and license notices for offline use.

## Art and fonts

See [the editable SVG artwork and export guide](artwork/README.md) for the mascot, game illustrations, and app icons, and [the audio sources and voice guide](audio/README.md) for voice models, prosody transforms, and `.mp3` export settings.

Attizi’s mascot and game illustrations were generated with the built-in image generation tool. The app uses the final flat cartoon variants exported as `.webp`. Rex’s nine color requests, 26 letter requests, two reactions, finish line, and Balloon Pop sound effects are stored as `.wav` masters in `audio/` and shipped as mono `.mp3` clips in `public/assets/`.

<details>
<summary>Image prompts</summary>

**Mascot**

Make an ORIGINAL purple toddler game mascot on transparent background. Emulate only the uploaded cartoon monster image's FLAT 2D sticker illustration style: confident dark colored thick outline, broad pastel solid fills, small second solid-color shadow shapes and a few simple highlights. Extremely flat illustrated look. Do not copy its character anatomy. Our mascot Attizi is small rounded lavender fuzzy blob with a few big jagged tufts cut into the outline (upturned hair and soft fur edges on cheeks), two very short blunt banana yellow horns, stubby feet, wide expressive eyes, smiling mouth with one tiny tooth, blush, pale lilac belly. It waves one little three-fingered paw high to the viewer on the left, its other arm sticks gently out to the right. The eyes are simple white round shapes with dark plum pupils. Deep plum outline. Chunky hand-drawn look, like a well-made picture book sticker. Full body centered with minimal padding. Character only, no extras, no stars, no text, no floor, no 3D, no fur texture, no gradients, no airbrush, no shadows outside silhouette.

**Game illustrations**

2D flat cartoon sticker sprite sheet on solid pure white. Wide 3:2 canvas divided into a perfectly centered 3 column by 2 row invisible grid. One colorful large icon centered in each cell, leaving margins around each asset. All six share bold deep-plum hand-drawn outlines, rounded silhouettes, broad matte pastel fills with a small secondary solid color shade, flat screen print children's sticker quality. No texture, no soft shadows, no gradient, no 3D. Top left: overlapping red, yellow, and blue paint droplets. Top center: lilac circle, golden rounded triangle and mint rounded square. Top right: three golden stars, one large central star with two smaller flanking stars. Bottom left: a cute orange fox face with pointed ears and cream muzzle. Bottom center: two rounded colorful simple alphabet blocks, pink A and purple B. Bottom right: a happy purple eighth note with two little coral and golden music accents. No grid lines, no words, no cast shadows. Pure white margins on each cell. All icons are distinct and must fit fully inside their own cell.

**Rex’s three expressions**

A three-pose sprite strip for a toddler game, on genuine transparent background. Wide canvas with THREE exactly equally spaced, fully separated cells side by side, all three with the SAME full-body T. rex character facing viewer-left in a cute wide three-quarter profile. The silhouette is a green dinosaur with big chunky rounded rectangular snout, short chubby arms, stout planted feet, yellow cream belly, three muted darker green face freckles, large friendly white eyes, and an upturned tail to the right. Sweet funny tiny white teeth interpreted as rounded shapes. Style is a flat 2D picture-book cartoon sticker with a strong deep forest-green outline and large pastel solid green fills with a few cel-shaded areas. No realism and no 3D. Keep the character on the same grid in each pose, identical solid color and proportions, all three ground lines align, nearly identical silhouette and angle. Draw FULL BODY, no overlap or other objects, different face expressions only. First cell left: hungry delighted smile with the mouth WIDE open at middle of left side of character ready to catch a snack, visible oral cavity, head upright not tilted. Second cell middle: same T. rex, mouth gently snapped shut, blissfully squinted eyes, chubby cheeks, happy chomp. Third cell right: same T. rex, opens its mouth to spit toward the left, face scrunched with funny wrinkled brows, mouth open and tongue visible, eyebrows and eyelids express mild distaste. No crumbs, no food, no speech bubbles, no floating accents, no text, no ground shadows. Bold vector-like flat color illustration, transparent around each sprite. Make the dinosaur distinct from Barney or other recognizable characters.

</details>

Fredoka and Nunito are bundled under the SIL Open Font License. [Fredoka license](public/assets/fredoka-OFL.txt) · [Nunito license](public/assets/nunito-OFL.txt)

## License

Attizi’s source code is available under the [MIT License](LICENSE).
