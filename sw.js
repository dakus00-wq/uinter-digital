const C="uicc-v1",A=["./","./index.html","./firebase-config.js","./manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.hostname.endsWith("googleapis.com"))return; // Firestore et Auth gèrent leur propre cache
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
    if(u.hostname==="www.gstatic.com"||u.origin===location.origin){const k=n.clone();caches.open(C).then(c=>c.put(e.request,k))}
    return n}).catch(()=>caches.match("./index.html"))))});
