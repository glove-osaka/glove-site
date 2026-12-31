/* 卑弥呼 第1章の衣装：麻の服・はちまき・まが玉 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
/* 布を頭にまく */
KI.hachimaki=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:1});const r=M(new T.TorusGeometry(.455,.048,10,44),m,h,0,.27,-.03,PI/2-.16);r.scale.set(1.05,1.05,1.5);if(o.b)for(let i=0;i<5;i++){const a=(i-2)*.36;M(new T.SphereGeometry(.035,10,8),std({color:o.b,roughness:.3}),h,S(a)*.50,.305+.02*Co(a),Co(a)*.49-.02)}for(const e of[-1,1]){const q=M(new T.SphereGeometry(.09,12,8),m,h,e*.09,.20,-.53);q.scale.set(1.1,.6,.4);q.rotation.z=e*.5}};
/* まが玉の首かざり */
const maga=()=>{const s=new T.Shape();s.absarc(0,0,.085,-PI*.45,PI*1.05,false);s.quadraticCurveTo(-.10,-.13,.02,-.185);s.quadraticCurveTo(.03,-.12,.035,-.08);return new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:3,curveSegments:16})};
KI.magatama=(c,o)=>{const{M,std,surf}=NK.KH,j=std({color:o.a,roughness:.15,envMap:NK.env,envMapIntensity:1.1}),b=std({color:o.b||'#e8f0e8',roughness:.3});for(let i=0;i<17;i++){const a=-1.35+i*.169,p=surf(a,.62-.42*Co(a*1.1),.115);M(new T.SphereGeometry(.036,10,8),i%2?j:b,c.out,p.x,p.y,p.z)}const n=o.n||1;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.36,p=surf(a,.14+.10*Math.abs(a),.13);const g=M(maga(),j,c.out,p.x,p.y+.02,p.z-.01);g.scale.setScalar(i===(n-1)/2?1:.72);g.rotation.y=a}};
NK.maga=maga;
const asa=(a,b,bel,o={})=>['fuku',{a,b,pat:o.pat||'yabane',eri:o.eri||b,bel,f:o.f??.08,suso:o.suso}];
NK.WEAR={
  shiro:[asa('#f4ead2','#e0cfa8','#c8503a',{f:.13,suso:'#c8503a'}),['hachimaki',{a:'#c8503a'}],['magatama',{a:'#4aa886'}]],
  hachi:[asa('#e4d3ae','#c8b283','#3f6a8a'),['hachimaki',{a:'#3f6a8a'}]],
  boss:[asa('#c8a878','#a88552','#5a3a22',{pat:'uroko'}),['hachimaki',{a:'#5a3a22',b:'#e8c860'}],['magatama',{a:'#c88a2a',n:3}]],
  saba:[asa('#b8c0b8','#8e9c98','#7a2f2a',{pat:'uroko'}),['hachimaki',{a:'#7a2f2a',b:'#e8e0d0'}],['magatama',{a:'#7a8fc8',n:3}]],
  sabi:[asa('#e8d8b0','#b8652e','#8a2f24',{pat:'nami',f:.16,suso:'#8a2f24'}),['mant',{a:'#8a2f24',b:'#a8402e',fuchi:'#e8c860',tome:'#e8c860',f:.12}],['hachimaki',{a:'#e8c860',b:'#4aa886'}],['magatama',{a:'#4aa886',n:5}]],
  mike:[asa('#f0dfb8','#d8a85a','#6a8a3f',{f:.12}),['hachimaki',{a:'#6a8a3f'}]],
  chatora:[asa('#dcc89c','#b89a64','#8a5a34'),['hachimaki',{a:'#8a5a34'}]],
  siam:[asa('#eadcc0','#c0a4c8','#6a4a7a',{f:.13}),['hachimaki',{a:'#6a4a7a'}]],
  koge:[asa('#e8d0a4','#c08a5a','#a8602e',{f:.12}),['hachimaki',{a:'#a8602e'}]],
  kuro:[asa('#a89a80','#8a7a60','#3a3028'),['hachimaki',{a:'#e0d2b0'}]],
  chashiro:[asa('#dfe0c4','#a8b488','#4a7a5a'),['hachimaki',{a:'#4a7a5a'}]],
  cream:[asa('#f0e4c8','#d8b878','#c88a3a',{f:.12}),['hachimaki',{a:'#c88a3a'}]],
  abi:[asa('#d8c8a0','#9a8458','#4a6a3a'),['hachimaki',{a:'#4a6a3a'}]],
  usumike:[asa('#f0dcd0','#d0a0a0','#8a5a7a',{f:.13}),['hachimaki',{a:'#8a5a7a'}],['magatama',{a:'#c87a8a'}]],
  gin:[asa('#b8a078','#927c54','#3a4a5a',{pat:'uroko'}),['hachimaki',{a:'#e8dcc0'}]],
  hyou:[asa('#a8946a','#7a6844','#7a2f2a',{pat:'uroko'}),['hachimaki',{a:'#7a2f2a',b:'#e8e0d0'}]],
  ginge:[asa('#d8d4c8','#a8a49a','#5a4a7a',{f:.13}),['hachimaki',{a:'#5a4a7a',b:'#e8c860'}],['magatama',{a:'#8a7ac8',n:3}]],
  lilac:[asa('#ecdce0','#c8a8b8','#7a4a6a',{f:.13}),['hachimaki',{a:'#7a4a6a'}]],
  kemuri:[asa('#8a8478','#6a645a','#2f2a2a'),['hachimaki',{a:'#c8b088'}]],
  kijishiro:[asa('#d4bc8c','#a88c58','#5a6a3a'),['hachimaki',{a:'#5a6a3a'}]],
  kinme:[asa('#e4e8e0','#a8b8b0','#3a7a7a',{f:.12}),['hachimaki',{a:'#3a7a7a'}]],
  ushi:[asa('#d8c498','#b09866','#8a3a2a'),['hachimaki',{a:'#8a3a2a'}]],
  tare:[asa('#dce0d0','#a8b098','#4a6a8a',{f:.12}),['hachimaki',{a:'#4a6a8a'}]],
  hai:[['fuku',{a:'#4a5a7a',b:'#6a7aa0',pat:'kasuri',eri:'#fff8ea'}],['vest',{a:'#6a4a3a',b:'#6a4a3a',eri:'#f0c95a'}],['megane'],['bou',{k:'beret',a:'#8a3a3a'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
