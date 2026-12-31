/* 第16話の衣装：団長・つなわたり・道化師・ライオン・茶釜のたぬき・笛吹き・木の人形 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const kin=()=>NK.KH.std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env,envMapIntensity:1.1});
/* たてがみ */
KI.tategami=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let r=0;r<2;r++)for(let i=0;i<18;i++){const a=i/18*PI*2+r*.17,q=M(new T.SphereGeometry(.15,12,10),std({color:r?o.b:o.a,roughness:1}),h,S(a)*(.50+.04*r),-.02+Co(a)*(.44+.04*r),.02-.17*r);q.scale.set(.85,1.35,.8);q.rotation.z=-a}};
/* 赤い鼻 */
KI.maru=(c,o)=>{const{M,std}=NK.KH;M(new T.SphereGeometry(.105,20,16),std({color:o.a,roughness:.3,envMap:NK.env,envMapIntensity:.6}),c.hat,0,-.075,.60)};
/* とんがり帽子（玉つき） */
KI.piero=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat;M(new T.ConeGeometry(.29,.66,30),kire(o.a,o.b,'shima',0,5,3),h,.05,.70,-.10,-.16,0,-.10);M(new T.TorusGeometry(.29,.06,10,30),std({color:o.b,roughness:1}),h,.02,.41,-.05,PI/2-.16,-.1);M(new T.SphereGeometry(.095,14,12),std({color:o.c,roughness:1}),h,.115,1.03,-.155)};
/* 首のひだ */
KI.hida=(c,o)=>{const{M,std,surf}=NK.KH;for(let i=0;i<20;i++){const a=i/20*PI*2,p=surf(a,.70,.10),q=M(new T.SphereGeometry(.10,12,10),std({color:i%2?o.a:o.b,roughness:1}),c.out,p.x,p.y,p.z);q.scale.set(.85,.62,.95)}};
/* 羽根つきの帽子 */
KI.hanebou=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85});M(new T.CylinderGeometry(.62,.64,.035,40),m,h,0,.38,-.06,-.12,0,.08);const s=M(new T.SphereGeometry(.37,28,14,0,PI*2,0,PI*.5),m,h,0,.38,-.07,-.12);s.scale.y=.85;M(new T.CylinderGeometry(.375,.38,.085,32),std({color:o.b}),h,0,.43,-.07,-.12);for(let i=0;i<9;i++){const t=i/8,q=M(new T.SphereGeometry(.10-.05*t,12,8),std({color:o.c,roughness:1}),h,.34+.24*S(t*2.4),.50+.36*t,-.10-.34*t*t);q.scale.set(.55,1.1,.8)}};
KI.tsuri=(c,o)=>{const{wrap,M,std,surf}=NK.KH,m=std({color:o.a,side:2,roughness:.95});M(wrap(-PI,PI,-.88,-.02,.075,44,10,.03),m,c.out);M(wrap(-.62,.62,-.06,.42,.090,20,6),m,c.out);for(const e of[-1,1]){const L=[];for(let i=0;i<=8;i++)L.push(surf(e*(.42+.10*i/8),.38+.46*i/8,.10));NK.KH.tube(L,.035,m,c.out);const p=surf(e*.44,.38,.11);const b=M(new T.SphereGeometry(.05,12,10),std({color:o.b}),c.out,p.x,p.y,p.z);b.scale.z=.5}};
/* 茶釜の体 */
KI.kama=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,metalness:.35,roughness:.5,envMap:NK.env,envMapIntensity:.5}),g=c.out;const P=[[.30,.10],[.50,.17],[.64,.36],[.68,.52],[.62,.70],[.50,.84],[.46,.88],[.50,.93],[.46,.95]].map(p=>new T.Vector2(...p));M(new T.LatheGeometry(P,44),std({color:o.a,metalness:.35,roughness:.5,envMap:NK.env,envMapIntensity:.5,side:2}),g);M(new T.TorusGeometry(.685,.045,10,48),m,g,0,.52,0,PI/2);const s=M(new T.CylinderGeometry(.055,.10,.36,16),m,g,.74,.66,.12,0,0,-.85);for(let i=0;i<26;i++){const a=i/26*PI*2;M(new T.SphereGeometry(.028,8,6),m,g,S(a)*.60,.74,Co(a)*.60)}for(const e of[-1,1])M(new T.TorusGeometry(.09,.022,8,20),kin(),g,e*.46,.80,.42,0,e*.8)};
/* わらい顔の おめん */
const omenG=()=>{const g=new T.RingGeometry(.001,.47,44,9),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setZ(i,Math.sqrt(Math.max(0,.80*.80-x*x-y*y))-.80)}g.computeVertexNormals();return g};
let omT=null;const omenT=()=>{if(omT)return omT;const[k,g]=NK.cv(256,256);g.fillStyle='#fff6e4';g.fillRect(0,0,256,256);g.strokeStyle='#d8a030';g.lineWidth=12;g.beginPath();g.arc(128,128,119,0,7);g.stroke();g.strokeStyle='#33241e';g.lineWidth=11;g.lineCap='round';for(const e of[-1,1]){g.beginPath();g.arc(128+e*48,112,24,PI*1.1,PI*1.9);g.stroke();g.fillStyle='#ff9aa0';g.beginPath();g.arc(128+e*72,150,19,0,7);g.fill()}g.fillStyle='#d83a48';g.beginPath();g.moveTo(74,150);g.quadraticCurveTo(128,166,182,150);g.quadraticCurveTo(176,214,128,216);g.quadraticCurveTo(80,214,74,150);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(80,154);g.quadraticCurveTo(128,170,176,154);g.lineTo(173,167);g.quadraticCurveTo(128,184,83,167);g.fill();return omT=NK.tex(k)};
NK.omen=()=>{const g=new T.Group();NK.me(omenG(),new T.MeshStandardMaterial({map:omenT(),side:2,roughness:.6}),g);return g};
KI.omen=c=>{const g=NK.omen();g.position.set(0,-.03,.70);c.hat.add(g)};
NK.WEAR={
  boss:[['fuku',{a:'#c8283a',b:'#c8283a',eri:'#fff',btn:'#f0c95a',bel:'#25202a',kin:1}],['vest',{a:'#25202a',b:'#25202a',eri:'#f0c95a'}],['mant',{a:'#8a1a2c',b:'#c8283a',fuchi:'#f0c95a',tome:'#f0c95a',y:-.45,f:.10}],['bou',{k:'topp',a:'#25202a',b:'#c8283a'}]],
  shiro:[['fuku',{a:'#f4b0cc',b:'#fff',pat:'ume',eri:'#fff',f:.20,suso:'#fff'}],['kazari',{k:'ribon',a:'#e0508a',b:'#fff'}]],
  hachi:[['fuku',{a:'#ffd257',b:'#4a9ad8',pat:'ichimatsu',eri:'#fff',btn:'#e0405a'}],['hida',{a:'#fff',b:'#ff9ab0'}],['piero',{a:'#4a9ad8',b:'#fff',c:'#ffd257'}],['maru',{a:'#e8303a'}]],
  kuro:[['fuku',{a:'#c87a2a',b:'#c87a2a',eri:'#ffd257'}],['tategami',{a:'#e89a3a',b:'#b8641e'}]],
  chatora:[['fuku',{a:'#7a5a3c',b:'#b8946a',pat:'yabane',eri:'#fff8ea',bel:'#3f8a5a'}],['kazari',{k:'ha',a:'#6ab84a'}]],
  sabi:[['fuku',{a:'#e8b03a',b:'#c8483a',pat:'ichimatsu',eri:'#fff',f:.06}],['mant',{a:'#c8483a',b:'#e8b03a',fuchi:'#ffe9a8',tome:'#ffe27a',f:.12}],['hanebou',{a:'#3f7a4a',b:'#e8b03a',c:'#e0505a'}]],
  koge:[['fuku',{a:'#fff4d8',b:'#ffd257',pat:'mame',eri:'#fff'}],['tsuri',{a:'#d8404a',b:'#ffd257'}],['piero',{a:'#ffd257',b:'#d8404a',c:'#fff'}]],
  siam:[['fuku',{a:'#4a2a5a',b:'#8a5aa0',pat:'uroko',eri:'#e0c0f0',f:.18,suso:'#b08ad0'}],['mant',{a:'#2f1a40',b:'#4a2a5a',fuchi:'#b08ad0',tome:'#e0c0f0',f:.14}],['bou',{k:'topp',a:'#2f1a40',b:'#b08ad0'}]],
  mike:[['fuku',{a:'#e0405a',b:'#fff',pat:'shima',eri:'#fff'}],['kake',{a:'#fff',b:'#e0405a'}],['bou',{k:'cas',a:'#e0405a',b:'#fff'}]],
  saba:[['fuku',{a:'#e8b85a',b:'#6a4024',pat:'mame',eri:'#6a4024',bel:'#6a4024',kin:1}]],
  chashiro:[['fuku',{a:'#5ac0a8',b:'#fff',pat:'shima',eri:'#fff',f:.10,suso:'#fff'}],['hida',{a:'#fff',b:'#b8f0e0'}]],
  hai:[['fuku',{a:'#3a5a8a',b:'#6a8ac0',pat:'kasuri',eri:'#fff8ea'}],['vest',{a:'#8a3a4a',b:'#8a3a4a',eri:'#f0c95a'}],['megane'],['bou',{k:'cas',a:'#8a3a4a',b:'#6a2a38'}]]
};
const soeru=(k,L)=>{const f={hat:new T.Group(),out:new T.Group(),arms:[]};for(const[n,w]of L)KI[n](f,w);k.hat.parent.add(f.hat);k.out.parent.add(f.out);const g=v=>{f.hat.visible=f.out.visible=!!v};g(0);[f.hat,f.out].forEach(o=>o.traverse(q=>{if(q.isMesh)q.receiveShadow=true}));return g};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72);NK.cats.chatora.kama=soeru(NK.cats.chatora,[['kama',{a:'#5a4a44'}]]);for(const n of['shiro','hachi','kuro','chatora'])NK.cats[n].omen=soeru(NK.cats[n],[['omen',{}]])};
}
