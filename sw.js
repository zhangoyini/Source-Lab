const cacheName='source-lab-shell-v1';
const shell=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','Source-Workbook.md'];
const url=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(shell.map(p=>new Request(url(p),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('source-lab-shell-')&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request, u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 let path=shell.find(p=>url(p)===u.origin+u.pathname);
 if(url('./')===u.origin+u.pathname)path='index.html';
 if(!path)return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName),key=url(path);
  try{
   const live=await fetch(r,{cache:'no-cache'});
   if(live.ok&&!live.redirected){await cache.put(key,live.clone()).catch(()=>{});return live}
   return await cache.match(key)||live;
  }catch{return await cache.match(key)||Response.error()}
 })())
});
