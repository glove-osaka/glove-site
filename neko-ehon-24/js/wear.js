/* 第24話の衣装：中国の都の人びと・えかき・いしの ねこ・おうさま */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* まるい ぼうし（てっぺんに 玉） */
KI.maru=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b||o.a,o.pat||'muji',0,6,4);const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.36),m,h,0,.06,-.05,-.16);s.scale.set(1.05,1.06,1.05);const r=M(new T.TorusGeometry(.455,.048,10,38),std({color:o.b||'#f0c95a',roughness:.7}),h,0,.32,-.04,PI/2-.16);r.scale.set(1.04,1.06,1);M(new T.SphereGeometry(.075,14,10),std({color:o.c||'#e0463a',roughness:.35}),h,0,.63,-.10)};
/* おだんご がみ */
KI.dango=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a||'#2a2228',roughness:.6});for(const e of[-1,1]){M(new T.SphereGeometry(.15,16,12),m,h,e*.33,.50,-.08);const r=M(new T.TorusGeometry(.125,.035,8,22),std({color:o.b}),h,e*.305,.425,-.07,PI/2,0,0);r.rotation.y=e*.4;for(let i=0;i<2;i++)M(new T.SphereGeometry(.035,8,6),std({color:o.b}),h,e*(.40+.03*i),.33-.09*i,.10)}};
/* せんすの もよう・ひも ボタン */
KI.himobtn=(c,o)=>{const{M,std,surf}=NK.KH,m=std({color:o.a,roughness:.6});for(let i=0;i<3;i++){const p=surf(.10+.05*i,.66-i*.17,.085),q=M(new T.CylinderGeometry(.018,.018,.22,8),m,c.out,p.x,p.y,p.z,0,0,PI/2);q.rotation.y=.1;M(new T.SphereGeometry(.034,10,8),m,c.out,p.x+.10,p.y,p.z-.01)}};
/* みみに はさんだ ふで */
KI.fudemimi=c=>{const{M,std}=NK.KH,h=c.hat;M(new T.CylinderGeometry(.022,.022,.46,10),std({color:'#b8864f'}),h,.46,.34,-.02,1.25,0,-.15);M(new T.ConeGeometry(.040,.14,10),std({color:'#2a2a34'}),h,.455,.42,.245,1.45,0,0)};
const Cn=(a,b,pat,eri,o={})=>[Fk(a,b,pat,eri,{f:.10,suso:eri,...o}),['himobtn',{a:eri}]];
NK.WEAR={
  chatora:[...Cn('#3f8ab0','#8ac0d8','muji','#f0c95a',{bel:'#c8483a'}),['kake',{a:'#fff8ea',b:'#3f8ab0'}],['maru',{a:'#3f8ab0',b:'#f0c95a',c:'#e0463a'}],['fudemimi']],
  gin:[...Cn('#4a3a6a','#8a78b0','uroko','#f0c95a',{f:.14}),['mant',{a:'#3a2a54',b:'#5a4a78',fuchi:'#f0c95a',tome:'#46b8a8'}],['boshi',{a:'#2a2238',b:'#f0c95a'}]],
  shiro:[...Cn('#f0a8b8','#fff','ume','#fff',{f:.17}),['dango',{a:'#3a2f34',b:'#e0607a'}]],
  saba:[...Cn('#e8b030','#fff0a8','nami','#c8372f',{f:.14,bel:'#c8372f'}),['lei',{c:['#46b8a8','#fff','#c8372f']}],['bou',{k:'oukan'}]],
  mike:[...Cn('#c8483a','#f0b0a0','ume','#fff0c8',{f:.15}),['dango',{a:'#2a2228',b:'#f0c95a'}]],
  hachi:[...Cn('#5a9a5a','#b0d8a0','kasuri','#fff0c8'),['maru',{a:'#4a8a4a',b:'#f0c95a',c:'#fff'}]],
  boss:[...Cn('#8a3a2a','#c86a4a','muji','#f0c95a',{bel:'#2a2a34'}),['hachimaki',{a:'#f0c95a',b:'#8a3a2a',pat:'muji'}]],
  kuro:[...Cn('#4a5a7a','#7a8ab0','shima','#c8d0e8'),['maru',{a:'#34405c',b:'#c8d0e8',c:'#46b8e8'}]],
  hai:[...Cn('#7a6a54','#a89878','kasuri','#fff'),['megane'],['maru',{a:'#5a4a3a',b:'#e8c860',c:'#c8372f'}]],
  sabi:[...Cn('#6a4a7a','#a888b8','ume','#f0c95a',{f:.13}),['megane'],['kazari',{k:'kan',c:['#f0c95a','#e0607a','#fff']}]],
  siam:[...Cn('#8ac8d8','#fff','nami','#fff',{f:.18}),['dango',{a:'#3a2f34',b:'#4a9ac8'}]],
  chashiro:[...Cn('#e07a3a','#ffe0b0','mame','#fff'),['maru',{a:'#e07a3a',b:'#fff',c:'#f0c95a'}]],
  koge:[...Cn('#3a7a6a','#78b0a0','uroko','#f0c95a'),['maru',{a:'#2a5a50',b:'#f0c95a',c:'#e0463a'}]],
  cream:[...Cn('#ffd0a8','#fff','mame','#e0607a',{f:.13}),['dango',{a:'#5a4038',b:'#ff8aa0'}]],
  abi:[...Cn('#d86a4a','#ffc0a0','ichimatsu','#fff'),['maru',{a:'#b84a30',b:'#fff',c:'#f0c95a'}]],
  usumike:[...Cn('#b8a0e0','#fff','ume','#fff',{f:.15}),['dango',{a:'#4a3a54',b:'#8a6ac8'}]],
  hyou:[...Cn('#e0a03a','#5a3a1a','yabane','#c8372f'),['hachimaki',{a:'#c8372f',b:'#fff'}]],
  ginge:[...Cn('#4a8ac8','#c0e0f8','nami','#fff'),['maru',{a:'#3a70a8',b:'#fff',c:'#e0463a'}]],
  lilac:[...Cn('#d898b8','#fff','ume','#fff',{f:.14}),['dango',{a:'#4a3a44',b:'#c86a98'}]],
  kemuri:[...Cn('#5a6a5a','#8a9a84','shima','#e8e0c0'),['maru',{a:'#46564a',b:'#e8e0c0',c:'#f0c95a'}]],
  kijishiro:[...Cn('#a87a3a','#e0c080','kasuri','#fff'),['bou',{k:'mugi',a:'#c8483a'}]],
  kinme:[...Cn('#c84a5a','#ffc0c8','mame','#f0c95a'),['maru',{a:'#a83a4a',b:'#f0c95a',c:'#fff'}]],
  ushi:[...Cn('#5a4a7a','#a098c8','muji','#f0c95a'),['bou',{k:'mugi',a:'#5a4a7a'}]],
  tare:[...Cn('#7ab05a','#e0f0c0','mame','#fff'),['maru',{a:'#5a9040',b:'#fff',c:'#e0463a'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
