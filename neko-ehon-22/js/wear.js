/* 第22話の衣装：騎士・きんたろう・ランプの せい・まほうつかい・お城の人びと */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],M1=(a,f,o={})=>['mant',{a,b:a,fuchi:f,tome:'#f0c95a',...o}];
/* きしの かぶと（顔は見える） */
KI.kabuto=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.b||'#d4dbe6',metalness:.72,roughness:.34,envMap:NK.env,envMapIntensity:1.0}),g=std({color:'#f0c95a',metalness:.7,roughness:.3,envMap:NK.env});const s=M(new T.SphereGeometry(.51,32,16,0,PI*2,0,PI*.40),m,h,0,.04,-.05,-.18);s.scale.set(1.06,1.07,1.05);const r=M(new T.TorusGeometry(.475,.040,10,40),g,h,0,.285,-.03,PI/2-.18);r.scale.set(1.05,1.06,1);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.085,14,10),g,h,e*.49,.22,.04);q.scale.x=.5}for(let i=0;i<5;i++){const a=-.55+i*.36,q=M(new T.SphereGeometry(.105,12,10),std({color:o.a,roughness:.9}),h,0,.50+.10*Co(a)*1.1,.06-.15*i);q.scale.set(.62,1.35,1.1);q.rotation.x=-a*.6}};
/* むねの しるし */
KI.shirushi=(c,o)=>{const[k,g]=NK.cv(128,128);g.fillStyle=o.a;g.beginPath();if(o.k==='hoshi'){for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?26:60;g.lineTo(64+Co(a)*r,64+S(a)*r)}}else if(o.k==='heart'){g.moveTo(64,112);g.bezierCurveTo(-20,50,24,-4,64,36);g.bezierCurveTo(104,-4,148,50,64,112)}else{g.moveTo(14,14);g.lineTo(114,14);g.lineTo(114,64);g.quadraticCurveTo(110,104,64,122);g.quadraticCurveTo(18,104,14,64)}g.fill();NK.KH.M(new T.PlaneGeometry(.24,.24),new T.MeshStandardMaterial({map:NK.tex(k),transparent:true,roughness:.9}),c.out,0,.50,.462,-.10)};
/* まほうつかいの とんがりぼうし */
KI.tongari=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b,'mame',0,5,4);M(new T.ConeGeometry(.33,.72,28),m,h,0,.72,-.10,-.20);const b=M(new T.CylinderGeometry(.58,.60,.04,36),std({color:o.a,roughness:.95}),h,0,.37,-.05,-.14);M(new T.TorusGeometry(.325,.035,8,30),std({color:o.c||'#f0c95a'}),h,0,.42,-.05,PI/2-.16);const s=M(new T.SphereGeometry(.07,12,10),std({color:'#ffe27a',emissive:'#c88a10',emissiveIntensity:.5}),h,0,1.08,-.17)};
NK.WEAR={
  hachi:[Fk('#8ab8e0','#fff','muji','#d4dbe6',{bel:'#6a4a34',kin:1}),['shirushi',{k:'heart',a:'#fff8ea'}],['kabuto',{a:'#6ab0f0'}]],
  boss:[Fk('#c8372f','#e8604a','muji','#ffe08a',{bel:'#f0c95a'}),['kake',{a:'#c8372f',b:'#f0c95a',ji:'金',jc:'#fff6e0'}],['hachimaki',{a:'#fff',b:'#f0c95a',pat:'muji'}]],
  chatora:[Fk('#3f9a8a','#a8e0d0','uroko','#f0c95a',{bel:'#8a3a6a',kin:1}),['vest',{a:'#8a3a6a',b:'#b05a8a',pat:'uroko'}],['bou',{k:'turban',a:'#fff2d8',b:'#8a3a6a',hane:'#3f9a8a'}]],
  kuro:[Fk('#3a3f54','#545a74','muji','#d4dbe6',{bel:'#c8a050',kin:1}),M1('#5a2a4a','#f0c95a',{y:-.5}),['kabuto',{a:'#8a4ab0',b:'#7a8294'}]],
  shiro:[Fk('#f0d8e8','#e0a8c8','ume','#fff',{f:.18,suso:'#fff'}),['lei',{c:['#fff','#f0c95a']}],['bou',{k:'oukan'}]],
  mike:[Fk('#7ab06a','#d8f0c0','yabane','#fff',{f:.15,suso:'#fff'}),['kake',{a:'#fff8ea',b:'#7ab06a'}],['kazari',{k:'kan',c:['#fff','#ffb0c0','#f0c95a']}]],
  saba:[Fk('#a83a3a','#c85a5a','uroko','#f0c95a',{bel:'#f0c95a',f:.10}),M1('#7a2030','#fff',{f:.16}),['bou',{k:'oukan'}]],
  gin:[Fk('#4a4a9a','#a8a8e8','mame','#f0c95a',{f:.12,suso:'#f0c95a'}),M1('#3a3a7a','#c8c8f8'),['tongari',{a:'#3a3a7a',b:'#f0e08a'}]],
  kemuri:[Fk('#4a9ae0','#a8dcff','nami','#f0c95a',{bel:'#f0c95a',kin:1}),['vest',{a:'#7a4ac0',b:'#9a6ae0',pat:'uroko'}],['bou',{k:'turban',a:'#a8dcff',b:'#7a4ac0',j:'#ff6a8a',hane:'#fff'}]],
  ushi:[Fk('#6a4a34','#8a6448','muji','#e8d0b0'),E('kuma','#6a4a34','#e8c8a0')],
  tare:[Fk('#f0c95a','#fff0c0','ichimatsu','#d4dbe6',{bel:'#6a4a34'}),['shirushi',{k:'hoshi',a:'#e0603a'}],['bou',{k:'nitto',a:'#e0603a',b:'#fff'}]],
  hai:[Fk('#8a7a6a','#a89888','kasuri','#fff',{btn:'#f0c95a'}),M1('#5a4a7a','#e8e0f0'),['megane'],['boshi',{a:'#4a3a5a',b:'#e8c860'}]],
  koge:[Fk('#4a5a4a','#6a7a6a','shima','#d4dbe6',{bel:'#c8a050'}),['shirushi',{k:'tate',a:'#f0c95a'}],['kabuto',{a:'#f0c03a'}]],
  hyou:[Fk('#c87a3a','#e0a060','muji','#d4dbe6',{bel:'#4a3424'}),['shirushi',{k:'hoshi',a:'#fff'}],['kabuto',{a:'#e0463a'}]],
  kijishiro:[Fk('#4a7a5a','#6a9a78','muji','#d4dbe6',{bel:'#4a3424'}),['shirushi',{k:'tate',a:'#fff'}],['kabuto',{a:'#5ab06a'}]],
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
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
