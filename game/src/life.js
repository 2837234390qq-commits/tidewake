'use strict';
(()=>{
const T=TW,P=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
T.makeLife=scene=>{
const gbox=new THREE.BoxGeometry(1,1,1),gc=new THREE.CylinderGeometry(1,1,1,12),orb=new THREE.IcosahedronGeometry(1,1),mats={},all={};
function obj(geometry,c,x,y,z,w,h,d,ry=0,rz=0){let mat=mats[c]??=new THREE.MeshLambertMaterial({color:c,flatShading:true}),a=new THREE.Mesh(geometry,mat);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(0,ry,rz);scene.add(a);return a}
function bar(a,b,r,c){let v=b.clone().sub(a),m=obj(gc,c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,v.length(),r);m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m}
function sheet(a,b,c,co){let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([...a.toArray(),...b.toArray(),...c.toArray()],3));geo.computeVertexNormals();let m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:co,side:THREE.DoubleSide,flatShading:true}));scene.add(m);return m}
const C=['#c6553f','#e3b46b','#477f83','#fbda98'];
function flags(a,b,k){let last=a;for(let i=1;i<=k;i++){let t=i/k,pp=a.clone().lerp(b,t);pp.y-=Math.sin(t*P)*1.1;bar(last,pp,.035,'#776952');let tip=last.clone().lerp(pp,.42);tip.y-=.92;tip.z+=.08;sheet(last,last.clone().lerp(pp,.75),tip,C[i%4]);last=pp}}
function board(x,z,label,num,col){let y=T.height(x,z),cv=document.createElement('canvas');cv.width=512;cv.height=160;let c=cv.getContext('2d');c.fillStyle='#294747';c.fillRect(0,0,512,160);c.lineWidth=5;c.strokeStyle='#d2c296';c.strokeRect(8,8,496,144);c.fillStyle=col;c.fillRect(0,0,12,160);c.fillStyle='#eac994';c.font='bold 19px sans-serif';c.fillText('P E L A G I C   P O S T   /   '+num,25,43);c.fillStyle='#fff1cf';c.font='bold 45px Georgia';c.fillText(label,24,112);let tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;let plate=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.35),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));plate.position.set(x,y+2.0,z);scene.add(plate);for(let dx of [-1.65,1.65])obj(gbox,'#765f48',x+dx,y+1.15,z-.09,.2,2.4,.22)}
for(let [x,z,txt,num,c] of [[-6,78.1,'POST OFFICE','00',C[1]],[-127,-39,'KITE FOUNDRY','01',C[0]],[110,-62,'GLASS ORCHARD','02',C[2]],[-5,-167,'MOON ARCHIVE','03','#baacca']])board(x,z,txt,num,c);
for(let [x,z] of [[-16,79.3],[4.9,79.3],[-142,-41],[-123,-40]]){let y=T.height(x,z);obj(gc,'#81684b',x,y+2.85,z,.14,5.9,.14);obj(orb,'#e2b567',x,y+5.92,z,.28,.29,.28)}
flags(V(-16,T.height(-16,79.3)+5.8,79.3),V(4.9,T.height(4.9,79.3)+5.8,79.3),17);
flags(V(-142,T.height(-142,-41)+5.8,-41),V(-123,T.height(-123,-40)+5.8,-40),13);
for(let j=0;j<11;j++){let x=-19+j*1.1,z=84.5+.09*j,y=T.height(x,z);obj(gbox,'#9a825e',x,y+.64,z,.19,1.45,.18);if(j!==10)obj(gbox,'#c4aa79',x+.55,y+.83,z,1.2,.19,.14)}
function barrel(x,z,scale){let y=T.height(x,z);obj(gc,'#977557',x,y+.63*scale,z,.53*scale,1.23*scale,.53*scale);for(let h of [.23,.94])obj(gc,'#526b68',x,y+h*scale,z,.55*scale,.095*scale,.55*scale)}
for(let [x,z,s] of [[-10,78,1],[-11.1,77.3,.83],[9,72,.9],[-129,-27,.87],[-127.9,-27,1.03],[112,-65,.8]])barrel(x,z,s);
for(let [x,z] of [[-134,-51],[-109,-65],[-151,-21]]){let k=x===-134?1.65:.9,y=T.height(x,z);for(let side of [-1,1]){obj(gbox,'#485e59',x+side*1.0*k,y+6.9*k,z+2.0*k,.6*k,1.25*k,.17*k);obj(gbox,'#dbaf79',x+side*k,y+6.5*k,z+2.13*k,.8*k,.08*k,.2*k)}}
// Striped post balloon and hanging wicker basket: a permanent silhouette above home.
let bx=4,bz=63,by=T.height(bx,bz)+16;let balloon=new THREE.Group();balloon.position.set(bx,by,bz);scene.add(balloon);for(let j=0;j<12;j++){let wedge=new THREE.SphereGeometry(1,3,11,j*P/6,P/6);let m=new THREE.Mesh(wedge,new THREE.MeshLambertMaterial({color:j%2?'#d6784e':'#f2cf85',flatShading:true}));m.scale.set(3.05,4.05,3.05);balloon.add(m)}let basket=obj(gbox,'#896242',bx,by-5.9,bz,1.55,.95,1.32);for(let a=0;a<4;a++){let x=(a%2?1:-1),z=(a>1?1:-1);bar(V(bx+x*1.27,by-3.18,bz+z*1.1),V(bx+x*.65,by-5.67,bz+z*.55),.042,'#8c7659')}bar(V(bx,by-6.21,bz),V(-1,T.height(-1,62)+.5,62),.04,'#947852');
// A lonely, climb-free lighthouse and two rigged boats mark the eastern headland.
let lx=169,lz=64,ly=T.height(lx,lz);for(let i=0;i<5;i++){let sec=new THREE.CylinderGeometry(2.13-i*.17,2.31-i*.17,3.8,12);obj(sec,i%2?'#b85944':'#e2d4b0',lx,ly+i*3.8+1.9,lz,1,1,1)}obj(gc,'#526f6c',lx,ly+19.2,lz,2.55,.5,2.55);obj(gc,'#dbba7a',lx,ly+20.8,lz,1.7,2.75,1.7);obj(new THREE.ConeGeometry(2.32,2,12),'#ac5a43',lx,ly+23.1,lz,1,1,1);
function boat(x,z,k){let y=.24;obj(orb,'#925f49',x,y,z,2.3*k,.72*k,5*k);bar(V(x,y+.4*k,z),V(x,y+8*k,z),.11*k,'#896e4e');sheet(V(x,y+7.7*k,z),V(x+2.3*k,y+1.5*k,z+2.4*k),V(x,y+1.4*k,z), '#f2d49c');sheet(V(x,y+6.9*k,z-.2*k),V(x-1.65*k,y+1.8*k,z-2.6*k),V(x,y+1.75*k,z-.3*k), '#bc614b')}
boat(-102,35+14*Math.sin(6/47),1);boat(-172,35+14*Math.sin(-64/47),.8);boat(220,71,1.3);
let birds=[];for(let i=0;i<12;i++){let g=new THREE.Group(),wing=new THREE.BufferGeometry();wing.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,-.24,.23,.08,0,-.015,.0,0,-.015,0,.24,.23,.08,1,0,0],3));let m=new THREE.Mesh(wing,new THREE.MeshBasicMaterial({color:'#445f63',side:THREE.DoubleSide}));g.add(m);scene.add(g);birds.push(g)}
let beams=[];for(let s of T.sites.slice(1)){let m=new THREE.Mesh(new THREE.CylinderGeometry(.24,.75,23,12),new THREE.MeshBasicMaterial({color:s.color,opacity:.24,transparent:true,depthWrite:false}));m.position.set(s.x,T.height(s.x,s.z)+14,s.z);scene.add(m);beams.push(m)}
return (t,done)=>{birds.forEach((g,i)=>{let a=t*.057+i*.23;g.position.set(-55+Math.sin(a)*16+i%4*1.7,42+Math.cos(a*2)*.8+i%3,18+Math.cos(a)*9+Math.floor(i/4)*1.9);g.rotation.set(0,a,Math.sin(t*1.2+i)*.12)});beams.forEach((m,i)=>m.visible=done.includes(T.sites[i+1].id))};
}
})();
