/* keeps the trip plan readable without a network: the page and its photos are cached on first visit */
const C="kl-trip-v4";
const FILES=["./","index.html","img/hero.jpg","img/towers.jpg","img/kwai.jpg","img/merdeka.jpg","img/petaling.jpg","img/batu.jpg","img/trx.jpg","img/m118.jpg","img/theanhou.jpg","img/bird.jpg","img/putra.jpg","img/botani.jpg","img/genting.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  /* the page: network first so edits arrive, cache when offline */
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));return}
 /* fonts: cache after first load */
 if(u.hostname.endsWith("gstatic.com")||u.hostname.endsWith("googleapis.com")){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}
});
