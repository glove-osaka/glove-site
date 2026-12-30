/* 第6話の衣装：かぐや姫・竹取の夫婦・空とぶ少年・星の少女・船大工・月の使い・星の博士・村のみんな */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI,FU=(a,b,pat,obi,himo,eri)=>['kimono',{a,b,pat,obi,himo,...(eri?{eri}:{})}];
const hoshiS=(r=.085)=>{const t=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?r*.42:r;i?t.lineTo(Co(a)*q,S(a)*q):t.moveTo(Co(a)*q,S(a)*q)}return new T.ExtrudeGeometry(t,{depth:.03,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1})};
/* 月のかんむり */
KI.tsukikan=(c,o)=>{const{M}=NK.KH,h=c.hat,y=new T.MeshStandardMaterial({color:o.a||'#ffe9a0',emissive:o.e||'#ffc94a',emissiveIntensity:.55,roughness:.4}),s=new T.Shape();s.absarc(0,0,.26,.5,PI*2-.5,false);s.absarc(.117,0,.187,PI*2-.78,.78,true);M(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:24}),y,h,.0,.74,-.04,0,0,PI/2+.0);const b=M(new T.TorusGeometry(.44,.022,8,40),y,h,0,.33,-.03,PI/2+.12);b.scale.set(1.05,1.02,1);for(const e of[-1,1])M(hoshiS(),y,h,e*.30,.44,.30,0,e*.5,0)};
/* 羽かざりの三角ぼうし・星のとんがりぼうし */
KI.hanebou=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.95});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.36),m,h,0,.06,-.05,-.2);s.scale.set(1.05,1.1,1.05);const r=M(new T.TorusGeometry(.45,.06,10,36),m,h,0,.34,-.04,PI/2-.2);r.scale.set(1.05,1.12,1);const f=M(new T.SphereGeometry(.10,12,10),std({color:o.b}),h,.34,.66,-.16,-.5,0,-.35);f.scale.set(.42,2.6,.16)};
KI.tongari=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.9});M(new T.ConeGeometry(.36,.78,28),m,h,0,.76,-.08,-.14);const b=M(new T.TorusGeometry(.38,.06,10,36),std({color:o.b}),h,0,.42,-.04,PI/2-.14);b.scale.set(1.05,1.02,1);const y=std({color:'#ffe27a',emissive:'#ffb020',emissiveIntensity:.5});for(const[x,z,yy]of[[0,.24,.62],[-.16,.16,.80],[.13,.10,.94]])M(hoshiS(.07),y,h,x,yy,z-.02,-.35);M(new T.SphereGeometry(.07,12,10),y,h,0,1.16,-.14)};
NK.WEAR={
  shiro:[FU('#fff6fb','#f7c0dc','ume','#a86ad0','#ffe9a0','#e88ab8'),['haori',{a:'#ffd9ea',b:'#fff',pat:'nami',eri:'#c79adf'}],['tsukikan',{}]],
  boss:[FU('#8a9a5a','#c8d08a','shima','#5a3a22','#ffe9b0'),['haori',{a:'#4f7a4a',b:'#7fa86a',pat:'kasuri',eri:'#e8dca0'}],['kazari',{k:'zukin',a:'#c9b27a',b:'#8a7040',pat:'kasuri'}]],
  sabi:[FU('#8a7aa8','#cfc2e4','mame','#4a3a62','#e8c86a'),['zukin',{a:'#6d3f86',b:'#c79adf',pat:'ume'}],['hana',{a:'#f29ab4',x:-.33}]],
  hachi:[FU('#4fa05a','#cfe8a0','uroko','#7a4a2c','#ffe9a0'),['hanebou',{a:'#3f8a4a',b:'#e0465e'}]],
  chatora:[FU('#c8483a','#ffe0b0','yabane','#23408c','#ffe9a0'),['haori',{a:'#23408c',b:'#5d7fd0',pat:'nami',eri:'#f2c14a'}],['hachimaki',{a:'#fff8ea',b:'#e0465e',pat:'muji'}]],
  kuro:[FU('#3a4a7c','#8fa4dc','kasuri','#e8a13a','#fff'),['kazari',{k:'zukin',a:'#23346a',b:'#ffe27a',pat:'mame'}]],
  mike:[FU('#f2a07a','#fff0e0','mame','#5f8f8a','#fff'),['kake',{a:'#fff5e2',b:'#d8577a',ji:'星'}],['kazari',{k:'ribon',a:'#d8577a',x:.2}]],
  siam:[FU('#eaf2fb','#b8cdf0','nami','#8a9ae0','#ffe9a0'),['tsukikan',{a:'#f4f8ff',e:'#8fb4ff'}],['hane',{a:'#f4f8ff',t:.9}]],
  hai:[FU('#3c4a7c','#6c80b8','shima','#e9c25a','#fff'),['megane'],['tongari',{a:'#2f3a78',b:'#ffe27a'}]],
  saba:[FU('#a8a29a','#8a847c','kasuri','#6a5a4a','#e8dcc0'),['hachimaki',{a:'#d8d0c0',b:'#6a5a4a',pat:'mame'}]],
  chashiro:[FU('#f6c9a0','#fff3e0','mame','#a8482f','#fff')],
  koge:[FU('#c98aa8','#fbe6ee','ume','#6a4a7a','#ffe9a0'),['kazari',{k:'zukin',a:'#a8527a',b:'#f4c4d8',pat:'mame'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k])};
}
