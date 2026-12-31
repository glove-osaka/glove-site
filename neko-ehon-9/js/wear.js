/* 第9話の衣装：雪のふる石だたみの町（はたおり娘・点灯夫・新聞くばり・パン屋・くつ屋・えんとつそうじ ほか） */
'use strict';
NK.WEAR={
  shiro:[['fuku',{a:'#8fb0dc',b:'#fff',pat:'mame',eri:'#fff',bel:'#5a78a8',f:.10,suso:'#fff'}],['kake',{a:'#fffaf0',b:'#c8d8ee'}],['bou',{k:'bonnet',a:'#fff6ee',b:'#fff'}]],
  hachi:[['fuku',{a:'#a87a4a',b:'#8a5e34',pat:'kasuri',eri:'#f3e4c4',btn:'#3a2a1c'}],['eri',{a:'#d84a3a',b:'#8a1f1a'}],['bou',{k:'cas',a:'#6a7a8a',b:'#4a5866',pat:'kasuri'}]],
  kuro:[['fuku',{a:'#3a4664',b:'#525f82',pat:'shima',eri:'#c8d0e4',btn:'#e8c86a'}],['mant',{a:'#23304e',b:'#3a4a70',fuchi:'#56679a',tome:'#e8c86a',y:-.45}],['bou',{k:'topp',a:'#20283c',b:'#e8a13a'}]],
  mike:[['fuku',{a:'#f7d9b8',b:'#fff6e8',pat:'shima',eri:'#fff',f:.08}],['kake',{a:'#fffdf6',b:'#e0785a'}],['bou',{k:'beret',a:'#fffaf0'}]],
  boss:[['fuku',{a:'#5f7a5a',b:'#7f9a72',pat:'ichimatsu',eri:'#e8dcc0',btn:'#4a3220'}],['kake',{a:'#8a5a34',b:'#5a3820'}],['megane'],['bou',{k:'nitto',a:'#8a3a3a',b:'#e8dcc0',pat:'shima'}]],
  chatora:[['fuku',{a:'#4a4a52',b:'#5c5c66',pat:'kasuri',eri:'#d8d0c4',btn:'#c8a050',bel:'#2a2624',kin:1}],['bou',{k:'topp',a:'#2c2a2e',b:'#c8372f'}]],
  koge:[['fuku',{a:'#e08a94',b:'#fff0ee',pat:'ume',eri:'#fff',f:.10,suso:'#fff0ee'}],['bou',{k:'zukin',a:'#a8485a',b:'#fff'}]],
  chashiro:[['fuku',{a:'#f2c25a',b:'#fff6d8',pat:'shima',eri:'#fff',btn:'#a8482f'}],['bou',{k:'cas',a:'#c8763a',b:'#8a4a24'}]],
  saba:[['fuku',{a:'#4f86a0',b:'#7fb0c4',pat:'uroko',eri:'#e8f2f6',btn:'#fff',bel:'#23404e',kin:1}],['eri',{a:'#f0ead8',b:'#b8ae94'}]],
  sabi:[['fuku',{a:'#7a5a86',b:'#a486b0',pat:'ume',eri:'#f0e4f4',f:.09}],['zukin',{a:'#c8a4cc',b:'#7a5a86',pat:'kasuri'}],['megane'],['bou',{k:'bonnet',a:'#e4d0e8',b:'#fff'}]],
  siam:[['fuku',{a:'#c8485a',b:'#f0a0a8',pat:'uroko',eri:'#fff',bel:'#f0c95a',f:.16,suso:'#fff'}],['mant',{a:'#fff6f0',b:'#fff',fuchi:'#fff',tome:'#e0465e',y:-.10}],['kazari',{k:'ribon',a:'#c8485a',b:'#f0c95a',x:.16}]],
  hai:[['fuku',{a:'#5a4a3a',b:'#7a6650',pat:'shima',eri:'#fff',btn:'#f0c95a'}],['vest',{a:'#8a6a3a',b:'#a8854a',pat:'ichimatsu'}],['megane'],['boshi',{a:'#3a2f28',b:'#c8a050'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
