// FlockLedger service worker: offline-first app shell. Bump VERSION on every release.
const VERSION = 'flockledger-v5.3', CORE = ['./', 'index.html', 'assets/tailwind.css', 'assets/shared-ui.css', 'assets/app.js', 'assets/vendor/chart.umd.js', 'assets/vendor/lucide.min.js', 'assets/icons/icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
    const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
    if (u.origin !== location.origin) { // fonts etc.: network, fall back to cache
        e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)).catch(() => { }); return res; }).catch(() => caches.match(r))); return;
    }
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => { const net = fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res; }).catch(() => hit); return hit || net; }));
});
