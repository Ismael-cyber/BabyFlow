const CACHE_NAME = "babyflow-offline-v1";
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
      Promise.allSettled(ARQUIVOS_BASE.map((url) => cache.add(url)))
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
  // Não guarda em cache chamadas que sempre precisam de dados ao vivo
  if (
    url.pathname.startsWith("/api/") ||
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("open-meteo.com") ||
    url.hostname.includes("brasilapi.com.br")
  ) {
    return;
  }

  // Usa internet primeiro; se estiver sem sinal, abre a cópia salva no aparelho
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});