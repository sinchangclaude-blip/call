// 앱 파일을 태블릿에 저장해 두어 빠르게 열리게 함 (호출 자체는 인터넷 필요)
const V='call-v5';
const FILES=['./','./index.html','./mqtt.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/Pretendard-Regular.subset.woff2','./fonts/Pretendard-SemiBold.subset.woff2','./fonts/Pretendard-Bold.subset.woff2','./fonts/Pretendard-ExtraBold.subset.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // 네트워크 우선, 실패하면 저장본 → 파일을 고치면 바로 반영됨
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
