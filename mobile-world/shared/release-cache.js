(() => {
  const url=new URL('../sw.js',document.currentScript.src);
  const disabled=new URLSearchParams(location.search).get('sw')==='0';
  const service=navigator.serviceWorker;
  if(disabled||!service){window.RegionAssetCacheReady=Promise.resolve();return;}
  window.RegionAssetCacheReady=new Promise(resolve=>{
    const done=()=>{clearTimeout(timer);service.removeEventListener('controllerchange',changed);resolve();};
    const changed=()=>{if(service.controller?.scriptURL===url.href)done();};
    const timer=setTimeout(done,2000);
    service.addEventListener('controllerchange',changed);
    (async()=>{
      const parent=new URL('.',url), legacy=new Set(['regions/plaza/cache-v2-sw.js','regions/river/cache-v2-sw.js'].map(p=>new URL(p,parent).href));
      for(const reg of await service.getRegistrations()){
        if([reg.active,reg.waiting,reg.installing].some(w=>legacy.has(w?.scriptURL)))await reg.unregister();
      }
      await service.register(url);
      changed();
    })().catch(done);
  });
})();
