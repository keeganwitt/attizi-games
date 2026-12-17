# Attizi artwork sources

Use these editable SVGs as the starting point for new artwork and raster exports. The mascot, Rex poses, and game illustrations are color traces of the original raster artwork, with editable paths and transparent backgrounds. [VTracer 1.0.0](https://github.com/visioncortex/vtracer/releases/tag/1.0.0)

| Artwork | SVG source | Use |
| --- | --- | --- |
| Attizi mascot | [attizi.svg](attizi.svg) | Homepage mascot and compositing source for icons and splash screens |
| Rex poses | [Ready](rex-ready.svg), [Chomp](rex-chomp.svg), [Spit](rex-spit.svg) | Feeding games and the Rex game card |
| Game illustrations | [Animals](animals.svg), [Colors](colors.svg), [Counting](counting.svg), [Letters](letters.svg), [Music](music.svg), [Shapes](shapes.svg) | Game card art |
| Balloon Pop | [balloon-pop.svg](balloon-pop.svg) | Standalone vector companion to the CSS balloon art |
| Launcher icons | [Standard](app-icon.svg), [Maskable](app-icon-maskable.svg) | Web and native app icons |
| Launch screen | [splash.svg](splash.svg) | Native splash composition |

## Exporting raster artwork

- Export gameplay illustrations as `.webp` from the full SVG page, keeping their backgrounds transparent. The Rex poses share a 448 × 448 canvas so they stay aligned when the game swaps expressions.
- Use the standard icon at 192 × 192 and 512 × 512 for the web manifest, and at 1024 × 1024 for iOS. Export the maskable icon at 512 × 512 with its background and safe margin. For Android adaptive icons, use the mascot alone as the transparent foreground with the lavender background.
- Use the splash composition for iOS. For Android splash sizes, center the mascot on the same cream background and scale it to fit the shorter side.
- Put web exports in [public/assets/images](../public/assets/images) and sync the native projects after updating shared assets. The interactive balloon shapes, nugget shapes, and effects are defined in [styles.css](../public/styles.css).
