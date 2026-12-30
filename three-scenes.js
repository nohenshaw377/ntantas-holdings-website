(function(){
if(!window.THREE)return;
const T=THREE,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C={deep:0x4D4D06,mid:0x808000,light:0xA8A83A,pale:0xDEDE9C,white:0xffffff,grey:0xD9DBD5,black:0x151613,glass:0x7D9186};
const mats={};
const PAL={olive:{deep:0x4D4D06,mid:0x808000,light:0xA8A83A,pale:0xDEDE9C},cbs:{deep:0x12455C,mid:0x1F7A99,light:0x4FB3C9,pale:0xBFE6EE},eds:{deep:0x8A3A12,mid:0xD2602A,light:0xF0A04B,pale:0xFBDDB0},
pam:{deep:0x3F2A66,mid:0x6A4BA8,light:0xA58BD6,pale:0xDDD2F2},tls:{deep:0x14366B,mid:0x2558B0,light:0xF2B93B,pale:0xFFE6A8}};
const use=k=>Object.assign(C,PAL[k]||PAL.olive);const M=c=>mats[c]||(mats[c]=new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:c===C.glass?.18:.68,metalness:c===C.glass?.55:.04}));
function add(g,geo,c,x,y,z){const m=new T.Mesh(geo,M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m}
const box=(g,w,h,d,c,x,y,z)=>add(g,new T.BoxGeometry(w,h,d),c,x,y+h/2,z);
const cyl=(g,r,h,c,x,y,z,n=48,r2=r)=>add(g,new T.CylinderGeometry(r2,r,h,n),c,x,y+h/2,z);
function tree(g,x,z,s=1){cyl(g,.05*s,.22*s,C.black,x,0,z,8);add(g,new T.IcosahedronGeometry(.2*s,1),C.light,x,.36*s,z)}
function windows(g,w,h,d,x,y,z){for(let i=0;i<Math.floor(h/.28);i++){box(g,w+.02,.12,d+.02,C.glass,x,y+.14+i*.28,z)}}

const SKIN=[0x8D5524,0xC68642,0xF1C27D,0x5C3A21,0xE0AC69,0xA66A3F];let pc=0;
function person(g,x,z,c,face=0,opt={}){const p=new T.Group(),i=pc++;p.position.set(x,opt.y||0,z);p.rotation.y=face;
 if(!opt.sit)[-.05,.05].forEach(d=>cyl(p,.035,.2,C.black,d,0,0,10));
 cyl(p,.1,.25,c,0,.2,0,18,.07);add(p,new T.SphereGeometry(.07,18,18),c,0,.45,0);
 add(p,new T.SphereGeometry(.082,20,20),SKIN[i%6],0,.58,0);
 const h=add(p,new T.SphereGeometry(.088,20,12,0,Math.PI*2,0,Math.PI*.5),opt.hat||C.black,0,.595,-.008);h.rotation.x=-.25;
 [-.115,.115].forEach(d=>{const m=cyl(p,.025,.22,c,d,.22,0,8);m.rotation.z=d*1.6});
 if(opt.bag)box(p,.11,.12,.07,opt.bag,.19,.08,0);if(opt.board)box(p,.12,.15,.02,C.white,0,.24,.12);
 g.add(p);return p}
function wheels(g,xs,hw,r=.075){xs.forEach(x=>[-hw,hw].forEach(z=>{const w=add(g,new T.CylinderGeometry(r,r,.05,20),C.black,x,r,z);w.rotation.x=Math.PI/2}))}
function truck(c){const g=new T.Group();box(g,.62,.3,.3,C.white,-.12,.1,0);box(g,.6,.06,.31,c,-.12,.18,0);box(g,.22,.25,.3,c,.33,.1,0);box(g,.02,.1,.26,C.glass,.445,.22,0);wheels(g,[-.3,-.14,.33],.15);return g}
function van(c){const g=new T.Group();box(g,.42,.26,.26,c,-.06,.09,0);box(g,.16,.18,.26,c,.23,.09,0);box(g,.02,.08,.22,C.glass,.315,.17,0);box(g,.14,.08,.265,C.glass,.22,.18,0);wheels(g,[-.17,.21],.13,.065);return g}
function car(c){const g=new T.Group();box(g,.58,.09,.24,c,0,.06,0);box(g,.27,.085,.22,C.glass,-.05,.15,0);box(g,.19,.025,.225,c,-.06,.235,0);box(g,.02,.03,.18,C.white,.29,.1,0);wheels(g,[-.18,.19],.12,.06);return g}
function ship(){const g=new T.Group();box(g,1.7,.22,.5,C.black,0,0,0);box(g,1.72,.05,.52,C.mid,0,.2,0);
 const bow=add(g,new T.CylinderGeometry(.26,.26,.25,3),C.black,.98,.125,0);bow.rotation.y=Math.PI/2;
 [C.mid,C.pale,C.light,C.white,C.deep].forEach((c,i)=>{box(g,.2,.16,.42,c,-.3+i*.23,.25,0);if(i%2)box(g,.2,.16,.42,C.pale,-.3+i*.23,.41,0)});
 box(g,.26,.42,.4,C.white,-.66,.25,0);box(g,.27,.07,.41,C.glass,-.66,.53,0);cyl(g,.06,.18,C.deep,-.7,.67,0,16);return g}
function plane(){const g=new T.Group(),f=cyl(g,.13,1.15,C.white,0,0,0,24);f.position.set(0,0,0);f.rotation.z=-Math.PI/2;
 add(g,new T.SphereGeometry(.13,24,24),C.white,.575,0,0);const t=add(g,new T.ConeGeometry(.13,.34,24),C.white,-.74,0,0);t.rotation.z=Math.PI/2;
 box(g,.28,.035,1.5,C.mid,.02,-.04,0);box(g,.16,.025,.56,C.mid,-.68,.0,0);box(g,.2,.3,.03,C.deep,-.7,.05,0);[-.35,.35].forEach(z=>{const e=cyl(g,.06,.24,C.deep,0,0,0,16);e.position.set(.08,-.12,z);e.rotation.z=Math.PI/2});box(g,.5,.05,.265,C.pale,0,-.02,0);return g}
function train(){const g=new T.Group();box(g,.34,.24,.24,C.deep,.72,.07,0);box(g,.02,.08,.2,C.glass,.895,.19,0);
 [C.mid,C.pale,C.light].forEach((c,i)=>{const x=.3-i*.44;box(g,.4,.04,.22,C.black,x,.07,0);box(g,.36,.2,.23,c,x,.11,0)});wheels(g,[.62,.82,.42,.18,-.02,-.26,-.46,-.7],.11,.05);return g}
const put=(g,m,x,y,z,r=0,s=1)=>{m.position.set(x,y,z);m.rotation.y=r;m.scale.setScalar(s);g.add(m);return m};
function tower(g,x,z,w,h,c=C.white){box(g,w,h,w,c,x,0,z);windows(g,w,h-.12,w,x,0,z);box(g,w+.06,.07,w+.06,C.deep,x,h,z)}
function loop(obj,r,a,y,speed){const f=t=>{const q=a+t*speed;obj.position.set(Math.sin(q)*r,y,Math.cos(q)*r);obj.rotation.y=q};f(0);return f}
const ring=(g,r1,r2,c,y)=>{const m=add(g,new T.RingGeometry(r1,r2,96),c,0,y,0);m.rotation.x=-Math.PI/2;m.castShadow=false};

const build={
 cbs(g){tower(g,-1.5,-1.6,.6,1.7);tower(g,-.7,-2,.6,2.5);tower(g,.15,-2.1,.6,2);
  /* boardroom */cyl(g,.55,.06,C.deep,-1,.26,.4,48);cyl(g,.08,.26,C.black,-1,0,.4);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,x=-1+Math.sin(a)*.76,z=.4+Math.cos(a)*.76;box(g,.2,.14,.2,C.pale,x,0,z);person(g,x,z,[C.mid,C.black,C.light,C.deep][i%4],a+Math.PI,{sit:1,y:-.04})}
  [0,2,4].forEach(i=>box(g,.18,.012,.13,C.white,-1+Math.sin(i+.3)*.3,.32,.4+Math.cos(i+.3)*.3));
  /* presentation */box(g,1.15,.72,.05,C.black,1.25,.42,-.7);box(g,1.07,.64,.02,C.white,1.25,.46,-.665);[.16,.27,.36,.5].forEach((h,i)=>box(g,.14,h,.03,[C.pale,C.light,C.mid,C.deep][i],.9+i*.23,.5,-.64));
  [.8,1.7].forEach(x=>cyl(g,.02,.42,C.black,x,0,-.7,8));person(g,2.05,-.45,C.deep,-.5);
  [[.8,.15],[1.25,.3],[1.7,.12]].forEach(([x,z],i)=>person(g,x,z,[C.light,C.mid,C.black][i],Math.PI,{board:0}));
  /* partnership handshake */cyl(g,.55,.03,C.pale,.45,0,1.55,6);person(g,.27,1.55,C.black,Math.PI/2);person(g,.63,1.55,C.mid,-Math.PI/2);box(g,.16,.04,.05,0xC68642,.45,.3,1.55);
  tree(g,-2.3,.2,1.2);tree(g,2.2,.9);tree(g,-1.5,1.7,.9);tree(g,1.6,-1.7,1.1)},
 eds(g){box(g,2.2,.9,1.1,C.white,-.5,0,-1.45);box(g,2.3,.1,1.2,C.deep,-.5,.9,-1.45);box(g,1,.24,.1,C.mid,-.5,1,-.88);
  for(let i=0;i<12;i++){const a=box(g,.183,.05,.4,i%2?C.white:C.mid,-1.51+i*.183,.6,-.72);a.rotation.x=.38}
  [-1.25,.25].forEach(x=>box(g,.56,.4,.03,C.glass,x,.1,-.89));box(g,.36,.54,.03,C.black,-.5,0,-.89);
  /* shoppers */[[-1.6,-.15,.4,C.mid],[-.9,.1,2.6,C.black],[-.3,-.25,0,C.light],[.35,.2,-2,C.deep],[-1.9,.7,1.2,C.black]].forEach(([x,z,r,c],i)=>person(g,x,z,c,r,{bag:[C.pale,C.white,C.deep][i%3]}));
  /* fulfilment */[1.1,1.75,2.3].forEach(x=>{[.02,.34,.66].forEach((y,i)=>{box(g,.55,.03,.34,C.black,x,y,-1.1);box(g,.18,.17,.22,[C.pale,C.light,C.white][i],x-.13,y+.03,-1.1);box(g,.16,.13,.22,C.pale,x+.13,y+.03,-1.1)});[-.27,.27].forEach(d=>box(g,.03,1,.03,C.black,x+d,0,-.94))});
  box(g,1.7,.18,.3,C.black,1.1,0,.05);const boxes=[0,1,2,3].map(()=>box(g,.2,.18,.2,C.pale,0,.18,.05));
  person(g,.75,-.32,C.mid,0,{hat:C.pale});person(g,1.6,.4,C.deep,Math.PI,{hat:C.pale});
  put(g,van(C.mid),1.4,0,1.35,-.2,1.6);person(g,.5,1.45,C.black,.6,{bag:C.pale});box(g,.2,.2,.2,C.pale,2.15,0,1.05);
  box(g,.4,.55,.4,C.white,-2.1,0,-.5);tree(g,-1.1,1.7,1.1);tree(g,2.3,.3);tree(g,-2.2,-1.5);
  return t=>boxes.forEach((b,i)=>b.position.x=.35+((t*.22+i*.25)%1)*1.5)},
 pam(g){const house=(x,z,w,h)=>{box(g,w,h,w,C.white,x,0,z);const r=add(g,new T.ConeGeometry(w*.76,.42,4),C.deep,x,h+.21,z);r.rotation.y=Math.PI/4;box(g,.14,.24,.02,C.mid,x,0,z+w/2)};
  tower(g,-1.4,-1.4,.8,2.1,C.mid);box(g,1.3,1.05,.7,C.pale,0,0,-1.75);windows(g,1.3,.95,.7,0,0,-1.75);
  /* under construction */[0,.4,.8,1.2].forEach(y=>box(g,.85,.07,.7,C.grey,1.5,y,-1.2));[-.38,.38].forEach(x=>[-.3,.3].forEach(z=>box(g,.06,1.25,.06,C.black,1.5+x,0,-1.2+z)));
  box(g,.09,2.4,.09,C.light,2.3,0,-.5);const jib=new T.Group();jib.position.set(2.3,2.4,-.5);box(jib,1.5,.07,.07,C.light,-.6,0,0);box(jib,.25,.14,.14,C.black,.25,-.04,0);box(jib,.01,.55,.01,C.black,-1.2,-.55,0);box(jib,.3,.12,.2,C.deep,-1.2,-.66,0);g.add(jib);
  house(-1.9,.5,.6,.48);house(-.95,.95,.55,.42);house(1.9,.7,.6,.55);
  /* people */person(g,0,.2,C.deep,.3,{board:1});person(g,.45,.4,C.black,-.8);person(g,-1.35,1.55,C.mid,0);person(g,-1.1,1.6,C.light,-.2);const k=person(g,-.9,1.7,C.pale,-.3);k.scale.setScalar(.7);
  person(g,1.2,-.35,C.mid,.4,{hat:C.white});person(g,.85,1.45,C.light,-.5,{hat:C.white,bag:C.black});put(g,car(C.deep),.1,0,1.55,.15,1.3);
  tree(g,-2.4,-.4,1.1);tree(g,.8,-.7);tree(g,2.3,1.4,.9);tree(g,-.2,-.8,.8);
  return t=>jib.rotation.y=Math.sin(t*.35)*.5},
 tls(g){const water=add(g,new T.CircleGeometry(2.93,64,Math.PI,Math.PI),0x4DB3DA,0,.012,0);water.rotation.x=-Math.PI/2;water.castShadow=false;
  const s=put(g,ship(),-.35,0,1.6,0,1.25);box(g,4.6,.1,.16,C.grey,0,0,.08);
  /* quay crane */[[1.35,.25],[1.85,.25]].forEach(([x,z])=>box(g,.07,1.35,.07,C.deep,x,0,z));box(g,.6,.1,.1,C.deep,1.6,1.35,.25);box(g,.1,.1,1.7,C.deep,1.6,1.4,.85);const hook=new T.Group();box(hook,.01,.5,.01,C.black,0,0,0);box(hook,.36,.16,.22,C.light,0,-.16,0);hook.position.set(1.6,.9,1.25);g.add(hook);
  [[2.2,.55,C.mid],[2.2,.55,C.pale,.16],[2.3,.85,C.deep]].forEach(([x,z,c,y=0])=>box(g,.36,.16,.2,c,x,y,z-.2));
  /* rail */[-.2,-.42].forEach((z,i)=>box(g,4.9,.03,.03,C.black,0,0,z-.02*i));const rail=put(g,train(),0,.03,-.32,0,1);
  /* road, depot, airfield */box(g,4.4,.02,.6,C.black,0,0,-1);for(let i=0;i<11;i++)box(g,.18,.006,.03,C.white,-2+i*.4,.02,-1);
  const v=[put(g,truck(C.deep),0,.02,-.86,0,1.15),put(g,van(C.mid),0,.02,-.86,0,1.15),put(g,car(C.light),0,.02,-1.14,Math.PI,1.15),put(g,van(C.white),0,.02,-1.14,Math.PI,1.1),put(g,car(C.white),0,.02,-1.14,Math.PI,1.1)];
  box(g,1.2,.55,.6,C.white,-1.2,0,-1.8);box(g,1.24,.07,.64,C.mid,-1.2,.55,-1.8);[-1.55,-1.2,-.85].forEach(x=>box(g,.24,.34,.02,C.black,x,0,-1.49));
  cyl(g,.09,.9,C.white,.15,0,-2.3,12);cyl(g,.16,.16,C.glass,.15,.9,-2.3,12);box(g,1.9,.015,.45,C.grey,1.1,0,-1.75);
  put(g,plane(),1.05,.22,-1.75,Math.PI,.8);
  [[-.5,-1.55,C.mid],[-1.85,-1.35,C.black],[.9,.5,C.deep],[2.45,-.05,C.mid]].forEach(([x,z,c])=>person(g,x,z,c,.3,{hat:C.pale}));
  const air=new T.Group();put(air,plane(),0,0,0,0,.7);const fly=new T.Group();fly.add(air);g.add(fly);air.position.set(0,1.75,2.2);
  return t=>{s.position.y=Math.sin(t*1.3)*.02;hook.position.y=.9+Math.sin(t*.7)*.25;fly.rotation.y=t*.3;
   rail.position.x=((t*.3+1.2)%5)-2.4;v.forEach((m,i)=>{const q=((t*(i<2?.45:.55)+i*1.7)%4.2)-2.1;m.position.x=i<2?q:-q})}},
 hotel(g){const water=add(g,new T.CircleGeometry(2.93,64,Math.PI,Math.PI),0x4DB3DA,0,.012,0);water.rotation.x=-Math.PI/2;water.castShadow=false;
  box(g,5.6,.05,.55,C.grey,0,0,-.1);
  /* podium and lobby */box(g,2.9,.5,1.05,C.pale,.1,0,-.85);box(g,2.5,.3,.04,C.glass,.1,.08,-.31);box(g,3.0,.06,1.15,C.deep,.1,.5,-.85);
  /* guest tower */box(g,1.15,2.05,.72,C.white,-.55,.56,-1.15);windows(g,1.15,1.95,.72,-.55,.56,-1.15);box(g,1.22,.07,.8,C.deep,-.55,2.61,-1.15);
  box(g,.4,.22,.3,C.mid,-.75,2.68,-1.1);cyl(g,.03,.3,C.black,-.3,2.68,-1.1,8);
  /* garden wing */box(g,1.1,1.25,.55,C.white,1.4,.56,-1.0);windows(g,1.1,1.15,.55,1.4,.56,-1.0);
  /* rooftop pool on podium */box(g,.95,.03,.42,0x6FD0EE,.75,.56,-.55);[.35,.6,.85,1.1].forEach(x=>box(g,.12,.03,.05,C.white,x+.0,.56,-.2));
  /* promenade, pier and boats */box(g,.34,.05,1.7,C.black,-1.5,.0,1.15);box(g,.9,.04,.3,C.black,-1.5,.0,2.05);
  const boats=[[.4,1.5,C.deep],[1.3,2.0,C.mid],[-.2,2.2,C.light]].map(([x,z,c])=>{const b=new T.Group();box(b,.34,.07,.12,C.white,0,0,0);box(b,.12,.08,.1,c,.05,.07,0);cyl(b,.012,.22,C.black,-.06,.07,0,6);box(b,.12,.14,.01,c,-.06,.13,.0);b.position.set(x,.03,z);g.add(b);return b});
  [[-1.9,.0,C.mid],[-.9,.2,C.black],[.6,.15,C.deep],[1.8,.18,C.light],[.2,-.32,C.mid],[1.0,.1,C.black]].forEach(([x,z,c],i)=>person(g,x,z,c,i*1.7,{bag:i%3==1?C.pale:0}));
  person(g,-1.5,1.7,C.deep,0,{hat:C.pale});
  put(g,car(C.deep),2.2,0,.15,Math.PI/2,1.2);tree(g,-2.2,-.4,1.1);tree(g,2.3,-.45,1.1);tree(g,-1.15,-.5,.9);tree(g,1.55,-.45,.9);tree(g,2.6,-1.3,1);tree(g,-2.5,-1.4,1.2);
  return t=>boats.forEach((b,i)=>{b.position.x=((t*(.12+i*.04)+i*1.6)%5.2)-2.6;b.position.y=.03+Math.sin(t*2+i)*.008;b.rotation.y=0})},
 people(g){cyl(g,.9,.1,C.deep,0,0,0,48);cyl(g,.62,.1,C.mid,0,.1,0,48);const cols=[PAL.cbs.mid,PAL.eds.mid,PAL.pam.mid,PAL.tls.light,PAL.olive.mid,PAL.eds.light,PAL.cbs.light];
  [[.34,3,.2],[1.45,10,0],[2.1,16,0],[2.65,11,0]].forEach(([r,n,y],k)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2+k*.37;const p=person(g,Math.sin(a)*r,Math.cos(a)*r,cols[(i+k*2)%7],k%2?a+Math.PI:a,{y,bag:i%5===2?C.pale:0,board:i%7===3,hat:i%6===4?C.pale:0});p.scale.setScalar(k?1:1.15)}});
  const orbit=[0,1,2,3,4].map(i=>add(g,new T.OctahedronGeometry(.13),[PAL.cbs.mid,PAL.eds.mid,PAL.pam.mid,PAL.tls.light,PAL.olive.mid][i],0,0,0));
  const f=t=>orbit.forEach((m,i)=>{const a=t*.4+i*1.2566;m.position.set(Math.sin(a)*1.05,1.35+Math.sin(t*1.5+i)*.1,Math.cos(a)*1.05);m.rotation.y=t});f(0);return f}
};
const MODE={car:()=>car(C.mid),van:()=>van(C.mid),truck:()=>truck(C.deep),train,ship,plane:()=>{const g=plane();g.position.y=.3;return g}};
let shared;
function renderer(){if(shared!==undefined)return shared;try{shared=new T.WebGLRenderer({antialias:true,alpha:true});shared.setPixelRatio(1);shared.outputEncoding=T.sRGBEncoding;shared.shadowMap.enabled=true;shared.shadowMap.type=T.PCFSoftShadowMap;shared.setScissorTest(true)}catch(e){shared=null}return shared}
function stage(el,opt){
 const R=renderer();if(!R){el.insertAdjacentHTML('beforeend','<div class="no3d">The 3D view is not available on this device.</div>');return}
 const cv=document.createElement('canvas'),cx=cv.getContext('2d');el.prepend(cv);cv.setAttribute('aria-hidden','true');
 const S=new T.Scene(),cam=new T.PerspectiveCamera(opt.fov,1,.1,100);cam.position.set(...opt.cam);cam.lookAt(0,opt.look||0,0);
 S.add(new T.HemisphereLight(0xffffff,0x6f7755,.72));const sun=new T.DirectionalLight(0xffffff,.75);sun.position.set(5,9,4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.radius=4;
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});S.add(sun);
 const root=new T.Group();S.add(root);
 const o={el,cv,R,S,cam,root,spin:opt.spin,vel:0,tick:null,drag:false,vis:false};
 let px=0,sx=0;
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;o.drag=true;o.moved=false;px=sx=e.clientX;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!o.drag)return;root.rotation.y+=(e.clientX-px)*.008;px=e.clientX;o.target=null;if(Math.abs(px-sx)>6)o.moved=true;o.draw()});
 const up=e=>{if(o.drag&&!o.moved&&opt.click&&e.type==='pointerup')opt.click(e,o);o.drag=false};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,2.5);cv.width=Math.round(w*d);cv.height=Math.round(h*d);cam.aspect=w/h;cam.fov=w/h<1.05?opt.fov*1.1:opt.fov;cam.updateProjectionMatrix();o.draw()};
 o.draw=()=>{const w=cv.width,h=cv.height;if(!w)return;const c=R.domElement;if(c.width<w||c.height<h)R.setSize(Math.max(c.width,w),Math.max(c.height,h),false);R.setViewport(0,0,w,h);R.setScissor(0,0,w,h);R.render(S,cam);cx.clearRect(0,0,w,h);cx.drawImage(c,0,c.height-h,w,h,0,0,w,h);o.after&&o.after()};
 new ResizeObserver(size).observe(el);
 new IntersectionObserver(([e])=>{o.vis=e.isIntersecting;if(o.vis)size()}).observe(el);
 let last=performance.now();
 (function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05)||0;last=now;if(!o.vis||document.hidden)return;
  if(o.target!=null){const d=o.target-root.rotation.y;root.rotation.y+=d*Math.min(1,dt*5);if(Math.abs(d)<.002)o.target=null}
  else if(!o.drag&&o.spin&&!still)root.rotation.y+=o.spin*dt;
  o.tick&&!still&&o.tick(now/1000,dt);o.draw()})(last);
 return o}

