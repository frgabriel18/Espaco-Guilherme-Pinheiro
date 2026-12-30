const prefix = "gp9-" + self.registration.scope;
const cacheName = prefix + "-2";
const assets = [
  "./",
  "index.html",
  "style.css",
  "admin.css",
  "js/site.js",
  "manifest.webmanifest",
  "image/icon192.png",
  "image/icon512.png",
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => "image/" + i + ".jpg"),
  ...[400, 500, 600].map((i) => "fonts/manrope-latin-" + i + "-normal.woff2"),
].map((file) => new URL(file, self.registration.scope).href);
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets))),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== cacheName)
          await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const r = event.request;
  const url = new URL(r.url);
  url.hash = "";
  if (r.mode === "navigate") url.search = "";
  if (r.method !== "GET" || !assets.includes(url.href)) return;
  event.respondWith(
    fetch(r).catch(async () => (await caches.open(cacheName)).match(url.href)),
  );
});
