// Minilab Stock: funciona sin internet y se actualiza sola cuando hay conexión.
const V = 'minilab-v40';
const FONTS = ['outfit','inter','nunito','quicksand','playfair-display','lora'].map(f => `./fonts/${f}-latin-wght-normal.woff2`)
  .concat([400, 500, 600].map(w => `./fonts/poppins-latin-${w}-normal.woff2`));
const SHELL = ['./', './index.html', './app.js', './qr.js', './firebase-config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', ...FONTS];

// Librerías necesarias para abrir, exportar y guardar sin señal, incluso después de una actualización.
const LIBS = ['app', 'firestore', 'auth'].map(m => `https://www.gstatic.com/firebasejs/10.12.2/firebase-${m}.js`).concat([
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js']);

self.addEventListener('install', e => {
  // Se baja siempre la versión fresca (sin usar la copia vieja del navegador).
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && c.put(u, r)).catch(() => {})).concat(LIBS.map(u => fetch(u).then(r => r.ok && c.put(u, r)).catch(() => {}))))));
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
    // Primero la copia del teléfono (abre al tiro, con o sin señal); por detrás se baja la versión nueva para la próxima vez.
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => {
      const net = fetch(r).then(res => { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); return res; }).catch(() => null);
      e.waitUntil(net);
      return m || net.then(res => res || caches.match('./index.html'));
    }));
    return;
  }
  // Librerías y fuentes: copia guardada primero.
  if (/cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com\/firebasejs/.test(u.href)) {
    e.respondWith(caches.match(r, { ignoreVary: true }).then(m => m || fetch(r).then(res => {
      const c = res.clone();
      caches.open(V).then(ca => ca.put(r, c));
      return res;
    })));
  }
});
