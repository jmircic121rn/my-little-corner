// Always asks the server for the newest files; the saved copy is used when offline.
const C='corner-14',F=['./','index.html','style.css?v=14','app.js?v=14','icon.png?v=13','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('corner-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),own=u.origin===location.origin;if(e.request.method!=='GET'||(!own&&!/fonts\.g/.test(u.host)))return;
e.respondWith((own?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:own}).then(r=>r||Response.error())))});
