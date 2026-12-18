(() => {
  'use strict';
  const T = THREE, owner = new AbortController(), meshes = new Set(), materials = new Set(), textures = new Set();
  const state = { id:'city', phase:'loading', light:'day', downloaded:0, prevented:0 };
  const keys = new Set(), buttonMap = new Map();
  const started = performance.now(), eye = 1.66;
  const $ = id => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  /* STREET_RUN_JUMP_V1 */let runJump=null;let jumpOffset=0;let shared=null,mode="walk",lift=0;let descriptor, heights, renderer, scene, camera, lighting, water, frame, disposed, current, pose, look, joystick;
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
  function dispose() {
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
        if(file) mapImages.set(i,await imageFile(file.name));
        if(++count%12===0)stage('加载路面与店铺贴图 '+count+'/'+files.length);
      }
    }));
  }
  function createMaterials() {
    const maps=descriptor.textures.map(t=>{
      const image=mapImages.get(t.image);
      if(!image)return null;
      const tex=new T.Texture(image);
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
    scene.add(mesh);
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
    if(!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen()){
      const down=(...k)=>Number(k.some(key=>keys.has(key)));
      const f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-(joystick?.y||0);
      const s=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+(joystick?.x||0);
      const unit=speed*dt/Math.max(1,Math.hypot(f,s));
      if(mode==='air'){pose.y=Math.max(.8,Math.min(120,pose.y+(lift+down('Space')-down('KeyQ'))*dt*6));pose.x+=(s*Math.cos(pose.yaw)-f*Math.sin(pose.yaw))*unit;pose.z+=(-s*Math.sin(pose.yaw)-f*Math.cos(pose.yaw))*unit;}else if(runJump)runJump.update(dt,{f,s,yaw:pose.yaw});else if(f||s)move((s*Math.cos(pose.yaw)-f*Math.sin(pose.yaw))*unit,(-s*Math.sin(pose.yaw)-f*Math.cos(pose.yaw))*unit);
    }
    if(state.prevented>before&&now-lastHint>1500){
      lastHint=now;
      const near=pose.x<descriptor.walk.extent[0]+1||pose.x>descriptor.walk.extent[2]-1||pose.z<descriptor.walk.extent[1]+1||pose.z>descriptor.walk.extent[3]-1;
      $('scope').textContent=near?'已到广场分区边界':'实体与高差请绕行';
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
    for(const part of descriptor.files){
      stage('正在建立场景 '+Math.round(100*state.downloaded/state.expected)+'%');
      const res=await fetch(part.file,{signal:owner.signal});
      if(!res.ok)throw Error(part.file+' '+res.status);
      let transferred=0;
      if(!globalThis.DecompressionStream)throw Error('当前浏览器不支持解压场景资源，请升级系统浏览器。');
      const stream=res.body.pipeThrough(new TransformStream({transform(chunk,controller){transferred+=chunk.byteLength;controller.enqueue(chunk)}})).pipeThrough(new DecompressionStream('gzip'));
      const payload=await new Response(stream).arrayBuffer();if(transferred!==part.bytes)throw Error(part.file+' 分片长度不符');state.downloaded+=transferred;
      if(payload.byteLength!==part.rawBytes)throw Error(part.file+' 分片长度不符');
      for(const mesh of part.meshes)addGeometry(payload,mesh,mats);
    }
    heights=new Int16Array(await request(descriptor.walk.path));
    if(heights.length!==descriptor.walk.width*descriptor.walk.depth*2)throw Error('通行采样长度不符');
    setLight('day');addControls();
    state.phase='ready';
    if(!goTo(q.get('spawn')||descriptor.spots[0].id)&&!goTo(descriptor.spots[0].id))throw Error('入口不在可走地面内');
    shared=createNativeWeather({T,scene,camera,hemi:lighting.hemi,sun:lighting.sun,stop,setLift:v=>lift=v,positionEN:()=>site.en([pose.x,pose.z]),modes:['walk','air'],setMode(m){if(m==='walk'){const h=heightAt(pose.x,pose.z,pose.foot,.65);if(h==null)return false;pose.foot=h;pose.y=h+eye}mode=m;document.body.dataset.mode=m;return true},afterWeather(v){setLight(v.blue?'night':v.id==='sunset'?'dusk':'day');const w=window.weatherScene;w.cover.value=Math.max(.3,v.cloud*.8);if(!v.blue&&v.id!=='sunset'){w.low.value.lerp(new T.Color(0x9aa8ad),v.cloud*.65);w.high.value.lerp(new T.Color(0x89969d),v.cloud*.8);lighting.sun.intensity*=1-v.cloud*.75;lighting.hemi.intensity*=1-v.cloud*.15}scene.fog=new T.FogExp2(v.blue?0x334b63:0xb4ced9,v.fog>.8?.012:.0032+v.fog*.003)}});RegionAPI.world=shared;RegionAPI.native={positionEN:()=>site.en([pose.x,pose.z]),floorAtEN(E,N){const p=site.fromEN([E,N]);return heightAt(...p,pose.foot,.65)}};const modeBox=$('modes');modeBox.hidden=false;for(const [label,value]of [['步行','walk'],['无人机','air']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>shared.setMode(value);modeBox.append(b)}for(const [label,value]of [['升高',1],['降低',-1]]){const b=document.createElement('button');b.textContent=label;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);lift=value};b.onpointerup=b.onpointercancel=()=>lift=0;modeBox.append(b)}const solids=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.attributes.position&&!o.material?.isShaderMaterial&&!/leaf|leaves|foliage|water|grass/i.test(o.name+' '+o.material?.name))solids.push(o)});jumpProbe=createRunJumpMeshProbe(T,solids,{eye});runJump=installMobileRunJump({pose:()=>pose,mode:()=>mode,enabled:()=>state.phase==='ready'&&mode==='walk'&&!document.hidden&&$('quick-shade').hidden&&!WentaGameMenu.isOpen(),clearNativeInput:()=>{keys.clear();look=joystick=null;lift=0},setEye:v=>jumpOffset=v,clearance:(p,r)=>jumpProbe.clearance(p,r),move:(dx,dz,opts)=>{const h=heightAt(pose.x+dx,pose.z+dz,pose.foot);if(h===null)return;if(jumpProbe.canSweep(pose,dx,dz,opts.offset,[Math.max(.14,h-pose.foot+.025),.55,1.05,eye+.16+opts.offset]))move(dx,dz)}},{eye,walkSpeed:speed});RegionAPI.runJump=runJump;$('loading').hidden=true;frame=requestAnimationFrame(animate);
    state.readyMS=Math.round(performance.now()-started);
    requestAnimationFrame(()=>{if(state.phase==='ready')window.RegionHost?.ready?.()});
  }
  boot().catch(fail);
})();




