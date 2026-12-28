// Concept massing models for the airport map. One model per site, built from its footprint.
function Building3D(box){
const T=THREE,ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,3));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;box.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(34,1,1,2000);
sc.add(new T.HemisphereLight(0xffffff,0x6f8a66,.75));const sun=new T.DirectionalLight(0xfff3df,.85);sun.position.set(70,110,55);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-90,right:90,top:90,bottom:-90});sun.shadow.bias=-.0004;sc.add(sun);
const M={},mat=(c,o)=>M[c+(o||'')]||(M[c+(o||'')]=new T.MeshStandardMaterial({color:c,roughness:o?.15:.75,metalness:o?.35:.05,transparent:!!o,opacity:o||1}));
let g=new T.Group();sc.add(g);
const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const bx=(w,h,d,c,x=0,z=0,y=0,a)=>add(new T.BoxGeometry(w,h,d),mat(c,a),x,y+h/2,z);
const cy=(r1,r2,h,c,x=0,z=0,y=0,a)=>add(new T.CylinderGeometry(r1,r2,h,32),mat(c,a),x,y+h/2,z);
const tree=(x,z)=>{cy(.35,.45,2,'#7a5a3a',x,z);add(new T.SphereGeometry(1.6,12,10),mat('#3f8f4f'),x,3,z)};
const car=(x,z,c)=>{bx(2.6,.9,1.4,c,x,z,.2);bx(1.4,.6,1.3,'#dbe7f5',x,z,1.1)};
const bus=(x,z,c)=>{bx(7,2.4,2.4,c,x,z,.4);bx(7.1,.8,2.5,'#1f2f47',x,z,1.7)};
const plane=(x,z,s,rot,y=0)=>{const p=new T.Group(),w=mat('#f5f7fb'),b=mat('#1457D9'),q=(geo,m,a,b2,c)=>{const o=new T.Mesh(geo,m);o.position.set(a,b2,c);o.castShadow=true;p.add(o);return o};
const f=q(new T.CylinderGeometry(1,1,14,24),w,0,2.2,0);f.rotation.z=Math.PI/2;q(new T.SphereGeometry(1,20,14),w,7,2.2,0).scale.x=1.8;const tl=q(new T.ConeGeometry(1,4,20),w,-9,2.2,0);tl.rotation.z=Math.PI/2;
q(new T.BoxGeometry(3,.25,17),w,0,1.9,0);q(new T.BoxGeometry(1.8,.2,6),w,-9.3,2.5,0);q(new T.BoxGeometry(2.4,3.4,.25),b,-9.4,4.2,0);[-4,4].forEach(k=>{const e=q(new T.CylinderGeometry(.7,.7,2.4,16),b,.8,1.2,k);e.rotation.z=Math.PI/2});[[4,0],[-1,1.6],[-1,-1.6]].forEach(a=>q(new T.CylinderGeometry(.3,.3,1.2,8),mat('#222'),a[0],.6,a[1]));
p.position.set(x,y,z);p.rotation.y=rot||0;p.scale.setScalar(s);g.add(p)};
const roof=(w,d,c,x,z,y,rise)=>{const sh=new T.Shape();sh.moveTo(-d/2,0);sh.quadraticCurveTo(0,rise*2,d/2,0);sh.lineTo(-d/2,0);const o=add(new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false,curveSegments:32}),mat(c),x-w/2,y,z);o.rotation.y=Math.PI/2};
const block=(w,d,fl,wall,x=0,z=0)=>{for(let i=0;i<fl;i++){bx(w,2.2,d,'#7fb2e5',x,z,i*3,.85);bx(w+.6,.8,d+.6,wall,x,z,i*3+2.2);for(let k=-w/2;k<=w/2+.1;k+=w/Math.max(2,Math.round(w/4)))bx(.35,2.2,d+.2,wall,x+k,z,i*3)}};
const flat=(w,d,c,x=0,z=0,y=0)=>bx(w,.3,d,c,x,z,y);
const lights=(w,d,c)=>{for(let k=-w/2+2;k<w/2;k+=6){bx(.5,.5,.5,c,k,-d/2);bx(.5,.5,.5,c,k,d/2)}};
function build(n,z,r){const name=(z.n+' '+n).toLowerCase(),has=re=>re.test(name);
let [,,w,d]=r;const k=80/Math.max(w,d);w=Math.max(w*k,16);d=Math.max(d*k,16);const c=z.c;
const gw=w+24,gd=d+24;bx(gw,1,gd,'#8cc084',0,0,-1);
if(has(/^runway \d/)){d=14;flat(80,d,'#3d4653');for(let x=-34;x<36;x+=9)flat(5,.6,'#fff',x,0,.05);for(let i=-5;i<=5;i+=2){flat(5,.7,'#fff',-37,i,.05);flat(5,.7,'#fff',37,i,.05)}lights(80,d+2,'#ffd23f');plane(-8,0,.7,0,.3)}
else if(has(/taxiway/)){const lw=Math.max(w,d)>0;flat(80,10,'#596273');flat(80,.5,'#ffd23f',0,0,.05);lights(80,12,'#2f7df4');plane(6,0,.6,0,.3)}
else if(has(/apron|gse|ground support/)){flat(w,d,'#6b7484');for(let x=-w/2+10;x<w/2-6;x+=17){flat(.5,d*.7,'#ffd23f',x,0,.05);plane(x,0,.6,Math.PI/2,.3)}for(let x=-w/2+4;x<w/2;x+=13)car(x,d/2-2,'#f2b705')}
else if(has(/ils |radar|navigation|meteor/)){flat(20,16,'#b9c0ca');bx(6,3,5,'#e9edf3',-4,0,.3);cy(.5,.9,18,'#d94b3d',4,0);for(let y=4;y<18;y+=4)cy(.8,.8,.8,'#fff',4,0,y);if(has(/radar/)){const q=add(new T.SphereGeometry(4,24,16,0,6.3,0,1.3),mat('#f5f7fb'),4,19,0);q.rotation.x=.9}else for(let x=-8;x<=8;x+=2.4)bx(.4,4,.4,'#f2861e',x,6,.3)}
else if(has(/control tower/)){bx(16,4,14,'#e6ebf2');cy(2.4,3.6,30,'#d7dde6',0,0,4);cy(6,3.5,2,'#27364d',0,0,34);cy(6,6,4,'#7fd0ff',0,0,36,.75);cy(6.8,6.8,1,'#27364d',0,0,40);cy(.2,.2,7,'#d94b3d',0,0,41)}
else if(has(/terminal [123]|pier|private jet|lounge|terminal expansion/)&&!has(/forecourt|cargo city/)){if(has(/expansion|future/)){ghost(w,d,c)}else{const fl=has(/terminal [12]/)?3:2,dd=Math.max(d,has(/pier/)?14:18);block(w,dd,fl,'#eef2f8');roof(w+4,dd+6,c,0,0,fl*3,dd*.16);for(let x=-w/2+4;x<w/2;x+=9)bx(1.6,.5,dd*.5,'#cfe4ff',x,0,fl*3+dd*.16+.1,.8);if(has(/terminal [123]|pier|jet/))for(let x=-w/2+9;x<w/2-4;x+=17){bx(1.4,1.4,6,'#9aa6b8',x,-dd/2-3,3);plane(x,-dd/2-12,.55,-Math.PI/2)}for(let x=-w/2+3;x<w/2;x+=8){car(x,dd/2+6,['#d94b3d','#1457D9','#fff','#f2b705'][Math.abs(x|0)%4]);tree(x+3,dd/2+11)}}}
else if(has(/^terminal [45]|future|phase 2.*terminal|flood|buffer/)&&!has(/garden|play/)){if(has(/flood|buffer/)){flat(w,d,'#7cc4e8');for(let x=-w/2;x<w/2;x+=5){tree(x,-d/2+2);tree(x+2,d/2-2)}}else ghost(w,d,c)}
else if(has(/solar/)){flat(w,d,'#c9b98f');for(let x=-w/2+5;x<w/2-3;x+=8)for(let q=-d/2+4;q<d/2-2;q+=6){const o=bx(6.5,.3,3.6,'#163a7a',x,q,1.4);o.rotation.x=-.45;bx(.3,1.4,.3,'#888',x,q)}}
else if(has(/detention|stormwater/)){flat(w,d,'#c9b98f');const o=cy(1,1,.6,'#3fa0d8',0,0,.1,.85);o.scale.set(w*.4,1,d*.4);for(let x=-w/2+2;x<w/2;x+=6)tree(x,-d/2+1)}
else if(has(/fuel/)){flat(w,d,'#b9c0ca');for(let x=-w/2+9;x<w/2-6;x+=15)for(let q=-d/2+9;q<d/2-6;q+=15){cy(5.5,5.5,9,'#f5f7fb',x,q);cy(5.7,5.7,1,'#d94b3d',x,q,7);add(new T.SphereGeometry(5.5,24,10,0,6.3,0,1.57),mat('#e3e8ef'),x,9,q).scale.y=.35}bus(0,d/2-2,'#d94b3d')}
else if(has(/water|wastewater|waste|recycl|utilities|hvac|substation|generator/)){flat(w,d,'#b9c0ca');bx(w*.34,7,d*.4,'#e6ebf2',-w*.25,-d*.18);roof(w*.34+1,d*.4+1,c,-w*.25,-d*.18,7,2);for(let i=0;i<3;i++){const x=w*.05+i*w*.15;if(has(/water/)){cy(w*.065,w*.065,2.5,'#dfe4ea',x,d*.18);cy(w*.055,w*.055,.3,'#3fa0d8',x,d*.18,2.5)}else if(has(/substation|generator/)){bx(5,5,5,'#8b95a7',x,d*.15);cy(.3,.3,4,'#e9edf3',x-1.5,d*.15,5);cy(.3,.3,4,'#e9edf3',x+1.5,d*.15,5)}else if(has(/waste|recycl/)){bx(7,3,4,['#1b8a5a','#1457D9','#f2b705'][i],x,d*.18)}else{bx(6,4,6,'#aab4c4',x,d*.15);cy(2.2,2.2,.6,'#56627a',x,d*.15,4)}}cy(1.4,1.7,16,'#c9d0da',-w*.4,d*.2)}
else if(has(/hangar|maintenance depot|logistics|free-zone|cold storage|bonded|cargo/)){flat(w,d,'#7a8393');const cnt=w>40?3:2,hw=w/cnt-3;for(let i=0;i<cnt;i++){const x=-w/2+(i+.5)*w/cnt;bx(hw,7,d*.55,'#dfe4ec',x,-d*.14);roof(hw,d*.55,c,x,-d*.14,7,d*.1);bx(hw*.7,5,.4,'#44506a',x,-d*.14+d*.275+.2)}if(has(/hangar/))for(let i=0;i<cnt;i++)plane(-w/2+(i+.5)*w/cnt,d*.3,.5,Math.PI/2,.3);else for(let x=-w/2+4;x<w/2-2;x+=7){bx(5,2.4,2.4,['#d94b3d','#1457D9','#0E9F6E','#f2b705'][Math.abs(x|0)%4],x,d*.32,.3);if(has(/cargo/))bx(5,2.4,2.4,'#C2410C',x+1,d*.32,2.7)}}
else if(has(/heliport/)){flat(w,d,'#7a8393');[-w*.22,w*.22].forEach(x=>{cy(8,8,.4,'#3d4653',x,4,.3);bx(.9,.2,6,'#fff',x-2,4,.7);bx(.9,.2,6,'#fff',x+2,4,.7);bx(4,.2,.9,'#fff',x,4,.7)});const x=-w*.22;add(new T.SphereGeometry(2.4,24,16),mat('#d94b3d'),x,3.6,4).scale.set(1.5,1,1);bx(7,.7,.7,'#d94b3d',x-6,4,3.4);bx(12,.15,.5,'#222',x,4,6.3);bx(.5,.15,12,'#222',x,4,6.3);bx(14,6,7,'#dfe4ec',0,-d/2+4)}
else if(has(/car park p|multi-storey|staff car|car rental|coach|taxi|bus station/)){if(has(/multi-storey/)){for(let i=0;i<4;i++){bx(w*.8,.6,d*.7,'#c9ced8',0,0,i*3.4+3);for(let x=-w*.36;x<w*.4;x+=w*.18){bx(.8,3,.8,'#8b95a7',x,d*.32,i*3.4);bx(.8,3,.8,'#8b95a7',x,-d*.32,i*3.4)}for(let x=-w*.34;x<w*.36;x+=4.5)car(x,d*.2,['#d94b3d','#1457D9','#fff','#222'][(Math.abs(x|0)+i)%4])}}else{flat(w,d,'#596273');const big=has(/bus|coach/);for(let q=-d/2+5;q<d/2-3;q+=big?6:5)for(let x=-w/2+6;x<w/2-4;x+=big?10:4.5){(big?bus:car)(x,q,has(/taxi/)?'#f2b705':['#d94b3d','#1457D9','#fff','#0E9F6E'][Math.abs((x+q)|0)%4])}if(has(/station|rental|taxi/)){roof(w*.6,8,c,0,-d/2-3,5,1.6);for(let x=-w*.28;x<w*.3;x+=w*.14)bx(.5,5,.5,'#888',x,-d/2-3)}}}
else if(has(/rail/)){flat(80,16,'#9a8f7c');[-3,3].forEach(q=>{for(let x=-39;x<40;x+=2)flat(.8,3.6,'#5b4a38',x,q,.1);bx(80,.4,.3,'#444',0,q-1.2,.4);bx(80,.4,.3,'#444',0,q+1.2,.4)});for(let i=0;i<4;i++){bx(12,3.4,3,'#f5f7fb',-21+i*13,-3,1);bx(12.1,1.1,3.1,'#1457D9',-21+i*13,-3,2.6)}if(has(/station/)){bx(60,1.2,6,'#d7dde6',0,10);roof(56,9,c,0,10,7,2);for(let x=-26;x<28;x+=8)bx(.6,6,.6,'#666',x,10,1)}}
else if(has(/road|forecourt/)){flat(80,18,'#4a5362');for(let x=-37;x<40;x+=8){flat(4,.4,'#fff',x,0,.05);tree(x,-13);tree(x+4,13)}flat(80,1.4,'#8cc084',0,0,.06);car(-18,-5,'#d94b3d');car(10,5,'#1457D9');bus(26,-5,'#f2b705');if(has(/forecourt/)){roof(60,8,c,0,13,6,1.8);for(let x=-28;x<30;x+=8)bx(.5,6,.5,'#888',x,13)}}
else if(has(/hotel/)){block(44,13,7,'#f3e9d8',0,-6);roof(46,15,c,0,-6,21,2.4);block(16,12,2,'#f3e9d8',-24,9);const o=cy(6,6,.5,'#3fa0d8',6,11,.1);o.scale.x=1.7;for(let x=-4;x<28;x+=5)tree(x,21)}
else if(has(/garden|play|wildlife/)){flat(w,d,'#79b86c');for(let i=0;i<34;i++)tree(-w/2+2+((i*37)%(w-4)),-d/2+2+((i*53)%(d-4)));if(has(/garden|play/)){cy(5,5,.6,'#e9c46a');cy(.4,.4,5,'#d94b3d',0,0);add(new T.ConeGeometry(4,2.5,24),mat('#1457D9'),0,6,0)}else{bx(9,5,7,'#e6ebf2');roof(10,8,c,0,0,5,2)}}
else{const ww=Math.min(Math.max(w*.6,26),56),dd=Math.min(Math.max(d*.55,16),36),fl=has(/office|government|hospital|mall|data|emergency/)?3:2;flat(ww+18,dd+18,'#c6ccd6');block(ww,dd,fl,'#eef2f8');if(has(/mall|market|police|fire/))roof(ww+2,dd+2,c,0,0,fl*3,dd*.12);else{bx(ww+1,1,dd+1,c,0,0,fl*3);bx(6,2,5,'#8b95a7',ww*.2,0,fl*3+1)}bx(8,4,3,c,0,dd/2+1.4);
if(has(/hospital/)){bx(8,.3,2.4,'#d9252b',-ww*.2,0,fl*3+1.1);bx(2.4,.3,8,'#d9252b',-ww*.2,0,fl*3+1.1);bus(ww*.3,dd/2+6,'#fff')}
if(has(/fire/)){[-10,0,10].forEach(x=>{bx(7,4.4,.5,'#d94b3d',x,dd/2+.4);bus(x,dd/2+7,'#d9252b')})}
if(has(/police/)){car(-9,dd/2+6,'#1457D9');car(-2,dd/2+6,'#1457D9')}
if(has(/data/))for(let x=-ww/2+4;x<ww/2;x+=6)cy(1.6,1.6,1.4,'#56627a',x,-4,fl*3+1);
for(let x=-ww/2-6;x<=ww/2+6;x+=8)tree(x,-dd/2-6)}}
function ghost(w,d,c){flat(w,d,'#d8cfb8');bx(w*.85,8,d*.7,c,0,0,.3,.28);const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w*.85,8,d*.7)),new T.LineBasicMaterial({color:c}));e.position.y=4.3;g.add(e);for(let x=-w/2+1;x<w/2;x+=5){cy(.3,.3,2,'#f2861e',x,d/2);cy(.3,.3,2,'#f2861e',x,-d/2)}}
let az=.7,el=.55,dist=150,ty=5,spin=true,pts=new Map(),pd=0;
const el3=ren.domElement;
el3.addEventListener('pointerdown',e=>{el3.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);spin=false;pd=0});
el3.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;if(pts.size===1){az-=(e.clientX-p.clientX)*.008;el=Math.max(.12,Math.min(1.45,el+(e.clientY-p.clientY)*.006))}pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()],q=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pd)dist*=pd/q;pd=q}dist=Math.max(40,Math.min(320,dist))});
['pointerup','pointercancel'].forEach(t=>el3.addEventListener(t,e=>{pts.delete(e.pointerId);pd=0}));
el3.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(40,Math.min(320,dist*(1+e.deltaY*.001)))},{passive:false});
let seen=true;if(window.IntersectionObserver)new IntersectionObserver(a=>seen=a[0].isIntersecting).observe(box);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let W=0,H=0;
(function loop(){requestAnimationFrame(loop);if(!seen)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;if(w!==W||h!==H){W=w;H=h;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
if(spin&&!still)az+=.0035;const f=cam.aspect<1.3?1.3/cam.aspect:1,R=dist*f;cam.position.set(R*Math.cos(el)*Math.sin(az),ty+R*Math.sin(el),R*Math.cos(el)*Math.cos(az));cam.lookAt(0,ty,0);ren.render(sc,cam)})();
return{show(n,z,r){sc.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose());g=new T.Group();sc.add(g);spin=true;
build(n,z,r);const b=new T.Box3().setFromObject(g),s=b.getSize(new T.Vector3());dist=Math.max(40,Math.max(s.x,s.z,s.y*2.2)*1.15);ty=s.y*.25}}}
