const AD='bereket-v1';
const DOSYA=['./','manifest.json','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request).then(y=>{if(y.ok||y.type=='opaque'){const k=y.clone();caches.open(AD).then(c=>c.put(e.request,k))}return y}).catch(()=>caches.match(e.request)))});
