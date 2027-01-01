/* これまでの お話の 衣装。NK.WR[話] */
'use strict';
NK.WR={};
/* ── 第1話 ── */
/* だれが、何を着るか（第1話の役） */
NK.WR[1]={
  boss:[['kimono',{a:'#2f4a78',b:'#dfe8f4',pat:'kasuri',obi:'#8a5a2c',himo:'#f2d489'}],['haori',{a:'#7a4a2a',b:'#94643c',pat:'shima',eri:'#3f2616'}]],
  chatora:[['kimono',{a:'#2f7f86',b:'#eaf6ee',pat:'nami',obi:'#e9c25a',himo:'#c8372f'}],['kasa']],
  kuro:[['kimono',{a:'#4d5a49',b:'#7c8c70',pat:'shima',obi:'#201c1a',himo:'#c8a24a'}],['eri',{a:'#cf3b30',b:'#7d1a18'}]],
  shiro:[['kimono',{a:'#f3a9b8',b:'#fff4f4',c:'#e0566e',pat:'ume',obi:'#c23a55',himo:'#ffe08a'}],['hana',{a:'#e84a62'}]],
  mike:[['kimono',{a:'#f0c04a',b:'#a8482f',pat:'yabane',obi:'#7a2f45',himo:'#f7e3a8'}],['kake',{a:'#fff5e2',b:'#c94f36'}]],
  hachi:[['kimono',{a:'#fbf7ea',b:'#3f9a63',pat:'ichimatsu',eri:'#2f7a4c',obi:'#2f7a4c',himo:'#fff'}],['hachimaki',{a:'#d8382e',b:'#fff',pat:'mame'}]],
  sabi:[['kimono',{a:'#8a7aa8',b:'#cfc2e4',pat:'mame',obi:'#4a3a62',himo:'#e8c86a'}],['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f0b53c',x:-.33}]],
  siam:[['kimono',{a:'#d9f0fa',b:'#6fb7dc',pat:'nami',eri:'#2f7fb4',obi:'#3a8fc0',himo:'#ffe28a'}],['kanmuri']],
  saba:[['kimono',{a:'#e6e2d6',b:'#b8b2a2',pat:'shima',obi:'#c8372f',himo:'#fff'}],['haori',{a:'#23408c',b:'#5d7fd0',pat:'uroko',eri:'#f6efdc'}],['hachimaki',{a:'#f8f4e8',b:'#23408c',pat:'mame'}]],
  hai:[['kimono',{a:'#3c4a5c',b:'#5a6c84',pat:'shima',obi:'#c9b27a',himo:'#fff'}],['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['boshi',{a:'#2a2d33',b:'#c9a24a'}],['megane']],
  chashiro:[['kimono',{a:'#f6c9a0',b:'#fff3e0',pat:'mame',obi:'#a8482f',himo:'#fff'}],['kake',{a:'#c8402f',b:'#8a221a',ji:'団'}]],
  koge:[['karasu']]
};
/* ── 第20話 ── */
/* 第20話の衣装：雪国の旅の子・森の動物・塔のむすめ・おじいさん */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],KE=(a,b,pat,e='#fff')=>['bou',{k:'nitto',a,b,pat}];
/* 長い三つ編み（頭の両わきから前へ） */
KI.amikomi_20=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:.7});for(const e of[-1,1]){for(let i=0;i<6;i++){const q=M(new T.SphereGeometry(.085-.004*i,12,10),m,c.hat,e*(.44-.02*i),.05-.115*i,.16+.03*i);q.scale.set(1,1.05,.9)}M(new T.SphereGeometry(.05,10,8),std({color:o.b}),c.hat,e*.33,-.64,.33)}};
NK.WR[20]={
  hachi:[Fk('#c8372f','#f0d0c0','yabane','#fff',{bel:'#3a5a8a',f:.08}),['eri',{a:'#f0c95a',b:'#d8902f'}],KE('#3a6aa8','#fff','kasuri')],
  mike:[Fk('#3f8a6a','#e8f8d8','ume','#fff',{f:.12,suso:'#fff'}),['eri',{a:'#fff',b:'#e8b0a0'}],['bou',{k:'zukin',a:'#c8482f',b:'#fff'}]],
  sabi:[Fk('#6a5a7a','#8a7a9a','shima','#fff',{f:.09,bel:'#c8a050'}),['mant',{a:'#8a4a3a',b:'#a86a4a',pat:'kasuri',fuchi:'#fff',tome:'#f0c95a'}],['megane'],KE('#8a4a3a','#fff','kasuri')],
  saba:[Fk('#5a6474','#6a7484','muji','#a8b0bc',{bel:'#3a2a24',kin:1}),['eri',{a:'#8a2f2a',b:'#5a1a1a'}],Z('ookami','#5a6474','#c8ccd4')],
  siam:[Fk('#a8c8f0','#fff','mame','#fff',{f:.17,suso:'#fff'}),['amikomi_20',{a:'#f0c95a',b:'#e0607a'}],['kazari',{k:'kan',c:['#fff','#a8d8ff','#f0c95a']}]],
  shiro:[Fk('#fff','#c8d8f0','nami','#8ab0e0',{f:.12,suso:'#8ab0e0'}),['kake',{a:'#e8f0fa',b:'#8ab0e0'}],['bou',{k:'bonnet',a:'#fff',b:'#c8d8f0'}]],
  boss:[Fk('#3a5a4a','#5a7a6a','shima','#f0e0c0',{bel:'#c8372f'}),['eri',{a:'#c8372f',b:'#fff'}],KE('#6a4a34','#e8dcc8','muji')],
  chatora:[Fk('#e0902f','#fff0d0','ichimatsu','#fff'),['eri',{a:'#4a8ab0',b:'#fff'}],['bou',{k:'nitto',a:'#4a8ab0',b:'#fff',pat:'shima'}]],
  kuro:[Fk('#4a4a78','#6a6a98','uroko','#e8c860'),['mant',{a:'#2a2f54',b:'#3a4070',fuchi:'#c8d0f0',tome:'#e8c860',y:-.35}],['bou',{k:'nitto',a:'#2a2f54',b:'#c8d0f0',pat:'kasuri'}]],
  hai:[Fk('#7a6a5a','#9a8a78','kasuri','#fff',{btn:'#f0c95a'}),['vest',{a:'#a8482f',b:'#c86a4a',pat:'ichimatsu'}],['megane'],['boshi',{a:'#4a3a34',b:'#e8c860'}]],
  chashiro:[Fk('#d8683a','#ffe0c0','mame','#fff'),['kake',{a:'#fff',b:'#d8683a'}],['bou',{k:'nitto',a:'#d8683a',b:'#fff',pat:'mame'}]],
  koge:[Fk('#a83a5a','#f0c0cc','ume','#fff',{f:.12,suso:'#fff'}),['kake',{a:'#fff8ee',b:'#a83a5a'}],['bou',{k:'bonnet',a:'#f0c0cc',b:'#fff'}]],
  lilac:[Fk('#6ab04a','#a8d87a','mame','#f0ffd0'),['eri',{a:'#f0a03a',b:'#fff'}],E('kaeru','#6ab04a','#fff')],
  cream:[Fk('#a8a8b4','#c0c0cc','shima','#fff'),['eri',{a:'#e0607a',b:'#fff'}],Z('nezumi','#a8a8b4','#f4b8c0')],
  abi:[Fk('#fff','#f8dce4','mame','#f8c0cc'),['eri',{a:'#6ab0e0',b:'#fff'}],E('usagi','#fffaf4','#f4a8b8')],
  kinme:[Fk('#e08a3a','#f0a85a','muji','#fff'),['eri',{a:'#4a9a6a',b:'#fff'}],E('kitsune','#e08a3a','#fff4e0')],
  kijishiro:[Fk('#7a5238','#96694a','shima','#e8d0b0'),['eri',{a:'#f0c95a',b:'#a8702f'}],Z('buta','#7a5238','#e8a898')],
  ushi:[Fk('#6a4a34','#8a6448','muji','#e8d0b0',{bel:'#c8372f'}),['eri',{a:'#fff',b:'#c8a878'}],E('kuma','#6a4a34','#e8c8a0')],
  tare:[Fk('#b8743a','#d8945a','muji','#fff'),['eri',{a:'#8a6ac0',b:'#fff'}],E('risu','#b8743a','#fff0d8')],
  gin:[Fk('#5a8aa8','#a8d0e0','nami','#fff'),['eri',{a:'#fff',b:'#a8d0e0'}],KE('#5a8aa8','#fff','nami')],
  hyou:[Fk('#c8a050','#3a2a1a','yabane','#fff'),['eri',{a:'#c8372f',b:'#fff'}],['bou',{k:'cas',a:'#8a5a2a',b:'#6a4420'}]],
  ginge:[Fk('#b8a0d0','#f0e8f8','ume','#fff',{f:.14,suso:'#fff'}),['bou',{k:'zukin',a:'#8a6ab0',b:'#fff'}]],
  kemuri:[Fk('#3a4a4a','#5a7070','kasuri','#c8e0d8'),['eri',{a:'#6ab0a0',b:'#fff'}],['bou',{k:'nitto',a:'#3a6a6a',b:'#c8e0d8',pat:'shima'}]],
  usumike:[Fk('#f0a8a0','#fff','yabane','#fff',{f:.12}),['eri',{a:'#fff',b:'#f0a8a0'}],['bou',{k:'beret',a:'#e07a7a'}]]
};
}
/* ── 第21話 ── */
/* 第21話の衣装：たんけんたい・ジャングルの動物・クモのアナンシ・ききみみずきん */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],HA=(a)=>['bou',{k:'mugi',a}];
/* ぞう・わに・クモ */
KI.mori_21=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.95}),p=std({color:o.b,roughness:.95}),dk=std({color:'#1b1614',roughness:.25}),V=(x,y,z)=>new T.Vector3(x,y,z),ball=(r,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const q=M(new T.SphereGeometry(r,18,12),m,h,x,y,z,rx,ry,rz);q.scale.set(sx,sy,sz);return q};const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.39),w,h,0,.03,-.045,-.16);s.scale.set(1.05,1.05,1.03);
 if(o.k==='zou'){for(const e of[-1,1]){ball(.27,w,e*.60,.30,-.08,1,1.15,.22,0,e*-.35,0);ball(.19,p,e*.615,.29,-.035,1,1.15,.18,0,e*-.35,0)}tube([V(0,.46,.40),V(0,.44,.58),V(0,.50,.72),V(0,.66,.76)],.062,w,h,20);ball(.068,w,0,.67,.76);for(const e of[-1,1])M(new T.ConeGeometry(.032,.15,8),std({color:'#fffdf0',roughness:.4}),h,e*.15,.36,.50,2.0)}
 if(o.k==='wani'){ball(.19,w,0,.40,.50,1.05,.42,1.5);for(const e of[-1,1]){ball(.085,w,e*.16,.54,.22);ball(.05,std({color:'#fff6c0',roughness:.3}),e*.165,.56,.285);ball(.024,dk,e*.168,.565,.33);ball(.018,dk,e*.05,.475,.755)}for(let i=0;i<4;i++){const q=M(new T.ConeGeometry(.06,.15,4),p,h,0,.57-.02*i*i*.6,.06-.14*i,-.25*i);q.scale.x=.5}for(let i=0;i<5;i++)M(new T.ConeGeometry(.018,.05,5),std({color:'#fff'}),h,(i-2)*.07,.335,.72-.02*Math.abs(i-2),PI)}
 if(o.k==='kumo'){for(const e of[-1,1]){for(let i=0;i<3;i++){const z=.16-.18*i;tube([V(e*.34,.42,z),V(e*.60,.66-.05*i,z+.02),V(e*.78,.30,z+.04)],.026,w,h,16);ball(.038,p,e*.78,.29,z+.04)}ball(.062,std({color:'#fffdf4',roughness:.3}),e*.12,.47,.36);ball(.032,dk,e*.125,.475,.41);ball(.040,std({color:'#fffdf4',roughness:.3}),e*.25,.50,.27);ball(.020,dk,e*.256,.505,.305)}}};
