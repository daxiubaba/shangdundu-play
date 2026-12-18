(function(g){
 'use strict';
 g.installPlazaActors=function({T,scene,request,footAt,owner,materials,meshes,textures}){
  const site=g.PlazaSite,jobs=[],locations=new WeakMap();
  let running=0,crowd,dead=false,count=0;
  const look=new T.Vector3();
  function pump(){
   while(!dead&&running<2&&jobs.length){
    const x=jobs.shift();running++;
    request(x.name).then(x.resolve,x.reject).finally(()=>{running--;pump()});
   }
  }
  const asset=name=>new Promise((resolve,reject)=>{jobs.push({name,resolve,reject});pump()});
  const query=(x,z,h=.4,tolerance=6)=>{
   const w=site.point(x,z);return footAt(w[0],w[1],h,tolerance)
  };
  const update=g.buildPeople({T,scene,asset,groundHeight:(x,z)=>{
    const exact=query(x,z);
    if(exact!=null)return exact;
    // The two desktop bench footprints intentionally block player movement.
    // Their seated actors still need the surrounding floor elevation.
    if(x>=39.6&&x<=40.3&&z>=24.1&&z<=25.8){
     const [X,Z]=site.point(x,z);
     for(const radius of [.3,.6,.9,1.2,1.5,1.8,2.1]){
      for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0],[.707,.707],[-.707,.707],[.707,-.707],[-.707,-.707]]){
       const y=footAt(X+radius*dx,Z+radius*dz,0,.24);
       if(y!=null)return y;
      }
     }
    }
    return NaN;
   },collision:(x,z)=>query(x,z)==null});
  crowd=scene.getObjectByName('riverside-pedestrians');
  function register(){
   crowd?.traverse(o=>{
    if(o.geometry)meshes.add(o.geometry);
    for(const m of [o.material].flat().filter(Boolean)){
     materials.add(m);
     for(const k in m)if(m[k]?.isTexture)textures.add(m[k]);
    }
    if(o.skeleton?.boneTexture)textures.add(o.skeleton.boneTexture);
   });
  }
  const ready=update.ready.then(n=>{
   count=n;register();
   if(dead){
    for(const o of crowd.children){o.traverse(c=>{
     c.geometry?.dispose();
     for(const m of [c.material].flat().filter(Boolean)){for(const k in m)if(m[k]?.isTexture)m[k].dispose();m.dispose()}
    })}
    crowd.clear();crowd.removeFromParent();
   }
   return n;
  });
  function local(X,Z){
   let x=X,z=Z;
   for(let n=0;n<9;n++){
    const [u,v,a,b,c,d]=site.basis(x,z),det=a*d-b*c;
    if(Math.abs(det)<.08)break;
    const dx=X-u,dz=Z-v;
    if(Math.hypot(dx,dz)<.002)break;
    x+=(d*dx-c*dz)/det;z+=(a*dz-b*dx)/det;
   }
   return {x,z};
  }
  function before(now,p,rain){
   if(dead||!count)return;
   const here=local(p.x,p.z);
   look.set(-Math.sin(p.yaw),0,-Math.cos(p.yaw));scene.userData.look=look;
   update(now*.001,{...here,y:p.y},rain);
   for(const o of crowd.children){
    if(!o.visible)continue;
    const {x,z}=o.position;
    const angle=site.rigid(x,z);
    locations.set(o,[x,z,o.rotation.y]);
    [o.position.x,o.position.z]=site.point(x,z);
    o.rotation.y-=angle;
   }
  }
  function after(){
   for(const o of crowd.children){
    const prev=locations.get(o);
    if(!prev)continue;
    [o.position.x,o.position.z,o.rotation.y]=prev;locations.delete(o);
   }
  }
  function stats(){
   if(!count||dead)return {count,near:0};
   const a=update.inspect();
   return {count,near:a.filter(x=>x.visible).length,seated:a.filter(x=>x.seat).length,seatedGrounded:a.filter(x=>x.seat&&Number.isFinite(x.y)).length,dancing:a.filter(x=>x.dance>.08).length,walking:a.filter(x=>x.walking).length,waiting:a.filter(x=>x.waiting).length,covered:a.filter(x=>x.open>.25).length};
  }
  function dispose(){
   if(dead)return;
   dead=true;
   for(const job of jobs.splice(0))job.reject(new DOMException('Region disposed','AbortError'));
   register();
  }
  owner.signal.addEventListener('abort',dispose,{once:true});
  function setTraffic(world){
   if(!world||!Number.isFinite(world.x+world.z)){delete scene.userData.traffic;return false}
   scene.userData.traffic=local(world.x,world.z);
   return true;
  }
  return {ready,before,after,dispose,stats,setTraffic,inspect:()=>update.inspect()};
 };
})(globalThis);


