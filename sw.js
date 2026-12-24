// Povećaj broj verzije kad dodaš novu stranicu na spisak ili promeniš ovaj fajl.
var CACHE = 'pubquiz-v3';
var PRECACHE = [
  './',
  'manifest.json',
  'icon.svg',
  'assets/img/icon-180.png',
  'istorija/nemanjici/nemanjici.js',
  'film/oskarovci/index.html',
  'geografija/suncevSistem/index.html',
  'geografija/zastave/index.html',
  'index.html',
  'istorija/jugoslavija/index.html',
  'istorija/nemanjici/nemanjici.html',
  'istorija/praistorija/bronzano/index.html',
  'istorija/praistorija/mezolitik/index.html',
  'istorija/praistorija/neolitik/index.html',
  'istorija/praistorija/paleolitik/index.html',
  'istorija/starivek/egipat/index.html',
  'istorija/starivek/grcka/index.html',
  'istorija/starivek/kina/index.html',
  'istorija/starivek/mesopotamija/index.html',
  'istorija/starivek/rim/index.html',
  'istorija/wwii/index.html',
  'knjizevnost/glasovnePromene/index.html',
  'knjizevnost/nin/index.html',
  'knjizevnost/nobelovci/index.html',
  'knjizevnost/stilskeFigure/index.html',
  'kviz/index.html',
  'sport/domacini/index.html',
  'sport/evropskelige/index.html',
  'sport/fiba/index.html',
  'sport/fudbalskelegende/index.html',
  'sport/kosarkaske/index.html',
  'sport/ligasampiona/index.html',
  'sport/medalje/index.html',
  'sport/nasi/index.html',
  'sport/nba/index.html',
  'sport/sportovi/index.html',
  'sport/svetskikup/index.html'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      // Jedna stranica koja nedostaje ne sme da obori celu instalaciju
      return Promise.all(PRECACHE.map(function(url) {
        return c.add(new Request(url, { cache: 'reload' })).catch(function() {});
      }));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k.indexOf('pubquiz-') === 0 && k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

function saveCopy(request, response) {
  if (response && response.ok) {
    var clone = response.clone();
    caches.open(CACHE).then(function(c) { c.put(request, clone); });
  }
  return response;
}

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  // Preskoči cross-origin zahteve (Wikipedia API, itd.)
  if (!e.request.url.startsWith(self.location.origin)) return;

  if (e.request.mode === 'navigate') {
    // Stranice: prvo mreža, da se izmene odmah vide; keš kad nema interneta
    e.respondWith(
      fetch(e.request).then(function(r) { return saveCopy(e.request, r); }).catch(function() {
        return caches.match(e.request, { ignoreSearch: true }).then(function(cached) {
          return cached || caches.match('./');
        });
      })
    );
    return;
  }

  // Slike i ostalo: prvo keš, pa mreža
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      return cached || fetch(e.request).then(function(r) { return saveCopy(e.request, r); });
    })
  );
});
