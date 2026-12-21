/* Keeps the whole app on the phone so it opens without internet.
   Every file is served from the phone at once and checked against the server in the background,
   so a new version of any file arrives by the next launch without changing anything here. */
const CACHE='ascend-2';
const FILES=["./","index.html","app.css","app.js","horizons.js","manifest.webmanifest","fonts/figtree-latin-ext.woff2","fonts/figtree-latin.woff2","fonts/gabarito-latin-ext.woff2","fonts/gabarito-latin.woff2","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ascend-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate',key=page?'./':e.request;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const kept=await c.match(key,{ignoreSearch:true});
    /* a conditional request: when nothing changed the server answers in a few bytes, and nothing is rewritten */
    const fresh=fetch(page?'./':e.request,{cache:'no-cache'}).then(async r=>{
      const tag=r.headers.get('etag')||r.headers.get('last-modified');
      if(r.ok&&r.type==='basic'&&!r.redirected&&!(tag&&kept&&tag===(kept.headers.get('etag')||kept.headers.get('last-modified'))))await c.put(key,r.clone());
      return r;
    }).catch(()=>null);
    if(kept){e.waitUntil(fresh);return kept}
    return (await fresh)||Response.error();
  }));
});
/* tapping the "focus session done" notification brings Ascend back to the front */
addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>'focus' in x);return c?c.focus():clients.openWindow('./')}));
});
