/* ===== 離線用 Service Worker：先找手機裡存好的檔案，沒有才上網抓 ===== */
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith("/version.json")) return; /* 版本檢查一定要上網 */
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) { const c = await caches.open("pyl-runtime"); c.put(url.origin + url.pathname, res.clone()); }
      return res;
    } catch (err) {
      if (req.mode === "navigate") { const idx = await caches.match("index.html", { ignoreSearch: true }); if (idx) return idx; }
      throw err;
    }
  })());
});
