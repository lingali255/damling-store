import * as THREE from './three.module.min.js';
const cv=document.getElementById('world');if(cv){try{
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});
R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();S.fog=new THREE.Fog(0xffd9ef,22,60);
const cam=new THREE.PerspectiveCamera(48,1,.1,120);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,flatShading:true,roughness:.85,...o});
S.add(new THREE.HemisphereLight(0xfff1e0,0xb39ddb,1.05));
const sun=new THREE.DirectionalLight(0xffe2b8,2.1);sun.position.set(8,14,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});S.add(sun);
const rnd=(a,b)=>a+Math.random()*(b-a);
function island(x,y,z,s,hue){const g=new THREE.Group();
 const top=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3,.8,7),M(new THREE.Color().setHSL(hue,.55,.62)));top.castShadow=top.receiveShadow=true;g.add(top);
 const rock=new THREE.Mesh(new THREE.ConeGeometry(3,3.6,7),M(0xc9a3d8));rock.rotation.x=Math.PI;rock.position.y=-2.2;rock.castShadow=true;g.add(rock);
 for(let i=0;i<3;i++){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,.8,5),M(0x8a5a3a));tr.position.y=.4;const lf=new THREE.Mesh(new THREE.ConeGeometry(.55,1.3,6),M(new THREE.Color().setHSL(rnd(.3,.45),.6,.5)));lf.position.y=1.25;lf.castShadow=true;t.add(tr,lf);const a=rnd(0,6.28),r=rnd(.8,2.4);t.position.set(Math.cos(a)*r,.4,Math.sin(a)*r);t.scale.setScalar(rnd(.8,1.3));g.add(t)}
 const cr=new THREE.Mesh(new THREE.OctahedronGeometry(.45),M(0xff8ad8,{emissive:0xff5fc0,emissiveIntensity:.5}));cr.position.set(1.2,1.1,-.8);cr.scale.y=1.7;g.add(cr);g.userData.cr=cr;
 g.position.set(x,y,z);g.scale.setScalar(s);g.userData.base=y;g.userData.ph=rnd(0,6);S.add(g);return g}
const isl=[island(-9,-2,-6,1.4,.33),island(8,1,-9,1.7,.9),island(-4,5,-14,1.9,.55),island(13,-3,-4,1,.12),island(0,-6,-5,1.1,.75)];
const cl=[];function cloud(x,y,z,s){const g=new THREE.Group();const m=M(0xffffff,{emissive:0xffeef8,emissiveIntensity:.35});for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(.7,1.2),1),m);b.position.set(i*.9-1.8,rnd(-.1,.3),rnd(-.3,.3));g.add(b)}g.position.set(x,y,z);g.scale.setScalar(s);g.userData.v=rnd(.15,.35);S.add(g);cl.push(g)}
for(let i=0;i<9;i++)cloud(rnd(-24,24),rnd(-6,9),rnd(-22,-4),rnd(.8,1.7));
// sparkles
const N=160,pg=new THREE.BufferGeometry(),pp=new Float32Array(N*3),pv=[];for(let i=0;i<N;i++){pp.set([rnd(-14,14),rnd(-6,8),rnd(-8,4)],i*3);pv.push(rnd(.2,.6))}
pg.setAttribute('position',new THREE.BufferAttribute(pp,3));const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(pts);
// the character: a sparkly dumpling friend
const ch=new THREE.Group();
const body=new THREE.Mesh(new THREE.SphereGeometry(1,28,20),new THREE.MeshPhysicalMaterial({color:0xff7eb6,roughness:.25,metalness:.05,clearcoat:1,clearcoatRoughness:.15,emissive:0xff5fa8,emissiveIntensity:.12}));body.scale.set(1.15,.92,1.05);body.castShadow=true;ch.add(body);
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(.2,.07,40,8,2,3),M(0xff9ac8));knot.position.y=.95;knot.scale.set(1,1.2,1);ch.add(knot);
const eyeM=new THREE.MeshStandardMaterial({color:0x1b1220,roughness:.2}),shine=new THREE.MeshBasicMaterial({color:0xffffff});
const eyes=[];for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),eyeM);e.position.set(sx*.38,.12,.92);e.scale.set(1,1.25,.6);const h=new THREE.Mesh(new THREE.SphereGeometry(.06,8,8),shine);h.position.set(.05,.08,.12);e.add(h);ch.add(e);eyes.push(e);
 const ck=new THREE.Mesh(new THREE.SphereGeometry(.15,12,10),new THREE.MeshBasicMaterial({color:0xff4f8a,transparent:true,opacity:.55}));ck.position.set(sx*.68,-.12,.78);ck.scale.set(1,.6,.4);ch.add(ck)}