/* ききみみずきん（かぶる・ぬぐ が できる） */
KI.kiki_21=c=>{const{M,std,kire}=NK.KH,g=c.kikiG=new T.Group(),m=kire('#d8483a','#ffe08a','mame',0,6,5);const s=M(new T.SphereGeometry(.52,30,14,0,PI*2,0,PI*.43),m,g,0,.03,-.05,-.24);s.scale.set(1.06,1.05,1.05);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.12,14,10),m,g,e*.30,.54,-.04,0,0,-e*.3);q.scale.set(.8,1.5,.45);const r=M(new T.SphereGeometry(.07,12,8),std({color:'#ffe9c0'}),g,e*.30,.54,.015,0,0,-e*.3);r.scale.set(.8,1.6,.4)}g.visible=false;c.head.add(g);c.kikiS=v=>{g.visible=v>.02;g.scale.setScalar(Math.max(.01,v))}};
NK.WR[21]={
  mike:[Fk('#f0e0b8','#d8c088','kasuri','#fff',{bel:'#8a5a34',kin:1}),['eri',{a:'#e0783a',b:'#fff4dc'}]],
  boss:[Fk('#c8a868','#a88848','muji','#fff4dc',{bel:'#6a4228',kin:1,btn:'#6a4228'}),['eri',{a:'#c8372f',b:'#fff'}],HA('#c8372f')],
  chatora:[Fk('#8ab06a','#6a904a','ichimatsu','#fff4dc',{bel:'#6a4228'}),['eri',{a:'#f0c95a',b:'#fff'}],HA('#3a7a4a')],
  kuro:[Fk('#5a6a7a','#7a8a9a','shima','#e8e0c8',{bel:'#2a2a2a',kin:1}),['eri',{a:'#8a6ab0',b:'#fff'}],HA('#5a4a8a')],
  shiro:[Fk('#f4f0e0','#e0b0b8','ume','#e8a0b0',{f:.10,bel:'#a8704a'}),['eri',{a:'#e87a94',b:'#fff'}],HA('#e87a94')],
  hachi:[Fk('#7ab0c8','#d8f0f8','shima','#fff',{bel:'#6a4228'}),['eri',{a:'#f0a03a',b:'#fff'}],HA('#3a7ab0')],
  hai:[Fk('#8a7a5a','#a89878','kasuri','#fff4dc',{btn:'#f0c95a',bel:'#4a3424'}),['megane'],HA('#8a7a5a')],
  saba:[Fk('#6a7a5a','#8a9a78','shima','#e8e0c8',{bel:'#4a3424',kin:1}),['bou',{k:'cas',a:'#6a7a5a',b:'#4a5a3c'}]],
  siam:[Fk('#e8d0b0','#c89a70','yabane','#fff',{f:.14}),['lei',{c:['#ff8a9a','#fff','#ffd257']}],['kazari',{k:'kan',c:['#ff8a9a','#ffd257','#fff']}]],
  chashiro:[Fk('#d8783a','#ffe0b8','mame','#fff'),['eri',{a:'#4a9a6a',b:'#fff'}],['kazari',{k:'ha',a:'#5aa04a'}]],
  sabi:[Fk('#a85a3a','#e0a060','nami','#ffe8b0',{f:.10}),['lei',{c:['#f0c95a','#fff','#e0603a']}],['kazari',{k:'kan',c:['#5aa04a','#8ac85a','#f0c95a']}]],
  tare:[Fk('#f0d8a0','#fff4d0','ichimatsu','#fff'),['eri',{a:'#6ab0e0',b:'#fff'}],['kazari',{k:'ha',a:'#6fae52'}]],
  koge:[Fk('#3a2f4a','#5a4a70','uroko','#f0c95a'),['lei',{c:['#f0c95a','#e0603a','#4ab0a0']}],['mori_21',{k:'kumo',a:'#3a2f4a',b:'#f0c95a'}]],
  gin:[Fk('#9aa8b8','#b4c0cc','muji','#c8d0d8'),['mori_21',{k:'zou',a:'#9aa8b8',b:'#f0c0c8'}]],
  kijishiro:[Fk('#6a9a4a','#8ab860','uroko','#e8f0b0'),['mori_21',{k:'wani',a:'#6a9a4a',b:'#4a7a34'}]],
  hyou:[Fk('#f0a83a','#3a2a1a','yabane','#fff4dc'),E('tora','#f0a83a','#fff0d0')],
  kemuri:[Fk('#c07a44','#a8643a','muji','#f0c8a0'),Z('saru','#c07a44','#ffd8b8')],
  kinme:[Fk('#b8824a','#d0a068','muji','#ffe0c0'),Z('saru','#b8824a','#ffd8b8')],
  lilac:[Fk('#a8c86a','#6a9a3a','uroko','#f0f0c0'),E('hebi','#8ab84a','#d8e88a')],
  ushi:[Fk('#6a4a34','#8a6448','muji','#e8d0b0'),E('kuma','#6a4a34','#e8c8a0')],
  abi:[Fk('#5ab04a','#a8d87a','mame','#f0ffd0'),E('kaeru','#5ab04a','#fff')],
  cream:[Fk('#b8743a','#d8945a','muji','#fff'),E('risu','#b8743a','#fff0d8')],
  usumike:[Fk('#3a9ad8','#8ad0f8','uroko','#fff4a0'),Z('kotori','#3a9ad8','#ffe08a')],
  ginge:[Fk('#e0483a','#f0a03a','uroko','#4ab05a'),Z('tori','#e0483a','#f0c03a')]
};
}
/* ── 第22話 ── */
/* 第22話の衣装：騎士・きんたろう・ランプの せい・まほうつかい・お城の人びと */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],M1=(a,f,o={})=>['mant',{a,b:a,fuchi:f,tome:'#f0c95a',...o}];
/* きしの かぶと（顔は見える） */
KI.kabuto_22=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.b||'#d4dbe6',metalness:.72,roughness:.34,envMap:NK.env,envMapIntensity:1.0}),g=std({color:'#f0c95a',metalness:.7,roughness:.3,envMap:NK.env});const s=M(new T.SphereGeometry(.51,32,16,0,PI*2,0,PI*.40),m,h,0,.04,-.05,-.18);s.scale.set(1.06,1.07,1.05);const r=M(new T.TorusGeometry(.475,.040,10,40),g,h,0,.285,-.03,PI/2-.18);r.scale.set(1.05,1.06,1);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.085,14,10),g,h,e*.49,.22,.04);q.scale.x=.5}for(let i=0;i<5;i++){const a=-.55+i*.36,q=M(new T.SphereGeometry(.105,12,10),std({color:o.a,roughness:.9}),h,0,.50+.10*Co(a)*1.1,.06-.15*i);q.scale.set(.62,1.35,1.1);q.rotation.x=-a*.6}};
/* むねの しるし */
KI.shirushi_22=(c,o)=>{const[k,g]=NK.cv(128,128);g.fillStyle=o.a;g.beginPath();if(o.k==='hoshi'){for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?26:60;g.lineTo(64+Co(a)*r,64+S(a)*r)}}else if(o.k==='heart'){g.moveTo(64,112);g.bezierCurveTo(-20,50,24,-4,64,36);g.bezierCurveTo(104,-4,148,50,64,112)}else{g.moveTo(14,14);g.lineTo(114,14);g.lineTo(114,64);g.quadraticCurveTo(110,104,64,122);g.quadraticCurveTo(18,104,14,64)}g.fill();NK.KH.M(new T.PlaneGeometry(.24,.24),new T.MeshStandardMaterial({map:NK.tex(k),transparent:true,roughness:.9}),c.out,0,.50,.462,-.10)};
/* まほうつかいの とんがりぼうし */
KI.tongari_22=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b,'mame',0,5,4);M(new T.ConeGeometry(.33,.72,28),m,h,0,.72,-.10,-.20);const b=M(new T.CylinderGeometry(.58,.60,.04,36),std({color:o.a,roughness:.95}),h,0,.37,-.05,-.14);M(new T.TorusGeometry(.325,.035,8,30),std({color:o.c||'#f0c95a'}),h,0,.42,-.05,PI/2-.16);const s=M(new T.SphereGeometry(.07,12,10),std({color:'#ffe27a',emissive:'#c88a10',emissiveIntensity:.5}),h,0,1.08,-.17)};
NK.WR[22]={
  hachi:[Fk('#8ab8e0','#fff','muji','#d4dbe6',{bel:'#6a4a34',kin:1}),['shirushi_22',{k:'heart',a:'#fff8ea'}],['kabuto_22',{a:'#6ab0f0'}]],
  boss:[Fk('#c8372f','#e8604a','muji','#ffe08a',{bel:'#f0c95a'}),['kake',{a:'#c8372f',b:'#f0c95a',ji:'金',jc:'#fff6e0'}],['hachimaki',{a:'#fff',b:'#f0c95a',pat:'muji'}]],
  chatora:[Fk('#3f9a8a','#a8e0d0','uroko','#f0c95a',{bel:'#8a3a6a',kin:1}),['vest',{a:'#8a3a6a',b:'#b05a8a',pat:'uroko'}],['bou',{k:'turban',a:'#fff2d8',b:'#8a3a6a',hane:'#3f9a8a'}]],
  kuro:[Fk('#3a3f54','#545a74','muji','#d4dbe6',{bel:'#c8a050',kin:1}),M1('#5a2a4a','#f0c95a',{y:-.5}),['kabuto_22',{a:'#8a4ab0',b:'#7a8294'}]],
  shiro:[Fk('#f0d8e8','#e0a8c8','ume','#fff',{f:.18,suso:'#fff'}),['lei',{c:['#fff','#f0c95a']}],['bou',{k:'oukan'}]],
  mike:[Fk('#7ab06a','#d8f0c0','yabane','#fff',{f:.15,suso:'#fff'}),['kake',{a:'#fff8ea',b:'#7ab06a'}],['kazari',{k:'kan',c:['#fff','#ffb0c0','#f0c95a']}]],
  saba:[Fk('#a83a3a','#c85a5a','uroko','#f0c95a',{bel:'#f0c95a',f:.10}),M1('#7a2030','#fff',{f:.16}),['bou',{k:'oukan'}]],
  gin:[Fk('#4a4a9a','#a8a8e8','mame','#f0c95a',{f:.12,suso:'#f0c95a'}),M1('#3a3a7a','#c8c8f8'),['tongari_22',{a:'#3a3a7a',b:'#f0e08a'}]],
  kemuri:[Fk('#4a9ae0','#a8dcff','nami','#f0c95a',{bel:'#f0c95a',kin:1}),['vest',{a:'#7a4ac0',b:'#9a6ae0',pat:'uroko'}],['bou',{k:'turban',a:'#a8dcff',b:'#7a4ac0',j:'#ff6a8a',hane:'#fff'}]],
  ushi:[Fk('#6a4a34','#8a6448','muji','#e8d0b0'),E('kuma','#6a4a34','#e8c8a0')],
  tare:[Fk('#f0c95a','#fff0c0','ichimatsu','#d4dbe6',{bel:'#6a4a34'}),['shirushi_22',{k:'hoshi',a:'#e0603a'}],['bou',{k:'nitto',a:'#e0603a',b:'#fff'}]],
  hai:[Fk('#8a7a6a','#a89888','kasuri','#fff',{btn:'#f0c95a'}),M1('#5a4a7a','#e8e0f0'),['megane'],['boshi',{a:'#4a3a5a',b:'#e8c860'}]],
  koge:[Fk('#4a5a4a','#6a7a6a','shima','#d4dbe6',{bel:'#c8a050'}),['shirushi_22',{k:'tate',a:'#f0c95a'}],['kabuto_22',{a:'#f0c03a'}]],
  hyou:[Fk('#c87a3a','#e0a060','muji','#d4dbe6',{bel:'#4a3424'}),['shirushi_22',{k:'hoshi',a:'#fff'}],['kabuto_22',{a:'#e0463a'}]],
  kijishiro:[Fk('#4a7a5a','#6a9a78','muji','#d4dbe6',{bel:'#4a3424'}),['shirushi_22',{k:'tate',a:'#fff'}],['kabuto_22',{a:'#5ab06a'}]],
  sabi:[Fk('#7a4a6a','#a87a98','ume','#fff',{f:.14,suso:'#f0c95a'}),['zukin',{a:'#c8a8d0',b:'#fff',pat:'mame'}],['megane']],
  siam:[Fk('#a8c8f0','#fff','nami','#fff',{f:.18,suso:'#fff'}),['lei',{c:['#a8d8ff','#fff']}],['kazari',{k:'ribon',a:'#6a9ae0',b:'#fff'}]],
  chashiro:[Fk('#fff','#ffe0c0','muji','#e07a3a'),['kake',{a:'#e07a3a',b:'#fff'}],['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  cream:[Fk('#f0b0c0','#fff','mame','#fff',{f:.14}),['kazari',{k:'ribon',a:'#e0607a',b:'#fff'}]],
  abi:[Fk('#d86a4a','#f0a080','ichimatsu','#fff'),['bou',{k:'cas',a:'#d86a4a',b:'#a84a30'}]],
  usumike:[Fk('#c8a8e0','#fff','ume','#fff',{f:.15}),['bou',{k:'bonnet',a:'#c8a8e0',b:'#fff'}]],
  ginge:[Fk('#e0a03a','#fff0c0','shima','#fff'),['vest',{a:'#6a4a34',b:'#8a6a4a'}],['bou',{k:'beret',a:'#4a7a5a'}]],
  lilac:[Fk('#9a8ac0','#d8d0f0','yabane','#fff',{f:.13}),['kazari',{k:'kan',c:['#c8b0f0','#fff','#f0c95a']}]],
  kinme:[Fk('#5a8ab0','#a8d0e8','kasuri','#fff'),['eri',{a:'#f0c95a',b:'#fff'}],['bou',{k:'cas',a:'#3a5a7a',b:'#2a4058'}]]
};
}
/* ── 第23話 ── */
/* 第23話の衣装：ロボット・くるみわり・すずの へいたい・ふるい にんぎょう・ざしきわらし・おもちゃたち */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* ロボット：四角い ヘルメットと アンテナ、むねの ボタン */
KI.robo_23=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,metalness:.55,roughness:.35,envMap:NK.env}),y=std({color:o.b,roughness:.4}),r=std({color:'#ff5a4a',emissive:'#c8281a',emissiveIntensity:.5,roughness:.3});const s=M(new T.CylinderGeometry(.44,.52,.30,8),m,h,0,.42,-.05,-.12,PI/8);s.scale.z=.95;M(new T.TorusGeometry(.505,.035,8,36),y,h,0,.28,-.035,PI/2-.12);for(const e of[-1,1]){const q=M(new T.CylinderGeometry(.11,.11,.10,18),y,h,e*.53,.14,.0,0,0,PI/2)}M(new T.CylinderGeometry(.018,.018,.24,8),m,h,0,.68,-.07);M(new T.SphereGeometry(.065,14,10),r,h,0,.82,-.08);
 M(NK.box(.34,.22,.05),y,c.out,0,.50,.455,-.10);for(let i=0;i<3;i++)M(new T.SphereGeometry(.034,10,8),std({color:['#ff5a4a','#5ae08a','#5ab0ff'][i],emissive:['#c8281a','#1a9a4a','#1a6ac8'][i],emissiveIntensity:.4}),c.out,(i-1)*.10,.50,.49)};
