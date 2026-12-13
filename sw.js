const C="uicc-v2",A=["./","./index.html","./firebase-config.js","./manifest.webmanifest"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.hostname.endsWith("googleapis.com"))return;
  // réseau d'abord (mises à jour immédiates), cache en secours (hors ligne)
  e.respondWith(fetch(e.request).then(n=>{
    if(u.hostname==="www.gstatic.com"||u.origin===location.origin){const k=n.clone();caches.open(C).then(c=>c.put(e.request,k))}
    return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))))});
