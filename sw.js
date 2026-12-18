// e-CaNel service worker: menyimpan seluruh aplikasi agar bisa dibuka tanpa internet.
const CACHE='ecanel-v2.1.0-b2ab34abac';
const FILES=["./", "index.html", "manifest.webmanifest", "favicon.ico", "ikon/eCaNel_ikon_192.png", "ikon/eCaNel_ikon_512.png", "ikon/eCaNel_ikon_180.png", "ikon/eCaNel_ikon_32.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ecanel-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
