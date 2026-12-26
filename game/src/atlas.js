// Tidewake / coordinate atlas. World ground is XZ; north is -Z.
'use strict';
window.TW={};
(()=>{
const T=TW, pi=Math.PI, ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
T.mix=(a,b,k)=>a+(b-a)*k;T.ss=ss;T.clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
T.rand=(()=>{let a=917342;return()=>{a=(Math.imul(1664525,a)+1013904223)>>>0;return a/4294967296}})();
T.sites=[
{id:'haven',n:'Post Office',zh:'潮邮局',type:'HOME',x:0,z:75,color:'#fcbb5d',glyph:'✦',note:'A light still burns inside the postbox.',hint:'Return with three sealed dispatches.'},
{id:'wind',n:'Kite Foundry',zh:'风筝铸坊',type:'01 / WIND',x:-132,z:-45,color:'#f08158',glyph:'𖦹',note:'The wind kept these sails turning long after the keeper left.',hint:'Follow the kite tails. Find three amber letters.'},
{id:'glass',n:'Glass Orchard',zh:'琉璃果园',type:'02 / GLASS',x:117,z:-70,color:'#5edbc1',glyph:'◇',note:'Every prism holds the last green flash its keeper saw.',hint:'Look between the prisms for three mint letters.'},
{id:'star',n:'Moon Archive',zh:'月相档案馆',type:'03 / MOON',x:2,z:-177,color:'#ded1ff',glyph:'☾',note:'An unfinished sky chart still waits beneath the brass rings.',hint:'Search the old observatory for three lilac letters.'}
];
T.height=(x,z)=>{
let r=Math.hypot(x/217,(z+19)/211),ang=Math.atan2(z+19,x);
let coast=1+.095*Math.sin(ang*3+.7)+.047*Math.cos(ang*7-1)+.033*Math.sin(ang*11);
let shore=coast-r;
let ground=3+13*ss(-.055,.22,shore)+6*Math.sin(x*.022+z*.014)+4*Math.cos(z*.028-x*.013)+3*Math.sin(x*.058+.3)*Math.cos(z*.049);
ground+=18*Math.exp(-((x+94)**2+(z+58)**2)/5100)+23*Math.exp(-((x-3)**2+(z+172)**2)/1700);
let h=-9+(ground+9)*ss(-.085,.105,shore);
let inletZ=35+14*Math.sin((x+108)/47),wid=6+12*ss(40,175,-x);let inlet=(1-ss(wid,wid+10,Math.abs(z-inletZ)))*(1-ss(-56,-26,x));return T.mix(h,-3.4,inlet);
};
T.surface=(x,z)=>{let h=T.height(x,z),d=Math.hypot(x-2,z+178);if(d<9.1){let base=T.height(2,-178);return Math.max(h,base+(d<6.9?2.35:d<8?1.55:.75))}return h};
T.spawn={x:0,z:103,yaw:0};
T.ltrs=[];const offsets=[[-11,11],[9,18],[16,-3],[-18,-8],[5,-18]];
T.sites.slice(1).forEach((s,i)=>offsets.forEach(([dx,dz],j)=>T.ltrs.push({id:s.id+j,site:s.id,x:s.x+dx,z:s.z+dz,color:s.color})));
T.archives=[{id:'A',x:-69,z:54,text:'“I posted the same letter every spring. The address was always: Tomorrow.” — Ika, boatwright'},{id:'B',x:76,z:24,text:'“Water turns blue at noon and copper at dusk. I have left both colours unsealed.” — Eno, glazier'},{id:'C',x:-52,z:-117,text:'“Home is any light that answers yours.” — Postmaster Rua'}];
T.routes=[[0,1],[0,2],[1,3],[2,3]];
T.route=(a,b,t)=>{let x=T.mix(a.x,b.x,t),z=T.mix(a.z,b.z,t),q=7*Math.sin(t*pi*2)*Math.sin(t*pi);return {x:x+q,z:z-q*.7}};
})();
