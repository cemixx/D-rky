const V='cesta-3';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-3.png", "img/burj.jpg", "img/dum.jpg", "img/dvojcata.gif", "img/eiffel.jpg", "img/hejcin.jpg", "img/katedrala.jpg", "img/onewtc.jpg", "img/petr.jpg", "img/praded.jpg", "img/saturn.jpg", "img/sloup.jpg", "img/spaceneedle.jpg", "img/starship.jpg", "img/ulm.jpg", "img/vab.jpg", "img/zizkov.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const u=new URL(r.url);
if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/index.html'))){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
