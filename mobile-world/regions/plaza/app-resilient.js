(() => {
  'use strict';
  const T = THREE, owner = new AbortController(), meshes = new Set(), materials = new Set(), textures = new Set();
  const state = { id:'plaza', phase:'loading', light:'day', downloaded:0, prevented:0 };
  const keys = new Set(), buttonMap = new Map();
  const started = performance.now(), eye = 1.66;
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  let descriptor, heights, renderer, scene, camera, lighting, water, frame, disposed, current, pose, look, joystick;
  const c0 = new T.Color(), speed = 2.85, mapImages = new Map();
  let actors, shared, weather; /* MOBILE_RUN_JUMP_PLAZA_V1 */ let runJump=null,jumpOffset=0,solidCells=null,solidKey="";
  const reload = () => location.reload();

  function stop() {
    runJump?.stop();
    keys.clear();
    look = joystick = null;
    $('nub').style.transform = '';
  }
  function getState() {
    return { ...state, current, pose:pose && { ...pose }, weather:shared?.inspect(), info:renderer && { ...renderer.info.render, ...renderer.info.memory } };
  }
  function setLook(yaw, pitch) {
    pose.yaw = yaw;
    pose.pitch = Math.max(-1.23, Math.min(1.23,pitch));
  }
  async function goTo(id, restored=null) {
    const s=descriptor?.spots.find(p=>p.id===id);
    if(!s||disposed||!['ready','loading','switching'].includes(state.phase))return false;
    const p=restored||s,floor=heightAt(p.x,p.z,p.foot,.58);
    if(floor==null)return false;
    if(!restored&&current===id&&state.phase==='ready')return true;
    const token=++intent; stop(); state.phase='switching';
    $('loading').hidden=false;
    stage('准备 '+s.label+' 的附近场景…');
    target=p;
    try{ await ensureNear(p,token); }
    catch(e){ if(!disposed&&token===intent)fail(e); return false; }
    if(disposed||token!==intent)return false;
    pose={x:p.x,z:p.z,foot:floor,y:floor+eye,yaw:p.yaw,pitch:p.pitch};
    current=id; resetSize(); $('scope').textContent=s.label; WentaGameMenu.setLocation(s.label);
    if(s.id==='axis')shared?.setBlue(true);
    $('quick-shade').hidden=true;
    for(const [name,b] of buttonMap)b.setAttribute('aria-current',String(name===id));
    refreshSolids(true);
    paint(performance.now());
    state.phase='ready'; $('loading').hidden=true;
    return true;
  }
  function dispose() {
    if (disposed) return disposed;
    stop();
    intent++; owner.abort();
    runJump?.dispose();for(const b of batches.values())b.solids.dispose();
    batches.clear();
    owner.abort();
    cancelAnimationFrame(frame);
    disposed = { meshes:meshes.size, materials:materials.size, textures:textures.size };
    for (const g of meshes) g.dispose();
    for (const m of materials) m.dispose();
    for (const t of textures) t.dispose();
    meshes.clear();materials.clear();textures.clear();
    mapImages.clear();
    scene?.clear();
    if (renderer) {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    }
    heights = descriptor = null;
    state.phase = 'disposed';
    return disposed;
  }
  const positionEN=()=>pose?PlazaSite.en([pose.x,pose.z]):[-18.89835,-83.06255];
  async function restore(snapshot){
    if(!snapshot)return false;
    const cp=snapshot.pose,id=snapshot.current||'main';
    const valid=cp&&[['x',250],['z',240],['foot',10],['yaw',1e4],['pitch',1.23]].every(([k,m])=>Number.isFinite(cp[k])&&Math.abs(cp[k])<=m)&&heightAt(cp.x,cp.z,cp.foot,.16)!=null;
    if(!await goTo(id,valid?cp:null))return false;
    const w=snapshot.weather?.state;
    if(w){shared?.setWeather(w.weather);shared?.setBlue(w.blue);if(Number.isFinite(w.volume))shared?.setVolume(w.volume)}
    return true;
  }
  window.RegionAPI = { id:'plaza', stop, getState, goTo, restore, dispose,positionEN,setTrafficWorld:point=>actors?.setTraffic(point)||false };
  const event = (item,type,fn,options) => item.addEventListener(type,fn,{...options,signal:owner.signal});
  event(window,'pagehide',dispose,{once:true});
  window.addEventListener('pageshow',e => { if(e.persisted) reload(); });
  function stage(label) {
    $('progress').textContent=label;
    window.RegionHost?.stage?.(label);
  }
  function fail(error) {
    if(disposed||state.phase==='failed')return;
    state.phase='failed';
    state.error=String(error.message||error);
    stop();
    cancelAnimationFrame(frame);
    owner.abort();
    $('loading').hidden=false;
    $('retry').hidden=false;
    $('retry').textContent='重新加载';
    $('loading-back').hidden=false;
    stage('未能载入可走地面。'+state.error+' 可重试或返回全区。');
    window.RegionHost?.fail?.(state.error);
  }
  // Wall-clock boundary covers async fetch, decode and queued work. Synchronous
  // geometry jobs still yield at the existing mesh intervals.
  function deadline(label,ms,work){
    const ctl=new AbortController();
    let done=false,timer,resolve,reject;
    const pending=new Promise((ok,bad)=>{resolve=ok;reject=bad});
    function finish(error,value){
      if(done)return;
      done=true;clearTimeout(timer);owner.signal.removeEventListener('abort',abort);
      if(error){ctl.abort();reject(error)}else resolve(value);
    }
    const abort=()=>finish(new DOMException('Region disposed','AbortError'));
    if(owner.signal.aborted){abort();return pending}
    owner.signal.addEventListener('abort',abort,{once:true});
    const pulse=()=>{if(done)return;clearTimeout(timer);timer=setTimeout(()=>finish(Error(label+'超时')),ms)};
    pulse();
    Promise.resolve().then(()=>work(ctl.signal,pulse)).then(v=>finish(null,v),e=>finish(e));
    return pending;
  }
  async function request(file, method='arrayBuffer'){
    for(let attempt=0;attempt<2;attempt++){
      try{
        return await deadline('下载 '+file.split('/').at(-1)+' ',15000,async (signal,pulse)=>{
          const response=await fetch(file,{signal,cache:attempt?'reload':'default'});
          if(!response.ok)throw Error(file+' HTTP '+response.status);
          pulse();
          if(!response.body){
            const body=await response[method]();
            if(signal.aborted)throw new DOMException('Request aborted','AbortError');
            active();state.downloaded+=body.byteLength||body.size||0;return body;
          }
          const reader=response.body.getReader(),chunks=[];
          let size=0;
          const end=()=>{void reader.cancel().catch(()=>{})};
          signal.addEventListener('abort',end,{once:true});
          try{
            for(;;){
              const {done,value}=await reader.read();
              if(signal.aborted)throw new DOMException('Request aborted','AbortError');
              if(done)break;
              if(!value?.byteLength)continue;
              size+=value.byteLength;if(size>4194304){end();throw Error(file+' 超过分片大小限制')}
              chunks.push(value);pulse();
              state.transferred=(state.transferred||0)+value.byteLength;
              if(walkGate?.pending.has(file))walkGate.advance();
            }
          }finally{signal.removeEventListener('abort',end)}
          active();state.downloaded+=size;
          if(method==='blob')return new Blob(chunks,{type:response.headers.get('Content-Type')||''});
          const a=new Uint8Array(size);
          let i=0;for(const c of chunks){a.set(c,i);i+=c.byteLength}
          if(method==='json')return JSON.parse(new TextDecoder().decode(a));
          return a.buffer;
        });
      }catch(e){
        if(owner.signal.aborted||attempt)throw e;
      }
    }
  }
  async function imageFile(file){
    const blob=await request(file,'blob');
    return deadline('解码贴图 '+file+' ',5500,async signal=>{
      const url=URL.createObjectURL(blob);
      const img=new Image();
      const cancel=()=>{img.removeAttribute('src');URL.revokeObjectURL(url)};
      signal.addEventListener('abort',cancel,{once:true});
      try{
        img.src=url;
        if(typeof img.decode==='function')await img.decode();
        else if(!img.complete)await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject});
        if(signal.aborted||!img.naturalWidth)throw Error('贴图无法读取 '+file);
        return img;
      }finally{
        signal.removeEventListener('abort',cancel);URL.revokeObjectURL(url);
      }
    });
  }
  const batches=new Map(),inFlight=new Map(),cachedImages=new Map(),textureById=new Map(),readyKeys=new Set();
  let intent=0,target=null,batchRev=0,collisionRev=-1,loadingBackground=false,spawnTime=0,first=null,streamFailed=0;
  const nap=(ms=0)=>new Promise(resolve=>setTimeout(resolve,ms));
  function active(){if(owner.signal.aborted)throw new DOMException('Region disposed','AbortError')}
  function bounds(f){const [x,z]=f.id.split(',').map(Number),s=descriptor.size;return [x*s,z*s,(x+1)*s,(z+1)*s]}
  function distance(f,p){const [a,b,c,d]=bounds(f);return Math.hypot(Math.max(a-p.x,0,p.x-c),Math.max(b-p.z,0,p.z-d))}
  function readyAt(x,z,r=.5){
    const k=(Math.floor(x/descriptor.size))+','+(Math.floor(z/descriptor.size));
    if(!required.has(k))return false;
    return readyKeys.has(k)&&[-r,r].every(dx=>[-r,r].every(dz=>{
      const id=Math.floor((x+dx)/descriptor.size)+','+Math.floor((z+dz)/descriptor.size);
      return !required.has(id)||readyKeys.has(id)
    }));
  }
  const required=new Map();
  function createMaterials() {
    return descriptor.materials.map(m=>{
      const options={
        color:new T.Color().fromArray(m.c),map:null,side:m.side,vertexColors:m.color,
        transparent:m.alpha!==null,opacity:m.alpha??1,alphaTest:m.test,
        depthWrite:m.depthWrite,depthTest:m.depthTest,
        polygonOffset:!!m.offset,polygonOffsetFactor:m.offset?.[0]??0,polygonOffsetUnits:m.offset?.[1]??0
      };
      const material=m.unlit?new T.MeshBasicMaterial(options):new T.MeshStandardMaterial({
        ...options,roughness:m.rough,metalness:m.metal,
        emissive:new T.Color().fromArray(m.em||[0,0,0]),emissiveMap:null,emissiveIntensity:m.ei||0
      });
      material.name=m.name;
      material.userData.savedEmission=m.ei;
      materials.add(material);
      return material;
    });
  }
  function addGeometry(payload, record, mats) {
    if (record.pad) return;
    const {vc,ic,offset}=record;
    const pos=new Float32Array(payload,offset,vc*3);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(pos,3));
    geometry.setAttribute('normal',new T.BufferAttribute(new Int8Array(payload,offset+vc*12,vc*3),3,true));
    if(mats[record.mat].vertexColors)geometry.setAttribute('color',new T.BufferAttribute(new Uint8Array(payload,offset+vc*15,vc*3),3,true));
    geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(payload,offset+vc*20,vc*2),2));
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(payload,offset+vc*28,ic),1));
    geometry.computeBoundingSphere();
    meshes.add(geometry);
    const mesh=new T.Mesh(geometry,mats[record.mat]);
    mesh.renderOrder=record.order;
    mesh.userData.motionSolid=!mesh.material.transparent&&!mesh.material.alphaTest&&!/叶|芽|leaf|canopy/i.test(mesh.material.name);return mesh;
  }
  function heightAt(x,z,h,allow=.26) {
    const w=descriptor.walk, i=Math.round((x-w.extent[0])/w.step), j=Math.round((z-w.extent[1])/w.step);
    if(i<0||j<0||i>=w.width||j>=w.depth)return null;
    const n=(j*w.width+i)*2;
    let best=null, difference=allow;
    for(let k=n;k<n+2;k++){
      if(heights[k]===-32768)continue;
      const y=heights[k]/1000,d=Math.abs(y-h);
      if(d<=difference){difference=d;best=y}
    }
    return best;
  }
  function move(dx,dz) {
    const segments=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07));
    for(let i=0;i<segments;i++)for(const [a,b] of [[dx/segments,0],[0,dz/segments]]){
      if(!a&&!b)continue;
      const x=pose.x+a,z=pose.z+b,h=heightAt(x,z,pose.foot);
      if(h==null){state.prevented++;continue}
      if(!readyAt(x,z)){state.prevented++;state.boundary='附近地形在加载，请稍候';target=pose;continue}
      pose.x=x;pose.z=z;pose.foot=h;
    }
  }
  function resetSize() {
    camera.aspect=innerWidth/innerHeight;
    camera.fov=innerWidth<innerHeight?(descriptor?.spots.find(s=>s.id===current)?.portraitFov||79):58;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
    renderer.setSize(innerWidth,innerHeight);
  }
  function setLight(kind) {
    const palette = {
      day:{low:0xb6d8e9,high:0x548cc0,cloud:0xeaf4ff,fog:0xb4ced9,density:.0032,cover:.31,sun:0xffe7c6,sky:0xe4f1ff,ground:0x65705e,hemi:1.5,power:2.8,disk:1,evening:0},
      dusk:{low:0xe8b490,high:0x6381a7,cloud:0xc09b9d,fog:0xc3aa9c,density:.0043,cover:.37,sun:0xffc483,sky:0xebcbbb,ground:0x707986,hemi:1.48,power:2.25,disk:.8,evening:.85},
      night:{low:0x405974,high:0x111e36,cloud:0x2c4563,fog:0x334b63,density:.0043,cover:.37,sun:0xc3d9f4,sky:0xa2bbd8,ground:0x596f87,hemi:1.35,power:.8,disk:0,evening:0}
    };
    const p=palette[kind]; if(!p)return;
    const w=window.weatherScene;
    state.light=kind;
    w.low.value.set(p.low);w.high.value.set(p.high);w.cloud.value.set(p.cloud);w.evening.value=p.evening;w.disk.value=p.disk;w.cover.value=p.cover;
    scene.fog.color.set(p.fog);scene.fog.density=p.density;
    lighting.hemi.color.set(p.sky);lighting.hemi.groundColor.set(p.ground);lighting.hemi.intensity=p.hemi;
    lighting.sun.color.set(p.sun);lighting.sun.intensity=p.power;
    for (const m of materials) if(m.emissiveIntensity!==undefined)m.emissiveIntensity=(m.userData.savedEmission||0)*(kind==='night'?1:.25);
    water.uniforms.ambient.value.set(kind==='night'?0x233f57:kind==='dusk'?0x596b77:0x5e8490);
    water.uniforms.light.value.set(kind==='dusk'?0xffbb73:kind==='day'?0xdbeae2:0x667e93);
    document.getElementById('weather-options').hidden=true;
    return p;
  }
  function addWater() {
    const geometry=new T.PlaneGeometry(1250,1300);
    meshes.add(geometry);
    water=new T.ShaderMaterial({
      uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{clock:{value:0},ambient:{value:c0.clone()},light:{value:c0.clone()}}]),fog:true,
      vertexShader:`varying vec3 worldP;
      #include <fog_pars_vertex>
      void main(){worldP=(modelMatrix*vec4(position,1.)).xyz;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
      fragmentShader:`uniform float clock; uniform vec3 ambient,light;varying vec3 worldP;
      #include <fog_pars_fragment>
      void main(){vec3 v=normalize(cameraPosition-worldP);vec2 p=worldP.xz;float a=sin(p.x*.9+p.y*2.5+clock*1.3);float b=sin(p.y*3.7-p.x*.63+clock*.8);
       float fres=pow(1.-max(0.,v.y),4.);float streak=exp(-7.*abs(v.x+.57))*pow(max(0.,a*.45+b*.34+.21),5.);
       gl_FragColor=vec4(ambient*(.69+.34*fres+.025*a)+light*(.025*fres+.36*streak),1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
       #include <fog_fragment>
      }`
    });
    materials.add(water);
    const m=new T.Mesh(geometry,water);m.rotation.x=-Math.PI/2;m.position.set(-397,-1.12,0);scene.add(m);
  }
  function addControls() {
    const canvas=renderer.domElement, stick=$('stick');
    const axis=(e,r)=>[e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2];
    function drawStick(e){
      const [x,y]=axis(e,stick.getBoundingClientRect()),d=Math.hypot(x,y),gain=d>8?Math.min(1,(d-8)/24)/d:0;
      joystick.x=x*gain;joystick.y=y*gain;
      $('nub').style.transform='translate('+joystick.x*27+'px,'+joystick.y*27+'px)';
    }
    event(stick,'pointerdown',e=>{if(joystick)return;stick.setPointerCapture(e.pointerId);joystick={id:e.pointerId,x:0,y:0}});
    event(stick,'pointermove',e=>{if(joystick?.id===e.pointerId)drawStick(e)});
    for (const type of ['pointerup','pointercancel','lostpointercapture'])event(stick,type,e=>{if(joystick?.id===e.pointerId){joystick=null;$('nub').style.transform=''}});
    event(canvas,'pointerdown',e=>{if(look)return;canvas.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY}});
    event(canvas,'pointermove',e=>{if(look?.id!==e.pointerId)return;setLook(pose.yaw-(e.clientX-look.x)*.005,pose.pitch-(e.clientY-look.y)*.004);look.x=e.clientX;look.y=e.clientY});
    for(const type of ['pointerup','pointercancel','lostpointercapture']) event(canvas,type,e=>{if(look?.id===e.pointerId)look=null});
    event(window,'keydown',e=>{if($('quick-shade').hidden&&!WentaGameMenu.isOpen()&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){keys.add(e.code);if(e.code.startsWith('Arrow'))e.preventDefault()}});
    event(window,'keyup',e=>keys.delete(e.code));
    event(window,'resize',resetSize);
    event(window,'blur',stop);
    event(document,'visibilitychange',()=>{if(document.hidden)stop()});
    $('weather-toggle').onclick=()=>$('weather-options').hidden=!$('weather-options').hidden;
    for(const [id,preset] of Object.entries({day:'sunny',cloudy:'cloudy',rain:'rain',fog:'fog',dusk:'sunset'})){
      $(id).onclick=()=>shared.setWeather(preset);
    }
    $('night').onclick=()=>shared.setBlue(!shared.state.blue);
    $('districtMap').onclick=()=>$('mapCard').hidden=false;
    installGameMenu({
      views:[],spots:descriptor.spots.map(s=>({name:s.label,id:s.id,pt:[s.x,s.z]})),
      at:()=>[pose?.x||0,pose?.z||0],go:s=>goTo(s.id),jump:()=>false,stop,
      closeWeather:()=>$('weather-options').hidden=true,atlas:[{id:'plaza',names:descriptor.spots.map(s=>s.label)}]
    });
    const guide=document.querySelectorAll('.gm-native')[4];
    if(guide)guide.innerHTML='<p>左侧摇杆走动，滑动场景转头。电脑可用方向键、WASD 或拖动视角。</p><p>地点可回中兴路入口，也能去上下层、花环、景墙、南排和本区步道。分区外由总入口切换。</p>';
    for(const s of descriptor.spots)for(const list of [$('point-list'),$('quick-points')]){
      const button=document.createElement('button');button.textContent=s.label;button.dataset.spawn=s.id;
      button.onclick=async()=>{if(await goTo(s.id)){WentaGameMenu.close();$('point-toggle').focus({preventScroll:true})}};
      list.append(button);if(list.id==='quick-points')buttonMap.set(s.id,button);
    }
    $('point-toggle').onclick=()=>{stop();$('quick-shade').hidden=false};
    $('quick-close').onclick=()=>$('quick-shade').hidden=true;
    event($('quick-shade'),'click',e=>{if(e.target===$('quick-shade'))$('quick-shade').hidden=true});
    document.body.dataset.mode='walk';
  }
  let prior=0,lastHint=0;
  function animate(now) {
    if(disposed)return;
    const dt=Math.min(.045,(now-(prior||now))/1000),before=state.prevented;prior=now;
    if(state.phase==='ready'&&!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen()){
      const down=(...k)=>Number(k.some(key=>keys.has(key)));
      const f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-(joystick?.y||0);
      const s=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+(joystick?.x||0);
      const unit=speed*dt/Math.max(1,Math.hypot(f,s));
      if(runJump){refreshSolids();runJump.update(dt,{f,s,yaw:pose.yaw})}else if(f||s)move((s*Math.cos(pose.yaw)-f*Math.sin(pose.yaw))*unit,(-s*Math.sin(pose.yaw)-f*Math.cos(pose.yaw))*unit);
    }
    if(state.prevented>before&&now-lastHint>1500){
      lastHint=now;
      const near=pose.x<descriptor.walk.extent[0]+1||pose.x>descriptor.walk.extent[2]-1||pose.z<descriptor.walk.extent[1]+1||pose.z>descriptor.walk.extent[3]-1;
      $('scope').textContent=near?'已到广场分区边界':state.boundary||'实体与高差请绕行';
    } else if(now-lastHint>1900&&lastHint){
      $('scope').textContent=descriptor.spots.find(x=>x.id===current).label;
      lastHint=0;state.boundary=null;
    }
    pose.y+=(pose.foot+eye-pose.y)*(1-Math.exp(-18*dt));
    paint(now,dt);
    if(state.frames%12===0)void background();
    frame=requestAnimationFrame(animate);
  }
  function paint(now,dt=0){
    camera.position.set(pose.x,pose.y+jumpOffset,pose.z);
    camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ');
    water.uniforms.clock.value=now*.001;
    shared?.update(dt);
    if(actors&&!state.actorError){try{actors.before(now,pose,weather?.state().rain||0)}catch(e){state.actorError=String(e.stack||e)}}
    try { renderer.render(scene,camera); }
    finally { actors?.after(); }
    if(state.frames%24===0&&actors)state.actors=actors.stats();
    state.frames=(state.frames||0)+1;
  }
  async function boot() {
    $('retry').onclick=reload;
    if(window.RegionHost){
      $('loading-back').hidden=false;
      if(typeof window.RegionHost.home==='function')$('loading-back').onclick=e=>{e.preventDefault();window.RegionHost.home()};
    }
    descriptor=await request('stream-scene.json?v=9116d39d81ca','json');
    stage('加载广场、戏台和沿街材质…');
    renderer=new T.WebGLRenderer({antialias:false,powerPreference:'low-power'});
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.shadowMap.enabled=false;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.10;
    $('world').append(renderer.domElement);
    event(renderer.domElement,'webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);stop();fail(Error('图形上下文中断'))});
    scene=new T.Scene();
    camera=new T.PerspectiveCamera(72,innerWidth/innerHeight,.18,670);
    resetSize();
    window.weatherScene={low:{value:new T.Color()},high:{value:new T.Color()},cloud:{value:new T.Color()},cover:{value:.36},evening:{value:0},disk:{value:1},clock:{value:0}};
    lighting=evening(T,scene,renderer);lighting.sun.castShadow=false;lighting.follow(new T.Vector3(-24,1,0),true);
    const existing=new Set();
    scene.traverse(o=>{if(o.geometry)meshes.add(o.geometry);if(o.material&&!existing.has(o.material)){materials.add(o.material);existing.add(o.material)}});
    addWater();
    for(const f of descriptor.files){
      if(!required.has(f.id))required.set(f.id,[]);
      required.get(f.id).push(f);
    }
    mats=createMaterials();
    if(typeof DecompressionStream!=='function')throw Error('此浏览器不支持本区 gzip 解压，请升级系统浏览器');
    stage('读取双层地面和碰撞…');
    heights=new Int16Array(await unpack(descriptor.walk.zipped,descriptor.walk.rawBytes));
    if(heights.length!==descriptor.walk.width*descriptor.walk.depth*2)throw Error('通行采样长度不符');
    weather=installPlazaWeather({T,scene,camera,owner,materials,meshes,setLight,pose:()=>pose,renderSun:()=>lighting,positionEN,stop});
    shared=weather.api;
    window.PlazaMobileWorld=shared;
    addControls();
    let saved=null;
    if(q.get('restore')==='1')try{saved=JSON.parse(sessionStorage.getItem('sd6:pose:plaza'))}catch{}
    const id=q.get('spawn')||saved?.current||'main';
    const ok=saved?await restore(saved):await goTo(id);
    if(!ok){if(state.phase==='failed'||disposed)return;throw Error('入口不在可走地面内');}
    first={ms:Math.round(performance.now()-started),bytes:state.downloaded,parts:batches.size,geometries:meshes.size,frame:renderer.info.render.frame};
    state.firstPlayable=first;state.readyMS=first.ms;performance.mark('plaza-first-playable');spawnTime=performance.now();
    frame=requestAnimationFrame(animate);
    await window.RegionHost?.ready?.();
    if(disposed)return;
  }

  let mats;
  async function unpack(file,expected){
    const packet=await request(file);
    const head=new Uint8Array(packet,0,Math.min(2,packet.byteLength));
    if(head[0]!==31||head[1]!==139)throw Error(file+' 的 gzip 文件内容无效');
    const data=await deadline('解压 '+file.split('/').at(-1)+' ',9500,async signal=>{
      const decoder=new DecompressionStream('gzip');
      const stream=new Blob([packet]).stream().pipeThrough(decoder,{signal});
      return new Response(stream).arrayBuffer();
    });
    active();if(data.byteLength!==expected)throw Error(file+' 解压长度不符');
    return data;
  }
  function acquire(id){
    if(id<0)return Promise.resolve(null);
    if(textureById.has(id))return textureById.get(id);
    const t=descriptor.textures[id],file=descriptor.textureFiles[t.image];
    if(!file)return Promise.resolve(null);
    if(!cachedImages.has(t.image))cachedImages.set(t.image,imageFile(file.name).catch(e=>{cachedImages.delete(t.image);throw e}));
    const job=cachedImages.get(t.image).then(image=>{
      active(); const tex=new T.Texture(image);
      tex.flipY=t.flipY;tex.wrapS=t.wrapS;tex.wrapT=t.wrapT;if(t.srgb)tex.colorSpace=T.SRGBColorSpace;
      tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());tex.matrixAutoUpdate=false;tex.matrix.fromArray(t.m);
      tex.needsUpdate=true;textures.add(tex);return tex;
    }).catch(e=>{textureById.delete(id);throw e});
    textureById.set(id,job);return job;
  }
  const queue=[];let running=0;
  function pump(){
    while(running<4&&queue.length&&!disposed){
      queue.sort((a,b)=>b.priority-a.priority);
      const j=queue.shift();running++;
      transfer(j.f).then(j.res,j.rej).finally(()=>{running--;pump()});
    }
  }
  const pendingMaterials=new Set(),materialActive=new Set(),materialRetry=new Map(),maskByMaterial=new Map();
  let materialWorkers=0;
  function queueMaterials(ids){
    for(const id of ids)if(!materialActive.has(id)&&!materialRetry.has(id))pendingMaterials.add(id);
    pumpMaterials();
  }
  async function dress(id){
    const spec=descriptor.materials[id],mat=mats[id];
    const [map,em]=await Promise.all([acquire(spec.map),acquire(spec.emMap??-1)]);
    active();
    if(mat.map!==map||em&&mat.emissiveMap!==em){mat.map=map;if(em)mat.emissiveMap=em;mat.needsUpdate=true}
    for(const mesh of maskByMaterial.get(id)||[])mesh.visible=true;
    maskByMaterial.delete(id);
  }
  function pumpMaterials(){
    while(!disposed&&!owner.signal.aborted&&materialWorkers<3&&pendingMaterials.size){
      const id=pendingMaterials.values().next().value;
      pendingMaterials.delete(id);materialActive.add(id);materialWorkers++;
      dress(id).then(()=>{materialRetry.delete(id)},error=>{
        if(owner.signal.aborted)return;
        const old=materialRetry.get(id);
        materialRetry.set(id,{attempt:(old?.attempt||0)+1,at:performance.now()+1500});
        state.textureError=String(error.message||error);
      }).finally(()=>{materialWorkers--;materialActive.delete(id);pumpMaterials()});
    }
  }
  async function transfer(f){
    const data=await unpack(f.file,f.rawBytes),group=new T.Group(),detail=[];
    for(let i=0;i<f.meshes.length;i++){
      active();const record=f.meshes[i],mesh=addGeometry(data,record,mats);group.add(mesh);
      if(mesh.userData.motionSolid)detail.push(mesh);
      if(mesh.material.alphaTest>0&&descriptor.materials[record.mat].map>=0&&!mesh.material.map){
        mesh.visible=false;
        if(!maskByMaterial.has(record.mat))maskByMaterial.set(record.mat,new Set());
        maskByMaterial.get(record.mat).add(mesh);
      }
      if(i%15===14)await nap();
    }
    await nap();active();
    const groups=[];
    try{
      let windowStart=performance.now();
      for(let i=0;i<detail.length;i+=4){
        active();const t=performance.now();
        groups.push(createMobileSolidCells(T,detail.slice(i,i+4)));
        state.maxCollisionBuildMS=Math.max(state.maxCollisionBuildMS||0,Math.round(performance.now()-t));
        if(performance.now()-windowStart>12){await nap();windowStart=performance.now()}
      }
      active();
    }catch(e){for(const g of groups)g.dispose();throw e}
    const solids={at:(x,z)=>groups.flatMap(g=>g.at(x,z)),dispose:()=>groups.forEach(g=>g.dispose())};
    scene.add(group);batches.set(f.file,{group,solids,f});
    if(required.get(f.id).every(r=>batches.has(r.file)))readyKeys.add(f.id);
    batchRev++;state.loadedParts=batches.size;
    queueMaterials(f.materials);
  }
  function load(f,priority){
    if(batches.has(f.file))return Promise.resolve();
    if(inFlight.has(f.file)){const a=queue.find(j=>j.f===f);if(a)a.priority=Math.max(priority,a.priority);return inFlight.get(f.file)}
    const p=new Promise((res,rej)=>{queue.push({f,priority,res,rej});pump()}).finally(()=>inFlight.delete(f.file));
    inFlight.set(f.file,p);return p;
  }
  owner.signal.addEventListener('abort',()=>{
    for(const j of queue.splice(0))j.rej(new DOMException('Region disposed','AbortError'));
    target=null;cachedImages.clear();textureById.clear();pendingMaterials.clear();materialRetry.clear();maskByMaterial.clear();
  },{once:true});
  const prioritized=p=>descriptor.files.slice().sort((a,b)=>distance(a,p)-distance(b,p));
  const axisPriority=new Set();let walkGate=null;
  async function ensureNear(p,token){
    const main=descriptor.spots.find(s=>s.id==='main');
    const axial=Math.hypot(p.x-main.x,p.z-main.z)<2;
    axisPriority.clear();
    const pieces=prioritized(p).filter(f=>{
      if(distance(f,p)<=22)return true;
      if(axial){const [x,z]=bounds(f);if(x>=-24&&x<146&&z>=-48&&z<=0)axisPriority.add(f.file)}
      return false;
    });
    if(!pieces.length)throw Error('此落点无可用附近几何');
    let done=pieces.filter(f=>batches.has(f.file)).length,last=-Infinity;
    const show=force=>{
      if(token!==intent||owner.signal.aborted||!force&&performance.now()-last<450)return;
      last=performance.now();
      state.startupProgress={ready:done,total:pieces.length};
      stage('准备可走地面 '+done+' / '+pieces.length+' 块 · '+((state.transferred||state.downloaded)/1048576).toFixed(1)+' MiB');
    };
    show(true);
    await deadline('此地点可走地面长时间没有进展，',36000,async (_signal,pulse)=>{
      const pending=new Set(pieces.filter(f=>!batches.has(f.file)).map(f=>f.file));
      const gate={pending,advance(){pulse();show(false)}};
      walkGate=gate;
      try{
        await Promise.all(pieces.map((f,i)=>{
          if(!pending.has(f.file))return Promise.resolve();
          return load(f,1000-i).then(()=>{done++;pending.delete(f.file);pulse();show(true)});
        }));
      }finally{if(walkGate===gate)walkGate=null}
    });
    active();if(token===intent&&!readyAt(p.x,p.z))throw Error('脚下碰撞分片未齐备');
    // Main-axis facades improve first view. They can never hold the walk gate.
    const view=prioritized(p).filter(f=>axisPriority.has(f.file));
    if(view.length&&token===intent){
      stage('脚下地面已齐备，补中轴远景…');
      const soon=Promise.allSettled(view.map((f,i)=>load(f,180-i)));
      await Promise.race([soon,nap(1300)]);
    }
  }
  function refreshSolids(force=false){
    const cell=6,r=.4;const k=[Math.floor((pose.x-r)/cell),Math.floor((pose.x+r)/cell),Math.floor((pose.z-r)/cell),Math.floor((pose.z+r)/cell)].join(',');
    if(!force&&solidKey===k&&collisionRev===batchRev)return;
    const local=Array.from(batches.values()).filter(b=>{
      const [a,c,d,e]=b.f.bounds;
      return pose.x>=a-.45&&pose.x<=d+.45&&pose.z>=c-.45&&pose.z<=e+.45
    }).flatMap(b=>b.solids.at(pose.x,pose.z));
    if(!local.length){if(runJump){runJump.dispose();runJump=null}return}
    if(runJump)runJump.refreshSolids(local);
    else {
      runJump=connectPlazaRunJump({T,solids:local,pose:()=>pose,nativeMove:move,nativeStepHeight:(x,z,h)=>readyAt(x,z)?heightAt(x,z,h):null,mode:()=> 'walk',
        enabled:()=>state.phase==='ready'&&!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen(),
        clearNativeInput:()=>{keys.clear();look=joystick=null;$('nub').style.transform=''},setJumpOffset:v=>jumpOffset=v});
      globalThis.PlazaRunJump=runJump;runJump.getPose=()=>({...pose});state.runJump='ready';
    }
    solidKey=k;collisionRev=batchRev;
  }
  async function addActors(){
    if(actors||state.actorLoading)return;
    state.actorLoading=true;
    for(const src of ['loader.js','actor-source.js','actors.js']){
      active();
      await new Promise((resolve,reject)=>{
        const s=document.createElement('script');
        const abort=()=>{s.remove();reject(new DOMException('Region disposed','AbortError'))};
        s.onload=()=>{owner.signal.removeEventListener('abort',abort);resolve()};
        s.onerror=()=>{owner.signal.removeEventListener('abort',abort);reject(Error(src+' 加载失败'))};
        owner.signal.addEventListener('abort',abort,{once:true});s.src=src;document.head.append(s);
      });
    }
    active();actors=installPlazaActors({T,scene,request,footAt:heightAt,owner,materials,meshes,textures});
    await actors.ready;active();state.actors=actors.stats();
  }
  async function background(){
    if(disposed||loadingBackground||state.phase!=='ready'||document.hidden||performance.now()-spawnTime<850)return;
    for(const [id,r] of materialRetry)if(r.at<=performance.now()&&r.at!==Infinity&&r.attempt<3&&!materialActive.has(id)){pendingMaterials.add(id);r.at=Infinity}
    pumpMaterials();
    loadingBackground=true;
    try{
      const p=pose||target, f=prioritized(p).find(f=>!batches.has(f.file)&&!inFlight.has(f.file));
      // Keep the walking corridor ahead of people and distant detail.
      if(f&&distance(f,p)<=38){await load(f,50);return}
      if(!actors&&!state.actorLoading){void addActors().catch(e=>{if(!disposed)state.actorError=String(e.message||e)});return}
      if(f&&streamFailed<2)await load(f,10);
    }catch(e){if(!disposed){streamFailed++;state.backgroundError=String(e.message||e)}}
    finally{loadingBackground=false}
  }
  boot().catch(fail);
})();