const mouth=new THREE.Mesh(new THREE.TorusGeometry(.12,.03,8,16,Math.PI),new THREE.MeshBasicMaterial({color:0x8a1f4a}));mouth.position.set(0,-.08,.97);mouth.rotation.z=Math.PI;ch.add(mouth);
ch.position.set(0,0,0);S.add(ch);
const sp=[];function burst(n,c){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.1),new THREE.MeshBasicMaterial({color:c||[0xffd84a,0xff7eb6,0x7ad8ff,0xffffff][i%4]}));m.position.copy(ch.position).add(new THREE.Vector3(0,.8,0));m.userData={v:new THREE.Vector3(rnd(-3,3),rnd(2,6),rnd(-1.5,1.5)),t:0};S.add(m);sp.push(m)}}
let jump=0,wig=0,spin=0;
const react={happy(){jump=1;spin=1;burst(22)},pop(){wig=1},win(){jump=1.4;spin=2;burst(40)},sad(){wig=1.4}};
window.addEventListener('amy',e=>{const k=e.detail;(react[k]||react.pop)()});
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 const portrait=h>w;cam.position.set(0,portrait?1.2:.6,portrait?19:16);ch.position.set(portrait?0:-4.6,portrait?-6.4:-3.6,portrait?2:3);const k=portrait?.8:1;ch.scale.setScalar(k);cam.lookAt(0,portrait?-.6:0,0)}
addEventListener('resize',size);size();
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
const clock=new THREE.Clock();let on=false,last=0;
function visible(){const s=document.querySelector('.scene:not(.off)');return !!s&&['jobs','trade','album'].includes(s.id)||!!document.getElementById('ageov')?.classList.contains('on')}
function loop(){requestAnimationFrame(loop);if(document.hidden)return;const v=visible();if(v!==on){on=v;cv.style.opacity=v?1:0}if(!v)return;
 const now=performance.now();if(now-last<28)return;last=now;const t=clock.getElapsedTime(),dt=Math.min(.05,clock.getDelta()+.03);
 cam.position.x+=((mx*2.2)-cam.position.x)*.04;cam.lookAt(0,0,0);
 isl.forEach((g,i)=>{g.position.y=g.userData.base+Math.sin(t*.6+g.userData.ph)*.35;g.rotation.y=t*.08*(i%2?1:-1);g.userData.cr.rotation.y=t*1.2});
 cl.forEach(c=>{c.position.x+=c.userData.v*.03;if(c.position.x>26)c.position.x=-26});
 const a=pg.attributes.position;for(let i=0;i<N;i++){a.array[i*3+1]+=pv[i]*.012;if(a.array[i*3+1]>8)a.array[i*3+1]=-6}a.needsUpdate=true;pts.material.size=.14+Math.sin(t*3)*.03;
 const baseY=innerHeight>innerWidth?-6.4:-3.6;let y=baseY+Math.sin(t*2)*.12;
 if(jump>0){jump-=.03;y+=Math.sin(Math.max(0,jump)*Math.PI)*2.2}if(wig>0)wig-=.04;if(spin>0)spin-=.025;
 ch.position.y=y;ch.rotation.y=Math.sin(t*.8)*.25+(spin>0?(1-spin)*Math.PI*2:0);ch.rotation.z=Math.sin(t*14)*Math.max(0,wig)*.15;
 body.scale.y=.92+Math.sin(t*2)*.03+(jump>.8?.1:0);knot.rotation.y=t;
 eyes.forEach(e=>e.scale.y=1.25*(Math.sin(t*.9)>.985?.1:1));
 for(let i=sp.length-1;i>=0;i--){const m=sp[i],u=m.userData;u.t+=.03;u.v.y-=.12;m.position.addScaledVector(u.v,.03);m.rotation.x+=.2;m.scale.setScalar(Math.max(.01,1-u.t));if(u.t>1){S.remove(m);sp.splice(i,1)}}
 R.render(S,cam)}
loop();cv.classList.add('ready');
}catch(e){console.warn('world off',e)}}
