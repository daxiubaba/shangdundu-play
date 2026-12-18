function townNetwork(data,park,renderer){
 const {min,max,abs,hypot,floor}=Math,grid=new Map(),all=[],spots=[],counts={},junctions=new Map();
 const idx=(x,z)=>floor(x/72)+','+floor(z/72);
 const at=(x,z)=>grid.get(idx(x,z))||[];
 const roads=f=>f.kind==='road'||f.kind==='path';
 function index(o,pts,pad){
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
   for(let [x,z] of pts){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
   o.box=[x0-pad,z0-pad,x1+pad,z1+pad];all.push(o)
   for(let i=floor(o.box[0]/72);i<=floor(o.box[2]/72);i++)for(let j=floor(o.box[1]/72);j<=floor(o.box[3]/72);j++){
     const k=i+','+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(o)
   }
 }
 const width=f=>f.bridge&&f.name==="上顿渡大桥"?11.8:Math.max(.9,Math.min(60,Number(f.meshWidth||f.w)||({road:6,path:2.2,rail:2.5,waterway:4}[f.kind]||2)))
 for(const l of lj.meta[1].roads)if(!data.features.some(f=>f.id===l.id))data.features.push({kind:'road',geom:'LineString',name:'',id:l.id,w:l.w,cls:'service',coords:l.coords})
 for(const f of data.features){
   if(f.kind==='building'&&lj.ids.has(f.id)){lj.removed.add(f.id);continue}counts[f.kind]=(counts[f.kind]||0)+1;
   if(f.tunnel||['platform','construction'].includes(f.cls)||f.kind==='boundary'||f.geom==='Point')continue;
   if(f.geom==='Polygon'){
     const rings=f.coords.map(a=>a.map(site.fromEN)); if(rings[0].length<3)continue
     index({f,rings},rings[0],1);continue
   }
   const pts=f.coords.map(site.fromEN), w=width(f), A0=pts[0],B0=pts[pts.length-1];
   for(let i=1;i<pts.length;i++){
     const a=pts[i-1],b=pts[i],len=hypot(a[0]-b[0],a[1]-b[1]);if(len<.04)continue;
     const n=Math.ceil(len/52),dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len;
     for(let j=0;j<n;j++){
       const A=[a[0]+dx*j*len/n,a[1]+dz*j*len/n],B=[a[0]+dx*(j+1)*len/n,a[1]+dz*(j+1)*len/n];
       index({f,a:A,b:B,A0,B0,dx,dz,len:len/n,w,start:j===0,end:j===n-1},[A,B],w/2+4)
     }
     if(roads(f))for(const p of [a,b]){
       const k=p.map(v=>Math.round(v*10)).join(':');
       const j=junctions.get(k)||{p,n:0,w:0};j.n++;j.w=max(j.w,w);junctions.set(k,j)
     }
   }
 }
 function ring(x,z,r){
   let inside=false
   for(let i=0,j=r.length-1;i<r.length;j=i++){
     const [a,b]=r[i],[c,d]=r[j];if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
   }return inside
 }
 function has(x,z,o){return x>=o.box[0]&&z>=o.box[1]&&x<=o.box[2]&&z<=o.box[3]&&ring(x,z,o.rings[0])&&!o.rings.slice(1).some(r=>ring(x,z,r))}
 function nearest(x,z,o){
   let t=min(o.len,max(0,(x-o.a[0])*o.dx+(z-o.a[1])*o.dz))
   return [o.a[0]+o.dx*t,o.a[1]+o.dz*t]
 }
 function dist(x,z,o){let [u,v]=nearest(x,z,o);return hypot(x-u,z-v)}
 // Gates expressed in authored metres. Invert the local Jacobian only in the doorway.
 const gates=[[-38,-68,1,-1,5.47],[-38,67,1,1,5.47],[62.5,-63.5,0,1,4.54],[62.5,62.5,0,1,4.04]].map(([x,z,axis,sign,r])=>({x,z,axis,sign,r,p:site.point(x,z)}))
 const near=(x,z,g)=>abs((g.axis?x-g.x:z-g.z))<g.r&&abs(g.axis?z-g.z:x-g.x)<.32
 function inverse(x,z,g){
   let u=g.x,v=g.z;
   for(let i=0;i<5;i++){const [a,b,c,d,e,f]=site.basis(u,v),k=c*f-d*e;if(abs(k)<.05)break;
     u+=((x-a)*f-(z-b)*e)/k;v+=((z-b)*c-(x-a)*d)/k}
   return [u,v]
 }
 function back(x,z){if(globalThis.CornerTown?.managedWorld(x,z))return null;
   for(let g of gates)if(hypot(x-g.p[0],z-g.p[1])<9){
     const [u,v]=inverse(x,z,g)
     if(near(u,v,g)&&(g.axis?v-g.z:u-g.x)*g.sign<=0&&!park.collision(u,v))return [u,v]
   }
 }
 function exit(x,z){return gates.some(g=>near(x,z,g)&&(g.axis?z-g.z:x-g.x)*g.sign>0)&&can(...site.point(x,z))}
 function core(x,z){
   if(z>gates[0].p[1]-.60&&z<gates[1].p[1]+.6&&x<102&&x>-50){
     if(x<84||abs(z)<60)return true
     const g=gates[z<0?2:3];return inverse(x,z,g)[0]<62.5
   }
   return x<=-50&&x>=-310&&z>-124&&z<141
 }
 function can(x,z){if(globalThis.CornerTown?.blockWorld(x,z))return false;if(globalThis.CornerTown?.managedWorld(x,z))return true;const ps=lcf.step(x,z);if(ps)return ps.pass;if(wentaBlock(x,z))return false;if(lj.block(x,z,'foot'))return false;if(lj.floorAt(x,z)!=null)return true;
   /* Standalone basic packet has no authored plaza shell to reserve. */
   let free=false,water=false,bridge=false,drain=false,overDrain=false
   for(const o of at(x,z)){
     const f=o.f;if(o.rings){
       if(!has(x,z,o))continue;
       if(f.kind==='building')return false
       if(f.kind==='water'||f.kind==='waterway')water=true
       if(roads(f)){free=true;if(f.bridge)bridge=true}
       continue
     }
     const d=dist(x,z,o)
     if(roads(f)&&d<=o.w*.5+(f.bridge?-.23:f.kind==='road'?1.42:.22)){free=true;if(f.bridge)bridge=true}
     // The represented asphalt already crosses this estimated-width drain.
     // Allow the road surface only, never the channel on either side.
     if(f.id==='osm/w959755002'&&d<o.w*.5-.25)overDrain=true
     if((f.kind==='waterway'||f.kind==='water')&&d<o.w*.5+.2){
       if(f.id==='osm/w379087852')drain=true;else water=true
     }
   }
   return free&&(!water||bridge)&&(!drain||overDrain||bridge)
 }
 function rise(o,x,z){
   if(!o.f.bridge)return 0
   const [a,b]=nearest(x,z,o)
   const approach=min(1,hypot(a-o.A0[0],b-o.A0[1])/42,hypot(a-o.B0[0],b-o.B0[1])/42)
   return 2.18*approach*approach*(3-2*approach)
 }
 function height(x,z){const ckH=globalThis.CornerTown?.floorWorld(x,z);if(ckH!=null&&globalThis.CornerTown.managedWorld(x,z))return ckH;const ps=lcf.step(x,z);if(ps?.pass)return ps.h;const hf=wentaFloor(x,z);if(hf!=null)return hf;const h0=lj.floorAt(x,z);if(h0!=null)return h0;
   if(ckH!=null)return ckH;let h=townHeight(x,z),side=false,street=false,deck=false
   for(const o of at(x,z))if(!o.rings&&roads(o.f)){
     const d=dist(x,z,o)-o.w/2
     if(d<.1){street=true;if(o.f.bridge)deck=max(deck,.12+rise(o,x,z))}
     else if(d<1.8&&o.f.kind==='road')side=true
   }
   return h+(deck?deck:side&&!street?.085:0)
 }
 function target(x,z,limit=160){
   let best,score=limit
   const nearby=new Set()
   for(let i=floor((x-limit)/72);i<=floor((x+limit)/72);i++)for(let j=floor((z-limit)/72);j<=floor((z+limit)/72);j++){
     for(const r of grid.get(i+','+j)||[])nearby.add(r)
   }
   for(const o of nearby){
     if(!o.a||!roads(o.f)||x+score<o.box[0]||z+score<o.box[1]||x-score>o.box[2]||z-score>o.box[3])continue;
     const p=nearest(x,z,o),d=hypot(p[0]-x,p[1]-z)
     if(d>=score||!can(...p))continue;
     const dir=(p[0]-o.a[0])*o.dx+(p[1]-o.a[1])*o.dz<o.len*.5?-1:1
     best={pt:p,yaw:Math.atan2(dir*o.dx,dir*o.dz),name:o.f.name||'附近道路',distance:d};score=d
   }
   return best
 }
 for(const [view,name] of [[2,'河滨广场'],[1,'中兴路'],[11,'邓家街'],[12,'建设路'],[8,'桥头']]){
   const p=layout.views[view];spots.push({view,name,pt:site.point(p.x,p.z)})
 }
 const seen=new Set(),inBound=p=>netBorder.some(o=>has(...p,o)),netBorder=data.features.filter(f=>f.kind==="boundary").map(f=>({rings:f.coords.map(r=>r.map(site.fromEN)),box:[-1e6,-1e6,1e6,1e6]}))
 const density=o=>at(...o.a).reduce((n,t)=>n+(t.f.kind==='building'),0)
 const sorted=all.filter(o=>o.a&&roads(o.f)&&o.f.name&&o.f.inTown!==false).map(o=>({o,score:density(o)+o.len*.17+(o.f.bridge&&o.f.name.includes("桥")?130:0)})).sort((a,b)=>b.score-a.score)
 for(const {o} of sorted){
   let name=o.f.name,p=[o.a[0]+o.dx*o.len/2,o.a[1]+o.dz*o.len/2]
   if(seen.has(name)||(!data.sample&&!inBound(p))||!can(...p)||spots.some(s=>s.name===name&&hypot(s.pt[0]-p[0],s.pt[1]-p[1])<80))continue
   seen.add(name);spots.push({name,pt:p,bridge:o.f.bridge,roadId:o.f.id,yaw:Math.atan2(-o.dx,-o.dz)})
 }
 for(const f of data.features)if(f.name&&f.inTown!==false&&['poi','building','land'].includes(f.kind)&&!seen.has(f.name)&&f.name!=='河滨广场'){
   const p=site.fromEN(f.geom==='Point'?f.coords:f.geom==='Polygon'?f.coords[0][0]:f.coords[0])
   if(!data.sample&&!inBound(p))continue;const res=target(...p,450)
   if(res){seen.add(f.name);spots.push({...res,name:f.name,landmark:p,yaw:Math.atan2(res.pt[0]-p[0],res.pt[1]-p[1])})}
 }
 const rank=['河滨广场','中兴路','邓家街','建设路','桥头','上顿渡大桥','河西街','龙津大桥','临川大道','饶家街','河东中心小学','黎家村','上顿渡镇人民政府','河西中心小学','迎宾大道']
 spots.sort((a,b)=>{const k=o=>o.view!=null?o.view===2?0:rank.indexOf(o.name):rank.indexOf(o.name)>4?rank.indexOf(o.name):o.landmark?21:30;return k(a)-k(b)})
 const flightInside=(x,z)=>inBound([x,z])||hypot(x,z)<210;return {flightInside,data,at,all,inverse,nearest,rise,dist,has,can,target,height,exit,back,core,spots,gates,counts,junctions}
}
function townArt(net,park,renderer,assets){
 const T=THREE,{abs,floor,sin,cos,max,min,hypot}=Math,sc=park.scene
 const core=sc.children.filter(o=>o.name!=='WENTA_SHORE_REBUILD'&&o.name!=='TB_SHORE'&&o.name!=='LC_WENTA_AND_ISLAND'&&o.name!=='WENTA_actual_south_river_reflection'&&!o.isLight&&!o.isCamera&&!o.material?.isShaderMaterial&&!o.isLineSegments&&!o.isPoints&&o.type!=='Object3D')
 const area=new T.Group();area.name='OSM · 街区';sc.add(area)
 const tiles=new Map(),loaded=new Map(),S=160
 for(const o of net.all){
   const [x,z,X,Z]=o.box
   const key=floor((x+X)/(2*S))+','+floor((z+Z)/(2*S))
   if(!tiles.has(key))tiles.set(key,{items:[],b:[Infinity,Infinity,-Infinity,-Infinity]})
   const {items,b}=tiles.get(key);items.push(o);b[0]=min(b[0],x);b[1]=min(b[1],z);b[2]=max(b[2],X);b[3]=max(b[3],Z)
 }
 // Numeric surface noise is local. No raster map or online images.
 const grain=document.createElement('canvas');grain.width=grain.height=256
 const ctx=grain.getContext('2d'),field=ctx.createImageData(256,256)
 let seed=9319;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 for(let i=0;i<field.data.length;i+=4){let g=161+93*rnd();field.data.set([g,g,g,255],i)}
 ctx.putImageData(field,0,0)
 function texture(im,n){const a=new T.CanvasTexture(im);a.wrapS=a.wrapT=T.RepeatWrapping;a.repeat.set(n,n);a.colorSpace=T.SRGBColorSpace;a.anisotropy=4;return a}
 const stone=texture(assets.stone,.48),grass=texture(assets.grass,.21),noise=texture(grain,.33)
 const make=(color,extra={})=>new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.91,color,...extra})
 const mats={street:make(0x726e69,{map:noise}),walk:make(0xccc1af,{map:stone}),paint:make(0xe7e4cb),edge:make(0xbcb4a3),bridge:make(0x938f86,{map:noise}),base:make(0xc6dd9c,{map:grass}),land:make(0x91a764,{map:grass}),house:make(0xffffff,{vertexColors:true}),water:make(0x4f838a,{transparent:true,roughness:.32,metalness:.12}),details:make(0xffffff)}
 const c=new T.Color(),m=new T.Matrix4(),q=new T.Quaternion(),v=new T.Vector3(),axis=new T.Vector3(0,1,0)
 const forms={box:new T.BoxGeometry(),trunk:new T.CylinderGeometry(.075,.14,1,7),tree:park.canopy.nearCards,leaf:park.canopy.farCards}
 const foliage=make(0xffffff,{map:park.canopy.leafMap,alphaTest:.39,emissive:0xf7f1bd,emissiveMap:park.canopy.leafMap,emissiveIntensity:.22,alphaToCoverage:true});windLeaves(foliage,park.canopy.clock)
 
