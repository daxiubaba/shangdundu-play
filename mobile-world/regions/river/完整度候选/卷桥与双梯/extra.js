'use strict';

/** Thin ENH interface. Call before WJ.step and the old island fallback, foot mode only. */
function WentaTwinStairs(config, wj) {
  if (!wj || typeof wj.sample !== 'function') throw new Error('Twin stairs require WJ.sample');
  const EPS = .00006;
  const H_TOL = .205;
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1];
  const local = (q,e,n) => {
    const offset = [e-q.originEN[0],n-q.originEN[1]];
    return [dot(offset,q.along),dot(offset,q.south)];
  };
  const within = (n,lo,hi) => n>=lo-EPS && n<=hi+EPS;
  const rect = (u,v,[a,b,c,d]) => within(u,a,b) && within(v,c,d);
  const clamp = n => Math.max(0,Math.min(1,n));
  const rangeUV = q => q.connector.axis==='u' ? [0,1] : [1,0];
  const panels = q => {
    const p=q.connector, [L,R]=p.across, m=(L+R)*.5;
    return [[L,m,p.groundEdges[0],p.groundMid],[m,R,p.groundMid,p.groundEdges[1]]];
  };
  function connectorHeight(q,u,v) {
    const [d,a] = rangeUV(q);
    const uv = [u,v], p=q.connector;
    if (!within(uv[d],p.from,p.to)) return null;
    for (const [lo,hi,hlo,hhi] of panels(q)) {
      if (!within(uv[a],lo,hi)) continue;
      // Shared diagonal with the Blender ramp at (from, lo) to (to, hi).
      const t=clamp((uv[d]-p.from)/(p.to-p.from)), x=clamp((uv[a]-lo)/(hi-lo));
      const low=p.landingH+(hlo-p.landingH)*t;
      const high=p.landingH+(hhi-p.landingH)*t;
      return x>=t ? high : low+(hhi-hlo)*x;
    }
    return null;
  }
  function heights(q,e,n) {
    const [u,v] = local(q,e,n);
    if(within(u,...q.threshold.u)) {
      const p=q.threshold.profile;
      for(let i=1;i<p.length;i++) {
        const [a,h0]=p[i-1], [b,h1]=p[i];
        if(within(v,a,b)) return [h0+(h1-h0)*clamp((v-a)/(b-a))];
      }
    }
    if (rect(u,v,[-1.41,1.41,1.50,2.23])) {
      const bridge=wj.sample(e,n);
      return bridge ? [bridge.H] : [];
    }
    const h = q.slabs.filter(s=>rect(u,v,s.uv)).map(s=>s.H);
    const ramp = connectorHeight(q,u,v);
    if (ramp!==null) h.push(ramp);
    return h;
  }
  function surface(q,e,n,feet,maxDiff=H_TOL) {
    const ranked = heights(q,e,n).sort((a,b)=>Math.abs(a-feet)-Math.abs(b-feet));
    return ranked.length && Math.abs(ranked[0]-feet)<=maxDiff ? ranked[0] : null;
  }
  function segmentDistance(u,v,a,b) {
    const x=b[0]-a[0], y=b[1]-a[1];
    const t=clamp(((u-a[0])*x+(v-a[1])*y)/(x*x+y*y));
    return [Math.hypot(u-a[0]-t*x,v-a[1]-t*y),t];
  }
  function railBlocked(q,u,v,feet,r) {
    return q.rails.some(({a,b})=>{
      const [distance,t]=segmentDistance(u,v,a,b);
      const base=a[2]+(b[2]-a[2])*t;
      return distance<r+.048 && feet>base-.42 && feet<base+1.12;
    });
  }
  function supportBlocked(q,u,v,feet,r) {
    return q.support.some(p=>
      (Math.abs(v-3.04)<.18+r || Math.abs(v-5.14)<.18+r) &&
      Math.abs(u-p.u)<.20+r && feet<p.H-.20 && feet+1.65>p.groundH-.10);
  }
  function exits(q,u,v) {
    const [d,a]=rangeUV(q), uv=[u,v], p=q.connector;
    const atBridge=within(u,-1.41,1.41) && v<1.50 && v>1.03;
    const atGround=within(uv[a],...p.across) && uv[d]>p.to && uv[d]<p.to+.5;
    return atBridge||atGround;
  }
  function floor(e,n,feet) {
    if (!Number.isFinite(feet)) return null;
    for (const q of config.stairs) {
      const h=surface(q,e,n,feet);
      if(h!==null) return h;
    }
    return null;
  }
  function step(e,n,pe,pn,feet,r=.235) {
    if (![e,n,pe,pn,feet,r].every(Number.isFinite)) return null;
    for(const q of config.stairs) {
      const active = surface(q,pe,pn,feet);
      let h = active, hit = active!==null;
      const count=Math.max(1,Math.ceil(Math.hypot(e-pe,n-pn)/.084));
      for(let i=1;i<=count;i++) {
        const x=pe+(e-pe)*i/count, y=pn+(n-pn)*i/count;
        const [u,v]=local(q,x,y), f=h??feet;
        if (railBlocked(q,u,v,f,r)||supportBlocked(q,u,v,f,r)) return {pass:false,id:q.id};
        const found=surface(q,x,y,f);
        if(found!==null) {
          // Enter only through a designated endpoint. Slab limits are not virtual steps from below.
          if(!hit) {
            const [d,a]=rangeUV(q), uv=[u,v], p=q.connector;
            const bridgeGate=within(u,-1.41+r,1.41-r) && v<2.28;
            const groundGate=within(uv[a],p.across[0]+r,p.across[1]-r) &&
              uv[d]>p.to-.38;
            if(!bridgeGate&&!groundGate) return {pass:false,id:q.id};
          }
          h=found;
          hit=true;
        } else if(hit) {
          if(exits(q,u,v)) return null;
          return {pass:false,id:q.id};
        }
      }
      if(hit) return {pass:true,H:h,id:q.id,surface:'stone'};
    }
    return null;
  }
  function air(e,n) {
    let highest=null;
    for(const q of config.stairs) {
      const p=heights(q,e,n);
      if(p.length) highest=Math.max(highest??-Infinity,Math.max(...p)+1.10);
    }
    return highest;
  }
  return {floor,step,air,anchors:config};
}
if(typeof module!=='undefined') module.exports=WentaTwinStairs;
