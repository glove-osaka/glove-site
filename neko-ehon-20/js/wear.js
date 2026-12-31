/* 第20話の衣装：雪国の旅の子・森の動物・塔のむすめ・おじいさん */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Z=(k,a,b)=>['zukin2',{k,a,b}],E=(k,a,b)=>['eto',{k,a,b}],Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],KE=(a,b,pat,e='#fff')=>['bou',{k:'nitto',a,b,pat}];
/* 長い三つ編み（頭の両わきから前へ） */
KI.amikomi=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:.7});for(const e of[-1,1]){for(let i=0;i<6;i++){const q=M(new T.SphereGeometry(.085-.004*i,12,10),m,c.hat,e*(.44-.02*i),.05-.115*i,.16+.03*i);q.scale.set(1,1.05,.9)}M(new T.SphereGeometry(.05,10,8),std({color:o.b}),c.hat,e*.33,-.64,.33)}};
NK.WEAR={
  hachi:[Fk('#c8372f','#f0d0c0','yabane','#fff',{bel:'#3a5a8a',f:.08}),['eri',{a:'#f0c95a',b:'#d8902f'}],KE('#3a6aa8','#fff','kasuri')],
  mike:[Fk('#3f8a6a','#e8f8d8','ume','#fff',{f:.12,suso:'#fff'}),['eri',{a:'#fff',b:'#e8b0a0'}],['bou',{k:'zukin',a:'#c8482f',b:'#fff'}]],
  sabi:[Fk('#6a5a7a','#8a7a9a','shima','#fff',{f:.09,bel:'#c8a050'}),['mant',{a:'#8a4a3a',b:'#a86a4a',pat:'kasuri',fuchi:'#fff',tome:'#f0c95a'}],['megane'],KE('#8a4a3a','#fff','kasuri')],
  saba:[Fk('#5a6474','#6a7484','muji','#a8b0bc',{bel:'#3a2a24',kin:1}),['eri',{a:'#8a2f2a',b:'#5a1a1a'}],Z('ookami','#5a6474','#c8ccd4')],
  siam:[Fk('#a8c8f0','#fff','mame','#fff',{f:.17,suso:'#fff'}),['amikomi',{a:'#f0c95a',b:'#e0607a'}],['kazari',{k:'kan',c:['#fff','#a8d8ff','#f0c95a']}]],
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
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
