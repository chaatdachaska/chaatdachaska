// Offline support: cache the app files so billing keeps working when the internet drops.
const V='ccc-v15',FILES=['./','home.html','index.html','billdesk.html','splash.js','billdesk-manifest.json','admin.html','kitchen.html','style.css','app.js','db-sync.js','i18n.js','qrcode.js','logo.png','simple.css','simple.js','help.html','icon-192.png','icon-maskable-512.png','apple-touch-icon.png','rozha.woff','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).pathname.startsWith('/api/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
