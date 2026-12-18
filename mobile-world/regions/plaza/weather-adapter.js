(function(g){
 'use strict';
 g.installPlazaWeather=function({T,scene,camera,owner,materials,meshes,setLight,pose,renderSun,ready,positionEN,stop}){
  const lineCount=270, geo=new T.BufferGeometry(), positions=new Float32Array(lineCount*6), points=[];
  geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
  const mat=new T.LineBasicMaterial({color:0xb1c9d8,opacity:.45,transparent:true,depthWrite:false});
  const rain=new T.LineSegments(geo,mat);rain.frustumCulled=false;rain.visible=false;
  scene.add(rain);materials.add(mat);meshes.add(geo);
  for(let i=0;i<lineCount;i++)points.push({x:Math.sin(i*91.77)*12,y:Math.sin(i*9.17)*6,z:Math.sin(i*17.93)*12,s:5+(i%7)*.7});
  const floor=new Map();
  for(const m of materials)if(m.color&&typeof m.roughness==='number'&&/paving|asphalt|slab|ground|stone_floor|red_brown_step|stage_floor|铺地|路面/i.test(m.name))floor.set(m,[m.color.clone(),m.roughness]);
  let weather={rain:0,wet:0};
  function apply(w){
   weather=w;
   const p=setLight(w.blue?'night':w.id==='sunset'?'dusk':'day');
   if(w.id==='cloudy'||w.id==='rain'||w.id==='fog'){
    const u=window.weatherScene;
    u.cover.value=w.id==='rain'?.95:w.id==='fog'?.70:.84;
    u.disk.value=0;
    u.low.value.lerp(new T.Color(w.id==='fog'?0xc1cbd0:0x869ba6),w.blue?.22:.76);
    u.high.value.lerp(new T.Color(w.id==='fog'?0x9fa9af:0x566e81),w.blue?.32:.79);
    u.cloud.value.lerp(new T.Color(0x9eadb5),w.blue?.18:.82);
    scene.fog.density=p.density+.0035*w.fog;
    scene.fog.color.lerp(new T.Color(0x96a7aa),w.blue?.14:.62);
    renderSun().sun.intensity*=w.id==='rain'?.27:w.id==='fog'?.38:.54;
   }
   for(const [m,[color,r]] of floor){
    m.color.copy(color).multiplyScalar(1-.19*w.wet);
    m.roughness=Math.max(.39,r-.24*w.wet);
   }
   rain.visible=w.rain>.1;
   return w;
  }
  const api=g.installMobileWorld({
   modes:['walk'],setMode:m=>m==='walk',positionEN,stop,weather:apply,
   updateWeather(dt){
    if(!rain.visible)return;
    const p=pose();if(!p)return;
    for(let i=0;i<points.length;i++){
     const n=points[i];n.y-=n.s*dt;if(n.y< -1.8)n.y+=11;
     const x=p.x+n.x,y=p.y+n.y,z=p.z+n.z,k=i*6;
     positions[k]=x;positions[k+1]=y;positions[k+2]=z;
     positions[k+3]=x+.10;positions[k+4]=y+.31;positions[k+5]=z+.02;
    }
    geo.attributes.position.needsUpdate=true;
   }
  });
  owner.signal.addEventListener('abort',()=>api.dispose(),{once:true});
  return {api,state:()=>weather};
 };
})(globalThis);
