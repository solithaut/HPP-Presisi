// Naikkan nama cache setiap kali index.html diperbarui, supaya pengguna mendapat versi terbaru.
const C='hpp-presisi-v3.7',F=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./outfit.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
// Hanya hapus cache milik aplikasi ini: aplikasi lain di domain yang sama tidak boleh ikut terhapus.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^(costing-engine|hpp-presisi)-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('./index.html'):Response.error()))))});
