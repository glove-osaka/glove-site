/* 第7話の衣装：浦島・待つ友だち・人魚姫・漁師・浴衣・花火師・乙姫・かめ・海のみんな */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,mix=NK.mix,KI=NK.KI,FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
KI.kame2=c=>{const{M,std}=NK.KH,o=c.out,[k,g]=NK.cv(256,256);g.fillStyle='#3f7a4a';g.fillRect(0,0,256,256);g.strokeStyle='#c9dc8a';g.lineWidth=7;for(let y=0;y<5;y++)for(let x=0;x<5;x++){g.fillStyle=(x+y)%2?'#4f9158':'#478650';g.beginPath();for(let i=0;i<6;i++){const a=i*PI/3;g.lineTo(x*62+(y%2)*31+Co(a)*33,y*54+S(a)*33)}g.closePath();g.fill();g.stroke()}const s=M(new T.SphereGeometry(.56,30,18,0,PI*2,0,PI/2),std({map:NK.tex(k,2,1.3),roughness:.55}),o,0,.60,-.24,-PI/2);s.scale.set(.98,.62,1.16);const r=M(new T.TorusGeometry(.56,.052,8,40),std({color:'#d9c98a'}),o,0,.60,-.245);r.scale.set(.98,1.16,1);const h=c.hat,q=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.37),std({color:'#8cbf5a',roughness:.9}),h,0,.045,-.045,-.16);q.scale.set(1.05,1.05,1.03);for(const e of[-1,1]){M(new T.SphereGeometry(.105,16,12),std({color:'#8cbf5a',roughness:.9}),h,e*.17,.53,.17);M(new T.SphereGeometry(.072,14,12),std({color:'#fffdf4',roughness:.3}),h,e*.175,.545,.235);M(new T.SphereGeometry(.038,12,10),std({color:'#161210',roughness:.2}),h,e*.178,.548,.285)}};
/* 麦わらぼうし */
KI.mugi=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#ecc878',roughness:.95});const s=M(new T.SphereGeometry(.40,30,14,0,PI*2,0,PI*.5),m,h,0,.30,-.06,-.12);s.scale.set(1.05,.92,1.05);const b=M(new T.CylinderGeometry(.74,.78,.035,40),m,h,0,.34,-.05,-.12);b.scale.z=.95;M(new T.CylinderGeometry(.435,.44,.09,34),std({color:o.a}),h,0,.40,-.05,-.12)};
/* 貝のかんむり・尾びれ */
KI.kaikan=(c,o)=>{const{M,std}=NK.KH,h=c.hat,p=std({color:'#fffaf4',roughness:.25});for(let i=0;i<13;i++){const a=(i-6)/6*1.25;M(new T.SphereGeometry(.045,12,10),p,h,S(a)*.44,.38+.02*Co(a*3),Co(a)*.42-.03)}const g=new T.Group();g.position.set(0,.48,.36);g.rotation.x=-.35;h.add(g);for(let i=0;i<5;i++){const a=(i-2)*.36,q=M(new T.SphereGeometry(.075,12,10),std({color:i%2?o.b:o.a,roughness:.5}),g,S(a)*.13,Co(a)*.13,0,0,0,-a);q.scale.set(.62,1.9,.5)}M(new T.SphereGeometry(.05,12,10),p,g,0,-.02,.05)};
KI.obire=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:.45,metalness:.15});for(const e of[-1,1]){const q=M(new T.SphereGeometry(.22,16,12),m,c.out,e*.16,.30,-.66,-.7,e*.35,e*-.75);q.scale.set(.52,1.35,.16)}};
/* 海の生きもののずきん */
KI.umi=(c,o)=>{const{M,std}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.9}),p=std({color:o.b||'#fff',roughness:.8}),dk=std({color:'#161210',roughness:.2}),wh=std({color:'#fffdf4',roughness:.3});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.39),w,h,0,.03,-.045,-.16);s.scale.set(1.05,o.k==='tako'?1.35:1.08,1.03);const me=()=>{for(const e of[-1,1]){M(new T.SphereGeometry(.07,12,10),wh,h,e*.18,.46,.32);M(new T.SphereGeometry(.036,10,8),dk,h,e*.185,.47,.38)}};
 if(o.k==='tako'){me();for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2;if(Co(a)>.55)continue;const q=M(new T.SphereGeometry(.10,12,10),w,h,S(a)*.50,.10,Co(a)*.46-.05);q.scale.set(1,1.5,1)}const b=M(new T.TorusGeometry(.055,.03,8,18),p,h,0,.36,.44,-.3)}
 if(o.k==='sakana'){me();const f=M(new T.SphereGeometry(.20,14,10),p,h,0,.60,-.08,-.3);f.scale.set(.16,1.0,1.1);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.16,12,10),p,h,e*.52,.18,-.05,0,0,e*-.5);q.scale.set(.9,.55,.2)}M(new T.TorusGeometry(.485,.028,8,36),p,h,0,.27,-.06,PI/2-.16)}
 if(o.k==='kurage'){for(let i=0;i<12;i++){const a=i/12*PI*2;M(new T.SphereGeometry(.10,12,10),w,h,S(a)*.50,.20,Co(a)*.47-.05)}for(let i=0;i<5;i++){const a=(i-2)*.5+PI;const q=M(new T.CylinderGeometry(.022,.012,.6,8),p,h,S(a)*.46,-.12,Co(a)*.44-.05)}}};
