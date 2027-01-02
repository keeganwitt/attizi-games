const scope = new URL(self.registration.scope);
const cachePrefix = `attizi:${scope.pathname}:`;
const appCache = `${cachePrefix}v72`;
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
  "./asl.js", "./asl.css",
  "./dinocars.js", "./dinocars.css",
  "./slime.js", "./slime.css",
  "./manifest.webmanifest",
  "./assets/images/attizi.webp", "./assets/images/icon-192.png", "./assets/images/icon-512.png", "./assets/images/maskable-512.png",
  "./assets/images/rex-ready.webp", "./assets/images/rex-chomp.webp", "./assets/images/rex-spit.webp",
  "./assets/images/colors.webp", "./assets/images/shapes.webp", "./assets/images/counting.webp",
  "./assets/images/animals.webp", "./assets/images/letters.webp", "./assets/images/music.webp",
  "./assets/fonts/fredoka.woff2", "./assets/fonts/nunito.woff2",
  "./assets/audio/shared/attizi-try-again.mp3",
  "./assets/audio/rex/rex-red.mp3", "./assets/audio/rex/rex-blue.mp3", "./assets/audio/rex/rex-yellow.mp3", "./assets/audio/rex/rex-green.mp3",
  "./assets/audio/rex/rex-purple.mp3", "./assets/audio/rex/rex-orange.mp3", "./assets/audio/rex/rex-pink.mp3", "./assets/audio/rex/rex-black.mp3",
  "./assets/audio/rex/rex-white.mp3", "./assets/audio/rex/rex-yum.mp3", "./assets/audio/rex/rex-yuck.mp3",
  "./assets/audio/rex/rex-all-done.mp3",
  "./assets/audio/rex/rex-apple.mp3", "./assets/audio/rex/rex-banana.mp3", "./assets/audio/rex/rex-strawberry.mp3",
  "./assets/audio/rex/rex-grapes.mp3", "./assets/audio/rex/rex-watermelon.mp3",
  "./assets/audio/rex/rex-carrot.mp3", "./assets/audio/rex/rex-broccoli.mp3", "./assets/audio/rex/rex-corn.mp3",
  "./assets/audio/rex/rex-peas.mp3", "./assets/audio/rex/rex-pepper.mp3", "./assets/audio/rex/rex-cucumber.mp3",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/audio/rex/rex-${letter}.mp3`),
  "./assets/audio/balloon/balloon-pop.mp3", "./assets/audio/balloon/balloon-poot.mp3",
  "./assets/audio/balloon/balloon-red.mp3", "./assets/audio/balloon/balloon-blue.mp3", "./assets/audio/balloon/balloon-yellow.mp3",
  "./assets/audio/balloon/balloon-green.mp3", "./assets/audio/balloon/balloon-purple.mp3", "./assets/audio/balloon/balloon-orange.mp3",
  "./assets/audio/balloon/balloon-pink.mp3", "./assets/audio/balloon/balloon-black.mp3", "./assets/audio/balloon/balloon-white.mp3",
  "./assets/audio/balloon/balloon-all-done.mp3",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/audio/balloon/balloon-letter-${letter}.mp3`),
  "./assets/audio/barnyard/barnyard-cow.mp3", "./assets/audio/barnyard/barnyard-duck.mp3", "./assets/audio/barnyard/barnyard-dog.mp3",
  "./assets/audio/barnyard/barnyard-cat.mp3", "./assets/audio/barnyard/barnyard-pig.mp3", "./assets/audio/barnyard/barnyard-sheep.mp3",
  "./assets/audio/barnyard/barnyard-sound-cow.mp3", "./assets/audio/barnyard/barnyard-sound-duck.mp3", "./assets/audio/barnyard/barnyard-sound-dog.mp3",
  "./assets/audio/barnyard/barnyard-sound-cat.mp3", "./assets/audio/barnyard/barnyard-sound-pig.mp3", "./assets/audio/barnyard/barnyard-sound-sheep.mp3",
  "./assets/audio/barnyard/barnyard-yay.mp3", "./assets/audio/barnyard/barnyard-all-done.mp3",
  "./assets/audio/zoo/zoo-lion.mp3", "./assets/audio/zoo/zoo-elephant.mp3", "./assets/audio/zoo/zoo-monkey.mp3",
  "./assets/audio/zoo/zoo-frog.mp3", "./assets/audio/zoo/zoo-snake.mp3", "./assets/audio/zoo/zoo-owl.mp3",
  "./assets/audio/zoo/zoo-sound-lion.mp3", "./assets/audio/zoo/zoo-sound-elephant.mp3", "./assets/audio/zoo/zoo-sound-monkey.mp3",
  "./assets/audio/zoo/zoo-sound-frog.mp3", "./assets/audio/zoo/zoo-sound-snake.mp3", "./assets/audio/zoo/zoo-sound-owl.mp3",
  "./assets/audio/zoo/zoo-yay.mp3", "./assets/audio/zoo/zoo-all-done.mp3",
  ...Array.from({ length: 10 }, (_, i) => `./assets/audio/fireflies/fireflies-catch-${i + 1}.mp3`),
  ...Array.from({ length: 10 }, (_, i) => `./assets/audio/fireflies/fireflies-count-${i + 1}.mp3`),
  "./assets/audio/fireflies/fireflies-all-done.mp3",
  "./assets/audio/fish/fish-red.mp3", "./assets/audio/fish/fish-blue.mp3", "./assets/audio/fish/fish-yellow.mp3", "./assets/audio/fish/fish-green.mp3",
  "./assets/audio/fish/fish-purple.mp3", "./assets/audio/fish/fish-orange.mp3", "./assets/audio/fish/fish-pink.mp3",
  ...Array.from({ length: 9 }, (_, i) => `./assets/audio/fish/fish-${i + 1}.mp3`),
  "./assets/audio/fish/fish-all-done.mp3",
  "./assets/audio/baskets/baskets-red.mp3", "./assets/audio/baskets/baskets-blue.mp3", "./assets/audio/baskets/baskets-yellow.mp3",
  "./assets/audio/baskets/baskets-green.mp3", "./assets/audio/baskets/baskets-purple.mp3",
  "./assets/audio/baskets/baskets-big.mp3", "./assets/audio/baskets/baskets-small.mp3",
  "./assets/audio/baskets/baskets-yay.mp3", "./assets/audio/baskets/baskets-all-done.mp3",
  "./assets/audio/xylophone/xylophone-free.mp3", "./assets/audio/xylophone/xylophone-copy.mp3",
  "./assets/audio/xylophone/xylophone-yay.mp3", "./assets/audio/xylophone/xylophone-all-done.mp3",
  "./assets/audio/buildings/buildings-red.mp3", "./assets/audio/buildings/buildings-blue.mp3", "./assets/audio/buildings/buildings-yellow.mp3",
  "./assets/audio/buildings/buildings-green.mp3", "./assets/audio/buildings/buildings-purple.mp3", "./assets/audio/buildings/buildings-orange.mp3",
  "./assets/audio/buildings/buildings-biggest.mp3", "./assets/audio/buildings/buildings-yay.mp3",
  "./assets/audio/buildings/buildings-all-done.mp3",
  "./assets/audio/train/train-colors.mp3", "./assets/audio/train/train-shapes.mp3", "./assets/audio/train/train-numbers.mp3",
  "./assets/audio/train/train-yay.mp3", "./assets/audio/train/train-all-done.mp3",
  "./assets/audio/dressup/dressup-shirt.mp3", "./assets/audio/dressup/dressup-pants.mp3", "./assets/audio/dressup/dressup-shorts.mp3",
  "./assets/audio/dressup/dressup-dress.mp3", "./assets/audio/dressup/dressup-coat.mp3", "./assets/audio/dressup/dressup-socks.mp3",
  "./assets/audio/dressup/dressup-shoes.mp3", "./assets/audio/dressup/dressup-boots.mp3", "./assets/audio/dressup/dressup-hat.mp3",
  "./assets/audio/dressup/dressup-yay.mp3", "./assets/audio/dressup/dressup-all-done.mp3",
  "./assets/audio/bridge/bridge-red.mp3", "./assets/audio/bridge/bridge-blue.mp3", "./assets/audio/bridge/bridge-yellow.mp3",
  "./assets/audio/bridge/bridge-green.mp3", "./assets/audio/bridge/bridge-purple.mp3", "./assets/audio/bridge/bridge-orange.mp3",
  "./assets/audio/bridge/bridge-circle.mp3", "./assets/audio/bridge/bridge-square.mp3", "./assets/audio/bridge/bridge-triangle.mp3",
  "./assets/audio/bridge/bridge-star.mp3", "./assets/audio/bridge/bridge-diamond.mp3", "./assets/audio/bridge/bridge-heart.mp3",
  "./assets/audio/bridge/bridge-all-done.mp3",
  ...["head", "eyes", "ears", "nose", "mouth", "hands", "tummy", "feet"].flatMap((part) => [
    `./assets/audio/bodyparts/bodyparts-ask-${part}.mp3`,
    `./assets/audio/bodyparts/bodyparts-right-${part}.mp3`,
    `./assets/audio/bodyparts/bodyparts-wrong-${part}.mp3`,
  ]),
  "./assets/audio/bodyparts/bodyparts-all-done.mp3",
  "./assets/audio/athome/athome-step-soap.mp3", "./assets/audio/athome/athome-step-water.mp3", "./assets/audio/athome/athome-step-towel.mp3",
  "./assets/audio/athome/athome-step-bowl.mp3", "./assets/audio/athome/athome-step-spoon.mp3", "./assets/audio/athome/athome-step-cup.mp3",
  "./assets/audio/athome/athome-step-toothbrush.mp3", "./assets/audio/athome/athome-step-book.mp3", "./assets/audio/athome/athome-step-blanket.mp3",
  "./assets/audio/athome/athome-need-cup.mp3", "./assets/audio/athome/athome-need-bed.mp3", "./assets/audio/athome/athome-need-soap.mp3",
  "./assets/audio/athome/athome-need-spoon.mp3", "./assets/audio/athome/athome-need-toothbrush.mp3", "./assets/audio/athome/athome-need-book.mp3",
  "./assets/audio/athome/athome-yay.mp3", "./assets/audio/athome/athome-routines-done.mp3", "./assets/audio/athome/athome-need-done.mp3",
  "./assets/audio/dinocars/dinocars-prompt.mp3", "./assets/audio/dinocars/dinocars-all-done.mp3",
  "./assets/audio/slime/slime-red.mp3", "./assets/audio/slime/slime-blue.mp3", "./assets/audio/slime/slime-yellow.mp3",
  "./assets/audio/slime/slime-green.mp3", "./assets/audio/slime/slime-purple.mp3", "./assets/audio/slime/slime-orange.mp3",
  "./assets/audio/slime/slime-pink.mp3", "./assets/audio/slime/slime-big.mp3", "./assets/audio/slime/slime-small.mp3",
  "./assets/audio/slime/slime-ew.mp3", "./assets/audio/slime/slime-squish.mp3", "./assets/audio/slime/slime-all-done.mp3",
  "./assets/audio/asl/asl-ask-cookie.mp3", "./assets/audio/asl/asl-ask-cracker.mp3", "./assets/audio/asl/asl-ask-milk.mp3",
  "./assets/audio/asl/asl-ask-water.mp3", "./assets/audio/asl/asl-ask-juice.mp3", "./assets/audio/asl/asl-ask-eat.mp3",
  "./assets/audio/asl/asl-ask-drink.mp3", "./assets/audio/asl/asl-ask-more-cookie.mp3", "./assets/audio/asl/asl-ask-more-cracker.mp3",
  "./assets/audio/asl/asl-ask-more-milk.mp3", "./assets/audio/asl/asl-ask-more.mp3", "./assets/audio/asl/asl-ask-alldone.mp3",
  "./assets/audio/asl/asl-yay-cookie.mp3", "./assets/audio/asl/asl-yay-cracker.mp3", "./assets/audio/asl/asl-yay-milk.mp3",
  "./assets/audio/asl/asl-yay-water.mp3", "./assets/audio/asl/asl-yay-juice.mp3", "./assets/audio/asl/asl-yay-eat.mp3",
  "./assets/audio/asl/asl-yay-drink.mp3", "./assets/audio/asl/asl-yay-more.mp3", "./assets/audio/asl/asl-yay-alldone.mp3",
  "./assets/audio/asl/asl-practice-intro.mp3",
  "./assets/audio/asl/asl-sign-more.mp3", "./assets/audio/asl/asl-sign-milk.mp3", "./assets/audio/asl/asl-sign-water.mp3",
  "./assets/audio/asl/asl-sign-juice.mp3", "./assets/audio/asl/asl-sign-cracker.mp3", "./assets/audio/asl/asl-sign-cookie.mp3",
  "./assets/audio/asl/asl-sign-eat.mp3", "./assets/audio/asl/asl-sign-drink.mp3", "./assets/audio/asl/asl-sign-alldone.mp3",
  "./assets/audio/asl/asl-sign-please.mp3",
  "./assets/audio/asl/asl-snack-done.mp3", "./assets/audio/asl/asl-practice-done.mp3",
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
