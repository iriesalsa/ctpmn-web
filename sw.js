/* ==========================================================================
   Colegio Técnico Profesional Mercedes Norte — PWA Offline-First Engine
   Anillo 9: Cache-First + Stale-While-Revalidate · Same-Origin GET Only
   ========================================================================== */
const CACHE_NAME = "ctpmn-pwa-v18";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/ctpmn.js",
  "/manifest.webmanifest",
  "/pwa-ctpmn-192.png?v=12",
  "/pwa-ctpmn-512.png?v=12",
  "/og-ctpmn-oficial.png",
  "/buho-original.svg",
  "/img/escudo-oficial-original.png",
  "/img/logoCTPMN.png",
  "/img/logoCTPMN-dark.png",
  "/img/electrotecnia.jpg",
  "/img/LOGO_COOPERATIVA.png",
  "/img/zonas_verdes_real.jpg",
  "/img/gimnasio_cerrado.jpg",
  "/img/auditorio_real.jpg",
  "/img/raspberry_pi5_lab.jpg",
  "/img/ctp_fachada_luz.jpg",
  "/img/ctp_campus_luz.jpg",
  "/img/fortin-heredia.jpg",
  "/docs/Normativa-Interna-2026.pdf",
  "/docs/Admision-Setimo-2026-2027.pdf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => null))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

/* Offline-First (Cache-First with background revalidation, strictly Same-Origin GET) */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match("/index.html"));
      return cached || networkFetch;
    })
  );
});
