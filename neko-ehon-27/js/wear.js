/* 第27話の衣装：ふなのり・せんすいぼう・うみの しろの ねこたち・しんかいの ものしり */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* せんすいぼう：ゴーグルを おでこに、まん中に 小さな ランプ */
KI.sensui=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.6}),n=std({color:o.b||'#f0c04a',metalness:.6,roughness:.3,envMap:NK.env}),s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.38),m,h,0,.05,-.05,-.20);s.scale.set(1.05,1.06,1.04);for(const e of[-1,1]){const r=M(new T.TorusGeometry(.115,.032,10,26),n,h,e*.135,.385,.405,-.55,e*.25,0);const g=M(new T.CircleGeometry(.105,22),std({color:'#a8e8f8',roughness:.05,metalness:.1,envMap:NK.env,emissive:'#3a90b0',emissiveIntensity:.3}),h,e*.135,.385,.408,-.55,e*.25,0)}M(new T.SphereGeometry(.065,14,10),std({color:'#fff4c0',emissive:'#ffd060',emissiveIntensity:.9}),h,0,.585,.19);M(new T.TorusGeometry(.07,.022,8,20),n,h,0,.57,.175,-.9)};
/* ふねの えり */
KI.sera=(c,o)=>{const{wrap,M,std,surf}=NK.KH,m=std({color:o.a,roughness:.95,side:2});M(wrap(.45,PI*2-.45,.30,.92,.115,40,8,.05),m,c.out);M(wrap(.45,PI*2-.45,.33,.40,.155,40,2),std({color:o.b||'#fff',side:2}),c.out);const p=surf(0,.60,.13);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.09,12,10),std({color:o.c||'#e0604a'}),c.out,p.x+e*.09,p.y,p.z,0,0,e*.4);q.scale.set(1.2,.7,.45)}M(new T.SphereGeometry(.045,10,8),std({color:o.c||'#e0604a'}),c.out,p.x,p.y,p.z+.03)};
/* ちょうちんあんこう */
KI.ankou=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.9}),V=(x,y,z)=>new T.Vector3(x,y,z);const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.40),m,h,0,.03,-.05,-.18);s.scale.set(1.06,1.08,1.05);tube([V(0,.56,.0),V(0,.86,.10),V(0,.92,.34),V(0,.78,.50)],.026,m,h,20);M(new T.SphereGeometry(.085,16,12),std({color:'#fff6c8',emissive:'#ffe070',emissiveIntensity:1}),h,0,.73,.52);const g=NK.glow('#ffe890',.9,.5);g.position.set(0,.73,.55);h.add(g);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.13,12,10),std({color:o.b}),h,e*.50,.22,-.05,0,0,e*.5);q.scale.set(1.3,.7,.3)}};
/* 貝の かんむり・しんじゅ */
KI.kaikan=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<5;i++){const a=(i-2)*.30,q=M(new T.SphereGeometry(.10,14,10),std({color:i%2?'#fff0f4':o.a,roughness:.45}),h,S(a)*.17,.46+Co(a)*.16,.34-.03*Math.abs(i-2),-.15,0,-a);q.scale.set(.55,1.9,.4)}for(let i=0;i<9;i++){const a=(i-4)*.32;M(new T.SphereGeometry(.038,10,8),std({color:'#fffaf4',roughness:.12,metalness:.1,envMap:NK.env}),h,S(a)*.455,.33,Co(a)*.42-.01)}};
/* きぼうの ひかり：あたまの わっか の かわりに、ちいさな ほし */
KI.kirari=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<5;i++){const a=(i-2)*.42,s=new T.Shape();for(let k=0;k<10;k++){const b=k*PI/5+PI/2,r=k%2?.045:.10;k?s.lineTo(Co(b)*r,S(b)*r):s.moveTo(Co(b)*r,S(b)*r)}M(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),std({color:'#ffe070',emissive:'#ffb830',emissiveIntensity:.6}),h,S(a)*.44,.42+.06*Co(a*2),Co(a)*.34,-.2,a*.6,0)}};
const su=(a,b,x='#fff8ea',p='shima')=>[Fk(a,b,p,x,{btn:'#f0c04a',f:.07}),['sera',{a:'#2f5a8a',b:'#fff',c:'#e0604a'}]],se=a=>['sensui',{a}];
NK.WEAR={
  hachi:[...su('#fff','#7ab8e0'),se('#3a8ac0')],
  mike:[...su('#fff','#f0a0a8'),se('#e0707a')],
  chatora:[...su('#fff','#f0c070'),se('#e0904a')],
  shiro:[...su('#fff','#c0b0e8'),se('#8a7ac8')],
  boss:[...su('#fff','#90c8a8'),['bou',{k:'mugi',a:'#4a8a6a'}]],
  kuro:[Fk('#2a3a5c','#3e5480','muji','#f0c95a',{btn:'#f0c95a',bel:'#1c2840',kin:1}),['bou',{k:'cas',a:'#fffaf0',b:'#22304c'}]],
  usumike:[Fk('#7ad0d8','#c8f4f4','nami','#fff',{suso:'#f4b4c8',f:.16}),['mant',{a:'#f4b4c8',b:'#ffe0e8',fuchi:'#fff',tome:'#fffaf4',y:-.5}],['kaikan',{a:'#f4a0b8'}]],
  kemuri:[Fk('#3a4a6a','#54688c','nami','#8ab0c8',{f:.10}),['ankou',{a:'#3e4c70',b:'#6a80a8'}],['megane']],
  kinme:[Fk('#fff6c8','#ffe890','muji','#fff',{suso:'#ffd060',f:.14}),['kirari',{}],['hane',{a:'#fffbe8',t:.9}]],
  hai:[Fk('#3a6a8a','#5a8aaa','nami','#fff',{btn:'#f0c95a'}),['mant',{a:'#2a4a6a',b:'#3e6488',fuchi:'#c8e8f0',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#3a6a8a',b:'#22405a'}]],
  sabi:[Fk('#4a8a80','#74b0a4','nami','#fff',{f:.1}),['lei',{c:['#f08aa0','#fff0f4','#f0c04a']}]],
  cream:[Fk('#f8c0a8','#ffe4d8','mame','#fff',{f:.14}),['kazari',{k:'ribon',a:'#f08a6a',b:'#fff'}]],
  gin:[Fk('#5a6ab0','#8090d0','nami','#fff',{f:.08}),['bou',{k:'oukan'}],['mant',{a:'#3a4a90',b:'#5868b0',fuchi:'#e8f4fa',tome:'#f0c95a',y:-.6}]],
  koge:[Fk('#a86a4a','#d09a70','shima','#fff',{btn:'#f0c04a'}),['bou',{k:'beret',a:'#a86a4a'}]],
  hyou:[Fk('#e0a040','#f4cc80','mame','#fff'),['lei',{c:['#4ab0c0','#fff','#f0c04a']}]],
  siam:[Fk('#90b8d8','#d0e8f4','nami','#fff',{f:.12}),['kaikan',{a:'#8ac8e8'}]],
  chashiro:[...su('#fff','#f0b080'),['bou',{k:'nitto',a:'#e08a4a',b:'#fff'}]],
  saba:[...su('#fff','#90a8c0'),se('#5a7a98')],
  abi:[Fk('#d87a4a','#f0b08a','shima','#fff',{btn:'#fff'}),['bou',{k:'beret',a:'#4a90a8'}]],
  lilac:[Fk('#b090d0','#e0d0f0','mame','#fff',{f:.14}),['kazari',{k:'kan',c:['#c8a0e8','#fff','#8ad0e0']}]],
  ginge:[Fk('#70b8c8','#b8e4ec','nami','#fff'),['lei',{c:['#fff','#8ad0e0','#f4b4c8']}]],
  kijishiro:[...su('#fff','#a8c080'),['bou',{k:'mugi',a:'#7a9a4a'}]],
  ushi:[Fk('#3a4a5a','#5a6c7e','shima','#fff',{btn:'#f0c04a'}),['bou',{k:'cas',a:'#3a4a5a',b:'#22303c'}]],
  tare:[Fk('#f0a0a0','#ffe0dc','mame','#fff',{f:.1}),['bou',{k:'nitto',a:'#f0a0a0',b:'#fff'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
