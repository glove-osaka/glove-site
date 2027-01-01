/* 第30話の衣装：としょかんの せいふく（24匹）と、むかしの お話の 衣装への きがえ（衣装の 中身は kifuku.js） */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI,WR=NK.WR;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}];
/* むねの 本の しるし と、しおりの リボン */
KI.hon30=(c,o)=>{const{M,std,surf}=NK.KH,[k,g]=NK.cv(128,128);g.fillStyle=o.a;g.beginPath();g.moveTo(64,38);g.quadraticCurveTo(36,20,10,34);g.lineTo(10,96);g.quadraticCurveTo(36,82,64,100);g.quadraticCurveTo(92,82,118,96);g.lineTo(118,34);g.quadraticCurveTo(92,20,64,38);g.fill();g.strokeStyle='rgba(60,30,50,.5)';g.lineWidth=5;g.beginPath();g.moveTo(64,40);g.lineTo(64,98);g.stroke();M(new T.PlaneGeometry(.24,.24),new T.MeshStandardMaterial({map:NK.tex(k),transparent:true,roughness:.9}),c.out,0,.46,.475,-.10)};
/* がくしの ぼうし */
KI.gaku=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85}),g=std({color:'#f0c95a',metalness:.6,roughness:.35,envMap:NK.env});const s=M(new T.SphereGeometry(.49,30,14,0,PI*2,0,PI*.30),m,h,0,.05,-.05,-.14);s.scale.set(1.04,1.04,1.04);const b=M(NK.box(.78,.045,.78),m,h,0,.585,-.10,-.14,PI/4,0);M(new T.SphereGeometry(.04,10,8),g,h,0,.62,-.10);const L=[new T.Vector3(0,.62,-.10),new T.Vector3(.22,.63,.02),new T.Vector3(.43,.57,.05),new T.Vector3(.45,.40,.07)];NK.KH.tube(L,.014,g,h);const q=M(new T.ConeGeometry(.045,.15,10),g,h,.452,.34,.072)};
const sf=(a,b,p,e,hat)=>[Fk(a,b,p,'#fff8ea',{btn:'#f0c95a',f:.07}),['mant',{a:'#5a3a7a',b:'#74529a',fuchi:'#f0cf82',tome:e,y:-.5}],['hon30',{a:'#fff6d8'}],hat];
const bo=(k,a,b,x={})=>['bou',{k,a,b,...x}],ga=a=>['gaku',{a}];
NK.WEAR={
  boss:sf('#8a5a3a','#b88a5c','shima','#e0503a',bo('cas','#5a3a7a','#3e2658')),
  hachi:sf('#4a8ac8','#8ab8e4','ichimatsu','#ffd04a',bo('beret','#4a8ac8','#fff')),
  mike:sf('#e0788a','#f8c0c8','ume','#fff',bo('beret','#e0607a','#fff')),
  chatora:sf('#5aa06a','#a8d4a8','mame','#f0a03a',bo('nitto','#5a3a7a','#f0cf82')),
  kuro:sf('#4a4a68','#6a6a90','muji','#c8d0f0',ga('#3a2a54')),
  shiro:sf('#b898e0','#e0d0f8','ume','#fff',bo('bonnet','#b898e0','#fff')),
  lilac:[Fk('#8a5ac8','#c8a8f0','yabane','#f0cf82',{f:.18,suso:'#f0cf82'}),['mant',{a:'#4a2a80',b:'#6a48a8',pat:'mame',c:'#f0cf82',fuchi:'#f0cf82',tome:'#5ae0e0',y:-.72}],['lei',{c:['#f0c95a','#fff','#8ad0e0']}],bo('veil','#d8c0fa','#e0507a')],
  hai:[Fk('#5a6a8a','#7a8cae','kasuri','#fff',{btn:'#f0c95a'}),['mant',{a:'#5a3a7a',b:'#74529a',fuchi:'#f0cf82',tome:'#f0c95a',y:-.55}],['megane'],ga('#3a2a54')],
  sabi:sf('#a8603a','#d8a070','kasuri','#8ac0a0',bo('zukin','#5a3a7a','#f0cf82')),
  siam:sf('#6ab0d0','#c8e8f4','nami','#fff',['kazari',{k:'ribon',a:'#5a3a7a',b:'#f0cf82'}]),
  saba:sf('#5a7a98','#a0b8cc','shima','#e0a03a',bo('cas','#5a7a98','#3e5a74')),
  chashiro:sf('#e08a4a','#ffd8b0','mame','#fff',bo('nitto','#e08a4a','#fff')),
  koge:sf('#7a5a4a','#a88a74','ichimatsu','#8ad0a0',bo('beret','#5a3a7a','#fff')),
  cream:sf('#f0a890','#ffe4d8','mame','#fff',['kazari',{k:'ribon',a:'#e0607a',b:'#fff'}]),
  abi:sf('#d8703a','#f4b48a','yabane','#4ab0a0',bo('beret','#4a90a0','#fff')),
  usumike:sf('#e8a0c0','#fff0f6','ume','#fff',bo('bonnet','#e8a0c0','#fff')),
  gin:sf('#5a6aa8','#98a4d4','uroko','#f0c95a',bo('topp','#3a2a54','#f0cf82')),
  hyou:sf('#d8a030','#f8dc90','ichimatsu','#e0503a',ga('#3a2a54')),
  ginge:sf('#70a0b8','#c8e0ec','nami','#fff',bo('nitto','#70a0b8','#fff')),
  kemuri:sf('#3a5a5a','#6a9090','kasuri','#f0a04a',['megane']),
  kijishiro:sf('#7a9a4a','#c0d490','shima','#fff',bo('mugi','#5a3a7a')),
  kinme:sf('#f0c040','#fff0b0','mame','#5ab0e0',['kazari',{k:'kan',c:['#f0cf82','#fff','#8ac8f0']}]),
  ushi:sf('#4a4a58','#8a8a98','shima','#fff',bo('beret','#4a4a58','#fff')),
  tare:sf('#70c0b0','#d0f0e8','mame','#f08a6a',bo('nitto','#f08a6a','#fff'))
};
/* お話ごとの 衣装：だれが、どの せかいへ 行くか */
const W=NK.WR30={chatora:WR[1].chatora,saba:WR[1].saba,cream:[['kimono',{a:'#f4b0a0',b:'#fff4e8',c:'#e0607a',pat:'ume',obi:'#5aa0a8',himo:'#ffe08a'}],['hana',{a:'#ff9a7a'}]],
  shiro:WR[20].shiro,kinme:WR[20].kinme,tare:WR[20].tare,
  kuro:WR[21].kuro,hyou:WR[21].hyou,sabi:WR[21].sabi,
  hachi:WR[22].hachi,gin:WR[22].gin,koge:WR[22].koge,
  mike:WR[23].mike,usumike:WR[23].usumike,chashiro:WR[23].chashiro,
  hai:WR[24].hai,ginge:WR[24].ginge,ushi:WR[24].ushi,
  abi:WR[26].abi,kemuri:WR[26].kemuri,siam:WR[26].siam,
  boss:WR[27].boss,kijishiro:WR[27].kijishiro};
