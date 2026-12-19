(() => {
  'use strict';
  const T = THREE, owner = new AbortController(), meshes = new Set(), materials = new Set(), textures = new Set();
  const state = { id:'city', phase:'loading', light:'day', downloaded:0, prevented:0 };
  const keys = new Set(), buttonMap = new Map();
  const started = performance.now(), eye = 1.66;
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  /* STREET_RUN_JUMP_V1 */let runJump=null;let jumpOffset=0;let shared=null,mode="walk",lift=0;let descriptor, heights, renderer, scene, camera, lighting, water, frame, disposed, current, pose, look, joystick;
  /* PC_CORE_NEAR_V1 */let core=null,coreStaging=null,coreNavEpoch=0,coreRetryNavigation=null,coreRetryButton=null;function createCoreStream({plan,loadPart,afterBatch=()=>{},signal,status=()=>{}}){
 const loaded=new Set(),pending=new Map(),zones=[];let chain=Promise.resolve(),restPromise=null,navigating=0,waiters=[],all=false,stopped=false;
 const live=()=>{if(stopped||signal?.aborted)throw new DOMException('退出旧核心','AbortError')};
 const boundsDistance=(x,z,b)=>Math.hypot(Math.max(b[0]-x,0,x-b[2]),Math.max(b[1]-z,0,z-b[3]));
 const at=(id,x,z)=>{const known=plan.spots.find(s=>s.id===id&&Math.hypot(s.x-x,s.z-z)<.01);return known||{id,x,z,parts:plan.bounds.flatMap((boxes,i)=>boxes.some(b=>boundsDistance(x,z,b)<=plan.radius)?[i]:[]),distances:plan.bounds.map(boxes=>Math.min(...boxes.map(b=>boundsDistance(x,z,b))))}};
 const stats=()=>({loaded:loaded.size,total:plan.files.length,bytes:[...loaded].reduce((n,i)=>n+plan.files[i].bytes,0),all,navigating,zones:zones.map(z=>({id:z.id,x:z.x,z:z.z,r:z.r}))});
 const notify=(stage,extra={})=>status(stage,{...stats(),...extra});
 function ensure(i){live();if(loaded.has(i))return Promise.resolve();if(pending.has(i))return pending.get(i);const task=chain.then(async()=>{live();if(loaded.has(i))return;await loadPart(i);live();loaded.add(i);notify('part',{part:i})});chain=task.catch(()=>{});pending.set(i,task);task.finally(()=>pending.delete(i)).catch(()=>{});return task}
 async function prepare(id,x,z,valid=()=>true){live();navigating++;const check=()=>{live();if(!valid())throw new DOMException('落点准备已过期','AbortError')};try{const s=at(id,x,z);for(const i of s.parts){check();await ensure(i)}check();await afterBatch();check();const missing=s.distances.filter((v,i)=>!loaded.has(i)),r=missing.length?Math.max(0,Math.min(...missing)-3):1e9;const old=zones.findIndex(z=>z.id===id);if(old>=0)zones.splice(old,1);zones.push({id,x,z,r});if(loaded.size===plan.files.length)all=true;notify('near-ready');return stats()}finally{navigating--;if(!navigating){waiters.splice(0).forEach(f=>f())}}}
 function rest(){if(restPromise)return restPromise;restPromise=(async()=>{notify('loading');try{for(let i=0;i<plan.files.length;i++){live();while(navigating){await new Promise(r=>waiters.push(r));live()}await ensure(i)}live();await afterBatch();live();all=true;notify('ready');return stats()}catch(e){notify(e.name==='AbortError'?'cancelled':'failed',{error:e.message});throw e}finally{restPromise=null}})();return restPromise}
 const abort=()=>waiters.splice(0).forEach(f=>f());signal?.addEventListener('abort',abort,{once:true});
 return{dispose(){if(stopped)return;stopped=true;all=false;zones.length=0;loaded.clear();pending.clear();waiters.splice(0).forEach(f=>f());loadPart=async()=>{throw new DOMException('已退出','AbortError')};afterBatch=()=>{};status=()=>{}},prepare,rest,allows:(x,z)=>all||zones.some(s=>Math.hypot(x-s.x,z-s.z)<=s.r),stats,has:i=>loaded.has(i)};
}

  function coreRetryStatus(){if(disposed)return;const failed=state.coreDetails==='failed'||!!state.coreNavigationError;if(failed&&!coreRetryButton){const b=document.createElement('button');b.id='core-retry';b.type='button';b.onclick=async()=>{b.disabled=true;try{await(state.coreNavigationError&&coreRetryNavigation?coreRetryNavigation():core.rest()).catch(()=>false)}finally{if(!disposed){b.disabled=false;coreRetryStatus()}}};/* CORE_LOADING_UI_GLUE_V1 */(document.querySelector('[data-gm-panel=travel]')?.parentElement||document.querySelector('.gm-native')||$('modes').parentElement).append(b);coreRetryButton=b}if(coreRetryButton){coreRetryButton.hidden=!failed||state.phase==='preparing';coreRetryButton.textContent=coreRetryButton.disabled?'正在补齐街区…':state.coreNavigationError?'重试前往所选位置':'重试补齐街区'}}
  function coreRefresh(){if(!jumpProbe)return;const next=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.attributes.position&&!o.material?.isShaderMaterial&&!/leaf|leaves|foliage|water|grass/i.test(o.name+' '+o.material?.name))next.push(o)});scene.updateMatrixWorld(true);jumpProbe.refresh(next)}
  function coreNavigate(id,x,z,apply){const token=++coreNavEpoch;stop();state.phase='preparing';state.pendingCore=id;state.coreNavigationError=null;coreRetryStatus();const retry=()=>coreNavigate(id,x,z,apply);coreRetryNavigation=retry;return core.prepare(id,x,z,()=>!disposed&&token===coreNavEpoch).then(()=>{if(disposed||token!==coreNavEpoch)return false;state.phase='ready';state.pendingCore=null;return apply()}).catch(e=>{if(disposed||token!==coreNavEpoch)return false;state.phase='ready';state.pendingCore=null;if(e.name!=='AbortError'){state.coreNavigationError=e.message;$('scope').textContent='目标街区未备齐，保留当前位置，可重试';coreRetryStatus()}return false})}
  const c0 = new T.Color(), speed = 2.85, mapImages = new Map();
  const reload = () => location.reload();

  function stop() {runJump?.stop();
    keys.clear();lift=0;
    look = joystick = null;
    $('nub').style.transform = '';
  }
  function getState() {
    return { ...state, mode, weather:shared?.inspect().state, current, pose:pose && { ...pose }, info:renderer && { ...renderer.info.render, ...renderer.info.memory } };
  }
  function setLook(yaw, pitch) {
    pose.yaw = yaw;
    pose.pitch = Math.max(-1.23, Math.min(1.23,pitch));
  }
  function goTo(id) {
    const s = descriptor?.spots.find(p => p.id === id);
    if(s&&core&&['ready','preparing'].includes(state.phase)&&s.backend==='legacy'&&!core.allows(s.x,s.z)){return coreNavigate(id,s.x,s.z,()=>goTo(id))}if(s&&state.phase==='preparing'){coreNavEpoch++;state.phase='ready';state.pendingCore=null;stop()}
    if (!s || state.phase !== 'ready') return false;if(s.backend&&s.backend!=='legacy'){dispose();location.replace('../index.html?spawn='+encodeURIComponent(s.id));return true}
    stop();
    const floor = heightAt(s.x,s.z,s.foot,.58);
    if (floor == null) return false;
    pose = { x:s.x, z:s.z, foot:floor, y:floor+eye, yaw:s.yaw, pitch:s.pitch };
    current = id;
    resetSize();
    $('scope').textContent = s.label;
    WentaGameMenu.setLocation(s.label);
    $('quick-shade').hidden = true;
    for (const [name,b] of buttonMap) b.setAttribute('aria-current',String(name===id));
    return true;
  }
  function dispose() {coreNavEpoch++;core?.dispose();coreRetryButton?.remove();coreRetryButton=null;
    if (disposed) return disposed;
    stop();
    runJump?.dispose();jumpProbe?.dispose();owner.abort();shared?.dispose();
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
  window.RegionAPI = { id:'city', stop, getState, goTo, dispose,restore(s){if(!s?.pose)return false;const a=s.pose;if(!['x','z','foot','yaw','pitch'].every(k=>Number.isFinite(a[k])))return false;const f=heightAt(a.x,a.z,a.foot,.58);if(f==null)return false;stop();pose={...a,foot:f,y:f+eye};current=s.current;mode=['walk','air'].includes(s.mode)?s.mode:'walk';shared?.setMode(mode);if(s.weather){shared?.setWeather(s.weather.weather);shared?.setBlue(s.weather.blue)}state.light=s.light||'day';resetSize();WentaGameMenu.setLocation(descriptor.spots.find(v=>v.id===current)?.label||'河滨广场');return true} };
  const nativeCoreRestore=RegionAPI.restore;RegionAPI.restore=function(s){const a=s?.pose;if(!a||!['x','z','foot','yaw','pitch'].every(k=>Number.isFinite(a[k]))||!core||!['ready','preparing'].includes(state.phase))return false;if(!core.allows(a.x,a.z)){return coreNavigate(s.current||'restore',a.x,a.z,()=>nativeCoreRestore(s))}coreNavEpoch++;state.phase='ready';return nativeCoreRestore(s)};RegionAPI.retryCoreNavigation=()=>coreRetryNavigation?.();
  const event = (item,type,fn,options) => item.addEventListener(type,fn,{...options,signal:owner.signal});
  event(window,'pagehide',dispose,{once:true});
  window.addEventListener('pageshow',e => { if(e.persisted) reload(); });
  function stage(label) {
    $('progress').textContent=label;
    window.RegionHost?.stage?.(label);
  }
  function fail(error) {
    if (disposed) return;
    state.phase='failed';
    state.error = String(error.message||error);
    $('loading').hidden=false;
    $('retry').hidden=false;
    stage('载入中断。'+state.error+' 请重试，或返回全区选择其他地点。');
    window.RegionHost?.fail?.(state.error);
  }
  async function request(file, method='arrayBuffer') {
    const res=await fetch(file,{signal:owner.signal});
    if (!res.ok) throw Error(file+' '+res.status);
    const body=await res[method]();
    state.downloaded+=body.byteLength || body.size || 0;
    return body;
  }
  async function imageFile(file) {
    const bomb = URL.createObjectURL(await request(file,'blob'));
    try {
      const img=new Image();
      img.src=bomb;
      await img.decode();
      return img;
    } finally { URL.revokeObjectURL(bomb); }
  }
  async function imagePool(files) {
    let next=0, count=0;
    await Promise.all(Array.from({length:5},async()=>{
      for(let i=next++;i<files.length;i=next++){
        const file=files[i];
        if(file) mapImages.set(i,await imageFile('cold/'+file.name));
        if(++count%12===0)stage('加载路面与店铺贴图 '+count+'/'+files.length);
      }
    }));
  }
  function createMaterials() {
    const maps=descriptor.textures.map(t=>{
      const image=mapImages.get(t.image);
      if(!image)return null;
      const tex=new T.Texture(image);tex.userData.coldImage=t.image;
      tex.flipY=t.flipY;
      tex.wrapS=t.wrapS;tex.wrapT=t.wrapT;
      if(t.srgb)tex.colorSpace=T.SRGBColorSpace;
      tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
      tex.matrixAutoUpdate=false;tex.matrix.fromArray(t.m);
      tex.needsUpdate=true;
      textures.add(tex);
      return tex;
    });
    mapImages.clear();
    return descriptor.materials.map(m=>{
      const options={
        color:new T.Color().fromArray(m.c),map:maps[m.map]||null,side:m.side,vertexColors:m.color,
        transparent:m.alpha!==null,opacity:m.alpha??1,alphaTest:m.test,
        depthWrite:m.depthWrite,depthTest:m.depthTest,
        polygonOffset:!!m.offset,polygonOffsetFactor:m.offset?.[0]??0,polygonOffsetUnits:m.offset?.[1]??0
      };
      const material=m.unlit?new T.MeshBasicMaterial(options):new T.MeshStandardMaterial({
        ...options,roughness:m.rough,metalness:m.metal,
        emissive:new T.Color().fromArray(m.em||[0,0,0]),emissiveMap:maps[m.emMap]||null,emissiveIntensity:m.ei||0
      });
      material.name=m.name;
      material.userData.savedEmission=m.ei;
      materials.add(material);
      return material;
    });
  }
  function addGeometry(payload, record, mats) {
    if (record.pad) return;
    const {vc,ic}=record;const offset=record.po;
    const pos=new Float32Array(payload,offset,vc*3);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(pos,3));
    geometry.setAttribute('normal',new T.BufferAttribute(new Int8Array(payload,record.no,vc*3),3,true));
    if(mats[record.mat].vertexColors)geometry.setAttribute('color',new T.BufferAttribute(new Uint8Array(payload,record.co,vc*3),3,true));
    if(record.uo!==undefined)geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(payload,record.uo,vc*2),2));
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(payload,record.io,ic),1));
    geometry.computeBoundingSphere();
    meshes.add(geometry);
    const mesh=new T.Mesh(geometry,mats[record.mat]);
    mesh.renderOrder=record.order;
    if(coreStaging)coreStaging.push(mesh);else scene.add(mesh);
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
      if(h==null||core&&!core.allows(x,z)){state.prevented++;state.coreBoundary=!!core&&!core.allows(x,z);continue}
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
      const [x,y]=axis(e,stick.getBoundingClientRect()),scale=Math.max(32,Math.hypot(x,y));
      joystick.x=x/scale;joystick.y=y/scale;
      $('nub').style.transform='translate('+joystick.x*27+'px,'+joystick.y*27+'px)';
    }
    event(stick,'pointerdown',e=>{if(joystick)return;stick.setPointerCapture(e.pointerId);joystick={id:e.pointerId,x:0,y:0};drawStick(e)});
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
    for(const mode of ['day','dusk','night']) $(mode).onclick=()=>setLight(mode);
    $('districtMap').onclick=()=>$('mapCard').hidden=false;
    installGameMenu({
      views:[],spots:descriptor.spots.map(s=>({name:s.label,id:s.id,pt:[s.x,s.z]})),
      at:()=>[pose?.x||0,pose?.z||0],go:s=>goTo(s.id),jump:()=>false,stop,
      closeWeather:()=>$('weather-options').hidden=true,atlas:[{id:'city',names:descriptor.spots.map(s=>s.label)}]
    });
    const guide=document.querySelectorAll('.gm-native')[4];
    if(guide)guide.innerHTML='<p>左侧摇杆走动，滑动场景转头。电脑可用方向键、WASD 或拖动视角。</p><p>地点可回中兴路入口，也能去上下层、花环、景墙、南排和本区步道。分区外由总入口切换。</p>';
    for(const s of descriptor.spots)for(const list of [$('point-list'),$('quick-points')]){
      const button=document.createElement('button');button.textContent=s.label;button.dataset.spawn=s.id;
      button.onclick=()=>{if(goTo(s.id)){WentaGameMenu.close();$('point-toggle').focus({preventScroll:true})}};
      list.append(button);if(list.id==='quick-points')buttonMap.set(s.id,button);
    }
    $('point-toggle').onclick=()=>{stop();$('quick-shade').hidden=false};
    $('quick-close').onclick=()=>$('quick-shade').hidden=true;
    event($('quick-shade'),'click',e=>{if(e.target===$('quick-shade'))$('quick-shade').hidden=true});
    document.body.dataset.mode='walk';
  }
  let jumpProbe=null;let prior=0,lastHint=0;
  function animate(now) {
    if(disposed)return;
    const dt=Math.min(.045,(now-(prior||now))/1000),before=state.prevented;prior=now;
    if(state.phase==='ready'&&!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen()){
      const down=(...k)=>Number(k.some(key=>keys.has(key)));
      const f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-(joystick?.y||0);
      const s=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+(joystick?.x||0);
      const unit=speed*dt/Math.max(1,Math.hypot(f,s));
      if(mode==='air'){pose.y=Math.max(.8,Math.min(120,pose.y+(lift+down('Space')-down('KeyQ'))*dt*6));const ax=pose.x+(s*Math.cos(pose.yaw)-f*Math.sin(pose.yaw))*unit,az=pose.z+(-s*Math.sin(pose.yaw)-f*Math.cos(pose.yaw))*unit;if(!core||core.allows(ax,az)){pose.x=ax;pose.z=az}else{state.prevented++;state.coreBoundary=true}}else if(runJump)runJump.update(dt,{f,s,yaw:pose.yaw});else if(f||s)move((s*Math.cos(pose.yaw)-f*Math.sin(pose.yaw))*unit,(-s*Math.sin(pose.yaw)-f*Math.cos(pose.yaw))*unit);
    }
    if(state.prevented>before&&now-lastHint>1500){
      lastHint=now;
      const near=pose.x<descriptor.walk.extent[0]+1||pose.x>descriptor.walk.extent[2]-1||pose.z<descriptor.walk.extent[1]+1||pose.z>descriptor.walk.extent[3]-1;
      $('scope').textContent=state.coreBoundary?(state.coreDetails==='failed'?'后续街区加载中断，近处仍可走；菜单里可重试':'相邻街区仍在加载，请稍候或使用地点菜单'):near?'已到广场分区边界':'实体与高差请绕行';
    } else if(now-lastHint>1900&&lastHint){
      $('scope').textContent=descriptor.spots.find(x=>x.id===current).label;
      lastHint=0;
    }
    if(mode==='walk')pose.y+=(pose.foot+eye-pose.y)*(1-Math.exp(-18*dt));
    if(mode!=='walk'||WentaGameMenu.isOpen()||!$('quick-shade').hidden)runJump?.update(0);if(mode!=='walk')jumpOffset=0;camera.position.set(pose.x,pose.y+jumpOffset,pose.z);
    camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ');
    water.uniforms.clock.value=now*.001;
    shared?.update(dt);renderer.render(scene,camera);
    state.frames=(state.frames||0)+1;
    frame=requestAnimationFrame(animate);
  }
  async function boot() {
    $('retry').onclick=reload;
    if(window.RegionHost) $('loading-back').hidden=false;
    descriptor=await request('scene.json','json');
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
    state.expected=descriptor.files.reduce((n,f)=>n+f.bytes,0)+descriptor.textureFiles.reduce((n,f)=>n+(f?.bytes||0),0);
    await imagePool(descriptor.textureFiles);
    const mats=createMaterials();
    const spatial=await request('core-spatial.json','json');if(spatial.files.length!==descriptor.files.length||spatial.files.some((f,i)=>f.file!==descriptor.files[i].file||f.bytes!==descriptor.files[i].bytes||f.rawBytes!==descriptor.files[i].rawBytes))throw Error('空间清单与原分片不符');
    heights=new Int16Array(await request(descriptor.walk.path));if(heights.length!==descriptor.walk.width*descriptor.walk.depth*2)throw Error('通行采样长度不符');
    core=createCoreStream({plan:spatial,signal:owner.signal,afterBatch:coreRefresh,status:(stage,v)=>{state.coreStream=v;if(['loading','ready','failed','cancelled'].includes(stage))state.coreDetails=stage;coreRetryStatus()},loadPart:async(i)=>{const part=descriptor.files[i];stage('准备真实近景与碰撞 '+(core?.stats().loaded||0)+'/'+descriptor.files.length);const res=await fetch(part.file,{signal:owner.signal});if(!res.ok)throw Error(part.file+' '+res.status);let transferred=0;const stream=res.body.pipeThrough(new TransformStream({transform(chunk,c){transferred+=chunk.byteLength;c.enqueue(chunk)}})).pipeThrough(new DecompressionStream('gzip')),payload=await new Response(stream).arrayBuffer();if(owner.signal.aborted)throw new DOMException('退出','AbortError');if(transferred!==part.bytes||payload.byteLength!==part.rawBytes)throw Error(part.file+' 分片长度不符');const staged=[];coreStaging=staged;try{for(const record of part.meshes)addGeometry(payload,record,mats);for(const o of staged)scene.add(o);state.downloaded+=transferred} catch(e){for(const o of staged){o.removeFromParent();meshes.delete(o.geometry);o.geometry.dispose()}throw e}finally{coreStaging=null}}});RegionAPI.coreStream={stats:core.stats,allows:core.allows};RegionAPI.retryCoreDetails=()=>core.rest();
    const initial=descriptor.spots.find(s=>s.id===q.get('spawn')&&s.backend==='legacy')||descriptor.spots.find(s=>s.backend==='legacy');let coreSaved=null;if(q.get('restore')==='1'){try{const v=JSON.parse(sessionStorage.getItem('sd6:pose:city'));if(v?.pose&&['x','z','foot','yaw','pitch'].every(k=>Number.isFinite(v.pose[k]))&&descriptor.spots.some(s=>s.id===v.current&&s.backend==='legacy'))coreSaved=v}catch{}}if(coreSaved)await core.prepare(coreSaved.current,coreSaved.pose.x,coreSaved.pose.z);else await core.prepare(initial.id,initial.x,initial.z);state.coreDetails='partial';
    setLight('day');addControls();
    state.phase='ready';
    if(coreSaved){if(!nativeCoreRestore(coreSaved))throw Error('保存位置不在可走地面内')}else if(!goTo(q.get('spawn')||descriptor.spots[0].id)&&!goTo(descriptor.spots[0].id))throw Error('入口不在可走地面内');
    shared=createNativeWeather({T,scene,camera,hemi:lighting.hemi,sun:lighting.sun,stop,setLift:v=>lift=v,positionEN:()=>site.en([pose.x,pose.z]),modes:['walk','air'],setMode(m){if(m==='walk'){const h=heightAt(pose.x,pose.z,pose.foot,.65);if(h==null)return false;pose.foot=h;pose.y=h+eye}mode=m;document.body.dataset.mode=m;return true},afterWeather(v){setLight(v.blue?'night':v.id==='sunset'?'dusk':'day');const w=window.weatherScene;w.cover.value=Math.max(.3,v.cloud*.8);if(!v.blue&&v.id!=='sunset'){w.low.value.lerp(new T.Color(0x9aa8ad),v.cloud*.65);w.high.value.lerp(new T.Color(0x89969d),v.cloud*.8);lighting.sun.intensity*=1-v.cloud*.75;lighting.hemi.intensity*=1-v.cloud*.15}scene.fog=new T.FogExp2(v.blue?0x334b63:0xb4ced9,v.fog>.8?.012:.0032+v.fog*.003)}});RegionAPI.world=shared;RegionAPI.native={positionEN:()=>site.en([pose.x,pose.z]),floorAtEN(E,N){const p=site.fromEN([E,N]);return heightAt(...p,pose.foot,.65)}};const modeBox=$('modes');modeBox.hidden=false;for(const [label,value]of [['步行','walk'],['无人机','air']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>shared.setMode(value);modeBox.append(b)}for(const [label,value]of [['升高',1],['降低',-1]]){const b=document.createElement('button');b.textContent=label;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);lift=value};b.onpointerup=b.onpointercancel=()=>lift=0;modeBox.append(b)}const solids=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.attributes.position&&!o.material?.isShaderMaterial&&!/leaf|leaves|foliage|water|grass/i.test(o.name+' '+o.material?.name))solids.push(o)});jumpProbe=createRunJumpMeshProbe(T,solids,{eye});runJump=installMobileRunJump({pose:()=>pose,mode:()=>mode,enabled:()=>state.phase==='ready'&&mode==='walk'&&!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen(),clearNativeInput:()=>{keys.clear();look=joystick=null;lift=0},setEye:v=>jumpOffset=v,clearance:(p,r)=>jumpProbe.clearance(p,r),move:(dx,dz,opts)=>{const h=heightAt(pose.x+dx,pose.z+dz,pose.foot);if(h===null)return;if(jumpProbe.canSweep(pose,dx,dz,opts.offset,[Math.max(.14,h-pose.foot+.025),.55,1.05,eye+.16+opts.offset]))move(dx,dz)}},{eye,walkSpeed:speed});RegionAPI.runJump=runJump;$('loading').hidden=true;frame=requestAnimationFrame(animate);
    state.readyMS=Math.round(performance.now()-started);requestAnimationFrame(()=>{if(!disposed)void core.rest().catch(()=>{})});/* COLD_CORE_TEXTURE_V1 */let fullBusy=false;const fullTextures=async()=>{if(fullBusy||disposed)return;fullBusy=true;state.textureDetails='loading';try{for(let i=0;i<descriptor.textureFiles.length;i++){const file=descriptor.textureFiles[i];if(!file)continue;const image=await imageFile(file.name);if(disposed)return;for(const t of textures)if(t.userData.coldImage===i){t.image=image;t.needsUpdate=true}}state.textureDetails='ready'}catch(e){if(e.name!=='AbortError'){state.textureDetails='failed';state.textureError=e.message}}finally{fullBusy=false}};RegionAPI.retryTextureDetails=fullTextures;requestAnimationFrame(()=>{if(!disposed)void fullTextures()});
    requestAnimationFrame(()=>{if(state.phase==='ready')window.RegionHost?.ready?.()});
  }
  boot().catch(fail);
})();




