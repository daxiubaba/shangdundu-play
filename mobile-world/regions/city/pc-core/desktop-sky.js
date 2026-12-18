// Sky radiance and sun glints share one direction in world coordinates.
const sunVector = new THREE.Vector3(-.807,.135,-.59).normalize();
function evening(T,scene,renderer){
  const sunDir=sunVector;
  const skyUniforms={sunDir:{value:sunDir},weatherLow:weatherScene.low,weatherHigh:weatherScene.high,
    weatherCloud:weatherScene.cloud,weatherCover:weatherScene.cover,weatherEvening:weatherScene.evening,
    weatherDisk:weatherScene.disk,weatherClock:weatherScene.clock};
  scene.fog = new T.FogExp2(0xb79992, .0082);
  const sky = new T.Mesh(new T.SphereGeometry(595,40,24), new T.ShaderMaterial({
    side:T.BackSide, depthWrite:false, uniforms:skyUniforms,
    vertexShader:`
      varying vec3 direction;
      void main(){direction=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}
    `,
    fragmentShader:`
      varying vec3 direction;
      uniform vec3 sunDir,weatherLow,weatherHigh,weatherCloud;
      uniform float weatherCover,weatherEvening,weatherDisk,weatherClock;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*.1031);
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float sm(vec2 p){
        vec2 i=floor(p), f=fract(p);
        vec2 u=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
      }
      float clouds(vec2 p){
        float n=0.,w=.51;
        for(int i=0;i<6;i++){
          n+=sm(p)*w; p=mat2(1.87,.82,-.82,1.87)*p+19.;w*=.51;
        }
        return n;
      }
      void main(){
        vec3 d=normalize(direction);
        float h=max(d.y,0.),r=distance(d,sunDir);
        float warmth=exp(-r*1.62);
        vec3 horizon=mix(vec3(.61,.392,.369),vec3(1.19,.45,.186),warmth);
        vec3 col=mix(horizon,vec3(.116,.165,.305),smoothstep(.045,.71,h));
        vec2 p=d.xz/(h+.055);
        p=vec2(p.x-p.y*.33,p.y*1.97)*1.76;
        p+=vec2(weatherClock*.018,-weatherClock*.010);
        float n=clouds(p),wisp=clouds(p*2.7+1.42*n);
        n+=.28*(wisp-.5);
        float cover=smoothstep(.46,.69,n)*smoothstep(.016,.14,h);
        vec3 cloud=mix(vec3(.21,.179,.253),vec3(.913,.372,.221),warmth+.27);
        cloud=mix(cloud,vec3(.135,.12,.185),smoothstep(.54,.86,n));
        cloud+=vec3(.6,.239,.095)*(1.-smoothstep(.46,.66,n))*warmth;
        col=mix(col,cloud,cover*.82);
        col+=vec3(1.,.62,.174)*(1.18*exp(-r*7.7)+1.75*exp(-r*27.))*(1.-.39*cover);
        col+=vec3(3.,2.,1.)*(1.-smoothstep(.017,.020,r));
        float dayCover=smoothstep(.75-weatherCover*.56,.93-weatherCover*.67,n);
        dayCover*=smoothstep(.0,.20,h)*.80+.20*weatherCover;
        vec3 neutral=mix(weatherLow,weatherHigh,smoothstep(.0,.74,h));
        vec3 movingCloud=weatherCloud*mix(.68,1.13,smoothstep(.37,.69,n));
        neutral=mix(neutral,movingCloud,dayCover);
        neutral+=weatherDisk*(vec3(.69,.57,.39)*exp(-r*10.)+vec3(1.9,1.78,1.48)*(1.-smoothstep(.016,.024,r)));
        gl_FragColor=vec4(mix(neutral,col,weatherEvening),1.);
        #include <colorspace_fragment>
      }`
  }));
  sky.frustumCulled=false;sky.renderOrder=30;
  const hemi=new T.HemisphereLight(0xf3edff,0xc39f92,1.17);
  scene.add(sky,hemi);
  const sun = new T.DirectionalLight(0xffb36b,4.2);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-39,right:39,top:19,bottom:-19,near:1,far:190});
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.normalBias=.026;sun.shadow.bias=-.000055;
  scene.add(sun,sun.target);
  let last=null;
  function follow(pos,force=false){
    if(!force&&last&&last.distanceToSquared(pos)<15*15)return;
    last=pos.clone();
    sun.target.position.set(pos.x,1,pos.z);
    sun.position.copy(sun.target.position).addScaledVector(sunDir,96);
    renderer.shadowMap.needsUpdate=true;
  }
  return {follow,hemi,sun,direction:sunDir};
}