NK.WEAR={
  chatora:[FU('#e8f0f4','#3f86b0','nami','#c8372f','#ffe9a0'),['haori',{a:'#2f7fa4',b:'#7fc4dc',pat:'uroko',eri:'#ffe9a0'}],['hachimaki',{a:'#fff8ea',b:'#3f86b0',pat:'mame'}]],
  hachi:[FU('#ffe08a','#fff8dc','mame','#3f8f8a','#fff'),['mugi',{a:'#3f8f8a'}]],
  mike:[FU('#8fdcd0','#e8fbf4','uroko','#e88ab8','#fff'),['kaikan',{a:'#f7a9c0',b:'#fff0f4'}],['obire',{a:'#5fc4b8'}]],
  kuro:[FU('#3f4f6c','#8fa4c4','kasuri','#e8a13a','#fff'),['hachimaki',{a:'#e0563c',b:'#fff',pat:'mame'}]],
  shiro:[FU('#fff','#7fb4e4','ume','#e0465e','#ffe9a0'),['hana',{a:'#e0465e',x:.33}]],
  boss:[FU('#c8483a','#23262f','yabane','#23262f','#ffe9b0'),['haori',{a:'#23262f',b:'#4a4e5c',pat:'kasuri',eri:'#e0563c'}],['hachimaki',{a:'#ffe08a',b:'#c8372f',pat:'muji'}]],
  siam:[FU('#fff0f6','#f29ac0','nami','#d8a83a','#ffe9a0','#c8487a'),['haori',{a:'#f7b8d4',b:'#fff',pat:'ume',eri:'#d8a83a'}],['kaikan',{a:'#ffe27a',b:'#fff6d0'}]],
  saba:[FU('#b8cc7a','#e8eec0','mame','#7a5a2c','#fff'),['kame2']],
  koge:[FU('#f0a08a','#ffe4d8','mame','#a8433a','#fff'),['umi',{k:'tako',a:'#e8604a',b:'#ffd0c0'}]],
  hai:[FU('#5a7ab0','#c4d8f0','shima','#e9c25a','#fff'),['megane'],['umi',{k:'sakana',a:'#4a78b8',b:'#ffd257'}]],
  chashiro:[FU('#e8dcfa','#fff','mame','#a86ad0','#fff'),['umi',{k:'kurage',a:'#f4e4ff',b:'#d8b8f4'}]],
  sabi:[FU('#5f8fae','#dcecf4','nami','#4a3a62','#e8c86a'),['zukin',{a:'#2f6f8f',b:'#8fc4dc',pat:'nami'}],['hana',{a:'#ffd257',x:-.33}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
