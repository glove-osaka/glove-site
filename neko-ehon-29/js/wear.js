/* 第29話の衣装：ききゅうの のりくみいん・せかいの まちの ねこたち */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* ひこうぼう：耳の よこに たれ、おでこに ゴーグル */
KI.hikou=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85}),n=std({color:'#f0c95a',metalness:.65,roughness:.3,envMap:NK.env});const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.40),m,h,0,.04,-.05,-.22);s.scale.set(1.05,1.05,1.05);M(new T.TorusGeometry(.475,.04,8,40),std({color:o.b||'#fff4e0',roughness:1}),h,0,.20,-.0,PI/2-.30).scale.set(1.04,1.04,1);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.15,14,10),m,h,e*.49,-.02,-.04);q.scale.set(.35,1.35,.9);M(new T.TorusGeometry(.105,.028,10,26),n,h,e*.125,.40,.385,-.6,e*.25,0);M(new T.CircleGeometry(.097,22),std({color:'#b8e4f8',roughness:.05,metalness:.1,envMap:NK.env,emissive:'#4a90b8',emissiveIntensity:.25}),h,e*.125,.40,.388,-.6,e*.25,0)}};
/* かぜに なびく マフラー */
KI.mafu=(c,o)=>{const{M,std,tube}=NK.KH,m=std({color:o.a,roughness:1});M(new T.TorusGeometry(.285,.075,10,30),m,c.out,0,.965,.03,PI/2+.12);const V=(x,y,z)=>new T.Vector3(x,y,z);for(const e of[0,1]){const q=M(new T.SphereGeometry(.10,12,10),e?std({color:o.b||'#fff'}):m,c.out,.30+.20*e,.90-.03*e,-.26-.10*e,0,.4,-.2);q.scale.set(1.5,.5,.28)}};
const ri=(a,b,e)=>[Fk(a,b,'muji','#fff4e0',{btn:'#f0c95a',bel:'#5a3a24',kin:1}),['mafu',{a:e,b:'#fff'}]];
NK.WEAR={
  boss:[...ri('#8a5a38','#a8754c','#e0503a'),['hikou',{a:'#7a4c2c'}]],
  hachi:[...ri('#4a7ab0','#6a98cc','#ffd04a'),['hikou',{a:'#3a6698'}]],
  mike:[...ri('#d8607a','#f08a9c','#4ab0d8'),['hikou',{a:'#b84a64'}]],
  chatora:[...ri('#5a9a5a','#7ab878','#f0a03a'),['hikou',{a:'#467e48'}]],
  kuro:[...ri('#4a4a64','#62627e','#e0503a'),['hikou',{a:'#38384e'}]],
  shiro:[...ri('#a88ad0','#c4a8e4','#fff'),['hikou',{a:'#8a6ab4'}]],
  saba:[Fk('#3a6ab0','#6a94cc','shima','#fff',{f:.10}),['epuron29',{a:'#fff',b:'#f0c95a'}],['bou',{k:'bonnet',a:'#fff',b:'#fff'}]],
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
for(const k in NK.WEAR)for(const w of NK.WEAR[k])if(w[1]&&w[1].pat==='yuki')w[1].pat='mame';
KI.epuron29=(c,o)=>{const{wrap,M,std}=NK.KH;M(wrap(-.85,.85,-.80,.30,.115,24,10,.05),std({color:o.a,roughness:.95,side:2}),c.out);M(wrap(-.85,.85,-.80,-.72,.165,24,2),std({color:o.b,side:2}),c.out);M(wrap(-PI,PI,.20,.27,.108,40,1),std({color:o.b,side:2}),c.out)};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
