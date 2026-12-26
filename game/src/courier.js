'use strict';
(()=>{
const T=TW;
T.createCourier=(scene)=>{
let group=new THREE.Group(),body=new THREE.Group(),coat='#be4d36',leather='#77563d',pants='#354b55',skin='#b57a55',cream='#f1d59a';
scene.add(group);group.add(body);
let meshes={},mats={};const get=(n)=>meshes[n]??=(n==='box'?new THREE.BoxGeometry(1,1,1):n==='coat'?new THREE.CylinderGeometry(.70,1,1,7):n==='cap'?new THREE.SphereGeometry(1,12,7):n==='cone'?new THREE.ConeGeometry(1,1,4):new THREE.CylinderGeometry(1,1,1,10));
function add(parent,n,x,y,z,sx,sy,sz,c,r=0){const q=new THREE.Mesh(get(n),mats[c]??=new THREE.MeshLambertMaterial({color:c,flatShading:true}));q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.z=r;parent.add(q);return q}
let legs=[],arms=[];for(let s of [-1,1]){let leg=new THREE.Group();leg.position.set(s*.18,1,0);body.add(leg);add(leg,'box',0,-.3,0,.26,.7,.33,pants);add(leg,'box',0,-.72,-.07,.33,.34,.48,leather);legs.push(leg);let arm=new THREE.Group();arm.position.set(s*.52,1.65,0);body.add(arm);add(arm,'coat',0,-.24,0,.16,.56,.18,coat,s*.1);add(arm,'cap',0,-.55,0,.14,.17,.14,skin);arms.push(arm)}
add(body,'coat',0,1.31,0,.58,.96,.40,coat);
add(body,'box',0,1.64,0,.82,.20,.63,cream);
add(body,'cap',0,2.04,-.02,.39,.46,.36,skin);
for(let e of [-1,1]){add(body,'cap',e*.16,2.06,-.34,.038,.055,.032,'#513f39');add(body,'box',e*.16,2.13,-.34,.11,.024,.022,leather,e*.08)}add(body,'cap',0,1.99,-.37,.065,.069,.075,skin);
add(body,'cap',0,2.27,.02,.42,.28,.4,pants);
add(body,'cyl',0,2.28,-.045,.53,.08,.46,'#d7b078');add(body,'cap',0,2.35,.03,.42,.22,.39,'#dfbc85');add(body,'cyl',0,2.35,0,.427,.10,.391,leather);
add(body,'box',.1,1.28,.34,.61,.5,.24,leather);add(body,'box',.1,1.44,.48,.65,.18,.04,'#d89f66');add(body,'box',.15,1.39,.52,.08,.11,.05,cream);
add(body,'box',-.05,1.50,-.35,.13,.93,.075,leather,-.65);
const scarf=add(body,'box',-.24,1.62,.54,.21,.09,.76,'#e6b659');
let sail=new THREE.Group();sail.position.set(0,2.95,0);body.add(sail);add(sail,'cone',0,0,0,2,.49,1.25,'#e8bb72').rotation.y=Math.PI/4;
for(let s of [-1,1]){let strut=add(sail,'box',s*.75,-.48,0,.045,1.36,.045,pants);strut.rotation.z=-s*.73}
let shadow=new THREE.Mesh(new THREE.CircleGeometry(1,16),new THREE.MeshBasicMaterial({color:'#2c4d49',transparent:true,opacity:.20,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
return {group,update(x,y,z,heading,t,movement,glide){group.position.set(x,y,z);group.rotation.y=heading;let walk=Math.sin(t*10)*movement;body.position.y=glide?.04*Math.sin(t*4):Math.abs(walk)*.085;legs.forEach((o,i)=>o.rotation.x=i?walk*.56:-walk*.56);arms.forEach((o,i)=>{o.rotation.x=i?-walk*.49:walk*.49;o.rotation.z=(i?1:-1)*(glide?.97:.16)});sail.visible=glide;scarf.rotation.x=-.15+Math.sin(t*6)*.14;shadow.position.set(x,T.height(x,z)>.3?T.height(x,z)+.15:.13,z);shadow.scale.set(1.1,.69,1)}};
};
})();
