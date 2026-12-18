/* Native support first; certify only small continuous support, never exempt stone materials. */
globalThis.runJumpStepSweep=function(walk,probe,p,dx,dz,offset){
 const target=walk.step(p.x+dx,-p.z-dz,p.foot);if(!target?.pass)return{pass:false,reason:'native'};
 const length=Math.hypot(dx,dz);if(!length)return target;let feet=p.foot,maxFoot=Math.max(feet,target.H);
 // Check the whole body's leading footprint: a riser within radius is legal ONLY when native
 // support can reach it continuously with the original per-step height rules.
 const reach=length+.24,n=Math.ceil(reach/.04);for(let i=1;i<=n;i++){
  const t=reach*i/n/length,r=walk.step(p.x+dx*t,-p.z-dz*t,feet);
  if(!r?.pass||!Number.isFinite(r.H)||Math.abs(r.H-feet)>.27)return{pass:false,reason:'support'};
  feet=r.H;maxFoot=Math.max(maxFoot,feet);
 }
 if(maxFoot-p.foot>.27||Math.abs(target.H-p.foot)>.27)return{pass:false,reason:'rise'};
 // Keep all original low/body rays, raised only to the certified tread envelope.
 if(!probe.canSweep({...p,foot:maxFoot},dx,dz,offset))return{pass:false,reason:'lifted-body'};
 // Chest/head/side rays at BOTH actual foot elevations prevent lifting through overhangs.
 const levels=[.55,1.05,1.78+offset];
 for(const foot of[p.foot,target.H]){
  if(!probe.canSweep({...p,foot},dx,dz,offset,levels))return{pass:false,reason:'body'};
  if(probe.clearance({...p,foot},Math.max(.02,offset))<offset+.015)return{pass:false,reason:'head'};
 }
 return target;
};
