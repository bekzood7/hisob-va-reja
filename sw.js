// Internetsiz ishlash uchun: avval saqlangan nusxa, orqa fonda yangilanadi
const C='hisob-reja-v1',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)return c.put(e.request,r.clone()).then(()=>r);return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net;
  }));
});
