// Najpierw sieć (zawsze świeża wersja), a bez internetu ostatnia zapisana kopia.
const C='znicz-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','herb.png','manifest.webmanifest','ikona-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
