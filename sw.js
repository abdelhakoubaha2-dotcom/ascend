/* Keeps the whole app on the phone so it opens without internet. */
const CACHE='ascend-0cb54e571a';
const FILES=["./","index.html","app.css","app.js","manifest.webmanifest","fonts/figtree-latin-ext.woff2","fonts/figtree-latin.woff2","fonts/gabarito-latin-ext.woff2","fonts/gabarito-latin.woff2","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ascend-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):fetch(e.request))));
});
