const C='sport-v2',A=['./','index.html','manifest.webmanifest','fond.jpg','icon-192.png','icon-512.png','icon-180.png','icon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('exams-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url;if(!u.startsWith(self.location.origin)&&!u.includes('fonts.g'))return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g')))caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Sport',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Sport',{body:d.body||'',tag:d.tag,renotify:!!d.tag,renotify:!!d.tag,icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{for(const c of l){if('focus' in c){try{if('navigate' in c&&c.url!==u)await c.navigate(u)}catch(_){}return c.focus()}}return clients.openWindow(u)}))});
