/* 타운 머지 아틀리에 — PWA 서비스 워커
   · 앱 셸(HTML·매니페스트·아이콘)을 캐시해 설치 요건을 충족하고 오프라인에서도 열리게 한다.
   · script.google.com (이용 기록·방 멀티플레이 API)은 절대 캐시하지 않고 네트워크로 그대로 보낸다. */
const CACHE = 'town-merge-atelier-v10';
const CORE = [
  './',
  './index.html',
  './vendor/mqtt.min.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .catch(function () {})
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;                      // 기록 POST 등은 그대로 통과
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  /* 통계·방 API는 캐시하지 않고 네트워크 패스스루 */
  if (url.hostname === 'script.google.com' || url.hostname.endsWith('.googleusercontent.com')) return;
  if (url.origin !== self.location.origin) return;

  /* 페이지 이동: 네트워크 우선, 실패하면 캐시된 앱 셸 */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
          }
          return res;
        })
        .catch(function () {
          return caches.match('./index.html').then(function (hit) { return hit || caches.match('./'); });
        })
    );
    return;
  }

  /* 이미지·정적 자산: 캐시 우선(없으면 받아서 캐시) */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && (url.pathname.indexOf('/assets/') >= 0 || url.pathname.indexOf('/icons/') >= 0 || /\.(png|jpg|jpeg|svg|webp|css|js|json)$/.test(url.pathname))) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
