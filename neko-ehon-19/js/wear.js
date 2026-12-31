/* 第19話の衣装：秋の里の人・天狗・ねずみの町 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],K=(a,b,pat,obi,x={})=>['kimono',{a,b,pat,obi,...x}];
/* 天狗：長いはな・頭の小さなときん・背中の羽 */
KI.tengu=(c,o)=>{const{M,std}=NK.KH,h=c.hat,r=std({color:'#d8402f',roughness:.55});const n=M(new T.CapsuleGeometry(.050,.30,8,16),r,h,0,-.06,.72,PI/2-.10);M(new T.SphereGeometry(.075,16,12),r,h,0,-.075,.57);const t=M(new T.CylinderGeometry(.09,.15,.18,6),std({color:'#23202a',roughness:.6}),h,0,.50,.16,.12);M(new T.TorusGeometry(.44,.016,8,36),std({color:'#f0c95a'}),h,0,.28,-.02,PI/2-.30);for(const e of[-1,1])for(let i=0;i<5;i++){const q=M(new T.SphereGeometry(.10,12,10),std({color:i%2?o.b:o.a,roughness:.9}),c.out,e*(.30+.10*i),.98-.10*i,-.34,.1,e*.3,e*-(.55+.18*i));q.scale.set(.55,3.0-.28*i,.35)}for(let i=0;i<4;i++)M(new T.SphereGeometry(.06,12,10),std({color:'#f0c95a',roughness:.9}),c.out,(i%2?1:-1)*.13,.78-.22*(i>>1),.40-.0*i)};
/* ほっぺの こぶ（大きさを変えられる） */
KI.kobu=c=>{const{M,std}=NK.KH,g=c.kobu=new T.Group();g.position.set(.40,-.12,.26);const q=M(new T.SphereGeometry(.20,20,16),std({color:'#f0a070',roughness:.6}),g);q.userData.keep=1;const w=M(new T.SphereGeometry(.05,10,8),std({color:'#ffd8c0',roughness:.3}),g,.05,.09,.14);g.scale.setScalar(.01);g.visible=false;c.head.add(g);c.kobuS=v=>{g.visible=v>.02;g.scale.setScalar(Math.max(.01,v))}};
const M5=(a,b,p)=>[['fuku',{a,b,pat:p,eri:'#fff'}],Z('nezumi','#b8b0b8','#f4b8c0')];
NK.WEAR={
  chatora:[K('#3f7ab0','#d8ecff','kasuri','#f0a03a'),['kake',{a:'#d8483a',b:'#f0c95a',ji:'茶'}]],
  boss:[K('#4a5a4a','#8a9a7a','shima','#c8372f'),['hachimaki',{a:'#fff',b:'#3a5a8a',pat:'mame'}]],
  mike:[K('#d8703a','#ffe8c8','ume','#4a7a5a'),['kake',{a:'#fffaf0',b:'#d8703a'}],['kazari',{k:'ha',a:'#d8502f'}]],
  shiro:[K('#e8a0a8','#fff','ume','#8a3a4a'),['kazari',{k:'ribon',a:'#c8482f',b:'#f0c95a',x:.16}]],
  kuro:[K('#5a4a6a','#9a8ab0','nami','#e8c860'),['eri',{a:'#8a6ab0',b:'#5a4a7a'}]],
  hachi:[K('#5aa070','#e8f8d8','ichimatsu','#e8b84a'),['bou',{k:'mugi',a:'#c8482f'}]],
  sabi:[K('#7a4a3a','#b8805a','kasuri','#e8d0a0'),['zukin',{a:'#c8a86a',b:'#7a4a3a',pat:'kasuri'}],['megane']],
  saba:[K('#e8e0d0','#c8b898','shima','#c8372f'),['tengu',{a:'#3a3a4a',b:'#5a5a70'}]],
  hai:[K('#6a6a5a','#a8a890','kasuri','#c8683a'),['megane'],['boshi',{a:'#4a3a30',b:'#d88a3a'}]],
  siam:[K('#c8684a','#ffd8b0','yabane','#f0e0b0'),['kazari',{k:'kan',c:['#d8402f','#f0a03a','#f0c95a']}]],
  chashiro:[K('#8a9a3a','#e8f0b0','mame','#a8482f'),['bou',{k:'mugi',a:'#8a9a3a'}]],
  koge:[K('#a83a3a','#f8c8b0','ume','#f0c95a'),['kake',{a:'#fff',b:'#a83a3a'}]],
  cream:M5('#e8607a','#fff','mame'),tare:M5('#5a9ad0','#fff','shima'),usumike:M5('#f0a83a','#fff4d0','ume'),abi:M5('#6ab07a','#f0ffe0','ichimatsu'),lilac:M5('#a87ac8','#f0e0ff','uroko'),
  kemuri:[K('#d8d0c8','#a8a098','shima','#3a5a8a'),['tengu',{a:'#5a3a3a',b:'#7a5a4a'}]],
  hyou:[K('#e0d8c8','#b8a888','yabane','#4a7a4a'),['tengu',{a:'#4a4a3a',b:'#6a6a50'}]],
  gin:[K('#4a6a8a','#a8c8e0','uroko','#f0e0c0'),['hachimaki',{a:'#e8c860',b:'#fff'}]],
  kinme:[K('#7aa0a0','#e0f4f0','nami','#d8683a'),['eri',{a:'#e8a04a',b:'#c86a2a'}]],
  ginge:[K('#b89ac0','#f4e8f8','ume','#6a4a8a'),['zukin',{a:'#e8d8f0',b:'#8a6aa0',pat:'mame'}]],
  ushi:[K('#4a8a5a','#c8e8b8','shima','#f0c95a'),['hachimaki',{a:'#d8402f',b:'#fff'}]],
  kijishiro:[K('#a8784a','#e8d0a8','kasuri','#3a6a5a'),['bou',{k:'mugi',a:'#a8784a'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);KI.kobu(NK.cats.chatora);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
