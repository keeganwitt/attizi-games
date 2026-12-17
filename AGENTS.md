# Attizi

Attizi is a touch-first learning game collection for toddlers. Treat the iPad touchscreen as the primary play surface.

## Game design

- Keep the game menu, play screen, and finish controls visible in one viewport. Fit the layout to short screens and respect device safe areas.
- Prevent page scrolling and accidental pinch or double-tap zoom during play. Keep the grown-ups and install help readable with standard browser accessibility controls.
- Use large, spaced touch targets and simple gestures. Feeding Rex supports both tapping and swiping a nugget upward. Keep accessible names and keyboard focus for alternative input.
- Lead with bundled voice prompts since players are pre-readers, and always pair them with clear visual cues (swatches, pictures, shapes, or glowing highlights) plus short text so every game still works with sound off.
- Keep feedback gentle and give voice clips time to finish. For wrong choices, have Attizi peek into the corner with gentle voice encouragement (`showAttiziTryAgain` / `attizi-try-again.mp3`)—except where a game has its own signature gag like Rex spitting out a nugget or a balloon deflating—and repeat the request so the child can try again.
- Finish screen audio and copy should celebrate the specific game’s theme (e.g., “You popped all the balloons!”, “Rex’s tummy is full!”) rather than referencing stars.

## Web and native builds

- Edit the shared app in `public/`. GitHub Pages serves it directly, and Capacitor packages those same files into the Android and iOS apps.
- Bundle game assets locally. Add new files to the service worker’s precache list and update its cache version. Verify a web game can be reopened and played offline after the first online load.
- Run `npm run sync:android` or `npm run sync:ios` to refresh the native bundles after editing shared files. Keep generated bundles and build outputs out of version control.
- Verify gameplay with touch input at iPad portrait and landscape sizes and on a small phone. Check the menu, the tray or choices, and the finish screen. For native changes, build and test Android when available and use Xcode on macOS for iOS.

## Assets

- Keep editable SVG masters in [artwork](artwork/README.md). Export gameplay illustrations as `.webp` (preserving transparency) into `public/assets/images/`, and keep web/native launcher icons (`icon-192.png`, `icon-512.png`, `maskable-512.png`) as `.png` in `public/assets/images/` for manifest and iOS compatibility.
- Ship mono `.mp3` clips (64–96 kbps) in `public/assets/audio/<game>/` (and `public/assets/audio/shared/` for shared clips) and record the voice model, prosody transforms, and encoding in [AUDIO.md](AUDIO.md) whenever adding or changing game audio.
- Ship bundled web fonts in `public/assets/fonts/` as `.woff2` alongside their license files.
