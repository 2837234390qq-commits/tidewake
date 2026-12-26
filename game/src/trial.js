'use strict';
/** Optional wind-mail regatta. All gates, timers and rewards are ordinary game state. */
(()=>{
const T=TW,coords=[[0,93],[31,110],[63,120],[82,95],[61,68],[30,61],[3,74]];
T.trialGates=coords.map(([x,z],i)=>({x,z,n:'Air gate '+(i+1)}));
T.makeTrial=(scene,state,UI)=>{
const rings=coords.map(([x,z],i)=>{let group=new THREE.Group(),h=Math.max(.2,T.height(x,z));group.position.set(x,h+2.5,z);let prev=i?coords[i-1]:[0,75];group.rotation.y=Math.atan2(x-prev[0],z-prev[1]);let ring=new THREE.Mesh(new THREE.TorusGeometry(3.25,.15,6,52),new THREE.MeshBasicMaterial({color:0xffc165}));group.add(ring);for(let j of [-1,1]){let tab=new THREE.Mesh(new THREE.BoxGeometry(.3,2,.2),new THREE.MeshLambertMaterial({color:0xc75d3e}));tab.position.set(j*3.17,-1.9,0);tab.rotation.z=-j*.12;group.add(tab)}scene.add(group);group.visible=false;return group});
let race=null;return{get current(){return race},start(){race={i:0,t:0};UI().toast('Airmail regatta · sail through the seven hoops!')},cancel(){race=null;rings.forEach(g=>g.visible=false)},update(dt,sailing){rings.forEach((g,i)=>{g.visible=!!race&&(i===race.i||i===race.i+1);if(g.visible)g.children[0].material.color.setHex(i===race.i?0xffbe55:0x8db4a7)});if(!race)return;race.t+=dt;let g=T.trialGates[race.i];if(sailing&&Math.hypot(g.x-state.x,g.z-state.z)<3.9){race.i++;if(race.i===coords.length){let score=Math.round(race.t*100)/100;state.best=state.best?Math.min(state.best,score):score;race=null;UI().toast('Express mail delivered · '+score.toFixed(2)+' s · best '+state.best.toFixed(2)+' s')}else UI().toast('Air gate '+race.i+' / 7 cleared')}}};
};
})();