const ORDER=['cbs','eds','pam','tls'],ANG={cbs:-.62,eds:.62,pam:2.52,tls:-2.52};
function campus(el){
 const o=stage(el,{fov:33,cam:[0,8.1,11.3],look:-.05,spin:.07,click(e,o){const r=o.cv.getBoundingClientRect(),ray=new T.Raycaster();
  ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},o.cam);const h=ray.intersectObjects(o.root.children,true)[0];let n=h&&h.object;while(n&&!n.userData.key)n=n.parent;n&&window.pickCompany(n.userData.key)}});
 if(!o)return;const g=o.root;
 cyl(g,4.45,.26,C.grey,0,-.3,0,96);cyl(g,4.3,.08,C.white,0,-.08,0,96);
 const road=add(g,new T.RingGeometry(3.62,4.08,128),C.black,0,.006,0);road.rotation.x=-Math.PI/2;road.castShadow=false;
 for(let i=0;i<60;i++){const a=i/60*Math.PI*2,d=box(g,.16,.006,.035,C.white,Math.sin(a)*3.85,.008,Math.cos(a)*3.85);d.rotation.y=a}
 const hub=new T.Group();g.add(hub);cyl(hub,.82,.16,C.deep,0,0,0,6);cyl(hub,.6,.14,C.mid,0,.16,0,6);cyl(hub,.3,.9,C.white,0,.3,0,6);
 const gem=add(hub,new T.OctahedronGeometry(.42),C.light,0,1.75,0);
 const anchors={};[0,1,2,3,4,5,6,7].forEach(i=>{const a=i*.785+.4;person(g,Math.sin(a)*1.12,Math.cos(a)*1.12,[C.mid,C.black,C.deep,C.light][i%4],a)});
 ORDER.forEach(k=>{const a=ANG[k],grp=new T.Group();grp.userData.key=k;grp.position.set(Math.sin(a)*2.3,0,Math.cos(a)*2.3);
  use(k);cyl(grp,1.15,.06,C.pale,0,0,0,6);const b=new T.Group();b.scale.setScalar(.36);b.position.y=.06;pc=0;build[k](b);grp.add(b);g.add(grp);
  const link=box(g,.09,.05,1.15,C.light,Math.sin(a)*.95,0,Math.cos(a)*.95);link.rotation.y=a;use();
  const an=new T.Object3D();an.position.set(0,k==='cbs'?2.35:1.55,0);grp.add(an);anchors[k]={an,grp}});
 const vans=[PAL.cbs.mid,PAL.eds.mid,PAL.tls.light].map((c,i)=>{const t=truck(c);g.add(t);t.userData.a=i*2.1;return t});
 const place=t=>{const a=t.userData.a;t.position.set(Math.sin(a)*3.85,.01,Math.cos(a)*3.85);t.rotation.y=a};vans.forEach(place);
 o.tick=(t,dt)=>{vans.forEach(v=>{v.userData.a+=dt*.28;place(v)});gem.rotation.y=t*.9;gem.position.y=1.75+Math.sin(t*1.6)*.1;
  ORDER.forEach(k=>{const s=anchors[k].grp,up=k===o.sel?.22:0;s.position.y+=(up-s.position.y)*Math.min(1,dt*7)})};
 const tags=[...el.querySelectorAll('.tag')],v=new T.Vector3();
 o.after=()=>tags.forEach(b=>{anchors[b.dataset.k].an.getWorldPosition(v);v.project(o.cam);const w=el.clientWidth,half=b.offsetWidth/2;
  b.style.left=Math.max(half,Math.min(w-half,(v.x+1)/2*w))+'px';b.style.top=(1-v.y)/2*el.clientHeight+'px';b.style.zIndex=Math.round((1-v.z)*1000)});
 o.face=k=>{o.sel=k;let t=-ANG[k];while(t-g.rotation.y>Math.PI)t-=2*Math.PI;while(t-g.rotation.y<-Math.PI)t+=2*Math.PI;
  if(still){g.rotation.y=t;anchors&&ORDER.forEach(x=>anchors[x].grp.position.y=x===k?.22:0);o.draw()}else{o.target=t;o.spin=0}};
 el.parentElement.querySelector('[data-spin]')?.addEventListener('click',e=>{o.spin=o.spin?0:.07;o.target=null;e.target.textContent=o.spin?'Pause rotation':'Rotate model'});
 window.campus=o;
}
const VIEW={hotel:[[0,5.4,8.8],.7],cbs:[[0,5.6,8.6],.55],eds:[[0,5.6,8.6],.35],pam:[[0,5.6,8.8],.6],tls:[[0,7.6,8.6],.3],people:[[0,5.8,8.4],.25]};
function single(el){const k=el.dataset.model,v=VIEW[k],o=stage(el,{fov:34,cam:v[0],look:v[1],spin:0});if(!o)return;
 cyl(o.root,3,.16,C.white,0,-.16,0,6).rotation.y=Math.PI/6;pc=0;use(k==='hotel'?'pam':k);const f=build[k](o.root);use();
 /* gentle sway keeps the front of each scene in view */
 let base=0;o.tick=t=>{f&&f(t);if(!o.drag&&!o.turned)o.root.rotation.y=Math.sin(t*.18)*.45};el.addEventListener('pointerdown',()=>o.turned=true)}
