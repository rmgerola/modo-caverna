// Troque a versão a cada atualização do app
const C='forja-v4',F=['./','index.html','manifest.json','inter.woff2','barlow.woff2','barlow-i.woff2','brasao.jpg','abertura.jpg','metas.jpg','forja-192.png','forja-512.png','forja-redondo-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// apaga só os caches deste app: o endereço é dividido com outros apps
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^(forja|caverna)-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.open(C).then(c=>c.match('index.html')):Response.error()))))});
