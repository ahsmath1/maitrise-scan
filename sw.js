const CACHE='scan-maitrise-v062';
const FILES=['./','./index.html','./manifest.webmanifest'];
const EXCELJS='https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);try{const r=await fetch(EXCELJS);if(r.ok||r.type==='opaque')await cache.put(EXCELJS,r.clone());}catch(e){}await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 if(event.request.url===EXCELJS){event.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(EXCELJS);if(hit)return hit;const r=await fetch(event.request);try{await c.put(EXCELJS,r.clone());}catch(e){}return r;})());return;}
 event.respondWith(caches.match(event.request).then(r=>r||fetch(event.request).catch(()=>caches.match('./index.html'))));
});



