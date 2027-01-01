/* 第23話の衣装：ロボット・くるみわり・すずの へいたい・ふるい にんぎょう・ざしきわらし・おもちゃたち */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* ロボット：四角い ヘルメットと アンテナ、むねの ボタン */
KI.robo=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,metalness:.55,roughness:.35,envMap:NK.env}),y=std({color:o.b,roughness:.4}),r=std({color:'#ff5a4a',emissive:'#c8281a',emissiveIntensity:.5,roughness:.3});const s=M(new T.CylinderGeometry(.44,.52,.30,8),m,h,0,.42,-.05,-.12,PI/8);s.scale.z=.95;M(new T.TorusGeometry(.505,.035,8,36),y,h,0,.28,-.035,PI/2-.12);for(const e of[-1,1]){const q=M(new T.CylinderGeometry(.11,.11,.10,18),y,h,e*.53,.14,.0,0,0,PI/2)}M(new T.CylinderGeometry(.018,.018,.24,8),m,h,0,.68,-.07);M(new T.SphereGeometry(.065,14,10),r,h,0,.82,-.08);
 M(NK.box(.34,.22,.05),y,c.out,0,.50,.455,-.10);for(let i=0;i<3;i++)M(new T.SphereGeometry(.034,10,8),std({color:['#ff5a4a','#5ae08a','#5ab0ff'][i],emissive:['#c8281a','#1a9a4a','#1a6ac8'][i],emissiveIntensity:.4}),c.out,(i-1)*.10,.50,.49)};
