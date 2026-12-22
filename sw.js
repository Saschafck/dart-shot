const C='dartshot-55cf9d6f6e';const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
// Nur eigene alte Fassungen löschen: unter derselben Adresse liegen auch andere Apps (z. B. die Mannschaftskasse)
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dartshot-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Erst das Netz (damit Verbesserungen sofort ankommen), ohne Netz die gespeicherte Fassung
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?c.match('index.html'):undefined))).then(r=>r||Response.error())))});