/* きがえ：それぞれの 服を 一度 作ったら とっておき、つけかえる */
const KT={},G=c=>[c.out,c.hat,...c.arms],now={};
const toru=(c,n)=>{const k=KT[n],r={L:G(c).map((g,i)=>g.children.filter(o=>!k.moto[i].includes(o))),h:c.hago};G(c).forEach((g,i)=>r.L[i].forEach(o=>g.remove(o)));return r},tsuke=(c,r)=>{G(c).forEach((g,i)=>r.L[i].forEach(o=>g.add(o)));c.hago=r.h};
const tsukuru=(n,m)=>{const c=NK.cats[n],k=KT[n];if(k[m])return;const o=toru(c,n);c.hago=undefined;NK.wear(c,m==='W'?W[n]:NK.WEAR[n]);k[m]=toru(c,n);tsuke(c,o)};
NK.kigae=(L,m)=>{for(const n of L){const q=m==='W'&&!W[n]?'L':m;if(now[n]===q)continue;tsukuru(n,q);const c=NK.cats[n];toru(c,n);tsuke(c,KT[n][q]);now[n]=q}};
/* つぎの ページの 服を、読んで いる あいだに 一匹ずつ 用意する */
NK.kigaeMae=async L=>{for(const n of L)if(W[n]&&!KT[n].W){await NK.wait(.45);tsukuru(n,'W')}};
NK.wearAll=()=>{for(const n in NK.WEAR){const c=NK.cats[n];KT[n]={moto:G(c).map(g=>g.children.slice())};NK.wear(c,NK.WEAR[n]);KT[n].L=toru(c,n);tsuke(c,KT[n].L);now[n]='L'}NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