function mode(el){const o=stage(el,{fov:26,cam:[1.4,1.5,3.8],look:.2,spin:.5});if(!o)return;use('tls');const m=MODE[el.dataset.mode](),n=el.dataset.mode;use();
 m.scale.setScalar(n==='ship'?.9:n==='plane'?1:n==='train'?.95:n==='truck'?1.7:2.1);o.root.add(m);cyl(o.root,1.15,.05,n==='ship'?C.glass:C.white,0,-.05,0,48)}
function globe(el){
 const o=stage(el,{fov:30,cam:[0,0,8.2],spin:.09});if(!o)return;const g=o.root,tilt=new T.Group();o.S.add(tilt);tilt.add(g);tilt.rotation.x=.42;
 const pos=(la,lo,r)=>{const p=la*Math.PI/180,l=lo*Math.PI/180;return new T.Vector3(r*Math.cos(p)*Math.sin(l),r*Math.sin(p),r*Math.cos(p)*Math.cos(l))};
 const flat=c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear()});
 g.add(new T.Mesh(new T.SphereGeometry(1.96,64,64),flat(0x2B2B05)));
 const L=window.LAND,n=L.length/2,inst=new T.InstancedMesh(new T.CircleGeometry(.021,8),flat(0xDEDE9C),n),d=new T.Object3D();
 for(let i=0;i<n;i++){d.position.copy(pos(L[2*i],L[2*i+1],1.972));d.lookAt(d.position.clone().multiplyScalar(2));d.updateMatrix();inst.setMatrixAt(i,d.matrix)}g.add(inst);
 const P=[[51.5,-.13],[6.52,3.38],[40.7,-74],[25.2,55.27],[1.35,103.8]];
 const marks=P.map(([a,b],i)=>{const m=new T.Mesh(new T.SphereGeometry(.065,20,20),flat(0xffffff));m.position.copy(pos(a,b,2));g.add(m);
  if(i){const A=pos(...P[0],2),B=pos(a,b,2),mid=A.clone().add(B).normalize().multiplyScalar(2+A.distanceTo(B)*.28);
   const cur=new T.QuadraticBezierCurve3(A,mid,B);g.add(new T.Mesh(new T.TubeGeometry(cur,64,.009,6),flat(0xA8A83A)));
   const dot=new T.Mesh(new T.SphereGeometry(.028,10,10),flat(0xffffff));g.add(dot);m.userData={cur,dot,off:i*.23}}return m});
 g.rotation.y=-.35;
 o.tick=t=>marks.forEach((m,i)=>{m.userData.cur&&m.userData.dot.position.copy(m.userData.cur.getPoint((t*.22+m.userData.off)%1));m.scale.setScalar(i===o.sel?1.9+Math.sin(t*4)*.25:1)});
 const btns=el.closest('.split').querySelectorAll('[data-region]');
 btns.forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.region;o.sel=i;btns.forEach(x=>x.setAttribute('aria-pressed',x.dataset.region===b.dataset.region));
  let t=-P[i][1]*Math.PI/180;while(t-g.rotation.y>Math.PI)t-=2*Math.PI;while(t-g.rotation.y<-Math.PI)t+=2*Math.PI;o.spin=0;if(still){g.rotation.y=t;marks[i].scale.setScalar(1.9);o.draw()}else o.target=t}));
}
window.NTX={T,C,PAL,use,build,stage,cyl,box,add,put,person,tree,VIEW,still,reset:()=>{pc=0}};
const boot={campus,model:single,mode,globe};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);boot[e.target.dataset.scene](e.target)}}),{rootMargin:'200px'});
document.querySelectorAll('[data-scene]').forEach(el=>io.observe(el));
})();
