// Povećaj broj verzije kad dodaš novu stranicu na spisak ili promeniš ovaj fajl.
var CACHE = 'pubquiz-v23';
var PRECACHE = [
  './',
  'manifest.json',
  'icon.svg',
  'assets/font/libre-franklin-latin.woff2',
  'assets/img/crtezi/film.svg',
  'assets/img/crtezi/geografija.svg',
  'assets/img/crtezi/knjizevnost.svg',
  'assets/img/crtezi/svastara1.svg',
  'assets/img/crtezi/sport.svg',
  'assets/img/crtezi/istorija.svg',
  'assets/img/crtezi/muzika.svg',
  'assets/img/crtezi/svastara2.svg',
  'assets/img/crtezi/aktuelnosti.svg',
  'assets/img/crtezi/mix.svg',
  'assets/img/crtezi/greske.svg',
  'assets/img/crtezi/tema.svg',
  'assets/img/crtezi/prosli.svg',
  'assets/font/libre-franklin-latin-ext.woff2',
  'assets/img/icon-180.png',
  'film/citati/index.html',
  'film/detalji/index.html',
  'film/cari/index.html',
  'film/hajdeDaSeVolimo/index.html',
  'film/doomsday/index.html',
  'film/oskarovci/index.html',
  'film/reditelji/index.html',
  'film/sitkomi/index.html',
  'geografija/okruzi/index.html',
  'geografija/planineReke/index.html',
  'geografija/slepeMape/index.html',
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
  'istorija/starivek/indija/index.html',
  'istorija/starivek/kina/index.html',
  'istorija/starivek/mesopotamija/index.html',
  'istorija/starivek/rim/index.html',
  'istorija/wwii/index.html',
  'knjizevnost/glasovnePromene/index.html',
  'knjizevnost/nin/index.html',
  'knjizevnost/nobelovci/index.html',
  'knjizevnost/srpskiPisci/index.html',
  'knjizevnost/stilskeFigure/index.html',
  'kviz/index.html',
  'plan/index.html',
  'assets/img/crtezi/plan.svg',
  'muzika/dizni/index.html',
  'muzika/clash/index.html',
  'muzika/evrovizija/index.html',
  'muzika/kompozitori/index.html',
  'muzika/domaciRok/index.html',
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
  'sport/svetskikup/index.html',
  'istorija/hladnirat/index.html',
  'istorija/predsednici/index.html',
  'istorija/novivek/srbija/index.html',
  'istorija/novivek/svet/index.html',
  'istorija/prvisvetski/index.html',
  'istorija/srednjivek/svet/index.html',
  'sport/evropskoprvenstvo/index.html',
  'sport/formula1/index.html',
  'sport/pravila/index.html',
  'sport/tenis/index.html',
  'sport/zlatneekipe/index.html',
  'svastara1/elementi/index.html',
  'svastara1/zivotinje/index.html',
  'svastara1/hrana/index.html',
  'svastara1/mitologija/index.html',
  'svastara1/brendovi/index.html',
  'svastara1/rekordi/index.html',
  'svastara1/jezici/index.html',
  'svastara2/bogovi/index.html',
  'svastara2/pronalasci/index.html',
  'assets/img/mape/srbija.svg',
  'assets/img/mape/europe.svg',
  'assets/img/mape/asia.svg',
  'assets/img/mape/africa.svg',
  'assets/img/mape/namerica.svg',
  'assets/img/mape/samerica.svg',
  'assets/img/mape/oceania.svg'
];

// Stranica geografija/zastave: jedna slika po državi, ime fajla je ISO oznaka
var ZASTAVE = 'ad ae af ag ai al am ao ar as at au aw ax az ba bb bd be bf bg bh bi bj bm bn bo br bs bt bw by bz ca cd cf cg ch ci ck cl cm cn co cr cu cv cw cy cz de dj dk dm do dz ec ee eg er es et fi fj fk fm fo fr ga gb gd ge gg gh gi gl gm gn gq gr gt gu gw gy hk hn hr ht hu id ie il im in iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mg mh mk ml mm mn mo mp mr ms mt mu mv mw mx my mz na ne ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pr ps pt pw py qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sx sy sz tc td tg th tj tl tm tn to tr tt tv tw tz ua ug us uy uz va vc ve vg vi vn vu ws xk ye za zm zw'.split(' ');
PRECACHE = PRECACHE.concat(ZASTAVE.map(function(kod) { return 'assets/img/zastave/' + kod + '.webp'; }));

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
      // no-cache: GitHub Pages inače dozvoljava da stara verzija stoji još deset minuta
      fetch(e.request, { cache: 'no-cache' }).then(function(r) { return saveCopy(e.request, r); }).catch(function() {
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
