function createLcfPond(D,assets){
 const T=THREE,proj=site.fromEN,back=site.en;
 const center=proj([D.main.E,D.main.N]),range=(x,z)=>Math.hypot(x-center[0],z-center[1]);
 const inside=([x,y],ring)=>{
  let v=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[u,w]=ring[j];
   if((b>y)!=(w>y)&&x<(u-a)*(y-b)/(w-b)+a)v=!v
  }return v
 };
 const hit=(p,g)=>g.some(a=>inside(p,a[0])&&!a.slice(1).some(h=>inside(p,h)));
 const covered=(x,z)=>range(x,z)<132&&hit(back([x,z]),D.park);
 function step(x,z){
  if(range(x,z)>132)return null
  const p=back([x,z])
  const local=r=>[(p[0]-r.E)*Math.cos(r.yaw)+(p[1]-r.N)*Math.sin(r.yaw),(p[1]-r.N)*Math.cos(r.yaw)-(p[0]-r.E)*Math.sin(r.yaw)]
  if(range(x,z)<16){
    const [u,v]=local(D.main)
    if(D.block.cols.some(o=>Math.hypot(o.x-u,o.y-v)<o.radius+.20)||D.block.rails.some(poly=>poly.every(a=>a[0]>u+.19)||poly.every(a=>a[0]<u-.19)||poly.every(a=>a[1]>v+.19)||poly.every(a=>a[1]<v-.19)?false:true))return {pass:false}
    // clearPier: upper floor is intentionally excluded. Front entry channels join one real central hall.
    if(Math.abs(u)<=11.9&&v>=-4.21&&v<=4.1){
     const clearPier=Math.abs(Math.abs(u)-4.25)<=.95
     if(Math.abs(u)>5.47||v>3.18||(v< -2.5&&!clearPier))return {pass:false}
     return {pass:true,h:D.main.H+1.16}
    }
  }else{
    const [u,v]=local(D.gate)
    if(D.block.gate.some(q=>u>q.min[0]-.21&&u<q.max[0]+.21&&v>q.min[1]-.21&&v<q.max[1]+.21))return {pass:false}
  }
  if(hit(p,D.passable))return {pass:true,h:D.H}
  if(inside(p,D.water)||D.solids.some(q=>inside(p,q)))return {pass:false}
  return null
 }
 function air(x,z){
   if(range(x,z)>132)return 0
   const [e,n]=back([x,z]);let h=Math.hypot(e-D.main.E,n-D.main.N)<19?16:Math.hypot(e-D.gate.E,n-D.gate.N)<6?10:0
   for(let [u,v,k] of D.trees)if(Math.abs(u-e)<4.6&&Math.abs(v-n)<4.6)h=Math.max(h,k+1);
   return h
 }
 const spot=(name,[at,target,pitch],aliases=[])=>{
  const [x,z]=proj(at),[u,w]=proj(target)
  return {pt:[x,z],name,aliases,lcf:true,yaw:Math.atan2(x-u,z-w),pitch:pitch*Math.PI/180}
 }
 const spots=[spot('临川舫',D.views['门外09'],['临川坊','临川舫门坊','临川大桥东岸','双龙']),spot('北池折桥',D.views['北台13'],['临川舫','七段折桥'])]
 const mapFeatures=[{kind:'water',geom:'Polygon',coords:[D.water]},...[D.link,D.landing,D.bridge,D.ring,...D.docks].map(coords=>({kind:'path',geom:'LineString',coords,w:2.33})),{kind:'building',geom:'Polygon',coords:[D.deck]}]
 // Exact winding on the terrain surface; clip only land, base and the few sidewalk overlaps.
 const ring=D.water.map(proj),num=x=>x.toFixed(5)
 function cut(s,k){
  if(!['base','land','walk'].includes(k))return
  const code=ring.slice(1).map(([x,y],i)=>{
    const [a,b]=ring[i];if(Math.abs(y-b)<.00002)return ''
    return 'if((mp.y>'+num(b)+')!=(mp.y>'+num(y)+') && mp.x < '+num(a)+' + (mp.y - ('+num(b)+')) * ('+num((x-a)/(y-b))+')) lcInside=!lcInside;'
  }).join('\n')
  const cuts=k==='walk'?D.walk.map(a=>a[0]).map(r=>{
   // only near streets where walkway overlaps road sidewalk
   return r.slice(1).map((p,i)=>{
    const [a,b]=proj(r[i]),[x,y]=proj(p)
    if(Math.abs(y-b)<.00002)return ''
    return 'if((mp.y>'+num(b)+')!=(mp.y>'+num(y)+') && mp.x < '+num(a)+' + (mp.y - ('+num(b)+')) * ('+num((x-a)/(y-b))+')) lcInside=!lcInside;'
   }).join('\n')
  }).join('\n'):code
  s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(abs(mapPos.x+394.)<110. && abs(mapPos.y-2224.)<125.){vec2 mp=mapPos;bool lcInside=false;\n'+cuts+'\nif(lcInside) discard;}\n')
 }
 const refinedSet=new Set();let sc,renderer,loading,root,water,lights=[],textures=[],reflections=0,lastReflect=-1e5,lastDistance=1e6,night={value:0},wet={value:0},err
 let canopy,lcTexture,aoMap,leafMat,oldFins=0
 function attach(scene,r,c,images){sc=scene;renderer=r;canopy=c;lcTexture=images}
 function shadeAtlas(){
   const cv=document.createElement('canvas');cv.width=cv.height=768;const g=cv.getContext('2d')
   g.fillStyle='white';g.fillRect(0,0,768,768)
   function smudge([e,n],radius,w){
    const [x,z]=proj([e,n]),u=(x+670)*(768/150),v=(z-2145)*(768/215),r=radius*(768/180)
    const grad=g.createRadialGradient(u,v,.02,u,v,r);grad.addColorStop(0,'rgba(0,0,0,'+w+')');grad.addColorStop(1,'rgba(0,0,0,0)')
    g.fillStyle=grad;g.fillRect(u-r,v-r,2*r,2*r)
   }
   for(let [x,y,h] of D.trees){smudge([x,y],1.2,.7);smudge([x+.6,y+.8],h*.49,.55)}
   for(const [x,y,z,r,i] of D.crowns)if(i===6)smudge([x,y],r*1.35,.72)
   for(const q of D.solids.slice(0,2))smudge([(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2],1.65,.63)
   for(const p of D.lamps)smudge(p,.82,.52)
   aoMap=new T.CanvasTexture(cv);aoMap.flipY=false;aoMap.generateMipmaps=false;aoMap.minFilter=T.LinearFilter
 }
 function leaves(g){}
 // In the first proof only the tiny loose triangular strakes span the doorway.
 // Remove those triangles in the two access slots on the runtime clone only.
 function surface(){const m=new T.Mesh(new T.ShapeGeometry(new T.Shape(ring.slice(0,-1).map(([x,z])=>new T.Vector2(x,-z)))),new T.MeshStandardMaterial({color:0x294f59,roughness:.55,metalness:.08,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=D.waterLevel;m.material.uniforms={clock:{value:0}};sc.add(m);return m;}
 async function asset(name){return await mobileLoad(name);}
 function dress(o,i){
  const done=new Set()
  const mats={};function texture(type){
   if(!mats[type]){const t=new T.Texture(lcTexture[type]);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;mats[type]=t}return mats[type]
  }
  o.traverse(q=>{
    if(!q.isMesh)return
    q.frustumCulled=true
    
    
    if(i===0&&/麻面|路缘|石桥|跳板|步道|草坡|石座|砌岸|岸石|桥墩|压沿/.test(q.material.name)){
     const pos=q.geometry.attributes.position,uv=new Float32Array(pos.count*2)
     for(let j=0;j<pos.count;j++){
      uv[2*j]=pos.getX(j)*.48+pos.getY(j)*.21;uv[2*j+1]=pos.getZ(j)*.48+pos.getY(j)*.4
     }
     q.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
     q.material.map=texture(q.material.name.includes('草坡')?'grass':'stone')
    }
    const m=q.material;if(!m||done.has(m))return;done.add(m)
    if((i===1||i===2)&&m.userData?.lcfRefined){refinedSet.add(m);
     if(/^LCFG_(limestone|relief)$/.test(m.name)){
       m.customProgramCacheKey=()=> 'lcfFootV2'
       m.onBeforeCompile=s=>{
        s.uniforms.gateNight=night
        s.vertexShader='varying vec3 gateLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngateLocal=position;')
        s.fragmentShader='uniform float gateNight; varying vec3 gateLocal;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nvec3 fromLamp=gateLocal-vec3(2.80,.74,.61);float d=length(fromLamp); float beam=smoothstep(.82,.99,dot(normalize(fromLamp),normalize(vec3(-2.35,5.,-.2))))*(1.-smoothstep(5.4,7.9,d))*smoothstep(-.08,.36,gateLocal.z);totalEmissiveRadiance+=gateNight*vec3(1.,.75,.46)*beam*diffuseColor.rgb*.50;')
       }
     }
     if(/^LCF_(dragon|scale)_stone$/.test(m.name)){
       const tint=m.color.clone();m.userData.stoneBase=tint
     }
     if(m.emissiveMap||/NIGHT/i.test(m.name))lights.push([m,m.emissiveIntensity,true]);return}
    if(/NIGHT/i.test(m.name)){lights.push([m,m.emissiveIntensity]);return}
    const surface=i===0&&/麻面|石桥|跳板|步道|路缘|草坡/.test(m.name)
    const kind=i===1?(/dragon|scale/.test(m.name)?2:/tile/.test(m.name)?3:1):i===2?4:surface?5:0
    m.customProgramCacheKey=()=> 'lcfLighting'+kind
    m.onBeforeCompile=s=>{
     s.uniforms.lcfShade={value:aoMap};s.uniforms.pondNight=night;s.uniforms.pondWet=wet
     s.vertexShader='varying vec3 lcPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nlcPos=(modelMatrix*vec4(transformed,1.)).xyz;')
     s.fragmentShader='uniform sampler2D lcfShade;uniform float pondNight,pondWet;varying vec3 lcPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
       float grit=fract(52.982*fract(dot(floor(lcPos.xz*54.),vec2(.06711,.00584))));
       diffuseColor.rgb*=.965+.07*grit;
       #ifdef USE_MAP
        diffuseColor.rgb=mix(diffuseColor.rgb*1.4,diffuse*.9*vColor.rgb,.68);
       #endif
       ${surface?'diffuseColor.rgb*=texture2D(lcfShade,(lcPos.xz-vec2(-670.,2145.))/vec2(150.,215.)).r;':''}
       ${surface?'diffuseColor.rgb*=1.-pondWet*.26;':''}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
         vec3 wash=vec3(1.,.772,.496);
         vec2 p=lcPos.xz-vec2(${center[0]},${center[1]});
         float coast=exp(-dot(p,p)*.003);
         float glow=${['.10+coast*.22','.27+.83*pow(.5+.5*cos(1.63*(lcPos.y-2.55)),2.)','(.15+1.05/(.8+abs(lcPos.y-.97)))*(.56+.44*max(0.,dot(normal,vec3(.38,.51,.76))))','.23','.4/(.54+.23*lcPos.y)','.055+coast*.34'][kind]};
         totalEmissiveRadiance+=pondNight*diffuseColor.rgb*wash*glow;`)
    }
    if(surface)textures.push(m)
  })
 }
 async function load(){
  shadeAtlas();let g=new T.Group();g.name='LCF_POND_ENH';g.position.set(0,0,0);g.rotation.y=site.angle;
  for(let i=0;i<3;i++){
    const node=await asset(assets[i]);assets[i]=null
    let r=[null,D.main,D.gate][i]
    if(r){node.position.set(r.E,r.H,-r.N);node.rotation.y=r.yaw}
    dress(node,i);g.add(node)
  }
  leaves(g);water=surface();water.visible=false;root=g;root.visible=false;sc.add(root)
 }
 function update(x,z,t){
  lastDistance=range(x,z)
  if(!root&&lastDistance<426&&!loading)loading=load().catch(e=>{err=String(e);console.error(e)})
  if(!root)return
  root.visible=lastDistance<410;water.visible=lastDistance<315
  if(!root.visible)return
  night.value=globalThis.blueHour?.night?1:0;if(leafMat)leafMat.emissiveIntensity=night.value?.035:.23;wet.value=weatherScene.wet.value;water.material.uniforms.clock.value=t
  for(const m of refinedSet)if(m.userData.stoneBase)m.color.copy(m.userData.stoneBase).multiplyScalar(night.value?1:.74)
  for(let [m,n,refined] of lights)m.emissiveIntensity=night.value*(refined?n:Math.min(n,4.3))
  for(let m of textures)m.roughness=.87-.53*wet.value
 }
 return {release(){root?.clear();root=null;water=null;loading=null;lights.length=0;textures.length=0;refinedSet.clear();aoMap=null;leafMat=null;sc=null;renderer=null;canopy=null;lcTexture=null},step,air,covered,spots,mapFeatures,cut,attach,update,inspect:()=>({err,oldFins,refined:[...refinedSet].map(m=>[m.name,!!m.emissiveMap,m.emissiveIntensity]),loaded:!!root,draw:root?.visible,water:water?.visible,reflections,lights:lights.map(([m])=>[m.name,m.emissiveIntensity]),ranges:root?.children.slice(0,3).map(o=>new T.Box3().setFromObject(o).getSize(new T.Vector3()).toArray())})}
}

