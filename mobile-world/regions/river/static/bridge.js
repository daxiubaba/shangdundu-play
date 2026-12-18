// Call WJCreate(ready) with EN metres. Nothing installs itself; no camera or scene mutation.
function WJCreate(cfg){
 const line=cfg.centerline,idx=new Map(),key=(x,y)=>Math.floor(x/8)*1048576+Math.floor(y/8);
 for(let i=0;i<line.length-1;i++){
  const [x,y]=line[i];
  for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
   let k=key(x+u*8,y+v*8); if(!idx.has(k))idx.set(k,[]);idx.get(k).push(i);
  }
 }
 function sample(E,N){
  let ds=49,res=null;
  for(let i of (idx.get(key(E,N))||[])){
   let [x,y,z]=line[i],[a,b,c]=line[i+1],u=a-x,v=b-y,d=u*u+v*v;
   let t=((E-x)*u+(N-y)*v)/d,h=Math.max(0,Math.min(1,t)),p=E-x-u*h,q=N-y-v*h,dd=p*p+q*q;
   if(dd<ds){
    ds=dd;
    let s=i+h;
    if(!i&&t<0||i===395&&t>1)s=i+t;
    res={s,w:(q*u-p*v)/Math.sqrt(d),H:z+(c-z)*h,dist:Math.sqrt(ds)};
   }
  }
  return res;
 }
 // Use for foot mode only. previousFeetH = world eye Y minus eye height, not eye Y.
 function step(E,N,prevE,prevN,previousFeetH,r=.235){
  let p=sample(E,N),a=sample(prevE,prevN);
  const on=q=>q&&q.s>=0&&q.s<=396,clear=cfg.halfWalk-r;
  const active=on(a)&&Math.abs(a.w)<=clear+.024&&Math.abs(a.H-previousFeetH)<.24;
  if(active){
   if(!p)return {pass:false};
   if(!on(p))return Math.abs(p.w)<=clear?null:{pass:false};
   return Math.abs(p.w)<=clear?{pass:true,H:p.H}:{pass:false};
  }
  if(on(p)&&p.dist<=2.32+r){
   if((p.s<1||p.s>395)&&Math.abs(p.w)<=clear&&Math.abs(p.H-previousFeetH)<.24)return {pass:true,H:p.H};
   if(p.H-previousFeetH<2.71)return {pass:false};
  }
  if(p&&cfg.piers.some(k=>Math.abs(p.s-k)<.91&&Math.abs(p.w)<1.10))return {pass:false};
  return null;
 }
 function air(E,N){
  const p=sample(E,N);return p&&p.s>=0&&p.s<=396&&p.dist<=2.48?p.H+1.18:null
 }
 // Call on TOWER'S source root before transforming EN to runtime (unmodified GLB).
 // Only the clipped index buffer is changed. No edits to the source asset. Triangles are grouped per primitive.
 function clearCanopy(T,root){
  root.updateMatrixWorld(true);let stats={},src=[];
  root.traverse(o=>{
   if(!o.isMesh)return;let n=o.material.name;if(!/^WENTA_(Trunk|Leaves)$/.test(n))return;
   const g=o.geometry,ii=g.index.array,pp=g.attributes.position;
   let trunk=n==='WENTA_Trunk';
   if(ii.length!==(trunk?11736:42540))throw Error('WJ vegetation source changed: verify before filtering '+n);
   src.push({o,n,g,ii,pp,trunk})
  })
  if(src.length!==2)throw Error("WJ expects two WENTA vegetation batches on the source tower");
  // 163 trees. Every trunk has 3 associated 20-triangle crowns; UV seams split to 22 vertices.
  const cut=new Set(),v=new T.Vector3()
  for(const {o,ii,pp,trunk} of src){
   let start=0;
   for(let i=0;i<(trunk?163:218);i++){
    const size=trunk?72:i<163?180:240,stop=start+size;
    let lo=Infinity,hi=-Infinity,min=Infinity,max=-Infinity;
    for(let j=start;j<stop;j++){
     v.fromBufferAttribute(pp,ii[j]).applyMatrix4(o.matrixWorld);
     const p=sample(v.x,-v.z);if(!p)continue;
     lo=Math.min(lo,p.w);hi=Math.max(hi,p.w);min=Math.min(min,v.y-p.H);max=Math.max(max,v.y-p.H)
    }
    if(lo<2.65&&hi>-2.65&&max>-.82&&min<3.1)cut.add(i);
    start=stop
   }
   if(start!==ii.length)throw Error("unexpected tree counts")
  }
  for(const {o,n,g,ii,trunk} of src){
   const ids=[],ranges=[];let start=0;
   for(let i=0;i<(trunk?163:218);i++){
    const size=trunk?72:i<163?180:240,stop=start+size;
    if(cut.has(i))ranges.push([start,size]);else for(let j=start;j<stop;j++)ids.push(ii[j]);
    start=stop
   }
   const copy=g.clone();copy.setIndex(ids);copy.computeBoundingBox();o.geometry=copy;stats[n]={ranges,trianglesRemoved:(ii.length-ids.length)/3}
  }
  return stats;
 }
 // Blend the housing's daytime silver face and its coloured night emission.
 function lighting(root){
  const lamps=new Set();root.traverse(o=>{if(o.isMesh&&cfg.nightMaterials.includes(o.material.name))lamps.add(o.material)});
  return k=>{k=Math.max(0,Math.min(1,k));for(const m of lamps){
    m.color.setHex(m.name==='WJ_Amber'?0xa09484:0xadaca7).lerp(m.emissive,k);
    m.emissiveIntensity=k*cfg.nightStrength[m.name];
  }};
 }
 return {sample,step,air,clearCanopy,lighting};
}
if(typeof module!=='undefined')module.exports=WJCreate;