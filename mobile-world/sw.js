const version='6586e0af83d308a94d5b', scope=self.registration.scope, prefix='deep-mobile:'+scope+':', key=prefix+version;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const oldRegions=['plaza','river'].map(id=>'sd-region:'+new URL('regions/'+id+'/',scope).href+':');
  for(const k of await caches.keys())if((k.startsWith(prefix)&&k!==key)||oldRegions.some(p=>k.startsWith(p)))await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||!url.href.startsWith(scope)||url.pathname.endsWith('/sw.js')||req.headers.has('Range'))return;
  event.respondWith((async()=>{
    const client=event.clientId&&await self.clients.get(event.clientId);
    const page=client?.url||(req.referrer.startsWith(scope)?req.referrer:null);
    if(url.searchParams.get('sw')==='0'||page&&new URL(page).searchParams.get('sw')==='0')return fetch(req,{cache:'reload'});
    const store=await caches.open(key).catch(()=>null);
    const cached=await store?.match(req).catch(()=>null);
    if(cached)return cached;
    const response=await fetch(req);
    if(store&&response.ok&&response.type==='basic')event.waitUntil(store.put(req,response.clone()).catch(()=>{}));
    return response;
  })());
});
