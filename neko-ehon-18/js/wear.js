/* 第18話の衣装：旅の6匹・神さま・十二支のきぐるみ・里の人 */
'use strict';
{
const E=(k,a,b)=>['eto',{k,a,b}],Z=(k,a,b)=>['zukin2',{k,a,b}],K=(a,b,pat,obi,x={})=>['kimono',{a,b,pat,obi,...x}];
NK.WEAR={
  boss:[K('#2f5a8a','#7ab0d8','shima','#f0c95a'),['haori',{a:'#a83a2a',b:'#c85a3a',pat:'uroko'}],['hachimaki',{a:'#fff',b:'#c8372f',pat:'shima'}]],
  chatora:[K('#e0a030','#fff0b8','ichimatsu','#3a6a4a'),['hachimaki',{a:'#c8372f',b:'#fff',pat:'mame'}]],
  kuro:[K('#4a4a7a','#8a8ac8','nami','#c8b0e0'),['eri',{a:'#7a7ac0',b:'#4a4a8a'}]],
  shiro:[K('#e87a94','#fff','ume','#3a6a8a'),['eri',{a:'#fff',b:'#f0c0cc'}],['kazari',{k:'ribon',a:'#c8372f',b:'#f0c95a',x:.16}]],
  mike:[K('#3f8a6a','#d8f0c8','yabane','#f0a03a'),['kake',{a:'#fff8ea',b:'#f0a03a'}]],
  hachi:[K('#3aa0b8','#e8fbff','kasuri','#f0c95a'),['eri',{a:'#f0c95a',b:'#e08a2a'}]],
  sabi:[K('#fffaf0','#f0dcb0','muji','#c8372f',{eri:'#c8372f'}),['haori',{a:'#fff',b:'#f0e0c0',pat:'nami',eri:'#f0c95a'}],['kanmuri']],
  siam:[K('#fff','#fff','muji','#d8303a',{eri:'#d8303a'}),['kazari',{k:'ribon',a:'#d8303a',b:'#fff'}]],
  saba:[K('#5a6a7a','#a8b8c8','shima','#2a3a4a'),['hachimaki',{a:'#2a5a8a',b:'#fff',pat:'nami'}]],
  hai:[K('#7a6a5a','#c8b8a0','kasuri','#3a5a6a'),['megane'],['boshi',{a:'#3a3a4a',b:'#c8a050'}]],
  chashiro:[K('#d88a4a','#ffe8c0','mame','#7a3a2a'),['kake',{a:'#fff',b:'#d8604a'}]],
  koge:[K('#a84a6a','#f8d0dc','ume','#f0c95a'),['kake',{a:'#fff6ee',b:'#a84a6a'}]],
  cream:[['fuku',{a:'#a8a8b4',b:'#c0c0cc',pat:'muji',eri:'#e8e8f0'}],Z('nezumi','#a8a8b4','#f4b8c0')],
  ushi:[['fuku',{a:'#fff',b:'#3a3438',pat:'mame',eri:'#f4ead0',bel:'#c8372f'}],E('ushi','#3a3438','#f4b8b0')],
  hyou:[['fuku',{a:'#f0a83a',b:'#3a2a1a',pat:'yabane',eri:'#fff4dc'}],E('tora','#f0a83a','#fff0d0')],
  abi:[['fuku',{a:'#fff',b:'#f8d8e0',pat:'mame',eri:'#f8c0cc'}],E('usagi','#fffaf4','#f4a8b8')],
  gin:[['fuku',{a:'#3f9a7a',b:'#8ad8b0',pat:'uroko',eri:'#f0c95a'}],E('tatsu','#3f9a7a','#f08a3a')],
  lilac:[['fuku',{a:'#a8c86a',b:'#6a9a3a',pat:'uroko',eri:'#f0f0c0'}],E('hebi','#8ab84a','#d8e88a')],
  kinme:[['fuku',{a:'#a8703a',b:'#c88a4a',pat:'muji',eri:'#4a2a1a',bel:'#c8372f'}],E('uma','#a8703a','#4a2a1a')],
  ginge:[['fuku',{a:'#fffaf0',b:'#e8dcc8',pat:'nami',eri:'#fff'}],E('hitsuji','#fffaf0','#f0c0b0')],
  kemuri:[['fuku',{a:'#8a5a3a',b:'#a8744a',pat:'muji',eri:'#f0c8a0'}],Z('saru','#8a5a3a','#f4c0a0')],
  usumike:[['fuku',{a:'#fff',b:'#f0d0c0',pat:'uroko',eri:'#e0405a'}],Z('tori','#fffaf4','#e0303a')],
  tare:[['fuku',{a:'#d8a868',b:'#e8c088',pat:'muji',eri:'#fff',bel:'#c8372f',kin:1}],Z('inu','#d8a868','#a8703a')],
  kijishiro:[['fuku',{a:'#7a5238',b:'#96694a',pat:'shima',eri:'#d8b890'}],Z('buta','#7a5238','#e8a898')]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
