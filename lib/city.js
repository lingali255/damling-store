import * as THREE from './three.module.min.js';
const $=id=>document.getElementById(id);let inited=false,R,S,cam,clock,run=false,yaw=0,px=0,pz=6,vx=0,vy=0,tween=null,keys={},blds=[],rc=new THREE.Raycaster();
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.8,...o});
const rnd=(a,b)=>a+Math.random()*(b-a);
const LIST=[
 {k:'en1',n:'מילים באנגלית',e:'🔤',c:0x7fb6ff,side:-1,z:-14,go:'job'},{k:'add',n:'חנות חיבור',e:'➕',c:0x7be0a0,side:-1,z:-28,go:'job'},{k:'cup',n:'סדנת עוגות',e:'🎂',c:0xffb3d9,side:-1,z:-42,go:'fun'},{k:'clean',n:'ניקיון',e:'🧹',c:0xa8e6ff,side:-1,z:-56,go:'job'},
 {k:'count',n:'ספירת דאמלינגים',e:'🥟',c:0xffd27a,side:1,z:-14,go:'job'},{k:'sub',n:'חנות חיסור',e:'➖',c:0xff9a9a,side:1,z:-28,go:'job'},{k:'wdum',n:'סדנת דאמלינג',e:'🌟',c:0xd9a8ff,side:1,z:-42,go:'fun'},{k:'mul',n:'קרקס הכפל',e:'✖️',c:0xffb066,side:1,z:-56,go:'job'},
 {k:'boss',n:'הטירה: אתגר',e:'👑',c:0xfff0a0,side:0,z:-78,go:'job',big:1}];
function label(txt,emo,pay){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
 g.fillStyle='#fff';g.strokeStyle='#e43d8f';g.lineWidth=12;g.beginPath();g.roundRect(8,8,496,240,50);g.fill();g.stroke();
 g.textAlign='center';g.font='84px sans-serif';g.fillText(emo,256,96);g.fillStyle='#4a2a63';g.font='54px "Secular One",sans-serif';g.fillText(txt,256,170);
 g.fillStyle='#b8750a';g.font='44px "Secular One",sans-serif';g.fillText('🪙 '+pay,256,226);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));sp.scale.set(5.2,2.6,1);return sp}
function building(d){const g=new THREE.Group(),w=d.big?10:6,h=d.big?9:5,dp=6;
 const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,dp),M(d.c));body.position.y=h/2;body.castShadow=body.receiveShadow=true;g.add(body);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.78,h*.45,4),M(d.big?0xff7eb6:0xff8a8a));roof.rotation.y=Math.PI/4;roof.position.y=h+h*.22;roof.scale.z=dp/w*1.15;roof.castShadow=true;g.add(roof);
 const fz=dp/2+.02;const door=new THREE.Mesh(new THREE.BoxGeometry(1.5,2.4,.2),M(0x8a5a3a));door.position.set(0,1.2,fz);g.add(door);
 for(const sx of[-1,1]){const win=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,.15),M(0xfff6c8,{emissive:0xffe08a,emissiveIntensity:.6}));win.position.set(sx*(w*.3),h*.55,fz);g.add(win)}
 const aw=new THREE.Mesh(new THREE.BoxGeometry(w*.8,.25,1.4),M(0xffffff));aw.position.set(0,3,fz+.6);aw.rotation.x=.25;g.add(aw);
 const pay=(window.__pay?window.__pay(d.k==='cup'?'cup':d.k==='wdum'?'wdum':d.k):'');const lb=label(d.n,d.e,pay);lb.position.set(0,h+(d.big?3.6:2.6),fz+.5);g.add(lb);
 g.position.set(d.side*(d.big?0:9),0,d.z);g.rotation.y=d.side===-1?Math.PI/2:d.side===1?-Math.PI/2:0;
 g.userData=d;g.traverse(o=>{o.userData.d=d});blds.push(g);S.add(g);return g}
