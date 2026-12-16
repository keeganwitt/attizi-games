const scope = new URL(self.registration.scope);
const cachePrefix = `attizi:${scope.pathname}:`;
const appCache = `${cachePrefix}v38`;
const files = [
  "./", "./index.html", "./styles.css", "./app.js", "./rex.js", "./balloons.js",
  "./barnyard.js", "./barnyard.css",
  "./zoo.js", "./zoo.css",
  "./fireflies.js", "./fireflies.css",
  "./fish.js", "./fish.css",
  "./baskets.js", "./baskets.css",
  "./xylophone.js", "./xylophone.css",
  "./buildings.js", "./buildings.css",
  "./train.js", "./train.css",
  "./dressup.js", "./dressup.css",
  "./bridge.js", "./bridge.css",
  "./bodyparts.js", "./bodyparts.css",
  "./athome.js", "./athome.css",
  "./shark.js", "./shark.css",
  "./dinocars.js", "./dinocars.css",
  "./manifest.webmanifest",
  "./assets/attizi.webp", "./assets/attizi-try-again.mp3", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/maskable-512.png",
  "./assets/rex-ready.webp", "./assets/rex-chomp.webp", "./assets/rex-spit.webp",
  "./assets/rex-red.mp3", "./assets/rex-blue.mp3", "./assets/rex-yellow.mp3", "./assets/rex-green.mp3",
  "./assets/rex-purple.mp3", "./assets/rex-orange.mp3", "./assets/rex-pink.mp3", "./assets/rex-black.mp3",
  "./assets/rex-white.mp3", "./assets/rex-yum.mp3", "./assets/rex-yuck.mp3",
  "./assets/rex-all-done.mp3",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/rex-${letter}.mp3`),
  "./assets/balloon-pop.mp3", "./assets/balloon-poot.mp3",
  "./assets/balloon-red.mp3", "./assets/balloon-blue.mp3", "./assets/balloon-yellow.mp3",
  "./assets/balloon-green.mp3", "./assets/balloon-purple.mp3", "./assets/balloon-orange.mp3",
  "./assets/balloon-pink.mp3", "./assets/balloon-black.mp3", "./assets/balloon-white.mp3",
  "./assets/balloon-all-done.mp3",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/balloon-letter-${letter}.mp3`),
  "./assets/barnyard-cow.mp3", "./assets/barnyard-duck.mp3", "./assets/barnyard-dog.mp3",
  "./assets/barnyard-cat.mp3", "./assets/barnyard-pig.mp3", "./assets/barnyard-sheep.mp3",
  "./assets/barnyard-sound-cow.mp3", "./assets/barnyard-sound-duck.mp3", "./assets/barnyard-sound-dog.mp3",
  "./assets/barnyard-sound-cat.mp3", "./assets/barnyard-sound-pig.mp3", "./assets/barnyard-sound-sheep.mp3",
  "./assets/barnyard-yay.mp3", "./assets/barnyard-all-done.mp3",
  "./assets/zoo-lion.mp3", "./assets/zoo-elephant.mp3", "./assets/zoo-monkey.mp3",
  "./assets/zoo-frog.mp3", "./assets/zoo-snake.mp3", "./assets/zoo-owl.mp3",
  "./assets/zoo-sound-lion.mp3", "./assets/zoo-sound-elephant.mp3", "./assets/zoo-sound-monkey.mp3",
  "./assets/zoo-sound-frog.mp3", "./assets/zoo-sound-snake.mp3", "./assets/zoo-sound-owl.mp3",
  "./assets/zoo-yay.mp3", "./assets/zoo-all-done.mp3",
  ...Array.from({ length: 10 }, (_, i) => `./assets/fireflies-catch-${i + 1}.mp3`),
  ...Array.from({ length: 10 }, (_, i) => `./assets/fireflies-count-${i + 1}.mp3`),
  "./assets/fireflies-all-done.mp3",
  "./assets/fish-red.mp3", "./assets/fish-blue.mp3", "./assets/fish-yellow.mp3", "./assets/fish-green.mp3",
  "./assets/fish-purple.mp3", "./assets/fish-orange.mp3", "./assets/fish-pink.mp3",
  ...Array.from({ length: 9 }, (_, i) => `./assets/fish-${i + 1}.mp3`),
  "./assets/fish-all-done.mp3",
  "./assets/baskets-red.mp3", "./assets/baskets-blue.mp3", "./assets/baskets-yellow.mp3",
  "./assets/baskets-green.mp3", "./assets/baskets-purple.mp3",
  "./assets/baskets-big.mp3", "./assets/baskets-small.mp3",
  "./assets/baskets-yay.mp3", "./assets/baskets-all-done.mp3",
  "./assets/xylophone-free.mp3", "./assets/xylophone-copy.mp3",
  "./assets/xylophone-yay.mp3", "./assets/xylophone-all-done.mp3",
  "./assets/buildings-red.mp3", "./assets/buildings-blue.mp3", "./assets/buildings-yellow.mp3",
  "./assets/buildings-green.mp3", "./assets/buildings-purple.mp3", "./assets/buildings-orange.mp3",
  "./assets/buildings-biggest.mp3", "./assets/buildings-yay.mp3",
  "./assets/buildings-all-done.mp3",
  "./assets/train-colors.mp3", "./assets/train-shapes.mp3", "./assets/train-numbers.mp3",
  "./assets/train-yay.mp3", "./assets/train-all-done.mp3",
  "./assets/dressup-shirt.mp3", "./assets/dressup-pants.mp3", "./assets/dressup-shorts.mp3",
  "./assets/dressup-dress.mp3", "./assets/dressup-coat.mp3", "./assets/dressup-socks.mp3",
  "./assets/dressup-shoes.mp3", "./assets/dressup-boots.mp3", "./assets/dressup-hat.mp3",
  "./assets/dressup-yay.mp3", "./assets/dressup-all-done.mp3",
  "./assets/bridge-red.mp3", "./assets/bridge-blue.mp3", "./assets/bridge-yellow.mp3",
  "./assets/bridge-green.mp3", "./assets/bridge-purple.mp3", "./assets/bridge-orange.mp3",
  "./assets/bridge-circle.mp3", "./assets/bridge-square.mp3", "./assets/bridge-triangle.mp3",
  "./assets/bridge-star.mp3", "./assets/bridge-diamond.mp3", "./assets/bridge-all-done.mp3",
  ...["head", "eyes", "ears", "nose", "mouth", "hands", "tummy", "feet"].flatMap((part) => [
    `./assets/bodyparts-ask-${part}.mp3`,
    `./assets/bodyparts-right-${part}.mp3`,
    `./assets/bodyparts-wrong-${part}.mp3`,
  ]),
  "./assets/bodyparts-all-done.mp3",
  "./assets/athome-step-soap.mp3", "./assets/athome-step-water.mp3", "./assets/athome-step-towel.mp3",
  "./assets/athome-step-bowl.mp3", "./assets/athome-step-spoon.mp3", "./assets/athome-step-cup.mp3",
  "./assets/athome-step-toothbrush.mp3", "./assets/athome-step-book.mp3", "./assets/athome-step-blanket.mp3",
  "./assets/athome-need-cup.mp3", "./assets/athome-need-bed.mp3", "./assets/athome-need-soap.mp3",
  "./assets/athome-need-spoon.mp3", "./assets/athome-need-toothbrush.mp3", "./assets/athome-need-book.mp3",
  "./assets/athome-yay.mp3", "./assets/athome-routines-done.mp3", "./assets/athome-need-done.mp3",
  "./assets/shark-apple.mp3", "./assets/shark-banana.mp3", "./assets/shark-strawberry.mp3",
  "./assets/shark-grapes.mp3", "./assets/shark-orange.mp3", "./assets/shark-watermelon.mp3",
  "./assets/shark-carrot.mp3", "./assets/shark-broccoli.mp3", "./assets/shark-corn.mp3",
  "./assets/shark-peas.mp3", "./assets/shark-pepper.mp3", "./assets/shark-cucumber.mp3",
  "./assets/shark-yum.mp3", "./assets/shark-yuck.mp3", "./assets/shark-all-done.mp3",
  "./assets/dinocars-prompt.mp3", "./assets/dinocars-all-done.mp3",
  "./assets/colors.webp", "./assets/shapes.webp", "./assets/counting.webp",
  "./assets/animals.webp", "./assets/letters.webp", "./assets/music.webp",
  "./assets/fredoka.woff2", "./assets/nunito.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(appCache)
      .then((cache) => cache.addAll(files.map((file) => new Request(file, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((name) => name.startsWith(cachePrefix) && name !== appCache)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function serveCachedAudio(response, header) {
  const range = header?.match(/^bytes=(\d*)-(\d*)$/i);
  if (!range || (!range[1] && !range[2])) return response;

  const media = await response.blob();
  const [, first, last] = range;
  const start = first ? Number(first) : Math.max(0, media.size - Number(last));
  const end = first && last ? Math.min(Number(last), media.size - 1) : media.size - 1;
  if (start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${media.size}` } });
  }

  return new Response(media.slice(start, end + 1, media.type), {
    status: 206,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${media.size}`,
    },
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(appCache);
    if (request.mode === "navigate") {
      return await cache.match("./index.html") ?? fetch(request);
    }
    const cached = await cache.match(request);
    if (!cached) return fetch(request);
    if (/\.(wav|mp3)$/i.test(url.pathname)) return serveCachedAudio(cached, request.headers.get("range"));
    return cached;
  })());
});
