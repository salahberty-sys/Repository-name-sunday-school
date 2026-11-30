// Offline shell only. Caches app code, icons, fonts and Firebase library files.
// Never caches Firestore/Auth/API traffic or any children's data.
const CACHE='sunday-school-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function cacheable(u){if(u.origin===location.origin)return true;return u.hostname==='www.gstatic.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'}
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method!=='GET')return;
const u=new URL(r.url);
if(!cacheable(u))return;
e.respondWith(fetch(r).then(res=>{
if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}
return res;
}).catch(()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