function init(){const cv=$('citycv');R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.shadowMap.enabled=true;
 S=new THREE.Scene();S.background=new THREE.Color(0xbfe6ff);S.fog=new THREE.Fog(0xcfe9ff,30,110);cam=new THREE.PerspectiveCamera(60,1,.1,200);clock=new THREE.Clock();
 S.add(new THREE.HemisphereLight(0xfff4e0,0x9ad08a,1.1));const sun=new THREE.DirectionalLight(0xffe8c0,2.2);sun.position.set(20,40,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-100,far:140});S.add(sun);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(300,300),M(0x8fdc7a));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
 const rd=new THREE.Mesh(new THREE.PlaneGeometry(9,160),M(0xd9c2a6));rd.rotation.x=-Math.PI/2;rd.position.set(0,.02,-60);rd.receiveShadow=true;S.add(rd);
 for(let z=10;z>-100;z-=6){const ln=new THREE.Mesh(new THREE.PlaneGeometry(.3,2.4),M(0xffffff));ln.rotation.x=-Math.PI/2;ln.position.set(0,.04,z);S.add(ln)}
 for(const sx of[-1,1]){const sw=new THREE.Mesh(new THREE.BoxGeometry(2,.15,160),M(0xf0e6d6));sw.position.set(sx*5.5,.07,-60);S.add(sw)}
 LIST.forEach(building);
 for(let z=4;z>-90;z-=9)for(const sx of[-1,1]){const lp=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,3.4,6),M(0x4a3a5a));pole.position.y=1.7;const bulb=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),M(0xfff2b0,{emissive:0xffe08a,emissiveIntensity:1}));bulb.position.y=3.5;lp.add(pole,bulb);lp.position.set(sx*5.2,0,z);S.add(lp)}
 for(let i=0;i<46;i++){const sx=Math.random()<.5?-1:1,t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.28,1.6,5),M(0x8a5a3a));tr.position.y=.8;const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(1.1,1.8),0),M(new THREE.Color().setHSL(rnd(.28,.4),.6,.5)));lf.position.y=2.6;lf.castShadow=true;t.add(tr,lf);t.position.set(sx*rnd(15,40),0,rnd(15,-100));S.add(t)}
 for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(2,4),1),M(0xffffff,{emissive:0xffeef8,emissiveIntensity:.4}));c.scale.set(2,.7,1);c.position.set(rnd(-50,50),rnd(18,30),rnd(-100,0));S.add(c)}
 const N=120,pg=new THREE.BufferGeometry(),pp=new Float32Array(N*3);for(let i=0;i<N;i++)pp.set([rnd(-12,12),rnd(.5,6),rnd(10,-90)],i*3);pg.setAttribute('position',new THREE.BufferAttribute(pp,3));S.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xfff0a0,size:.18,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));
 const size=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
 // controls
 const joy=$('joy'),knob=$('joyk');let jid=null,jx0=0,jy0=0;
 joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jx0=e.clientX;jy0=e.clientY;e.preventDefault()});
 joy.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let dx=(e.clientX-jx0)/50,dy=(e.clientY-jy0)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}vx=dx;vy=dy;knob.style.transform=`translate(${dx*34}px,${dy*34}px)`});
 const up=e=>{if(e.pointerId!==jid)return;jid=null;vx=vy=0;knob.style.transform=''};joy.addEventListener('pointerup',up);joy.addEventListener('pointercancel',up);
 addEventListener('keydown',e=>keys[e.key]=1);addEventListener('keyup',e=>keys[e.key]=0);
 // drag on the world to look around, tap a building to walk in
 let dr=null;cv.addEventListener('pointerdown',e=>{dr={x:e.clientX,y:e.clientY,m:0,yaw}});
 addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-dr.x;dr.m=Math.max(dr.m,Math.abs(dx)+Math.abs(e.clientY-dr.y));yaw=dr.yaw-dx*.006});
 addEventListener('pointerup',e=>{if(!dr)return;const was=dr;dr=null;if(was.m>8)return;const r=cv.getBoundingClientRect();rc.setFromCamera({x:((e.clientX-r.left)/r.width)*2-1,y:-((e.clientY-r.top)/r.height)*2+1},cam);const hit=rc.intersectObjects(blds,true)[0];if(hit&&hit.object.userData.d)goTo(hit.object.userData.d)});
 $('cityback').addEventListener('click',()=>{run=false;window.show('jobs');window.sndPop&&window.sndPop()});
 inited=true}
function goTo(d){const bx=d.side*(d.big?0:9),bz=d.z;const tx=d.side===0?0:d.side*(5.2),tz=d.side===0?bz+12:bz;tween={fx:px,fz:pz,tx,tz,t:0,d};}
function enter(d){run=false;window.show('jobs');setTimeout(()=>{const sel=d.go==='fun'?`.fun[data-j=${{cup:'cup',wdum:'wdum'}[d.k]}]`:`.jcard[data-j=${d.k}]`;const b=document.querySelector(sel);if(b){if(d.go==='fun')b.click();else{const jc=document.getElementById('jcards');jc.hidden=false;b.click()}}},350)}
function loop(){if(!run)return;requestAnimationFrame(loop);const dt=Math.min(.05,clock.getDelta());
 if(tween){tween.t+=dt/1.4;const k=Math.min(1,tween.t),e=k*k*(3-2*k);px=tween.fx+(tween.tx-tween.fx)*e;pz=tween.fz+(tween.tz-tween.fz)*e;const ty=Math.atan2(-(tween.tx-px),-(tween.d.z-pz));if(k<1){yaw+=(Math.atan2(-(tween.d.side*9-px),-(tween.d.z-pz))-yaw)*.08}if(k>=1){const d=tween.d;tween=null;enter(d)}}
 else{let f=-vy+(keys.ArrowUp||keys.w?1:0)-(keys.ArrowDown||keys.s?1:0),t=vx+(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);yaw-=t*dt*1.6;const sp=f*dt*7;px+=-Math.sin(yaw)*sp;pz+=-Math.cos(yaw)*sp;px=Math.max(-4.2,Math.min(4.2,px));pz=Math.max(-90,Math.min(12,pz))}
 const bob=Math.sin(performance.now()*.01)*(Math.abs(vy)>.1||tween?.04:0);cam.position.set(px,1.7+bob,pz);cam.rotation.set(0,yaw,0,'YXZ');R.render(S,cam)}
export function openCity(){if(!inited)init();px=0;pz=8;yaw=0;tween=null;vx=vy=0;window.show('city');run=true;clock.getDelta();loop()}
