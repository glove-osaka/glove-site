/* 第5話の衣装：花咲かじいさん・アリ・キリギリス・アヒルの子・ちょうちょ・白鳥・もぐら・花の子 */
'use strict';
{
const FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
NK.WEAR={
  boss:[FU('#fbeef0','#f29ab4','ume','#6a8f5a','#ffe9a0'),['haori',{a:'#7a9a5e',b:'#a8c07a',pat:'kasuri',eri:'#4c6a3a'}],['kazari',{k:'zukin',a:'#f7c4d2',b:'#fff',pat:'mame'}]],
  kuro:[FU('#aab2bc','#e4e9ee','mame','#f2a53a','#fff'),['zukin2',{k:'ahiru',a:'#9aa3ae'}],['hane',{a:'#b4bcc6'}]],
  chatora:[FU('#8cc65a','#e8f6c0','shima','#e2782c','#ffe9a0'),['zukin2',{k:'kirigirisu',a:'#7cba4c',b:'#4f8a34'}],['hane',{a:'#d4f0a0',t:.7}]],
  mike:[FU('#c8553a','#fbe0c8','yabane','#4a2f22','#ffe9a0'),['zukin2',{k:'ari',a:'#5a3a2c',b:'#e8a13a'}]],
  hachi:[FU('#3f86b0','#e0f0fa','ichimatsu','#4a2f22','#ffe9a0'),['zukin2',{k:'ari',a:'#5a3a2c',b:'#f2c14a'}]],
  shiro:[FU('#f7c0dc','#fff4fa','ume','#a86ad0','#fff'),['zukin2',{k:'ari',a:'#fbe4f0',b:'#f29ac8'}],['hane',{a:'#f7a9d8',t:.85}]],
  sabi:[FU('#8a7aa8','#cfc2e4','mame','#4a3a62','#e8c86a'),['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f29ab4',x:-.33}]],
  siam:[FU('#fbfdff','#cfe4f2','nami','#9ac4e0','#ffe9a0'),['zukin2',{k:'ahiru',a:'#ffffff'}],['hane',{a:'#ffffff'}]],
  saba:[FU('#e6e2d6','#b8b2a2','shima','#c8372f','#fff'),['haori',{a:'#23408c',b:'#5d7fd0',pat:'uroko',eri:'#f6efdc'}],['hachimaki',{a:'#f8f4e8',b:'#23408c',pat:'mame'}]],
  hai:[FU('#3c4a5c','#5a6c84','shima','#c9b27a','#fff'),['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['megane']],
  chashiro:[FU('#f6d06a','#fff8dc','mame','#5f8f4a','#fff'),['zukin2',{k:'hanabira',a:'#f2a03a',b:'#ffd84a'}]],
  koge:[FU('#a87a5a','#e8cdb0','kasuri','#5a3a22','#ffe9a0'),['zukin2',{k:'nezumi',a:'#6a4a38',b:'#f0b8a8'}],['kake',{a:'#6f8f5a',b:'#4c6a3a'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