/* へいたいの 高い ぼうし */
KI.shako_23=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.55}),g=std({color:'#f0c95a',metalness:.7,roughness:.3,envMap:NK.env});M(new T.CylinderGeometry(.33,.35,.44,28),m,h,0,.56,-.05,-.08);M(new T.TorusGeometry(.35,.028,8,32),g,h,0,.35,-.03,PI/2-.08);M(new T.TorusGeometry(.33,.024,8,32),g,h,0,.77,-.065,PI/2-.08);const t=M(new T.SphereGeometry(.24,20,10,0,PI*2,0,PI*.5),m,h,0,.33,.20,.25);t.scale.set(1.1,.18,.8);M(new T.SphereGeometry(.065,14,10),g,h,0,.56,.285).scale.z=.5;const p=M(new T.SphereGeometry(.075,12,10),std({color:o.b}),h,0,.90,.05);p.scale.y=1.9};
KI.kata_23=(c,o)=>{const{M,std}=NK.KH,g=std({color:'#f0c95a',metalness:.6,roughness:.35,envMap:NK.env});for(const e of[-1,1])M(new T.SphereGeometry(.13,16,10),g,c.out,e*.34,.86,.02).scale.y=.45;for(let i=0;i<3;i++)M(new T.CylinderGeometry(.018,.018,.30,8),g,c.out,0,.66-i*.13,.43+.018*i,0,0,PI/2)};
/* おかっぱ（ざしきわらし） */
KI.okappa_23=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#25202a',roughness:.55});const s=M(new T.SphereGeometry(.515,32,16,0,PI*2,0,PI*.40),m,h,0,.03,-.05,-.22);s.scale.set(1.06,1.05,1.05);for(let i=0;i<7;i++){const a=(i-3)*.20,q=M(new T.SphereGeometry(.085,12,8),m,h,S(a)*.47,.285,Co(a)*.445-.01);q.scale.set(1,.85,.5)}for(const e of[-1,1])for(let i=0;i<3;i++){const q=M(new T.SphereGeometry(.13,12,10),m,h,e*(.50-.01*i),.20-.14*i,-.08-.02*i);q.scale.set(.6,1,1)}for(const e of[-1,1]){const l=M(new T.SphereGeometry(.10,14,10),std({color:'#e0463a'}),h,.30+e*.09,.50,.10,0,0,e*.45);l.scale.set(1.15,.75,.4)}};
/* つぎはぎ */
KI.tsugi_23=(c,o)=>{const{M,std,surf}=NK.KH;for(const[a,y,w,cl]of o.L){const p=surf(a,y,.085),q=M(NK.box(w,w,.02),std({color:cl,roughness:1}),c.out,p.x,p.y,p.z,-.05,a,.15)}};
NK.WR[23]={
  boss:[Fk('#aab4c4','#c4ccd8','muji','#5a9ae0',{bel:'#5a9ae0'}),['robo_23',{a:'#c4ccd8',b:'#5a9ae0'}]],
  chatora:[Fk('#2f4a8a','#4a6ab0','muji','#f0c95a',{btn:'#f0c95a',bel:'#1f2f5a',kin:1}),['eri',{a:'#e0463a',b:'#fff'}],['bou',{k:'cas',a:'#2f4a8a',b:'#1f2f5a'}]],
  mike:[Fk('#ffc0d4','#fff','mame','#fff',{f:.20,suso:'#fff'}),['lei',{c:['#fff','#ff9ab8']}],['kazari',{k:'ribon',a:'#ff7a9a',b:'#fff'}]],
  kuro:[Fk('#c8303a','#e0605a','muji','#f0c95a',{bel:'#fff8ea',kin:1}),['kata_23'],['shako_23',{a:'#25222a',b:'#e0463a'}]],
  hachi:[Fk('#3a5aa8','#5a7ac8','muji','#f0c95a',{bel:'#fff8ea',kin:1}),['kata_23'],['shako_23',{a:'#8a94a8',b:'#fff'}]],
  shiro:[Fk('#b88a98','#d8b0b8','ume','#f4ead8',{f:.17,suso:'#f4ead8'}),['tsugi_23',{L:[[.45,-.45,.20,'#e0c890'],[-.55,-.10,.16,'#8a9a7a']]}],['bou',{k:'bonnet',a:'#b88a98',b:'#f4ead8'}],['kazari',{k:'ribon',a:'#8a5a78',b:'#f4ead8'}]],
  cream:[['kimono',{a:'#c8372f',b:'#ffd8a0',pat:'ume',eri:'#fff6e6',obi:'#f0c95a',obi2:'#fff'}],['okappa_23']],
  saba:[Fk('#8a6a4a','#a8865f','kasuri','#fff',{btn:'#f0c95a'}),['kake',{a:'#4a7a5a',b:'#f0e0c0'}],['megane'],['bou',{k:'beret',a:'#4a7a5a'}]],
  hai:[Fk('#6a5a7a','#8a7a9a','shima','#fff',{btn:'#f0c95a'}),['vest',{a:'#3a3a5a',b:'#5a5a7a',pat:'mame'}],['megane'],['boshi',{a:'#3a3050',b:'#e8c860'}]],
  ushi:[Fk('#c88a4a','#e0a868','muji','#fff'),['eri',{a:'#e0463a',b:'#fff'}],E('kuma','#c88a4a','#fff0d0')],
  abi:[Fk('#fff','#ffd8e4','mame','#ff9ab8'),['eri',{a:'#8ac8f0',b:'#fff'}],E('usagi','#fffaf4','#ff9ab8')],
  tare:[Fk('#e8c890','#fff0d0','muji','#c8703a'),['eri',{a:'#5a9ae0',b:'#fff'}],Z('inu','#e8c890','#a8703a')],
  hyou:[Fk('#f0a83a','#3a2a1a','yabane','#fff'),E('tora','#f0a83a','#fff0d0')],
  kijishiro:[Fk('#5ab06a','#a8e0a0','mame','#f0ffd0'),E('kaeru','#5ab06a','#fff')],
  usumike:[Fk('#f0c83a','#fff0a0','uroko','#fff'),Z('ahiru','#f0c83a','#f0a03a')],
  chashiro:[Fk('#fff','#e0463a','ichimatsu','#5a9ae0',{btn:'#f0c03a'}),['eri',{a:'#f0c03a',b:'#5a9ae0'}],['bou',{k:'nitto',a:'#e0463a',b:'#f0c03a',pat:'mame'}]],
  sabi:[Fk('#c83a5a','#f0c03a','ume','#f0c03a',{f:.15}),['kake',{a:'#fff0d0',b:'#c83a5a'}],['bou',{k:'zukin',a:'#f0c03a',b:'#c83a5a'}]],
  siam:[Fk('#a8c0f0','#fff','nami','#fff',{f:.19,suso:'#fff'}),['bou',{k:'bonnet',a:'#a8c0f0',b:'#fff'}]],
  gin:[Fk('#f0f4fa','#d8e0ec','muji','#f07a3a',{bel:'#f07a3a'}),['robo_23',{a:'#f0f4fa',b:'#f07a3a'}]],
  koge:[Fk('#6a4ab0','#a88ae0','mame','#f0c95a'),['mant',{a:'#3a2a6a',b:'#5a4a8a',fuchi:'#f0c95a',tome:'#f0c95a'}],['kazari',{k:'shiruku',a:'#3a2a6a',b:'#f0c95a'}]],
  kemuri:[Fk('#3a8a8a','#6ab8b0','shima','#fff',{bel:'#6a3a24'}),['vest',{a:'#a8482f',b:'#c86a4a'}],['bou',{k:'mugi',a:'#a8482f'}]],
  kinme:[['kimono',{a:'#4a8ac8',b:'#fff',pat:'nami',eri:'#fff',obi:'#f0c03a',obi2:'#fff'}],['hachimaki',{a:'#e0463a',b:'#fff'}]],
  ginge:[Fk('#e07a3a','#ffc890','muji','#fff0d0'),Z('tori','#fff8ea','#e0463a')],
  lilac:[Fk('#d8b8f0','#fff','ume','#fff',{f:.16,suso:'#fff'}),['hane',{a:'#e8f0ff',t:.75}],['kazari',{k:'kan',c:['#ffb0d0','#fff','#c8a0f0']}]]
};
}
/* ── 第24話 ── */
/* 第24話の衣装：中国の都の人びと・えかき・いしの ねこ・おうさま */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* まるい ぼうし（てっぺんに 玉） */
KI.maru_24=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b||o.a,o.pat||'muji',0,6,4);const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.36),m,h,0,.06,-.05,-.16);s.scale.set(1.05,1.06,1.05);const r=M(new T.TorusGeometry(.455,.048,10,38),std({color:o.b||'#f0c95a',roughness:.7}),h,0,.32,-.04,PI/2-.16);r.scale.set(1.04,1.06,1);M(new T.SphereGeometry(.075,14,10),std({color:o.c||'#e0463a',roughness:.35}),h,0,.63,-.10)};
/* おだんご がみ */
KI.dango_24=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a||'#2a2228',roughness:.6});for(const e of[-1,1]){M(new T.SphereGeometry(.15,16,12),m,h,e*.33,.50,-.08);const r=M(new T.TorusGeometry(.125,.035,8,22),std({color:o.b}),h,e*.305,.425,-.07,PI/2,0,0);r.rotation.y=e*.4;for(let i=0;i<2;i++)M(new T.SphereGeometry(.035,8,6),std({color:o.b}),h,e*(.40+.03*i),.33-.09*i,.10)}};
/* せんすの もよう・ひも ボタン */
KI.himobtn_24=(c,o)=>{const{M,std,surf}=NK.KH,m=std({color:o.a,roughness:.6});for(let i=0;i<3;i++){const p=surf(.10+.05*i,.66-i*.17,.085),q=M(new T.CylinderGeometry(.018,.018,.22,8),m,c.out,p.x,p.y,p.z,0,0,PI/2);q.rotation.y=.1;M(new T.SphereGeometry(.034,10,8),m,c.out,p.x+.10,p.y,p.z-.01)}};
/* みみに はさんだ ふで */
KI.fudemimi_24=c=>{const{M,std}=NK.KH,h=c.hat;M(new T.CylinderGeometry(.022,.022,.46,10),std({color:'#b8864f'}),h,.46,.34,-.02,1.25,0,-.15);M(new T.ConeGeometry(.040,.14,10),std({color:'#2a2a34'}),h,.455,.42,.245,1.45,0,0)};
const Cn=(a,b,pat,eri,o={})=>[Fk(a,b,pat,eri,{f:.10,suso:eri,...o}),['himobtn_24',{a:eri}]];
NK.WR[24]={
  chatora:[...Cn('#3f8ab0','#8ac0d8','muji','#f0c95a',{bel:'#c8483a'}),['kake',{a:'#fff8ea',b:'#3f8ab0'}],['maru_24',{a:'#3f8ab0',b:'#f0c95a',c:'#e0463a'}],['fudemimi_24']],
  gin:[...Cn('#4a3a6a','#8a78b0','uroko','#f0c95a',{f:.14}),['mant',{a:'#3a2a54',b:'#5a4a78',fuchi:'#f0c95a',tome:'#46b8a8'}],['boshi',{a:'#2a2238',b:'#f0c95a'}]],
  shiro:[...Cn('#f0a8b8','#fff','ume','#fff',{f:.17}),['dango_24',{a:'#3a2f34',b:'#e0607a'}]],
  saba:[...Cn('#e8b030','#fff0a8','nami','#c8372f',{f:.14,bel:'#c8372f'}),['lei',{c:['#46b8a8','#fff','#c8372f']}],['bou',{k:'oukan'}]],
  mike:[...Cn('#c8483a','#f0b0a0','ume','#fff0c8',{f:.15}),['dango_24',{a:'#2a2228',b:'#f0c95a'}]],
  hachi:[...Cn('#5a9a5a','#b0d8a0','kasuri','#fff0c8'),['maru_24',{a:'#4a8a4a',b:'#f0c95a',c:'#fff'}]],
  boss:[...Cn('#8a3a2a','#c86a4a','muji','#f0c95a',{bel:'#2a2a34'}),['hachimaki',{a:'#f0c95a',b:'#8a3a2a',pat:'muji'}]],
  kuro:[...Cn('#4a5a7a','#7a8ab0','shima','#c8d0e8'),['maru_24',{a:'#34405c',b:'#c8d0e8',c:'#46b8e8'}]],
  hai:[...Cn('#7a6a54','#a89878','kasuri','#fff'),['megane'],['maru_24',{a:'#5a4a3a',b:'#e8c860',c:'#c8372f'}]],
  sabi:[...Cn('#6a4a7a','#a888b8','ume','#f0c95a',{f:.13}),['megane'],['kazari',{k:'kan',c:['#f0c95a','#e0607a','#fff']}]],
  siam:[...Cn('#8ac8d8','#fff','nami','#fff',{f:.18}),['dango_24',{a:'#3a2f34',b:'#4a9ac8'}]],
  chashiro:[...Cn('#e07a3a','#ffe0b0','mame','#fff'),['maru_24',{a:'#e07a3a',b:'#fff',c:'#f0c95a'}]],
  koge:[...Cn('#3a7a6a','#78b0a0','uroko','#f0c95a'),['maru_24',{a:'#2a5a50',b:'#f0c95a',c:'#e0463a'}]],
  cream:[...Cn('#ffd0a8','#fff','mame','#e0607a',{f:.13}),['dango_24',{a:'#5a4038',b:'#ff8aa0'}]],
  abi:[...Cn('#d86a4a','#ffc0a0','ichimatsu','#fff'),['maru_24',{a:'#b84a30',b:'#fff',c:'#f0c95a'}]],
  usumike:[...Cn('#b8a0e0','#fff','ume','#fff',{f:.15}),['dango_24',{a:'#4a3a54',b:'#8a6ac8'}]],
  hyou:[...Cn('#e0a03a','#5a3a1a','yabane','#c8372f'),['hachimaki',{a:'#c8372f',b:'#fff'}]],
  ginge:[...Cn('#4a8ac8','#c0e0f8','nami','#fff'),['maru_24',{a:'#3a70a8',b:'#fff',c:'#e0463a'}]],
  lilac:[...Cn('#d898b8','#fff','ume','#fff',{f:.14}),['dango_24',{a:'#4a3a44',b:'#c86a98'}]],
  kemuri:[...Cn('#5a6a5a','#8a9a84','shima','#e8e0c0'),['maru_24',{a:'#46564a',b:'#e8e0c0',c:'#f0c95a'}]],
  kijishiro:[...Cn('#a87a3a','#e0c080','kasuri','#fff'),['bou',{k:'mugi',a:'#c8483a'}]],
  kinme:[...Cn('#c84a5a','#ffc0c8','mame','#f0c95a'),['maru_24',{a:'#a83a4a',b:'#f0c95a',c:'#fff'}]],
  ushi:[...Cn('#5a4a7a','#a098c8','muji','#f0c95a'),['bou',{k:'mugi',a:'#5a4a7a'}]],
  tare:[...Cn('#7ab05a','#e0f0c0','mame','#fff'),['maru_24',{a:'#5a9040',b:'#fff',c:'#e0463a'}]]
};
}
/* ── 第26話 ── */
/* 第26話の衣装：旅の ねこ・ホテルの 人・やまの おばあさん・おばけたち */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],Ct=(a,b,pat,e,k)=>[Fk(a,b,pat,'#fff8ea',{btn:k||'#f0c95a',f:.07}),['eri',{a:e,b:'#fff'}]];
/* おばけの しろい ぬの：顔を 出して、すそは ひらひら */
KI.obake_26=(c,o)=>{const{M,std,wrap}=NK.KH,m=std({color:o.a||'#f6f4ff',roughness:.85,side:2,emissive:o.a||'#f6f4ff',emissiveIntensity:.18});M(wrap(-PI,PI,-.80,.92,.10,48,16,.16),m,c.out);for(let i=0;i<14;i++){const a=i/14*PI*2;const q=M(new T.SphereGeometry(.115,12,10),m,c.out,S(a)*.60,.10+.03*(i%2),Co(a)*.60);q.scale.y=1.25}const s=M(new T.SphereGeometry(.53,34,18,0,PI*2,0,PI*.50),m,c.hat,0,.02,-.07,-.42);s.scale.set(1.12,1.12,1.10);M(new T.SphereGeometry(.13,14,12),m,c.hat,0,.60,-.22).scale.y=1.5;for(const e of[-1,1]){const q=M(new T.ConeGeometry(.13,.26,4),m,c.hat,e*.30,.54,-.06,.1,0,-e*.28);q.scale.z=.6}if(o.r){for(const e of[-1,1]){const l=M(new T.SphereGeometry(.10,14,10),std({color:o.r}),c.out,e*.11,.95,.36,0,0,e*.4);l.scale.set(1.15,.75,.5)}M(new T.SphereGeometry(.045,10,8),std({color:'#fff'}),c.out,0,.95,.41)}};
/* ボーイさんの ぼうし */
KI.boi_26=(c,o)=>{const{M,std}=NK.KH,h=c.hat;M(new T.CylinderGeometry(.25,.27,.22,26),std({color:o.a,roughness:.8}),h,.06,.52,-.05,-.08,0,-.14);M(new T.TorusGeometry(.262,.025,8,28),std({color:o.b}),h,.045,.44,-.045,PI/2-.08,.14,0);M(new T.SphereGeometry(.035,10,8),std({color:o.b}),h,.08,.65,-.06)};
/* りょこうかばん（ななめがけ） */
KI.kaban_26=(c,o)=>{const{M,std,surf,tube}=NK.KH,m=std({color:o.a,roughness:.75});const L=[];for(let i=0;i<=8;i++)L.push(surf(-.75+.19*i,.90-i*.16,.115));tube(L,.026,m,c.out);const p=surf(.80,-.38,.13);M(NK.box(.27,.22,.12),m,c.out,p.x,p.y,p.z,0,.8);M(NK.box(.28,.09,.13),std({color:o.b}),c.out,p.x,p.y+.07,p.z,0,.8)};
NK.WR[26]={
  hachi:[...Ct('#6a9ac0','#a8cce0','ichimatsu','#f0c95a'),['kaban_26',{a:'#8a5a34',b:'#a8733e'}],['bou',{k:'cas',a:'#6a9ac0',b:'#4a7aa0'}]],
  mike:[...Ct('#c8605a','#f0b0a8','kasuri','#fff0d0'),['kaban_26',{a:'#a8733e',b:'#c8935c'}],['bou',{k:'beret',a:'#c8605a'}]],
  kuro:[Fk('#5a5a7a','#7a7a9a','shima','#d8d8f0',{btn:'#c8c8e0'}),['mant',{a:'#4a4a6a',b:'#62628a',fuchi:'#a8a8d0',tome:'#f0c95a',y:-.5}],['bou',{k:'topp',a:'#3a3a54',b:'#8a8ac0'}]],
  boss:[...Ct('#a8683a','#d09a60','shima','#4a8a6a'),['kaban_26',{a:'#5a4a34',b:'#7a6448'}],['bou',{k:'cas',a:'#a8683a',b:'#8a5028'}]],
  chatora:[...Ct('#5a9a6a','#a0cca8','mame','#f0a03a'),['bou',{k:'nitto',a:'#5a9a6a',b:'#fff'}]],
  shiro:[...Ct('#b08ac8','#e0c8f0','ume','#fff'),['bou',{k:'bonnet',a:'#b08ac8',b:'#fff'}]],
  sabi:[Fk('#7a5a4a','#9a7a64','kasuri','#e8d8c0',{f:.13}),['zukin',{a:'#8a6a9a',b:'#c8b0d8',pat:'ichimatsu'}],['megane'],['bou',{k:'zukin',a:'#6a4a5a',b:'#c8b0a0'}]],
  cream:[['obake_26',{r:'#ff9ab8'}]],
  gin:[Fk('#34405a','#4a5878','shima','#fff',{btn:'#f0c95a'}),['vest',{a:'#8a2f3a',b:'#a84a54'}],['kazari',{k:'shiruku',a:'#2a3048',b:'#8a2f3a'}]],
  hai:[Fk('#6a6070','#8a8090','kasuri','#fff',{btn:'#f0c95a'}),['mant',{a:'#4a4054',b:'#685c74',fuchi:'#d8c8a8',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#6a6070',b:'#4a4054'}]],
  koge:[Fk('#a83a44','#c85a60','muji','#f0c95a',{btn:'#f0c95a'}),['boi_26',{a:'#a83a44',b:'#f0c95a'}]],
  hyou:[Fk('#a83a44','#c85a60','muji','#f0c95a',{btn:'#f0c95a'}),['boi_26',{a:'#a83a44',b:'#f0c95a'}]],
  siam:[Fk('#3a4058','#545c7a','muji','#fff',{f:.14}),['kake',{a:'#fff',b:'#3a4058'}],['bou',{k:'bonnet',a:'#fff',b:'#fff'}]],
  chashiro:[Fk('#fff','#f0e8e0','shima','#e07a3a',{btn:'#e07a3a'}),['eri',{a:'#e07a3a',b:'#fff'}],['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  saba:[...Ct('#7a8a9a','#a8b4c0','shima','#c8503a'),['bou',{k:'cas',a:'#7a8a9a',b:'#5a6a7a'}]],
  abi:[['obake_26',{a:'#ffe8d8',r:'#f0a03a'}]],
  usumike:[['obake_26',{a:'#e8f4ff',r:'#6ab0e0'}]],
  lilac:[['obake_26',{a:'#f0e4ff',r:'#a87ad0'}]],
  ginge:[...Ct('#d8883a','#f4c080','ichimatsu','#5a8ab0'),['bou',{k:'beret',a:'#5a8ab0'}]],
  kemuri:[...Ct('#4a6a6a','#78a0a0','kasuri','#f0d8a0'),['bou',{k:'nitto',a:'#4a6a6a',b:'#f0d8a0'}]],
  kinme:[...Ct('#e8a8b8','#fff','mame','#8ac0d8'),['kazari',{k:'ribon',a:'#e0607a',b:'#fff'}]],
  kijishiro:[...Ct('#8a9a5a','#c0cc90','shima','#fff'),['bou',{k:'mugi',a:'#8a9a5a'}]],
  ushi:[Fk('#3a4058','#545c7a','muji','#fff',{btn:'#f0c95a'}),['kake',{a:'#fff',b:'#3a4058'}],['bou',{k:'nitto',a:'#fff',b:'#fff'}]],
  tare:[...Ct('#8ac0a0','#d0ecd8','mame','#f08a6a'),['bou',{k:'nitto',a:'#f08a6a',b:'#fff'}]]
};
}
/* ── 第27話 ── */
/* 第27話の衣装：ふなのり・せんすいぼう・うみの しろの ねこたち・しんかいの ものしり */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* せんすいぼう：ゴーグルを おでこに、まん中に 小さな ランプ */
KI.sensui_27=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.6}),n=std({color:o.b||'#f0c04a',metalness:.6,roughness:.3,envMap:NK.env}),s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.38),m,h,0,.05,-.05,-.20);s.scale.set(1.05,1.06,1.04);for(const e of[-1,1]){const r=M(new T.TorusGeometry(.115,.032,10,26),n,h,e*.135,.385,.405,-.55,e*.25,0);const g=M(new T.CircleGeometry(.105,22),std({color:'#a8e8f8',roughness:.05,metalness:.1,envMap:NK.env,emissive:'#3a90b0',emissiveIntensity:.3}),h,e*.135,.385,.408,-.55,e*.25,0)}M(new T.SphereGeometry(.065,14,10),std({color:'#fff4c0',emissive:'#ffd060',emissiveIntensity:.9}),h,0,.585,.19);M(new T.TorusGeometry(.07,.022,8,20),n,h,0,.57,.175,-.9)};
/* ふねの えり */
KI.sera_27=(c,o)=>{const{wrap,M,std,surf}=NK.KH,m=std({color:o.a,roughness:.95,side:2});M(wrap(.45,PI*2-.45,.30,.92,.115,40,8,.05),m,c.out);M(wrap(.45,PI*2-.45,.33,.40,.155,40,2),std({color:o.b||'#fff',side:2}),c.out);const p=surf(0,.60,.13);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.09,12,10),std({color:o.c||'#e0604a'}),c.out,p.x+e*.09,p.y,p.z,0,0,e*.4);q.scale.set(1.2,.7,.45)}M(new T.SphereGeometry(.045,10,8),std({color:o.c||'#e0604a'}),c.out,p.x,p.y,p.z+.03)};
/* ちょうちんあんこう */
KI.ankou_27=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.9}),V=(x,y,z)=>new T.Vector3(x,y,z);const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.40),m,h,0,.03,-.05,-.18);s.scale.set(1.06,1.08,1.05);tube([V(0,.56,.0),V(0,.86,.10),V(0,.92,.34),V(0,.78,.50)],.026,m,h,20);M(new T.SphereGeometry(.085,16,12),std({color:'#fff6c8',emissive:'#ffe070',emissiveIntensity:1}),h,0,.73,.52);const g=NK.glow('#ffe890',.9,.5);g.position.set(0,.73,.55);h.add(g);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.13,12,10),std({color:o.b}),h,e*.50,.22,-.05,0,0,e*.5);q.scale.set(1.3,.7,.3)}};
/* 貝の かんむり・しんじゅ */
KI.kaikan_27=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<5;i++){const a=(i-2)*.30,q=M(new T.SphereGeometry(.10,14,10),std({color:i%2?'#fff0f4':o.a,roughness:.45}),h,S(a)*.17,.46+Co(a)*.16,.34-.03*Math.abs(i-2),-.15,0,-a);q.scale.set(.55,1.9,.4)}for(let i=0;i<9;i++){const a=(i-4)*.32;M(new T.SphereGeometry(.038,10,8),std({color:'#fffaf4',roughness:.12,metalness:.1,envMap:NK.env}),h,S(a)*.455,.33,Co(a)*.42-.01)}};
/* きぼうの ひかり：あたまの わっか の かわりに、ちいさな ほし */
KI.kirari_27=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<5;i++){const a=(i-2)*.42,s=new T.Shape();for(let k=0;k<10;k++){const b=k*PI/5+PI/2,r=k%2?.045:.10;k?s.lineTo(Co(b)*r,S(b)*r):s.moveTo(Co(b)*r,S(b)*r)}M(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),std({color:'#ffe070',emissive:'#ffb830',emissiveIntensity:.6}),h,S(a)*.44,.42+.06*Co(a*2),Co(a)*.34,-.2,a*.6,0)}};
const su=(a,b,x='#fff8ea',p='shima')=>[Fk(a,b,p,x,{btn:'#f0c04a',f:.07}),['sera_27',{a:'#2f5a8a',b:'#fff',c:'#e0604a'}]],se=a=>['sensui_27',{a}];
NK.WR[27]={
  hachi:[...su('#fff','#7ab8e0'),se('#3a8ac0')],
  mike:[...su('#fff','#f0a0a8'),se('#e0707a')],
  chatora:[...su('#fff','#f0c070'),se('#e0904a')],
  shiro:[...su('#fff','#c0b0e8'),se('#8a7ac8')],
  boss:[...su('#fff','#90c8a8'),['bou',{k:'mugi',a:'#4a8a6a'}]],
  kuro:[Fk('#2a3a5c','#3e5480','muji','#f0c95a',{btn:'#f0c95a',bel:'#1c2840',kin:1}),['bou',{k:'cas',a:'#fffaf0',b:'#22304c'}]],
  usumike:[Fk('#7ad0d8','#c8f4f4','nami','#fff',{suso:'#f4b4c8',f:.16}),['mant',{a:'#f4b4c8',b:'#ffe0e8',fuchi:'#fff',tome:'#fffaf4',y:-.5}],['kaikan_27',{a:'#f4a0b8'}]],
  kemuri:[Fk('#3a4a6a','#54688c','nami','#8ab0c8',{f:.10}),['ankou_27',{a:'#3e4c70',b:'#6a80a8'}],['megane']],
  kinme:[Fk('#fff6c8','#ffe890','muji','#fff',{suso:'#ffd060',f:.14}),['kirari_27',{}],['hane',{a:'#fffbe8',t:.9}]],
  hai:[Fk('#3a6a8a','#5a8aaa','nami','#fff',{btn:'#f0c95a'}),['mant',{a:'#2a4a6a',b:'#3e6488',fuchi:'#c8e8f0',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#3a6a8a',b:'#22405a'}]],
  sabi:[Fk('#4a8a80','#74b0a4','nami','#fff',{f:.1}),['lei',{c:['#f08aa0','#fff0f4','#f0c04a']}]],
  cream:[Fk('#f8c0a8','#ffe4d8','mame','#fff',{f:.14}),['kazari',{k:'ribon',a:'#f08a6a',b:'#fff'}]],
  gin:[Fk('#5a6ab0','#8090d0','nami','#fff',{f:.08}),['bou',{k:'oukan'}],['mant',{a:'#3a4a90',b:'#5868b0',fuchi:'#e8f4fa',tome:'#f0c95a',y:-.6}]],
  koge:[Fk('#a86a4a','#d09a70','shima','#fff',{btn:'#f0c04a'}),['bou',{k:'beret',a:'#a86a4a'}]],
  hyou:[Fk('#e0a040','#f4cc80','mame','#fff'),['lei',{c:['#4ab0c0','#fff','#f0c04a']}]],
  siam:[Fk('#90b8d8','#d0e8f4','nami','#fff',{f:.12}),['kaikan_27',{a:'#8ac8e8'}]],
  chashiro:[...su('#fff','#f0b080'),['bou',{k:'nitto',a:'#e08a4a',b:'#fff'}]],
  saba:[...su('#fff','#90a8c0'),se('#5a7a98')],
  abi:[Fk('#d87a4a','#f0b08a','shima','#fff',{btn:'#fff'}),['bou',{k:'beret',a:'#4a90a8'}]],
  lilac:[Fk('#b090d0','#e0d0f0','mame','#fff',{f:.14}),['kazari',{k:'kan',c:['#c8a0e8','#fff','#8ad0e0']}]],
  ginge:[Fk('#70b8c8','#b8e4ec','nami','#fff'),['lei',{c:['#fff','#8ad0e0','#f4b4c8']}]],
  kijishiro:[...su('#fff','#a8c080'),['bou',{k:'mugi',a:'#7a9a4a'}]],
  ushi:[Fk('#3a4a5a','#5a6c7e','shima','#fff',{btn:'#f0c04a'}),['bou',{k:'cas',a:'#3a4a5a',b:'#22303c'}]],
  tare:[Fk('#f0a0a0','#ffe0dc','mame','#fff',{f:.1}),['bou',{k:'nitto',a:'#f0a0a0',b:'#fff'}]]
};
}
/* ── 第29話 ── */
/* 第29話の衣装：ききゅうの のりくみいん・せかいの まちの ねこたち */
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* ひこうぼう：耳の よこに たれ、おでこに ゴーグル */
KI.hikou_29=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85}),n=std({color:'#f0c95a',metalness:.65,roughness:.3,envMap:NK.env});const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.40),m,h,0,.04,-.05,-.22);s.scale.set(1.05,1.05,1.05);M(new T.TorusGeometry(.475,.04,8,40),std({color:o.b||'#fff4e0',roughness:1}),h,0,.20,-.0,PI/2-.30).scale.set(1.04,1.04,1);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.15,14,10),m,h,e*.49,-.02,-.04);q.scale.set(.35,1.35,.9);M(new T.TorusGeometry(.105,.028,10,26),n,h,e*.125,.40,.385,-.6,e*.25,0);M(new T.CircleGeometry(.097,22),std({color:'#b8e4f8',roughness:.05,metalness:.1,envMap:NK.env,emissive:'#4a90b8',emissiveIntensity:.25}),h,e*.125,.40,.388,-.6,e*.25,0)}};
/* かぜに なびく マフラー */
KI.mafu_29=(c,o)=>{const{M,std,tube}=NK.KH,m=std({color:o.a,roughness:1});M(new T.TorusGeometry(.285,.075,10,30),m,c.out,0,.965,.03,PI/2+.12);const V=(x,y,z)=>new T.Vector3(x,y,z);for(const e of[0,1]){const q=M(new T.SphereGeometry(.10,12,10),e?std({color:o.b||'#fff'}):m,c.out,.30+.20*e,.90-.03*e,-.26-.10*e,0,.4,-.2);q.scale.set(1.5,.5,.28)}};
const ri=(a,b,e)=>[Fk(a,b,'muji','#fff4e0',{btn:'#f0c95a',bel:'#5a3a24',kin:1}),['mafu_29',{a:e,b:'#fff'}]];
NK.WR[29]={
  boss:[...ri('#8a5a38','#a8754c','#e0503a'),['hikou_29',{a:'#7a4c2c'}]],
  hachi:[...ri('#4a7ab0','#6a98cc','#ffd04a'),['hikou_29',{a:'#3a6698'}]],
  mike:[...ri('#d8607a','#f08a9c','#4ab0d8'),['hikou_29',{a:'#b84a64'}]],
  chatora:[...ri('#5a9a5a','#7ab878','#f0a03a'),['hikou_29',{a:'#467e48'}]],
  kuro:[...ri('#4a4a64','#62627e','#e0503a'),['hikou_29',{a:'#38384e'}]],
  shiro:[...ri('#a88ad0','#c4a8e4','#fff'),['hikou_29',{a:'#8a6ab4'}]],
  saba:[Fk('#3a6ab0','#6a94cc','shima','#fff',{f:.10}),['epuron29_29',{a:'#fff',b:'#f0c95a'}],['bou',{k:'bonnet',a:'#fff',b:'#fff'}]],
  siam:[Fk('#fffaf0','#f0e0c0','muji','#f0c95a',{suso:'#4ab0c8',f:.14}),['bou',{k:'turban',a:'#fff4dc',b:'#4ab0c8',j:'#f0604a'}]],
  ginge:[Fk('#b85a4a','#d88a70','kasuri','#fff4e0',{f:.08}),['mant',{a:'#7a4a3a',b:'#96624c',fuchi:'#fff4e8',tome:'#f0c95a',y:-.5}],['bou',{k:'nitto',a:'#b85a4a',b:'#fff'}]],
  hyou:[Fk('#3a4a6a','#54688e','shima','#fff',{btn:'#f0c95a'}),['vest',{a:'#8a6a3a',b:'#a88450'}],['megane'],['bou',{k:'topp',a:'#2a3448',b:'#f0c95a'}]],
  abi:[Fk('#fffaf0','#e8e0d0','muji','#4a7ac0',{suso:'#4a7ac0',f:.14}),['kazari',{k:'kan',c:['#6aa84a','#8ac060']}]],
  hai:[Fk('#4a6a8a','#6a8cae','kasuri','#fff',{btn:'#f0c95a'}),['mant',{a:'#8a4a3a',b:'#a8624e',fuchi:'#f4e4c0',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#4a6a8a',b:'#33506c'}]],
  sabi:[Fk('#c8503a','#e88a60','kasuri','#f0c95a',{f:.12}),['lei',{c:['#f0c95a','#4ab0a0','#e0604a']}],['bou',{k:'fez',a:'#a83a3a'}]],
  cream:[Fk('#f8b8a8','#ffe4dc','ume','#fff',{f:.12}),['bou',{k:'beret',a:'#e0604a'}]],
  gin:[Fk('#a83a44','#c85a60','muji','#f0c95a',{btn:'#f0c95a',bel:'#fff',kin:1}),['bou',{k:'topp',a:'#1e1e28',b:'#c8a040'}]],
  koge:[Fk('#4a9a7a','#7ac0a0','shima','#fff',{btn:'#fff'}),['bou',{k:'mugi',a:'#4a9a7a'}]],
  chashiro:[Fk('#f0a04a','#fff0d8','ichimatsu','#fff',{btn:'#fff'}),['bou',{k:'mugi',a:'#e0603a'}]],
  usumike:[Fk('#f4a8c0','#fff0f4','ume','#fff',{f:.12}),['kazari',{k:'ribon',a:'#f07aa0',b:'#fff'}]],
  lilac:[Fk('#8a70c0','#c8b4ec','mame','#fff',{f:.12}),['bou',{k:'veil',a:'#d8c4f4',b:'#f0604a'}]],
  kemuri:[Fk('#3a5a5a','#5a8280','kasuri','#f0d890'),['bou',{k:'nitto',a:'#3a5a5a',b:'#f0d890'}]],
  kijishiro:[['mino',{a:'#5a9a4a',b:'#8ac060'}],['lei',{c:['#f0607a','#fff','#ffd04a']}]],
  kinme:[Fk('#fff','#f0f4ff','yuki','#8ac0e0',{f:.12}),['bou',{k:'fuwa',a:'#a8d0ec',b:'#fff'}]],
  ushi:[Fk('#fff','#f4f0e8','muji','#3a3a44',{btn:'#3a3a44'}),['bou',{k:'beret',a:'#3a3a44'}]],
  tare:[Fk('#6ab0d0','#d0ecf8','mame','#fff',{f:.08}),['bou',{k:'nitto',a:'#f0a03a',b:'#fff'}]]
};
for(const k in NK.WR[29])for(const w of NK.WR[29][k])if(w[1]&&w[1].pat==='yuki')w[1].pat='mame';
KI.epuron29_29=(c,o)=>{const{wrap,M,std}=NK.KH;M(wrap(-.85,.85,-.80,.30,.115,24,10,.05),std({color:o.a,roughness:.95,side:2}),c.out);M(wrap(-.85,.85,-.80,-.72,.165,24,2),std({color:o.b,side:2}),c.out);M(wrap(-PI,PI,.20,.27,.108,40,1),std({color:o.b,side:2}),c.out)};
}
