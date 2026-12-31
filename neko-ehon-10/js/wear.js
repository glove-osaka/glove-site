/* 第10話の衣装：砂漠の国（旅人・市場の人・水売り・隊商・踊り子・仕立屋・学者 ほか） */
'use strict';
NK.WEAR={
  boss:[['fuku',{a:'#c89a5a',b:'#e4c48a',pat:'shima',eri:'#8a5a2c',bel:'#8a3a2a',sode:.175,f:.08}],['bou',{k:'turban',a:'#f0dcb0',b:'#c8803a',j:'#c8372f'}]],
  chashiro:[['fuku',{a:'#7ac4c0',b:'#fff',pat:'mame',eri:'#fff',bel:'#e0785a',sode:.17}],['bou',{k:'fez',a:'#d8483a'}]],
  koge:[['fuku',{a:'#d87a9a',b:'#ffe0ea',pat:'uroko',eri:'#f0c95a',f:.10,suso:'#f0c95a'}],['bou',{k:'veil',a:'#f4b8cc',b:'#c8487a'}]],
  chatora:[['fuku',{a:'#f4ead4',b:'#e0cfa8',pat:'shima',eri:'#c8803a',bel:'#3f7a8a',sode:.175}],['vest',{a:'#3f7a8a',b:'#6aa4b0',pat:'kasuri'}],['bou',{k:'turban',a:'#fff6e4',b:'#3f7a8a',j:'#f0c95a'}]],
  hai:[['fuku',{a:'#8a7a9a',b:'#a898b8',pat:'kasuri',eri:'#e4dcc8',sode:.18}],['megane'],['bou',{k:'zukin',a:'#6a5a7a',b:'#8a7a9a'}]],
  kuro:[['fuku',{a:'#5a3f8a',b:'#8a6abc',pat:'ichimatsu',eri:'#f0c95a',bel:'#f0c95a',sode:.18}],['vest',{a:'#23204a',b:'#3a3470',pat:'mame'}],['bou',{k:'fez',a:'#5a2f7a'}]],
  saba:[['fuku',{a:'#3f8a6a',b:'#7abf9a',pat:'uroko',eri:'#f0c95a',bel:'#f0c95a',sode:.18}],['vest',{a:'#1f4a3a',b:'#33684f',pat:'mame'}],['bou',{k:'fez',a:'#1f6a4a'}]],
  mike:[['fuku',{a:'#f0905a',b:'#ffe4c0',pat:'ume',eri:'#fff',f:.10,suso:'#c8482f'}],['bou',{k:'veil',a:'#ffd8a0',b:'#e0563a'}]],
  siam:[['fuku',{a:'#4f9ac8',b:'#c4e8fa',pat:'nami',eri:'#f0c95a',f:.13,suso:'#f0c95a',bel:'#f0c95a'}],['bou',{k:'veil',a:'#bfe6fb',b:'#2f7ac8'}],['hane',{a:'#c8ecff',t:.7}]],
  hachi:[['fuku',{a:'#e8c04a',b:'#fff0b8',pat:'yabane',eri:'#fff',bel:'#c8372f',sode:.17}],['bou',{k:'turban',a:'#c8372f',b:'#f0c95a',j:'#fff'}]],
  shiro:[['fuku',{a:'#a8d88a',b:'#f0fae0',pat:'ume',eri:'#fff',f:.10,suso:'#5f9a4a'}],['bou',{k:'veil',a:'#e4f6d4',b:'#4f9a5a'}]],
  sabi:[['fuku',{a:'#a85a4a',b:'#d89a7a',pat:'kasuri',eri:'#f0c95a',sode:.18,f:.09}],['zukin',{a:'#6a3a5a',b:'#b87aa0',pat:'uroko'}],['bou',{k:'zukin',a:'#6a3a5a',b:'#f0c95a'}]]
};
/* くろキジの服は、ぬがせられるように、別に覚えておく */
NK.wearAll=()=>{const b=NK.cats.boss,n0=b.arms.map(a=>a.children.length);for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72);b.sode=[];b.arms.forEach((a,i)=>b.sode.push(...a.children.slice(n0[i])));
 /* 王さまの支度：かんむり・マント（はずせる） */
 const T=THREE,me=NK.me,mt=NK.mt,g=mt('#f2c94a',{metalness:.75,roughness:.26,envMap:NK.env,envMapIntensity:1.1}),K=new T.Group();const r=me(new T.CylinderGeometry(.35,.33,.17,34,1,true),g,K,0,.47,-.04,-.08);r.material.side=2;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,q=me(new T.ConeGeometry(.08,.24,4),g,K,Math.sin(a)*.35,.65,Math.cos(a)*.35-.05,0,a,0);q.scale.z=.4;NK.FD.tama(.042,mt(['#e0465e','#46b8e8','#5fc47a'][i%3],{roughness:.12}),1,K).position.set(Math.sin(a)*.35,.79,Math.cos(a)*.35-.05)}
 K.visible=false;b.hat.parent.add(K);b.kan=K;b.osama=m=>{/* m: 'tabi' 旅人 / 'ou' 王 / 'hadaka' はだか */b.out.visible=m!=='hadaka';b.hat.visible=m==='tabi';K.visible=m!=='tabi';b.sode.forEach(s=>s.visible=m!=='hadaka');b.furBody.uniforms.uLen.value=m==='hadaka'?.05:.02;if(b.pan)b.pan.visible=m==='hadaka';if(b.man)b.man.visible=m==='ou'};
 /* 赤いマント（王） と ハートのパンツ */
 const {wrap,kire}=NK.KH,man=b.man=new T.Group(),mm=kire('#b8283a','#e0a040','ume','#ffe08a',5,4);const w=new T.Mesh(wrap(.75,Math.PI*2-.75,-.80,.90,.15,40,12,.14),mm);man.add(w);for(let i=0;i<18;i++){const a=i/18*Math.PI*2;NK.FD.tama(.085,i%3?'#fff8ee':'#3a2a26',1,man).position.set(Math.sin(a)*.33,.95-.05*Math.cos(a),Math.cos(a)*.31+.04)}man.visible=false;b.out.parent.add(man);
 const[k,c]=NK.cv(128,128);c.fillStyle='#fffaf4';c.fillRect(0,0,128,128);c.fillStyle='#e0465e';for(let y=0;y<3;y++)for(let x=0;x<3;x++){const X=x*44+(y%2)*22+14,Y=y*44+18;c.beginPath();c.moveTo(X,Y+12);c.bezierCurveTo(X-18,Y-2,X-8,Y-14,X,Y-5);c.bezierCurveTo(X+8,Y-14,X+18,Y-2,X,Y+12);c.fill()}const pan=b.pan=new T.Mesh(wrap(-Math.PI,Math.PI,-.90,-.30,.05,44,8,.03),new T.MeshStandardMaterial({map:NK.tex(k,6,2),side:2,roughness:1}));pan.visible=false;pan.castShadow=true;b.out.parent.add(pan)};
