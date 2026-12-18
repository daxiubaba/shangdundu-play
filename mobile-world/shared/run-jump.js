/* Original local mobile locomotion component. No RAF, timers, weather or world changes. */
(function(){'use strict';
const textInput=()=>{const e=document.activeElement;return !!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))};
globalThis.installMobileRunJump=function(a,options={}){
for(const k of ['pose','move','setEye','clearNativeInput','enabled','clearance'])if(typeof a[k]!=='function')throw Error('跑跳缺少adapter.'+k);
const owner=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:owner.signal});
let dead=false,latched=false,shift=false,space=false,queued=false,offset=0,vy=0,jumps=0,landings=0,blocked=0,wasEnabled=false,lastFoot=null;
const maxRise=.46,g=9.8,v0=Math.sqrt(2*g*maxRise),ratio=1.58,eye=options.eye||1.62;
const panel=document.createElement('div');panel.id='mobile-run-jump';panel.setAttribute('aria-label','步行跑跳');panel.style.cssText='position:fixed;right:14px;bottom:calc(30px + env(safe-area-inset-bottom));display:flex;gap:8px;z-index:36;touch-action:none';
const run=document.createElement('button'),jump=document.createElement('button');run.type=jump.type='button';run.textContent='跑步：关';run.setAttribute('aria-pressed','false');jump.textContent='跳跃';
for(const b of[run,jump]){b.style.cssText='min-width:72px;min-height:48px;padding:10px;border:1px solid #b8ccd9;border-radius:14px;background:#142936e8;color:white;font:600 16px system-ui;touch-action:none';panel.append(b)}
const ownMount=!options.mount&&!document.getElementById?.('motionHUD'),mount=options.mount||document.getElementById?.('motionHUD')||document.createElement('div');if(ownMount){mount.id='motionHUD';for(const [k,v]of Object.entries({position:'fixed',inset:'0',top:'0',bottom:'0',left:'0',right:'0',transform:'none',background:'none','pointer-events':'none','z-index':'36'}))mount.style.setProperty(k,v,'important');document.body.append(mount)}panel.style.pointerEvents='auto';mount.append(panel);
function live(){return !dead&&!document.hidden&&!textInput()&&a.enabled()===true}
function ui(){const ok=live();panel.hidden=!ok;panel.style.display=ok?'flex':'none';run.textContent='跑步：'+((latched||shift)?'开':'关');run.setAttribute('aria-pressed',String(latched||shift));jump.disabled=offset>1e-5;jump.textContent=offset>1e-5?'腾空':'跳跃'}
function reset(clearNative=true,restoreEye=true){latched=shift=space=queued=false;offset=vy=0;lastFoot=null;if(wasEnabled){if(restoreEye)a.setEye(0,eye);wasEnabled=false}if(clearNative)a.clearNativeInput();ui()}
function queueJump(){if(live()&&offset===0)queued=true}
on(run,'pointerdown',e=>{if(!live())return;e.preventDefault();e.stopPropagation();latched=!latched;ui()});
on(jump,'pointerdown',e=>{if(!live())return;e.preventDefault();e.stopPropagation();queueJump()});
on(window,'keydown',e=>{if(!live())return;if(e.code==='ShiftLeft'||e.code==='ShiftRight'){shift=true;ui()}if(e.code==='Space'){e.preventDefault();if(!space&&!e.repeat)queueJump();space=true}});
on(window,'keyup',e=>{if(e.code==='ShiftLeft'||e.code==='ShiftRight')shift=false;if(e.code==='Space')space=false;ui()});
on(window,'blur',()=>reset());on(window,'pagehide',()=>reset());on(document,'visibilitychange',()=>{if(document.hidden)reset()});
function update(dt,axes={f:0,s:0,yaw:0}){
if(dead)return;if(!live()){if(wasEnabled||latched||shift||queued)reset(true,a.mode?.()==='walk');ui();return}wasEnabled=true;dt=Math.max(0,Math.min(.05,Number(dt)||0));
let p=a.pose();if(!p||![p.x,p.z,p.foot].every(Number.isFinite)){reset();return}
// Do not carry jump momentum across external teleport, mode change or height-layer replacement.
if(lastFoot&&Math.hypot(p.x-lastFoot.x,p.z-lastFoot.z)>1.5){reset();return}
if(queued){queued=false;const free=a.clearance(p,maxRise);if(offset===0&&Number.isFinite(free)&&free>=maxRise+.025){vy=v0;jumps++}else blocked++}
let f=Number(axes.f)||0,s=Number(axes.s)||0,Y=Number(axes.yaw)||0,unit=(options.walkSpeed||2.8)*((latched||shift)?ratio:1)*dt/Math.max(1,Math.hypot(f,s));
const dx=(s*Math.cos(Y)-f*Math.sin(Y))*unit,dz=(-s*Math.sin(Y)-f*Math.cos(Y))*unit;
// Native surface/collision remains authoritative, subdivided even at running speed.
const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.045));for(let n=0;n<count;n++){const before=a.pose();a.move(dx/count,dz/count,{offset,maxRise,eye,radius:.24});const next=a.pose();if(offset>0&&Math.abs(next.foot-before.foot)>.08){offset=vy=0;landings++}}
p=a.pose();if(vy||offset){const steps=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<steps;i++){const h=dt/steps;vy-=g*h;let target=Math.max(0,offset+vy*h),free=a.clearance(p,maxRise);if(!Number.isFinite(free)){target=0;vy=0;blocked++}else if(target>Math.max(0,free-.025)){target=Math.max(0,free-.025);vy=Math.min(0,vy);blocked++}offset=Math.min(maxRise,target);if(offset===0&&vy<=0){vy=0;landings++;break}}}
a.setEye(offset,eye);lastFoot={x:p.x,z:p.z};ui();return inspect()}
function inspect(){return{running:latched||shift,offset,verticalSpeed:vy,jumps,landings,blocked,enabled:live(),disposed:dead,maxRise,runRatio:ratio}}
ui();return{update,stop(){reset();panel.hidden=true;panel.style.display='none'},inspect,dispose(){if(dead)return;reset();dead=true;owner.abort();panel.remove();if(ownMount)mount.remove()}};
};
// Non-camera-facing true mesh collision probe. Supply only native static solids, excluding water/foliage.
globalThis.createRunJumpMeshProbe=function(T,solids,{eye=1.62,radius=.24}={}){
if(!Array.isArray(solids)||!solids.length||solids.some(o=>!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry?.attributes?.position))throw Error('run/jump probe requires resolved static meshes');const collisionMaterial=new T.MeshBasicMaterial({side:T.DoubleSide}),proxies=solids.map(source=>{const mesh=new T.Mesh(source.geometry,collisionMaterial);mesh.matrixAutoUpdate=false;return{source,mesh}});let probeDead=false;const ray=new T.Raycaster(),up=new T.Vector3(0,1,0),origin=new T.Vector3(),dir=new T.Vector3();
const at=(x,z,y)=>origin.set(x,y,z);const hits=(far)=>{ray.near=.003;ray.far=far;const active=[];for(const{source,mesh}of proxies){let visible=true;for(let o=source;o;o=o.parent)if(o.visible===false)visible=false;if(visible){mesh.matrixWorld.copy(source.matrixWorld);active.push(mesh)}}return ray.intersectObjects(active,false)};
return{refresh(next=solids){if(probeDead)return false;if(next.some(o=>!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry?.attributes?.position))throw Error('resolved static meshes required');proxies.length=0;for(const source of next){const mesh=new T.Mesh(source.geometry,collisionMaterial);mesh.matrixAutoUpdate=false;proxies.push({source,mesh})}return true},clearance(p,rise){let free=rise+.04;for(const[x,z]of[[0,0],[radius,0],[-radius,0],[0,radius],[0,-radius]]){ray.set(at(p.x+x,p.z+z,p.foot+eye),up);const h=hits(rise+.20)[0];if(h)free=Math.min(free,h.distance-.16)}return free},
canSweep(p,dx,dz,offset){const len=Math.hypot(dx,dz);if(!len)return true;dir.set(dx/len,0,dz/len);const side=[-dir.z*radius,dir.x*radius];for(const y of[.32,.65,1.1,eye+.16+offset])for(const t of[-1,0,1]){ray.set(at(p.x+side[0]*t,p.z+side[1]*t,p.foot+y),dir);if(hits(len+radius)[0])return false}return true},dispose(){if(probeDead)return;probeDead=true;collisionMaterial.dispose();proxies.length=0}};
};
})();
