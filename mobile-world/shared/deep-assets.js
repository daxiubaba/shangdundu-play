(() => {
  const script = document.currentScript.src;
  const cacheReady = window.RegionAssetCacheReady ?? Promise.resolve();
  async function batch(jobs, signal) {
    const own = new AbortController();
    const combined = AbortSignal.any([signal, own.signal]);
    try { return await Promise.all(jobs.map(job => job(combined))); }
    catch (error) { own.abort(error); throw error; }
  }
  async function read(url, signal, type) {
    for (let attempt=0;;attempt++) {
      try {
        const r = await fetch(url, {signal});
        if (!r.ok) throw Error(url+' HTTP '+r.status);
        if (type === 'gzipJSON' || type === 'gzip') {
          const decoded = new Response(r.body.pipeThrough(new DecompressionStream('gzip')));
          return await decoded[type === 'gzip' ? 'arrayBuffer' : 'json']();
        }
        return await r[type]();
      } catch (error) {
        signal.throwIfAborted();
        if (attempt || /HTTP 4/.test(error.message)) throw error;
      }
    }
  }
  async function model(entry, signal) {
    const [bytes,{MeshoptDecoder}] = await batch([
      s=>read(entry.file,s,'gzip'),
      ()=>import(new URL('meshopt_decoder.mjs',script).href)
    ],signal);
    if (bytes.byteLength !== entry.raw) throw Error('模型长度不符');
    return new ParkGLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'');
  }
  async function images(names, signal) {
    return Object.fromEntries(await batch([...new Set(names)].map(url=>async s=>{
      const bytes=await read(url,s,'blob'), objectURL=URL.createObjectURL(bytes), image=new Image();
      try {
        image.src=objectURL;
        await image.decode();
        s.throwIfAborted();
        return [url,image];
      } finally { URL.revokeObjectURL(objectURL); }
    }), signal));
  }
  function stick(element, update) {
    let active=null, x=0, y=0;
    element.onpointerdown = e => {
      if (active!==null || e.button!==0) return;
      active=e.pointerId; x=e.clientX; y=e.clientY;
      element.setPointerCapture(active);
      update([0,0]);
    };
    element.onpointermove = e => {
      if (e.pointerId!==active) return;
      const dx=e.clientX-x, dy=e.clientY-y, r=Math.hypot(dx,dy);
      const t=Math.min(1,Math.max(0,(r-7)/31));
      const speed=t*t*(3-2*t);
      update(r ? [dx/r*speed,dy/r*speed] : [0,0]);
    };
    element.onpointerup=element.onpointercancel=element.onlostpointercapture=e=>{
      if(e.pointerId===active){active=null;update([0,0]);}
    };
  }
  window.DeepAssets={cacheReady,batch,read,model,images,stick};
})();
