'use strict';
(()=>{
const T=TW,H=T.height,$=id=>document.getElementById(id),canvas=$('world'),key='tidewake-field-edition-1';
const initial=()=>({version:1,x:T.spawn.x,z:T.spawn.z,yaw:T.spawn.yaw,phase:.39,found:[],done:[],arch:[],target:'wind',won:false});
let state=initial(),resumed=false;try{let s=JSON.parse(localStorage.getItem(key));if(s?.version===1&&[s.x,s.z,s.yaw,s.phase].every(Number.isFinite)&&['found','done','arch'].every(k=>Array.isArray(s[k]))){Object.assign(state,s);resumed=true}}catch{}
let scene=new THREE.Scene(),renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'})}catch(e){$('menu').hidden=true;$('error').hidden=false;$('error').textContent='Tidewake needs WebGL. Enable hardware acceleration in Chrome and reopen this file.';return}
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setPixelRatio(Math.min(1.45,devicePixelRatio||1));let camera=new THREE.PerspectiveCamera(64,1,.14,1100);let world=T.createWorld(scene),courier=T.createCourier(scene),life=T.makeLife(scene);
let keys=new Set(),running=false,drag=false,pitch=.16,heading=state.yaw,lookY=0,sim=0,near=null,last=performance.now(),saveT=0,uiT=0,lastRegion='';let camSet=false;
function clear(){keys.clear();drag=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function travel(s){state.x=s.x;state.z=s.z+6;state.yaw=0;heading=0;camSet=false;save()}
let trial=T.makeTrial(scene,state,()=>ui);
let ui=T.makeUI(state,{clear,travel,save,getRace:()=>trial.current,startRace:()=>{trial.start()},cancelRace:()=>trial.cancel(),reset(){trial.cancel();state.best=null;Object.assign(state,initial());try{localStorage.removeItem(key)}catch{}heading=0;camSet=false;lastRegion='';ui.close();ui.toast('A fresh mail route has begun.')}});
document.body.classList.add('menuon');if(resumed)$('begin').textContent='Resume your route　↗';
$('begin').onclick=()=>{running=true;$('menu').hidden=true;document.body.classList.remove('menuon');ui.region(T.sites[0]);ui.toast(resumed?'Welcome back, courier.':'Follow the compass to Kite Foundry. Hold Space + W to sail.');save()};
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}resize();addEventListener('resize',resize);
canvas.addEventListener('pointerdown',e=>{if(!running||ui.mode)return;drag=true;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(drag){state.yaw-=e.movementX*.006;pitch=T.clamp(pitch+e.movementY*.004,-.82,.82)}});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointercancel',()=>drag=false);addEventListener('blur',clear);
addEventListener('keydown',e=>{if(!running)return;let k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright','m','e','?','h','shift','w','a','s','d','escape'].includes(k))e.preventDefault();if(ui.mode){if(e.repeat)return;if(k==='escape'||(k==='m'&&ui.mode==='map'))ui.close();else if('123'.includes(k)&&k.length===1)ui.answer(+k-1);return}keys.add(k);if(e.repeat)return;if(k==='m')ui.atlas();if(k==='?'||k==='/')ui.help();if(k==='h')document.body.classList.toggle('hudoff');if(k==='e'&&near){if(near.n)ui.openStation(near);else ui.field(near)}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('pagehide',()=>{if(running)save()});
function calculate(dt,visual=true){
let active=running&&!ui.mode;sim+=dt;let moving=0,sailing=false;
if(active){state.phase=(state.phase+dt/255)%1;let speed=keys.has('shift')?15:10;
if(keys.has('arrowleft'))state.yaw+=1.70*dt;if(keys.has('arrowright'))state.yaw-=1.70*dt;if(keys.has('arrowup'))pitch=T.clamp(pitch+.7*dt,-.82,.82);if(keys.has('arrowdown'))pitch=T.clamp(pitch-.7*dt,-.82,.82);
let f=Number(keys.has('w'))-Number(keys.has('s')),r=Number(keys.has('d'))-Number(keys.has('a'));if(f||r){moving=1;sailing=keys.has(' ');speed=sailing?28:speed;let a=state.yaw-Math.atan2(r,f),x=state.x-Math.sin(a)*speed*dt,z=state.z-Math.cos(a)*speed*dt,lim=275;
if(Math.hypot(x,z+15)<lim){state.x=x;state.z=z}else if(Math.hypot(x,z+15)<Math.hypot(state.x,state.z+15)){state.x=x;state.z=z}else if(!keys.has('atboundary')){keys.add('atboundary');ui.toast('Open sea · steer back toward the island.')}heading+=Math.atan2(Math.sin(a-heading),Math.cos(a-heading))*Math.min(1,dt*12)}
trial.update(dt,sailing);
for(let l of T.ltrs)if(!state.found.includes(l.id)&&Math.hypot(state.x-l.x,state.z-l.z)<2.45){state.found.push(l.id);let n=state.found.filter(id=>id.startsWith(l.site)).length;ui.toast('Recovered letter '+n+' / 5 · '+T.sites.find(s=>s.id===l.site).n+(n===3?' · station ready':''));save()}
if((saveT+=dt)>2){saveT=0;save()}}
let land=T.surface(state.x,state.z),water=land<.4,height=Math.max(land,.28)+(sailing?1.0:0),pace=moving*(sailing?.26:1);courier.update(state.x,height,state.z,heading,sim,pace,sailing||water);
near=null;let dist=5.3;for(let s of [...T.sites,...T.archives]){let d=Math.hypot(state.x-s.x,state.z-s.z);if(d<dist){dist=d;near=s}}if(active){let here=T.sites.find(s=>Math.hypot(state.x-s.x,state.z-s.z)<35);if(here&&here.id!==lastRegion){ui.region(here);lastRegion=here.id}else if(!here)lastRegion=''}
let desired=new THREE.Vector3(),aim=new THREE.Vector3();if(!running){let a=sim*.038;desired.set(-29+3*Math.sin(a),H(0,75)+20,118);aim.set(-3,H(0,75)+3,56)}else{let rad=10.2+pitch*3.2,cx=state.x+Math.sin(state.yaw)*rad,cz=state.z+Math.cos(state.yaw)*rad,cy=height+2.5+pitch*rad;desired.set(cx,Math.max(cy,T.height(cx,cz)+1.45,1.4),cz);aim.set(state.x-Math.sin(state.yaw)*2.9,height+2.1+Math.max(0,.35-pitch)*3.2,state.z-Math.cos(state.yaw)*2.9)}
if(!camSet){camera.position.copy(desired);camSet=true;lookY=aim.y}else camera.position.lerp(desired,1-Math.exp(-dt*10));lookY=T.mix(lookY,aim.y,1-Math.exp(-dt*12));camera.lookAt(aim.x,lookY,aim.z);
if(visual){life(sim,state.done);world.update(sim,state.phase,state.found,state.done,running?courier.group.position:null,camera.position);if((uiT+=dt)>.05||ui.mode||location.hash==='#qa'){ui.update(near,sim);uiT=0}renderer.render(scene,camera)}
}
function frame(now){let dt=Math.min(Math.max((now-last)*.001,.001),.10);last=now;calculate(dt);requestAnimationFrame(frame)}
window.render_game_to_text=()=>JSON.stringify({coordinateSystem:'x east, z south, y up; metres',mode:!running?'title':ui.mode||'field',player:{x:+state.x.toFixed(2),z:+state.z.toFixed(2),yaw:+state.yaw.toFixed(3)},phase:+state.phase.toFixed(3),letters:[...state.found],seals:[...state.done],notes:[...state.arch],finished:state.won,race:trial.current,best:state.best||null,near:near?.id||null,target:state.target});
// Deterministic time advance is only exposed in explicit local QA mode; never skips a quest or moves the player directly.
if(location.hash==='#qa')window.advanceTime=ms=>{let frames=Math.min(600,Math.ceil(ms/(1000/60)));for(let i=0;i<frames;i++)calculate(1/60,i===frames-1)};
if(location.hash==='#qa'){calculate(.1);window.advanceTime(50)}else requestAnimationFrame(frame);
})();
