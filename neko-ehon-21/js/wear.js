/* 第21話の衣装：たんけんたい・ジャングルの動物・クモのアナンシ・ききみみずきん */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],HA=(a)=>['bou',{k:'mugi',a}];
/* ぞう・わに・クモ */
KI.mori=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.95}),p=std({color:o.b,roughness:.95}),dk=std({color:'#1b1614',roughness:.25}),V=(x,y,z)=>new T.Vector3(x,y,z),ball=(r,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const q=M(new T.SphereGeometry(r,18,12),m,h,x,y,z,rx,ry,rz);q.scale.set(sx,sy,sz);return q};const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.39),w,h,0,.03,-.045,-.16);s.scale.set(1.05,1.05,1.03);
 if(o.k==='zou'){for(const e of[-1,1]){ball(.27,w,e*.60,.30,-.08,1,1.15,.22,0,e*-.35,0);ball(.19,p,e*.615,.29,-.035,1,1.15,.18,0,e*-.35,0)}tube([V(0,.46,.40),V(0,.44,.58),V(0,.50,.72),V(0,.66,.76)],.062,w,h,20);ball(.068,w,0,.67,.76);for(const e of[-1,1])M(new T.ConeGeometry(.032,.15,8),std({color:'#fffdf0',roughness:.4}),h,e*.15,.36,.50,2.0)}
 if(o.k==='wani'){ball(.19,w,0,.40,.50,1.05,.42,1.5);for(const e of[-1,1]){ball(.085,w,e*.16,.54,.22);ball(.05,std({color:'#fff6c0',roughness:.3}),e*.165,.56,.285);ball(.024,dk,e*.168,.565,.33);ball(.018,dk,e*.05,.475,.755)}for(let i=0;i<4;i++){const q=M(new T.ConeGeometry(.06,.15,4),p,h,0,.57-.02*i*i*.6,.06-.14*i,-.25*i);q.scale.x=.5}for(let i=0;i<5;i++)M(new T.ConeGeometry(.018,.05,5),std({color:'#fff'}),h,(i-2)*.07,.335,.72-.02*Math.abs(i-2),PI)}
 if(o.k==='kumo'){for(const e of[-1,1]){for(let i=0;i<3;i++){const z=.16-.18*i;tube([V(e*.34,.42,z),V(e*.60,.66-.05*i,z+.02),V(e*.78,.30,z+.04)],.026,w,h,16);ball(.038,p,e*.78,.29,z+.04)}ball(.062,std({color:'#fffdf4',roughness:.3}),e*.12,.47,.36);ball(.032,dk,e*.125,.475,.41);ball(.040,std({color:'#fffdf4',roughness:.3}),e*.25,.50,.27);ball(.020,dk,e*.256,.505,.305)}}};
/* ききみみずきん（かぶる・ぬぐ が できる） */
KI.kiki=c=>{const{M,std,kire}=NK.KH,g=c.kikiG=new T.Group(),m=kire('#d8483a','#ffe08a','mame',0,6,5);const s=M(new T.SphereGeometry(.52,30,14,0,PI*2,0,PI*.43),m,g,0,.03,-.05,-.24);s.scale.set(1.06,1.05,1.05);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.12,14,10),m,g,e*.30,.54,-.04,0,0,-e*.3);q.scale.set(.8,1.5,.45);const r=M(new T.SphereGeometry(.07,12,8),std({color:'#ffe9c0'}),g,e*.30,.54,.015,0,0,-e*.3);r.scale.set(.8,1.6,.4)}g.visible=false;c.head.add(g);c.kikiS=v=>{g.visible=v>.02;g.scale.setScalar(Math.max(.01,v))}};
NK.WEAR={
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
  koge:[Fk('#3a2f4a','#5a4a70','uroko','#f0c95a'),['lei',{c:['#f0c95a','#e0603a','#4ab0a0']}],['mori',{k:'kumo',a:'#3a2f4a',b:'#f0c95a'}]],
  gin:[Fk('#9aa8b8','#b4c0cc','muji','#c8d0d8'),['mori',{k:'zou',a:'#9aa8b8',b:'#f0c0c8'}]],
  kijishiro:[Fk('#6a9a4a','#8ab860','uroko','#e8f0b0'),['mori',{k:'wani',a:'#6a9a4a',b:'#4a7a34'}]],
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
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);KI.kiki(NK.cats.mike);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
