// Global factory only. No scene, player or renderer is touched until caller invokes it.
// Input EN in metres. Pass site.en([playerX, playerZ]) for location tests.
function Lotus44(cfg) {
 const [e,n,H]=cfg.firstPost,a=(180-cfg.southAzimuth)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const [lo,hi]=cfg.bankRangeLocal;
 function local(E,N){return [(E-e)*c+(N-n)*s,(N-n)*c-(E-e)*s]}
 function en(x,y){return [e+c*x-s*y,n+s*x+c*y]}
 function step(E,N,r=.235){
  const [x,y]=local(E,N);
  if(x<-.26-r||x>6.79+r||y<lo-.13-r||y>hi+.13+r)return null;
  const hit=(l,h,b,t)=>Math.hypot(Math.max(0,l-x,x-h),Math.max(0,b-y,y-t))<=r;
  if(hit(-.26,.18,lo-.13,hi+.13)||hit(5.81,6.79,lo,hi))return {pass:false};
  if(y>=lo-.00001&&y<=hi+.00001&&x>=.18&&x<=5.81)return {pass:true,H};
  return null;
 }
 function mount(group,site){
  if(group.userData.lotus44)throw Error("duplicate Lotus44 placement");
  group.userData.lotus44=true;
  group.rotation.y=site.angle;group.position.set(-38,0,site.start);
  group.traverse(o=>{if(!o.isMesh)return;
   o.castShadow=!o.name.includes('Pavers');o.receiveShadow=true;
   if(o.material.name==='LE_Trim'){o.material.polygonOffset=true;o.material.polygonOffsetFactor=-1;o.material.polygonOffsetUnits=-1}
  });
  group.updateMatrixWorld(true);
  return (X,Z)=>{let [E,N]=site.en([X,Z]);group.visible=Math.hypot(E-e,N-n)<cfg.cullDistanceM};
 }
 return {local,en,step,mount};
}
if(typeof module!=='undefined'&&module.exports)module.exports=Lotus44;
