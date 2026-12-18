/* Pass the region's CURRENT authoritative collision API. Does not patch global mobile-world. */
(function(){'use strict';
globalThis.connectTowerRunJump=function(o){
 if(!o.walk?.step||!o.solids?.length)throw Error('文塔需当前native step与实体网格，旧圆半径碰撞不得接入');
 const probe=createRunJumpMeshProbe(o.T,o.solids,{eye:1.62}),p=o.pose;
 const api=installMobileRunJump({pose:p,enabled:o.enabled,mode:o.mode,clearNativeInput:o.clearNativeInput,
 setEye:offset=>o.setEye(p().foot+1.62+offset),clearance:probe.clearance,
 move(dx,dz,ctx){const q=p(),r=o.walk.step(q.x+dx,-(q.z+dz),q.foot);if(!r?.pass)return;if(!probe.canSweep({...q,foot:Math.max(q.foot,r.H)},dx,dz,ctx.offset))return;o.commit(q.x+dx,q.z+dz,r.H)}
 },{walkSpeed:2.8,eye:1.62,mount:o.mount});api.refreshSolids=probe.refresh;const dispose=api.dispose;api.dispose=()=>{dispose();probe.dispose()};return api;
};
globalThis.connectPlazaRunJump=function(o){
 if(!o.solids?.length)throw Error('广场需可用于头顶/侧向检测的本区实体列表，不能无碰撞接入');
 const probe=createRunJumpMeshProbe(o.T,o.solids,{eye:1.66});
 const api=installMobileRunJump({pose:o.pose,enabled:o.enabled,mode:o.mode,clearNativeInput:o.clearNativeInput,
 setEye:offset=>o.setJumpOffset(offset),clearance:probe.clearance,
 move(dx,dz,ctx){const p=o.pose(),h=o.nativeStepHeight?.(p.x+dx,p.z+dz,p.foot);if(probe.canSweep({...p,foot:Number.isFinite(h)?Math.max(p.foot,h):p.foot},dx,dz,ctx.offset))o.nativeMove(dx,dz)}
 },{walkSpeed:2.85,eye:1.66,mount:o.mount});api.refreshSolids=probe.refresh;const dispose=api.dispose;api.dispose=()=>{dispose();probe.dispose()};return api;
};
})();
