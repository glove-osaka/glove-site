/* 第3話の衣装：桃太郎・いぬ・さる・きじ・豆の子・鬼・村のみんな */
'use strict';
{
const FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
NK.WEAR={
  chatora:[FU('#fbf3e0','#e8a13a','yabane','#c8372f','#ffe9a0'),['haori',{a:'#c8372f',b:'#f2c14a',pat:'uroko',eri:'#f2c14a'}],['hachimaki',{a:'#fff8ea',b:'#e0465e',pat:'muji'}],['kazari',{k:'momo'}]],
  mike:[FU('#8cc06a','#f6f2c8','mame','#b8552f','#ffe9a0'),['kake',{a:'#fff5e2',b:'#5f8f4a',ji:'豆'}],['kazari',{k:'ha'}]],
  hachi:[FU('#4f86c0','#dcebf8','ichimatsu','#f2c14a','#fff'),['zukin2',{k:'inu',a:'#f3e4c8',b:'#8a5a34'}],['eri',{a:'#cf3b30',b:'#7d1a18'}]],
  kuro:[FU('#8a5a34','#c99a5a','shima','#c8372f','#ffe08a'),['zukin2',{k:'saru',a:'#9a6a40',b:'#f2c9a0'}]],
  shiro:[FU('#3f9a7a','#e8f4d8','uroko','#e0465e','#ffe08a'),['zukin2',{k:'kiji',a:'#2f8a6a',b:'#e9b44c'}],['shippo',{c:['#2f8a6a','#e9b44c','#e0465e']}]],
  boss:[FU('#f2b63a','#2a211c','shima','#5a3a22','#ffe9b0','#5a3a22'),['zukin2',{k:'oni',a:'#d9482f'}]],
  sabi:[FU('#8a7aa8','#cfc2e4','mame','#4a3a62','#e8c86a'),['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f0b53c',x:-.33}]],
  siam:[FU('#d9f0fa','#6fb7dc','nami','#3a8fc0','#ffe28a','#2f7fb4'),['kazari',{k:'ribon',a:'#6fb7dc',x:.2}]],
  saba:[FU('#e6e2d6','#b8b2a2','shima','#c8372f','#fff'),['haori',{a:'#23408c',b:'#5d7fd0',pat:'uroko',eri:'#f6efdc'}],['hachimaki',{a:'#f8f4e8',b:'#23408c',pat:'mame'}]],
  hai:[FU('#3c4a5c','#5a6c84','shima','#c9b27a','#fff'),['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['megane']],
  chashiro:[FU('#f6c9a0','#fff3e0','mame','#a8482f','#fff'),['kake',{a:'#c8402f',b:'#8a221a',ji:'福'}]],
  koge:[FU('#c98aa8','#fbe6ee','ume','#6a4a7a','#ffe9a0'),['kazari',{k:'zukin',a:'#a8527a',b:'#f4c4d8',pat:'mame'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
