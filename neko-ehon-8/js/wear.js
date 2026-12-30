/* 第8話の衣装：一寸の勇者・さむらい・しのび・町のみんな・森の仙女・博士 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI,FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
/* おわんの かぶと */
KI.wan=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.28,metalness:.1});const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.44),m,h,0,.10,-.04,-.14);s.scale.set(1.12,1.0,1.10);const r=M(new T.TorusGeometry(.545,.030,10,44),std({color:'#f2c14a',roughness:.35,metalness:.4}),h,0,.20,-.03,PI/2-.14);r.scale.set(1,1,1);M(new T.CylinderGeometry(.20,.23,.09,28),m,h,0,.62,-.12,-.14);for(let i=0;i<5;i++){const a=i/5*PI*2,q=M(new T.SphereGeometry(.035,10,8),std({color:'#f2c14a',roughness:.35}),h,S(a)*.07,.42+Co(a)*.07,.42);q.scale.z=.4}};
/* さむらいの かぶと */
KI.kabuto=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.45,metalness:.35}),g=std({color:o.b,roughness:.35,metalness:.5});const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.42),m,h,0,.08,-.05,-.16);s.scale.set(1.08,1.10,1.06);for(let i=0;i<3;i++){const r=M(new T.TorusGeometry(.53+.045*i,.035,8,30,PI*1.15),i%2?g:m,h,0,.24-.09*i,-.08-.02*i,PI/2-.1,0,-PI*.075+PI);r.rotation.z=PI*.925}for(const e of[-1,1]){const L=[];for(let i=0;i<=10;i++){const t=i/10;L.push(new T.Vector3(e*(.05+.30*S(t*PI*.6)),.42+.55*t,.40-.10*t))}NK.KH.tube(L,.032,g,h,20)}M(new T.SphereGeometry(.075,14,10),g,h,0,.44,.42)};
/* 三角の ナイトキャップ */
KI.nemuri=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b,'shima',0,4,3),w=std({color:'#fffaf0',roughness:1});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.38),m,h,0,.05,-.05,-.16);s.scale.set(1.04,1.1,1.04);const k=M(new T.ConeGeometry(.24,.62,20),m,h,.17,.70,-.12,-.2,0,-.75);const r=M(new T.TorusGeometry(.46,.065,10,34),w,h,0,.31,-.04,PI/2-.16);r.scale.set(1.04,1.06,1);M(new T.SphereGeometry(.10,14,10),w,h,.42,.86,-.18)};
KI.hanakan=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<11;i++){const a=i/11*PI*2,x=S(a)*.44,z=Co(a)*.43-.03;for(let k=0;k<4;k++){const b=k*PI/2+i;const q=M(new T.SphereGeometry(.045,8,6),std({color:o.c[i%o.c.length]}),h,x+Co(b)*.04,.36+S(b)*.04,z);q.scale.set(1,1,.8)}}};
NK.WEAR={
  chashiro:[FU('#ffd98a','#fff8dc','mame','#c8372f','#fff'),['haori',{a:'#c8372f',b:'#f2c14a',pat:'uroko',eri:'#ffe9a0'}],['wan',{a:'#a8252a'}]],
  chatora:[FU('#c8483a','#f2c14a','yabane','#23262f','#ffe9a0'),['haori',{a:'#8a2a24',b:'#e0563c',pat:'kasuri',eri:'#f2c14a'}],['kabuto',{a:'#a8322a',b:'#f2c14a'}]],
  saba:[FU('#3f5f9a','#c4d8f0','ichimatsu','#23262f','#fff'),['haori',{a:'#23408c',b:'#5d7fd0',pat:'uroko',eri:'#dfe8f4'}],['kabuto',{a:'#2c4a8a',b:'#dfe8f4'}]],
  kuro:[FU('#3a3448','#5c5470','kasuri','#8a6ad0','#d8c8f4'),['kazari',{k:'zukin',a:'#4a3f64',b:'#8a7ab0',pat:'muji'}],['eri',{a:'#8a6ad0',b:'#4a3a80'}]],
  hachi:[FU('#9fd8f0','#fff','shima','#3f86b0','#fff'),['nemuri',{a:'#7fc4e8',b:'#fff'}]],
  mike:[FU('#f7c0d4','#fff','ume','#c8487a','#fff'),['kake',{a:'#fff5e2',b:'#d8577a',ji:'夢'}],['kazari',{k:'ribon',a:'#d8577a',x:.2}]],
  shiro:[FU('#d8f0c8','#fff','ume','#5f8f4a','#ffe9a0'),['hanakan',{c:['#f7a9c0','#fff','#ffe27a']}]],
  boss:[FU('#8a6a4a','#c8a878','shima','#3a2a1c','#ffe9b0'),['haori',{a:'#3f3a34',b:'#6a6258',pat:'kasuri',eri:'#c9b27a'}],['nemuri',{a:'#8a7a4a',b:'#e8dcb0'}]],
  siam:[FU('#e8dcfa','#c8a4f0','nami','#7a5ac0','#ffe9a0'),['hanakan',{c:['#c8a4f0','#fff','#f7a9c0']}],['hane',{a:'#e8d4ff',t:.85}]],
  hai:[FU('#3c4a5c','#5a6c84','shima','#c9b27a','#fff'),['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['megane']],
  koge:[FU('#f2b8a0','#fff0e8','mame','#a8433a','#fff'),['nemuri',{a:'#f29ab4',b:'#fff'}]],
  sabi:[FU('#8a7aa8','#cfc2e4','mame','#4a3a62','#e8c86a'),['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f29ab4',x:-.33}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
