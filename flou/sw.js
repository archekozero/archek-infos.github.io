const C='flou-v1',A=["./", "manifest.webmanifest", "marbre.jpg", "tete.webp", "ort.js", "ort-glue.js", "ort.wasm", "mediabunny.js", "yunet.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-32.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('flou-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* page : réseau d'abord ; bibliothèques et images : copie locale d'abord */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.open(C).then(c=>c.match('./'))));
 else e.respondWith(caches.open(C).then(c=>c.match(r)).then(x=>x||fetch(r)))});
