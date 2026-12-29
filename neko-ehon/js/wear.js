/* だれが、何を着るか（第1話の役） */
'use strict';
NK.WEAR={
  boss:[['kimono',{a:'#2f4a78',b:'#dfe8f4',pat:'kasuri',obi:'#8a5a2c',himo:'#f2d489'}],['haori',{a:'#7a4a2a',b:'#94643c',pat:'shima',eri:'#3f2616'}]],
  chatora:[['kimono',{a:'#2f7f86',b:'#eaf6ee',pat:'nami',obi:'#e9c25a',himo:'#c8372f'}],['kasa']],
  kuro:[['kimono',{a:'#4d5a49',b:'#7c8c70',pat:'shima',obi:'#201c1a',himo:'#c8a24a'}],['eri',{a:'#cf3b30',b:'#7d1a18'}]],
  shiro:[['kimono',{a:'#f3a9b8',b:'#fff4f4',c:'#e0566e',pat:'ume',obi:'#c23a55',himo:'#ffe08a'}],['hana',{a:'#e84a62'}]],
  mike:[['kimono',{a:'#f0c04a',b:'#a8482f',pat:'yabane',obi:'#7a2f45',himo:'#f7e3a8'}],['kake',{a:'#fff5e2',b:'#c94f36'}]],
  hachi:[['kimono',{a:'#fbf7ea',b:'#3f9a63',pat:'ichimatsu',eri:'#2f7a4c',obi:'#2f7a4c',himo:'#fff'}],['hachimaki',{a:'#d8382e',b:'#fff',pat:'mame'}]],
  sabi:[['kimono',{a:'#8a7aa8',b:'#cfc2e4',pat:'mame',obi:'#4a3a62',himo:'#e8c86a'}],['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f0b53c',x:-.33}]],
  siam:[['kimono',{a:'#d9f0fa',b:'#6fb7dc',pat:'nami',eri:'#2f7fb4',obi:'#3a8fc0',himo:'#ffe28a'}],['kanmuri']],
  saba:[['kimono',{a:'#e6e2d6',b:'#b8b2a2',pat:'shima',obi:'#c8372f',himo:'#fff'}],['haori',{a:'#23408c',b:'#5d7fd0',pat:'uroko',eri:'#f6efdc'}],['hachimaki',{a:'#f8f4e8',b:'#23408c',pat:'mame'}]],
  hai:[['kimono',{a:'#3c4a5c',b:'#5a6c84',pat:'shima',obi:'#c9b27a',himo:'#fff'}],['haori',{a:'#8d9a5e',b:'#a8b478',pat:'kasuri',eri:'#4c5630'}],['boshi',{a:'#2a2d33',b:'#c9a24a'}],['megane']],
  chashiro:[['kimono',{a:'#f6c9a0',b:'#fff3e0',pat:'mame',obi:'#a8482f',himo:'#fff'}],['kake',{a:'#c8402f',b:'#8a221a',ji:'団'}]],
  koge:[['karasu']]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
