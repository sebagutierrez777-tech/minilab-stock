// Minilab Stock: funciona sin internet y se actualiza sola cuando hay conexión.
const V = 'minilab-v11';
const SHELL = ['./', './index.html', './app.js', './firebase-config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Archivos de la app: primero la red (para recibir cambios al tiro), si no hay señal, la copia guardada.
  if (u.origin === location.origin) {
    const net = fetch(r).then(res => {
      const c = res.clone();
      caches.open(V).then(ca => ca.put(r, c));
      return res;
    });
    const copia = () => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html'));
    // Si la red tarda más de 1,2 s, se abre al tiro con la copia guardada y la red actualiza para la próxima vez.
    const lento = new Promise(ok => setTimeout(() => copia().then(ok), 1200));
    e.respondWith(Promise.race([net.catch(() => copia()), lento]).then(res => res || net));
    e.waitUntil(net.catch(() => {}));
    return;
  }
  // Librerías y fuentes: copia guardada primero.
  if (/cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com\/firebasejs/.test(u.href)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      const c = res.clone();
      caches.open(V).then(ca => ca.put(r, c));
      return res;
    })));
  }
});