/* へいたいの 高い ぼうし */
KI.shako=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.55}),g=std({color:'#f0c95a',metalness:.7,roughness:.3,envMap:NK.env});M(new T.CylinderGeometry(.33,.35,.44,28),m,h,0,.56,-.05,-.08);M(new T.TorusGeometry(.35,.028,8,32),g,h,0,.35,-.03,PI/2-.08);M(new T.TorusGeometry(.33,.024,8,32),g,h,0,.77,-.065,PI/2-.08);const t=M(new T.SphereGeometry(.24,20,10,0,PI*2,0,PI*.5),m,h,0,.33,.20,.25);t.scale.set(1.1,.18,.8);M(new T.SphereGeometry(.065,14,10),g,h,0,.56,.285).scale.z=.5;const p=M(new T.SphereGeometry(.075,12,10),std({color:o.b}),h,0,.90,.05);p.scale.y=1.9};
KI.kata=(c,o)=>{const{M,std}=NK.KH,g=std({color:'#f0c95a',metalness:.6,roughness:.35,envMap:NK.env});for(const e of[-1,1])M(new T.SphereGeometry(.13,16,10),g,c.out,e*.34,.86,.02).scale.y=.45;for(let i=0;i<3;i++)M(new T.CylinderGeometry(.018,.018,.30,8),g,c.out,0,.66-i*.13,.43+.018*i,0,0,PI/2)};
/* おかっぱ（ざしきわらし） */
KI.okappa=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#25202a',roughness:.55});const s=M(new T.SphereGeometry(.515,32,16,0,PI*2,0,PI*.40),m,h,0,.03,-.05,-.22);s.scale.set(1.06,1.05,1.05);for(let i=0;i<7;i++){const a=(i-3)*.20,q=M(new T.SphereGeometry(.085,12,8),m,h,S(a)*.47,.285,Co(a)*.445-.01);q.scale.set(1,.85,.5)}for(const e of[-1,1])for(let i=0;i<3;i++){const q=M(new T.SphereGeometry(.13,12,10),m,h,e*(.50-.01*i),.20-.14*i,-.08-.02*i);q.scale.set(.6,1,1)}for(const e of[-1,1]){const l=M(new T.SphereGeometry(.10,14,10),std({color:'#e0463a'}),h,.30+e*.09,.50,.10,0,0,e*.45);l.scale.set(1.15,.75,.4)}};
/* つぎはぎ */
KI.tsugi=(c,o)=>{const{M,std,surf}=NK.KH;for(const[a,y,w,cl]of o.L){const p=surf(a,y,.085),q=M(NK.box(w,w,.02),std({color:cl,roughness:1}),c.out,p.x,p.y,p.z,-.05,a,.15)}};
NK.WEAR={
  boss:[Fk('#aab4c4','#c4ccd8','muji','#5a9ae0',{bel:'#5a9ae0'}),['robo',{a:'#c4ccd8',b:'#5a9ae0'}]],
  chatora:[Fk('#2f4a8a','#4a6ab0','muji','#f0c95a',{btn:'#f0c95a',bel:'#1f2f5a',kin:1}),['eri',{a:'#e0463a',b:'#fff'}],['bou',{k:'cas',a:'#2f4a8a',b:'#1f2f5a'}]],
  mike:[Fk('#ffc0d4','#fff','mame','#fff',{f:.20,suso:'#fff'}),['lei',{c:['#fff','#ff9ab8']}],['kazari',{k:'ribon',a:'#ff7a9a',b:'#fff'}]],
  kuro:[Fk('#c8303a','#e0605a','muji','#f0c95a',{bel:'#fff8ea',kin:1}),['kata'],['shako',{a:'#25222a',b:'#e0463a'}]],
  hachi:[Fk('#3a5aa8','#5a7ac8','muji','#f0c95a',{bel:'#fff8ea',kin:1}),['kata'],['shako',{a:'#8a94a8',b:'#fff'}]],
  shiro:[Fk('#b88a98','#d8b0b8','ume','#f4ead8',{f:.17,suso:'#f4ead8'}),['tsugi',{L:[[.45,-.45,.20,'#e0c890'],[-.55,-.10,.16,'#8a9a7a']]}],['bou',{k:'bonnet',a:'#b88a98',b:'#f4ead8'}],['kazari',{k:'ribon',a:'#8a5a78',b:'#f4ead8'}]],
  cream:[['kimono',{a:'#c8372f',b:'#ffd8a0',pat:'ume',eri:'#fff6e6',obi:'#f0c95a',obi2:'#fff'}],['okappa']],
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
  gin:[Fk('#f0f4fa','#d8e0ec','muji','#f07a3a',{bel:'#f07a3a'}),['robo',{a:'#f0f4fa',b:'#f07a3a'}]],
  koge:[Fk('#6a4ab0','#a88ae0','mame','#f0c95a'),['mant',{a:'#3a2a6a',b:'#5a4a8a',fuchi:'#f0c95a',tome:'#f0c95a'}],['kazari',{k:'shiruku',a:'#3a2a6a',b:'#f0c95a'}]],
  kemuri:[Fk('#3a8a8a','#6ab8b0','shima','#fff',{bel:'#6a3a24'}),['vest',{a:'#a8482f',b:'#c86a4a'}],['bou',{k:'mugi',a:'#a8482f'}]],
  kinme:[['kimono',{a:'#4a8ac8',b:'#fff',pat:'nami',eri:'#fff',obi:'#f0c03a',obi2:'#fff'}],['hachimaki',{a:'#e0463a',b:'#fff'}]],
  ginge:[Fk('#e07a3a','#ffc890','muji','#fff0d0'),Z('tori','#fff8ea','#e0463a')],
  lilac:[Fk('#d8b8f0','#fff','ume','#fff',{f:.16,suso:'#fff'}),['hane',{a:'#e8f0ff',t:.75}],['kazari',{k:'kan',c:['#ffb0d0','#fff','#c8a0f0']}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72);
 /* ロボットの せなかの ぜんまい */const c=NK.cats.boss,g=c.zen=new T.Group(),m=NK.mt('#f0c95a',{metalness:.75,roughness:.28,envMap:NK.env}),me=NK.me;me(new T.CylinderGeometry(.045,.045,.26,12),m,g,0,0,-.10,PI/2);for(const e of[-1,1])me(new T.TorusGeometry(.115,.040,8,20),m,g,e*.14,0,-.25);g.position.set(0,.60,-.50);c.sqG.add(g)};
}
