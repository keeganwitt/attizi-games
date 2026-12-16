# Attizi

Attizi is a touch-first learning game collection for toddlers. Treat the iPad touchscreen as the primary play surface.

## Game design

- Keep the game menu, play screen, and finish controls visible in one viewport. Fit the layout to short screens and respect device safe areas.
- Prevent page scrolling and accidental pinch or double-tap zoom during play. Keep the grown-ups and install help readable with standard browser accessibility controls.
- Use large, spaced touch targets and simple gestures. Feeding Rex supports both tapping and swiping a nugget upward. Keep accessible names and keyboard focus for alternative input.
- Keep feedback gentle and give voice clips time to finish. After a wrong nugget, Rex repeats the same request so the child can try again.

## Web and native builds

- Edit the shared app in `public/`. GitHub Pages serves it directly, and Capacitor packages those same files into the Android and iOS apps.
- Bundle game assets locally. Add new files to the service worker’s precache list and update its cache version. Verify a web game can be reopened and played offline after the first online load.
- Run `npm run sync:android` or `npm run sync:ios` to refresh the native bundles after editing shared files. Keep generated bundles and build outputs out of version control.
- Verify gameplay with touch input at iPad portrait and landscape sizes and on a small phone. Check the menu, the tray or choices, and the finish screen. For native changes, build and test Android when available and use Xcode on macOS for iOS.

## Artwork

- Keep editable SVG masters in [artwork](artwork/README.md). Use them as the source for new raster exports and place web exports in `public/assets/`.
