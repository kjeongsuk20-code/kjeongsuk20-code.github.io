// '차사' 서비스 워커 — 앱 설치(WebAPK) 조건 충족용 최소 버전.
// 캐시를 두지 않으므로 파일을 고치면 다음에 열 때 바로 최신 내용이 보인다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // 페이지 이동(navigate)은 브라우저가 네트워크로 직접 처리하게 둔다.
  if (e.request.method !== 'GET' || e.request.mode === 'navigate') return;
  // 같은 출처의 나머지 요청(아이콘 등)도 항상 네트워크에서 그대로 가져온다.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request));
});
