const scope = new URL(self.registration.scope);
const cachePrefix = `attizi:${scope.pathname}:`;
const appCache = `${cachePrefix}v20`;
const files = [
  "./", "./index.html", "./styles.css", "./app.js", "./rex.js", "./balloons.js", "./manifest.webmanifest",
  "./assets/attizi.png", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/maskable-512.png",
  "./assets/rex-ready.png", "./assets/rex-chomp.png", "./assets/rex-spit.png",
  "./assets/rex-red.wav", "./assets/rex-blue.wav", "./assets/rex-yellow.wav", "./assets/rex-green.wav",
  "./assets/rex-purple.wav", "./assets/rex-orange.wav", "./assets/rex-pink.wav", "./assets/rex-black.wav",
  "./assets/rex-white.wav", "./assets/rex-yum.wav", "./assets/rex-yuck.wav",
  "./assets/rex-all-done.wav",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/rex-${letter}.wav`),
  "./assets/balloon-pop.wav", "./assets/balloon-poot.wav",
  "./assets/balloon-red.mp3", "./assets/balloon-blue.mp3", "./assets/balloon-yellow.mp3",
  "./assets/balloon-green.mp3", "./assets/balloon-purple.mp3", "./assets/balloon-orange.mp3",
  "./assets/balloon-pink.mp3", "./assets/balloon-black.mp3", "./assets/balloon-white.mp3",
  "./assets/balloon-all-done.mp3",
  ...Array.from("abcdefghijklmnopqrstuvwxyz", (letter) => `./assets/balloon-letter-${letter}.mp3`),
  "./assets/colors.png", "./assets/shapes.png", "./assets/counting.png",
  "./assets/animals.png", "./assets/letters.png", "./assets/music.png",
  "./assets/fredoka.ttf", "./assets/nunito.ttf",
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