// Small shared procedural facade sheet. Each row is one floor, varied by block.
 function elevations(){
   const tex=document.createElement('canvas');tex.width=1024;tex.height=1024;const g=tex.getContext('2d')
   for(let j=0;j<8;j++)for(let i=0;i<8;i++){
     g.save();g.translate(128*i,128*j)
     g.fillStyle='#efece3';g.fillRect(0,0,128,128)
     for(let k=0;k<380;k++){g.fillStyle='rgba(95,85,78,'+rnd()*.14+')';g.fillRect(rnd()*128,rnd()*128,1+rnd()*2,1+rnd()*3)}
     const dim=j%4===3,w=dim?101:65+Math.round(rnd()*15),x=(128-w)/2,y=dim?15:26
     if(i%5!==0||dim){
       g.fillStyle='#a69e92';g.fillRect(x-2,y-1,w+4,72)
       let a=g.createLinearGradient(0,y,0,y+72);a.addColorStop(0,'#252d30');a.addColorStop(.25,'#56656d');a.addColorStop(.65,'#959e9f');a.addColorStop(1,'#525960')
       g.fillStyle=a;g.fillRect(x,y,w,69)
       if(rnd()<.47){g.fillStyle='rgba(238,211,174,.4)';g.fillRect(x+4,y+5,w*.35,60)}
       g.fillStyle='#d4d7d3';g.fillRect(x,y+16,w,2);g.fillRect(63,y,2,69)
       if(dim){g.fillRect(38,y,2,69);g.fillRect(89,y,2,69)}
       g.fillStyle='#aca398';g.fillRect(x-4,y+73,w+8,4)
       g.fillStyle='#fffcf5';g.fillRect(x-5,y+69,w+10,4)
       if(rnd()<.36){g.fillStyle='#c2c4be';g.fillRect(x-7,y+78,29,16);g.fillStyle='#686d6c';g.beginPath();g.arc(x+3,y+86,6,0,Math.PI*2);g.fill()}
     }else{g.fillStyle='#beb8ad';g.fillRect(14,0,3,128);g.fillStyle='#fffcf7';g.fillRect(12,0,2,128)}
     g.fillStyle='#d0cac3';g.fillRect(0,0,128,4);g.fillStyle='#fff';g.fillRect(0,126,128,2);g.restore()
   }
   return texture(tex,1)
 }
 mats.wall=make(0xffffff,{map:elevations(),vertexColors:true})
 mats.water.onBeforeCompile=sh=>{
   sh.uniforms.timeWater=park.canopy.clock
   sh.vertexShader='varying vec2 riverPos;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nriverPos=position.xz;')
   sh.fragmentShader='uniform float timeWater;varying vec2 riverPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(riverPos.x> -329. && riverPos.x< -83.+max(-78.,-riverPos.y)*.136)diffuseColor.a*=smoothstep(111.,150.,abs(riverPos.y));vec2 w=riverPos;float n=.54*sin(w.y*19.+sin(w.x*3.9+timeWater*1.26)+2.*sin(w.x-w.y*5.41))+.32*sin(9.*w.x+11.*w.y+timeWater*1.7+sin(w.y*13.))+.19*sin(dot(w,vec2(14.3,-32.4))+timeWater);
   diffuseColor.rgb=mix(diffuseColor.rgb*(.85+.13*n),vec3(.37,.48,.51),.56*pow(1.-abs(normalize(vViewPosition).y),3.));`)
 }
 const gap=(x,z)=>100000
 
 function batch(tile){
   const group=new T.Group(),parts={},inst={};seed=(Math.abs(tile.b[0]*7902+tile.b[1]*3738)|0)
   function tri(k,a,b,d,color){if(k==='water'&&[a,b,d].every(p=>p[0]>-500&&p[0]<150&&p[2]>200&&p[2]<1100))return;
     let {p,u,t}=parts[k]??={p:[],u:[],t:[]}
     for(let r of [a,b,d]){p.push(...r);u.push(r[0],r[2]);if(color!=null)t.push(...c.set(color).toArray())}
   }
   function quad(k,a,b,d,e,col){tri(k,a,b,d,col);tri(k,a,d,e,col)}
   function place(k,x,y,z,w,h,d,col,angle=0){if(lcf.covered(x,z))return;
     let a=inst[k]??=[];q.setFromAxisAngle(axis,angle);m.compose(v.set(x,y,z),q,new T.Vector3(w,h,d));a.push([m.clone(),col])
   }
   function plant(x,z,r){if(lcf.covered(x,z))return;const tbP=site.en([x,z]),tbHide=(tbP[0]>-262&&tbP[0]<-229&&tbP[1]>-55&&tbP[1]<48)||(globalThis.__wsReplaceForest===true&&globalThis.WentaShore?.insideEN(...tbP)),tbCounts=Object.fromEntries(['tree','leaf','trunk'].map(k=>[k,inst[k]?.length||0]));const [pe,pn]=site.en([x,z]);if(Math.abs(pe+163.16435)<18&&Math.abs(pn+536.60274)<23||Math.abs(pe+163.16435)<6&&pn>-518.6&&pn<-442)return;
     if(lj.covered(x,z)||lj.block(x,z,'foot')||gap(x,z)<4||net.at(x,z).some(o=>o.a?net.dist(x,z,o)<o.w/2+1.95:['water','building'].includes(o.f.kind)&&net.has(x,z,o)))return
     let y=-.16,h=5.35+rnd()*2.84
     function fork(p,b,size){
       const d=b.clone().sub(p),l=d.length()
       q.setFromUnitVectors(axis,d.normalize());m.compose(p.clone().lerp(b,.5),q,v.set(size,l,size))
       ;(inst.trunk??=[]).push([m.clone(),0x584331])
     }
     const base=new T.Vector3(x,y,z),joint=new T.Vector3(x+.42*rnd()-.21,y+h*.36,z+.38*rnd()-.19),tip=new T.Vector3(x+.24*rnd(),y+h*.61,z-.34*rnd())
     fork(base,joint,1.55);fork(joint,tip,1.24)
     const tone=.67+rnd()*.33
     for(let j=0;j<8;j++){
       let t=j*2.4+sin(x),u=r*(.57+rnd()*.38),radius=r*(.27+rnd()*.63)
       const p=new T.Vector3(x+cos(t)*radius,y+h*(.54+rnd()*.36),z+sin(t)*radius),mid=(j%2?joint:tip).clone().lerp(p,.61)
       mid.y-=.23;fork(j%2?joint:tip,mid,.44);fork(mid,p,.22)
       const color=new T.Color().setRGB(tone,tone+.04,tone*.86).getHex()
       place('tree',p.x,p.y,p.z,u,u*.88,u,color,t)
       place('leaf',p.x-sin(t)*u*.35,p.y+.39*u,p.z+cos(t)*.41*u,u*.83,u*.71,u*.83,color,t+.96)
     }
     if(tbHide)for(const k of ['tree','leaf','trunk'])if(inst[k])inst[k].length=tbCounts[k];
   }
   function surface(o){
     const {f,a,dx,dz,w,len}=o,road=f.kind==='road',path=f.kind==='path',rail=f.kind==='rail',water=f.kind==='waterway'||f.kind==='water'
     if(!road&&!path&&!rail&&!water)return; if(road||path)group.userData.links=(group.userData.links||0)+1
     const P=(l,r,h)=>{let x=a[0]+l*dx-r*dz,z=a[1]+l*dz+r*dx;if(!lj.roads.has(f.id))return [x,(water?-.026:townHeight(x,z)+net.rise(o,x,z))+h,z]
       const U=a[0]+l*dx,V=a[1]+l*dz,ratio=lj.width(f.id,U,V,w)/w
       const t=Math.min(1,...lj.meta[1].seams.filter(q=>q.id===f.id).map(q=>{const [b,c]=site.fromEN(q.at);return hypot(b-U,c-V)/3}))
       return [U-r*ratio*dz,t*townHeight(x,z)+h+(1-t)*(h>.06?.043:-.006),V+r*ratio*dx]}
     const strip=(k,l,e,r,s,h)=>quad(k,P(l,r,h),P(l,s,h),P(e,s,h),P(e,r,h))
     const h=f.bridge?.12:road?.006:path?.003:.001
     const cuts=lj.cuts(o);for(let ci=1;ci<cuts.length;ci++){const from=cuts[ci-1],to=cuts[ci];let steps=Math.ceil((to-from)/2.7)
     for(let j=0;j<steps;j++){
       let l=from+(to-from)*j/steps,e=from+(to-from)*(j+1)/steps,[x,,z]=P((l+e)/2,0,0)
       if((road||path)&&!lj.join(x,z)&&(lj.covered(x,z,lj.roadPolys)||lj.covered(x,z,lj.walkPolys)))continue; if(gap(x,z)<-1.62&&!f.bridge)continue
       const pad=.018
       strip(water?'water':f.bridge?'bridge':road?'street':'walk',l-pad,e+pad,-w/2,w/2,h)
       if(water)continue
       const cross=net.at(x,z).some(o2=>o2.a&&o2.f.id!==f.id&&['road','path'].includes(o2.f.kind)&&net.dist(x,z,o2)<o2.w/2+2)
       if(rail){for(let s of [-.72,.72])strip('edge',l,e,s-.05,s+.05,.14);continue}
       if(road&&w>5.6&&!cross&&j%2===0)strip('paint',l,e-.2,-.065,.065,h+.013)
       for(let sign of [-1,1]){
         const r=w*.5*sign
         if(f.bridge){
           const rail=(r,t,w,H,c)=>{
             const p=new T.Vector3(...P(l,r,h+t)),b=new T.Vector3(...P(e,r,h+t)),d=b.clone().sub(p)
             const L=d.length();q.setFromUnitVectors(new T.Vector3(1,0,0),d.normalize())
             m.compose(p.lerp(b,.5),q,v.set(L+.015,H,w));(inst.box??=[]).push([m.clone(),c])
           }
           rail(r,.16,.31,.33,0x98978e);rail(r,.70,.064,.061,0x566165);rail(r,1.09,.12,.09,0x52595a)
           for(let k=0;k<5;k++)place('box',...P(l+(e-l)*k/5,r,h+.63),k?.042:.11,.91,k?.042:.11,0x717a79)
           if(sign>0){
             // Follow each deck corner to retain a level cross-section even on curved ramps.
             strip('bridge',l,e,-w/2,w/2,h-.43)
             for(const side of [-w/2,w/2])quad('edge',P(l,side,h),P(e,side,h),P(e,side,h-.43),P(l,side,h-.43))
             if(j%8===3){let [px,y,pz]=P(l,0,h);place('box',px,y*.5-.52,pz,1.38,y+.44,w*.72,0x868784,-Math.atan2(dz,dx))}
           }
           if(w>5.4)strip('paint',l,e,r-sign*.44,r-sign*.55,h+.017)
         }else if(road&&!cross&&w>=4&&!lj.join(x,z)){
           const u=r+sign*1.65
           strip('walk',l,e,r,u,.087)
           quad('edge',P(l,r,-.15),P(l,r,.087),P(e,r,.087),P(e,r,-.15))
           quad('edge',P(l,u,-.32),P(l,u,.087),P(e,u,.087),P(e,u,-.32))
           strip('edge',l,e-.04,r,r+sign*.14,.095)
           if(w>6&&sign>0&&j%10===6&&!lj.covered(x,z)){
             const [lx,ly,lz]=P(l,r+sign*1.71,0)
             place('trunk',lx,ly+2.92,lz,.55,5.89,.55,0x84928c)
             place('box',lx+dz*.72,ly+5.86,lz-dx*.72,.085,.095,1.5,0x788486,-Math.atan2(dz,dx))
             place('box',lx+dz*1.36,ly+5.79,lz-dx*1.36,.32,.136,.72,0xc2c4b8,-Math.atan2(dz,dx))
           }
           if(w>6)strip('paint',l,e,r-sign*.26,r-sign*.35,h+.014)
           if(j%4===1&&rnd()>.24){const [u,,v]=P(l,r+sign*(2.44+rnd()),0);plant(u,v,1.5+rnd()*.87)}
         }
       }
     }
     }for(let p of [o.a,o.b]){
       if((road||path)&&lj.covered(...p)||f.bridge||gap(...p)<0||p===o.a&&!o.start||p===o.b&&!o.end)continue
       let [x,z]=p,b=[x,water?-.026:townHeight(x,z)+net.rise(o,x,z)+h,z]
       for(let k=0;k<16;k++){
         const A=t=>[x+cos(t)*w/2,b[1],z+sin(t)*w/2]
         tri(water?'water':road?'street':'walk',b,A(k*.3926991),A((k+1)*.3926991))
       }
     }
   }
   function poly(o){if(o.f.id==='osm/w1518711175')return;
     const {rings,f,box:[x0,z0,x1,z1]}=o,house=f.kind==='building',water=['water','waterway'].includes(f.kind)
     if(house&&net.data.sample&&x1> -345&&x0<104&&z1> -109&&z0<109)return
     if(f.kind==='path'&&lj.covered((x0+x1)/2,(z0+z1)/2))return;if(f.kind==='land'&&String(f.id).includes('1520718785'))return
     const h=house?min(260,+f.h||8.8):0
     const vec=rings.map(a=>a.map(([x,z])=>new T.Vector2(x,z)))
     const tris=T.ShapeUtils.triangulateShape(vec[0],vec.slice(1)),list=vec.flat()
     const height=water?-.026:house?h:f.kind==='land'?-.075:.024
     function at(k){const p=list[k];return [p.x,height,p.y]}
     const color=[0xc2b8a6,0xb9a08f,0xdbe2e1,0xdaccc0,0xbcae9a,0xaebcc8,0xc0b39a,0xe9e4dd][floor(rnd()*8)]
     for(let [i,j,k] of tris){if(f.id==='osm/w641775001'||f.id==='osm/r8898103')continue;if(water&&f.id==='osm/r8898103'){const verts=[at(i),at(k),at(j)];const cut=(a,bound,sign)=>{const out=[];for(let v=0,u=a.length-1;v<a.length;u=v++){const p=a[u],q=a[v],aa=sign*(p[2]-bound)>=0,bb=sign*(q[2]-bound)>=0;if(aa!==bb){const t=(bound-p[2])/(q[2]-p[2]);out.push([p[0]+t*(q[0]-p[0]),p[1],bound]);}if(bb)out.push(q)}return out};for(const poly of [cut(verts,240,-1)])for(let n=1;n+1<poly.length;n++)tri('water',poly[0],poly[n],poly[n+1]);}else tri(water?'water':house?'house':f.kind==='land'?'land':'walk',at(i),at(k),at(j),house?0x847c71:null)}
     if(house)group.userData.buildings=(group.userData.buildings||0)+1
     if(house)for(const r of rings)for(let i=1;i<r.length;i++){
       const [x,z]=r[i-1],[u,v]=r[i],len=hypot(x-u,z-v)
       const n=max(1,Math.round(len/3.45)),rows=max(1,Math.round(h/3.08)),u0=floor(rnd()*8)/8,v0=floor(rnd()*8)/8,u1=u0+n/8,v1=v0+rows/8
       if(len>.86){
         quad('wall',[x,-.28,z],[u,-.28,v],[u,h,v],[x,h,z],color)
         const uv=parts.wall.u;uv.splice(uv.length-12,12,u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)
       }else quad('house',[x,-.28,z],[u,-.28,v],[u,h,v],[x,h,z],color)
       if(len>3.5&&len<62&&rnd()<.52){
         const a=-Math.atan2(v-z,u-x),d=.26+.48*rnd(),cx=x+(u-x)*d,cz=z+(v-z)*d
         place('box',cx,1.22,cz,1.95,2.46,.065,0x4a4846,a)
         place('box',cx,2.57,cz,2.51,.115,.89,rnd()<.4?0x586f87:0x767773,a)
         place('box',cx,1.21,cz,.057,2.42,.12,0xb4b4a5,a)
       }
       if(len>2.5){
         const a=-Math.atan2(v-z,u-x)
         place('box',(x+u)/2,h+.015,(z+v)/2,len+.12,.24,.29,0xa19d94,a)
         if(len>4)place('box',(x+u)/2,2.94,(z+v)/2,len+.03,.116,.46,0xc7c1b6,a)
       }
     }
     if(f.kind==='land'&&/grass|forest|park|wood|orchard|garden/.test(f.cls))
       for(let k=0;k<min(160,(x1-x0)*(z1-z0)/165);k++){let x=x0+(x1-x0)*rnd(),z=z0+(z1-z0)*rnd();if(net.has(x,z,o))plant(x,z,1.5+rnd()*2.3)}
   }
   for(let o of tile.items)o.rings?poly(o):surface(o)
   for(let [name,{p,u,t}] of Object.entries(parts)){
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));if(t.length)g.setAttribute('color',new T.Float32BufferAttribute(t,3));g.computeVertexNormals()
     const o=new T.Mesh(g,mats[name]);o.receiveShadow=true;o.castShadow=name==='house'||name==='wall';group.add(o)
   }
   for(let [name,a] of Object.entries(inst)){
     if(!a.every(([m])=>m.elements.every(Number.isFinite)))throw Error('无效实例 '+name)
     const o=new T.InstancedMesh(forms[name],name==="tree"||name==="leaf"?foliage:mats.details,a.length)
     a.forEach(([matrix,col],i)=>{o.setMatrixAt(i,matrix);o.setColorAt(i,c.set(col))});o.castShadow=o.receiveShadow=true;group.add(o)
   }
   return group
 }
 // The lower land layer never covers the detailed plaza or original water.
 const ground=new T.Mesh(new T.PlaneGeometry(1500,1500).rotateX(-Math.PI/2),mats.base)
 ground.geometry.getAttribute("uv").array.forEach((x,i,a)=>a[i]=x*1500);ground.receiveShadow=true;area.add(ground);ground.position.y=-.132
 for(let k of ['water','base','land','walk']){
   const m=mats[k],pre=m.onBeforeCompile;m.customProgramCacheKey=()=>k+'-cut'
   m.onBeforeCompile=(s,r)=>{
     pre.call(m,s,r);s.vertexShader='varying vec2 mapPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n mapPos=(modelMatrix*vec4(position,1.)).xz;')
     s.fragmentShader='varying vec2 mapPos;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
       if(mapPos.x> -329. && abs(mapPos.y)<${k==='water'?'111.':'150.'} && mapPos.x< -83.+max(-78.,-mapPos.y)*.136) discard;`);lcf.cut(s,k)
   }
 }
 let last=[Infinity,Infinity],hidden=false,restore=[],out=null
 function update(x,z,outer,alt=0){
   if(outer!==out){out=outer;document.querySelector('h1').textContent=outer?'上顿渡':'河滨广场';document.querySelector('header small').textContent=outer?(net.data.sample?'周边样例 · 示意':'基础建模 · 示意'):'上顿渡 · 精修区'}
   park.scene.userData.townFloor=net.height
   mats.street.roughness=.9-weatherScene.wet.value*.53;mats.street.color.setHex(0x726e69).multiplyScalar(1-weatherScene.wet.value*.38)
   if(hypot(x-last[0],z-last[1])<18&&Math.abs((last[2]||0)-alt)<15)return
   last=[x,z,alt];ground.position.set(Math.round(x/100)*100,-.132,Math.round(z/100)*100)
   let far=hypot(max(0,abs(x+120)-230),max(0,abs(z)-215))>420
   if(far!==hidden){hidden=far;if(far){restore=core.filter(o=>o.visible);for(let o of core)o.visible=false}else{for(let o of restore)o.visible=true;restore=[]}}
   for(const [k,tile] of tiles){
     const [a,b,d,e]=tile.b,dist=hypot(max(a-x,x-d,0),max(b-z,z-e,0))
     if(dist<Math.max(315+alt*1.36,tile.items.some(o=>o.f.kind==='land'&&o.box[0]<-140&&o.box[2]>-145&&o.box[1]<470&&o.box[3]>465)?850:0)&&!loaded.has(k)){const g=batch(tile);loaded.set(k,g);area.add(g);renderer.lcRegister?.(g,true);renderer.shadowMap.needsUpdate=true}
     if(dist>Math.max(445+alt*1.36,tile.items.some(o=>o.f.kind==='land'&&o.box[0]<-140&&o.box[2]>-145&&o.box[1]<470&&o.box[3]>465)?1000:0)&&loaded.has(k)){
       const g=loaded.get(k);area.remove(g);for(let o of g.children)o.isInstancedMesh?o.dispose():o.geometry.dispose();loaded.delete(k)
     }
   }
 }
 return {update,stats:()=>({tiles:tiles.size,loaded:loaded.size,hidden,buildings:[...loaded.values()].reduce((n,g)=>n+(g.userData.buildings||0),0),links:[...loaded.values()].reduce((n,g)=>n+(g.userData.links||0),0)})}
}
