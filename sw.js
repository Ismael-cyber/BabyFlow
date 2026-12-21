const CACHE_NAME = "babyflow-offline-v2";
const URL_SUPABASE_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
const ARQUIVOS_BASE = [
  "./",
  "./index.html",
  "./style.css",
  "./config.js",
  "./app.js",
  "./supabase-sync.js",
  "./babyflow-extras.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled([
        ...ARQUIVOS_BASE.map((url) => cache.add(url)),
        fetch(URL_SUPABASE_CDN, { mode: "no-cors" }).then((res) => cache.put(URL_SUPABASE_CDN, res))
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((chaves) =>
      Promise.all(
        chaves
          .filter((chave) => chave !== CACHE_NAME)
          .map((chave) => caches.delete(chave))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (
    url.pathname.startsWith("/api/") ||
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("open-meteo.com") ||
    url.hostname.includes("brasilapi.com.br")
  ) {
    return;
  }

  const hostEstaticoExterno =
    url.hostname.includes("cdn.jsdelivr.net") ||
    url.hostname.includes("fonts.googleapis.com") ||
    url.hostname.includes("fonts.gstatic.com");

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.status === 200 || (hostEstaticoExterno && res.type === "opaque"))) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((r) => {
          if (r) return r;
          if (req.mode === "navigate") return caches.match("./index.html");
          return undefined;
        })
      )
  );
});