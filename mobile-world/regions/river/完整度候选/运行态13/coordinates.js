function survey(plan){
 const {cos,sin,atan2,hypot,min,max,abs}=Math;
 const angle=plan.northTilt*Math.PI/180,c=cos(angle),s=sin(angle),extra=(plan.meters-126)/2,start=-63.5-extra;
 const fromEN=([e,n])=>[-38+e*c-n*s,start-e*s-n*c];
 const en=([x,z])=>[(x+38)*c-(z-start)*s,-(x+38)*s-(z-start)*c];
 const roads=Object.fromEntries(Object.entries(plan.lines).map(([id,a])=>[id,a.map(fromEN)]));
 const sat=t=>max(0,min(1,t)),blend=(a,b,t)=>a+(b-a)*t;
 function along(id,z){
  let p=roads[id],rev=p[0][1]>p[p.length-1][1],i=1;
  while(i<p.length-1&&(rev?p[i][1]>z:p[i][1]<z))i++;
  let [[x1,z1],[x2,z2]]=[p[i-1],p[i]];
  return x1+(x2-x1)*sat((z-z1)/(z2-z1));
 }
 const east=z=>along(959754971,z),west=z=>along(959754973,z);
 const north=roads[379083576],south=roads[275432441];
 const theta=(line,i)=>atan2(line[i][1]-line[0][1],line[i][0]-line[0][0]);
 const an=theta(north,2),as=theta(south,1);
 const border=[[-164,-91],[-91,-82],[-82,-46]];
 function point(x,z){
   if(x<=-82){
     const e=east(z),w=west(z);
     if(x>=-91)return [e+x+91,z];
     if(x<=-164)return [w+x+164,z];
     return [blend(w,e,(x+164)/73),z];
   }
   const edge=sat((x+82)/36),a=sat((x+31)/20),amount=sat((abs(z)-blend(30,17,a))/blend(25,17,a))*edge;
   const yaw=(z<0?an:as)*amount;
   const X=-38+(x+38)*cos(yaw),Z=z+Math.sign(z)*extra*amount+(x+38)*sin(yaw);
   const offset=(1-edge)*(east(z)+91);
   const road=along(275432468,Z)+38;
   const sx=X+offset+road*edge*sat((8-x)/40);
   if(x<=57.95)return [sx,Z];
   // Keep both street junctions on the surveyed pedestrian spine. Buildings
   // east of the passage move as blocks. Only the open passage absorbs width.
   const anchor=60.7,axis=anchor+(cos(yaw)-1)*(anchor+38);
   let targetZ=Z+(anchor-x)*sin(yaw);
   let shift=along(379083403,targetZ)-axis;
   for(let i=0;i<4;i++)shift=along(379083403,targetZ+shift*Math.tan(yaw))-axis;
   const taper=1-sat((abs(z)-70)/21);
   const eShift=shift*sat((x-57.95)/(anchor-57.95))*taper;
   return [sx+eShift,Z+eShift*Math.tan(yaw)];
 }
 function basis(x,z){
   const [u,v]=point(x,z),[x1,z1]=point(x+.01,z),[x2,z2]=point(x,z+.01);
   return [u,v,(x1-u)*100,(z1-v)*100,(x2-u)*100,(z2-v)*100];
 }
 function rigid(x,z){return x< -82?0:abs(z)>34&&x>-20?(z<0?an:as):0}
 function shell(x,z){
   // The pedestrian corridor absorbs the offset, while the backs of the
   // blocks and the three tall buildings stay on a metric grid.
   if(x>52.8&&x<58.22&&Math.abs(z)<39.5)return [x,point(x,z)[1]]; if(x>=62&&Math.abs(z)<61)return [x+35,z];
   if(x>57.95&&x<62&&Math.abs(z)<53){let [u,v]=point(57.95,z);return [u+x-57.95,v]}
   return point(x,z);
 }
 function pose(m,k){
   const x=m[12],z=m[14],r=m.slice(),[X,Z]=m[13]>.22&&x>52.8?shell(x,z):point(x,z);
   if(x>=62&&Math.abs(z)<61&&m[13]>.22){r[12]=X;r[14]=Z;return r} if(z>108&&z<151&&x< -120&&x> -162){const [cx]=point(-146,125);r[12]=cx+x+146;return r}
   const a=rigid(x,z),C=cos(a),S=sin(a);
   r[12]=X;r[14]=Z;
   const solid=k==='B'||k==='P'||k==='S';
   for(let j=0;j<=8;j+=4){
     const u=m[j],v=m[j+2];
     if(solid&&(abs(v)>.26||abs(u)>.26||x<-90.3&&x> -165)){
       const t=x>52.8&&m[13]>.22?shell:point,b=t(x+.5*u,z+.5*v),d=t(x-.5*u,z-.5*v);
       r[j]=b[0]-d[0];r[j+2]=b[1]-d[1];
     }else{r[j]=C*u-S*v;r[j+2]=S*u+C*v}
   }
   return r;
 }
 const rate=(x,z,dx,dz)=>{
   const len=hypot(dx,dz);if(len<1e-6)return 1;
   let [,,a,b,c,d]=basis(x,z);return max(.34,hypot(a*dx+c*dz,b*dx+d*dz)/len);
 };
 return {point,shell,pose,basis,rigid,rate,en,fromEN,roads,angle,an,as,start,east,west,along};
}

globalThis.exactSite=survey({"credit": "\u00a9 OpenStreetMap contributors", "licence": "https://opendatacommons.org/licenses/odbl/1-0/", "source": "https://api.openstreetmap.org/api/0.6/map.json?bbox=116.289,27.935,116.299,27.946", "sourceDate": "2026-12-16", "origin": [116.2924613, 27.9423768], "south": [116.2922807, 27.9408676], "east": 98414.14215006045, "north": 110818.52211796072, "lines": {"275432441": [[-17.7736, -167.2473], [114.9772, -188.2585], [295.892, -216.9051], [324, -235.0837]], "275432468": [[32.8624, 162], [0, 0], [-17.7736, -167.2473], [-31.723, -252]], "379083403": [[114.9772, -188.2585], [102.8133, -129.7242], [100.9631, -93.9409], [110.9718, -65.1724], [128.4009, -26.4413], [190.8939, 77.9719], [205.5773, 118.6645], [233.3793, 157.2626], [235.396, 162]], "379083576": [[0, 0], [97.5186, -20.0803], [128.4009, -26.4413], [302.9975, -67.1228]], "959754971": [[-84.6487, -252], [-73.7024, -153.9713], [4.1277, 162]], "959754973": [[-232.2423, 162], [-255.493, -199.6506], [-253.4667, -252]], "1520718785": [[25.8436, -60.4183], [100.2643, -66.9898], [92.2534, -145.5934], [46.4416, -131.0651], [13.4335, -134.2566], [25.8436, -60.4183]]}, "meters": 168.1891, "sceneMeters": 126, "compression": 42.1891, "northTilt": 6.0661, "roadDelta": -1.4799});