/* 第13話の衣装：長靴のねこ・きょじん・アリ・かぜ・かべ・ネズミ */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
/* 羽根つきの帽子 */
KI.hanebou=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85}),b=M(new T.CylinderGeometry(.62,.64,.035,40),m,h,0,.38,-.06,-.12,0,.08);const s=M(new T.SphereGeometry(.37,28,14,0,PI*2,0,PI*.5),m,h,0,.38,-.07,-.12);s.scale.y=.85;M(new T.CylinderGeometry(.375,.38,.085,32),std({color:o.b}),h,0,.43,-.07,-.12);for(let i=0;i<9;i++){const t=i/8,q=M(new T.SphereGeometry(.10-.05*t,12,8),std({color:o.c,roughness:1}),h,.34+.24*S(t*2.4),.50+.36*t,-.10-.34*t*t);q.scale.set(.55,1.1,.8)}};
/* 風：もこもこの雲と、くるりとした巻き毛 */
KI.kaze=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,m=std({color:o.a,roughness:1}),b=std({color:o.b,roughness:.8});for(let i=0;i<13;i++){const a=(i-6)/6*2.3;M(new T.SphereGeometry(.13-.02*(i%2),12,10),m,h,S(a)*.46,.27+.13*Co(a),Co(a)*.34-.08)}for(let i=0;i<7;i++)M(new T.SphereGeometry(.15,12,10),m,h,S(i*2.4)*.22,.46,Co(i*2.4)*.20-.08);const L=[];for(let i=0;i<=20;i++){const a=i/20*PI*3.2,r=.20*(1-i/23);L.push(new T.Vector3(.12+Co(a)*r,.78+S(a)*r,-.05))}tube(L,.030,b,h,60)};
/* かべ：れんがの箱 */
KI.kabe=(c)=>{const{M,std}=NK.KH,[k,g]=NK.cv(256,256);g.fillStyle='#d8cfc0';g.fillRect(0,0,256,256);const cs=['#b8705a','#c4806a','#a8604c','#cc8a72'];for(let y=0;y<6;y++)for(let x=-1;x<4;x++){g.fillStyle=cs[(x*3+y*5+8)%4];g.beginPath();g.roundRect(x*85+(y%2)*42+4,y*43+4,77,35,5);g.fill()}const m=std({map:NK.tex(k),roughness:.95}),o=c.out;const w=.96,h=.80,d=.84,y=.44;for(const[a,b,x,z,r]of[[w,h,0,d/2,0],[w,h,0,-d/2,PI],[d,h,w/2,0,PI/2],[d,h,-w/2,0,-PI/2]])M(new T.PlaneGeometry(a,b),m,o,x,y,z,0,r);const t=std({color:'#c8bca8',roughness:1});for(const e of[-1,1]){M(NK.box(w+.05,.07,.10),t,o,0,y+h/2,e*(d/2-.02));M(NK.box(.10,.07,d),t,o,e*(w/2-.02),y+h/2,0)}for(const e of[-1,1])for(const q of[-1,1])M(new T.SphereGeometry(.05,10,8),std({color:'#6fae52'}),o,e*.40+q*.03,y+h/2+.06,d/2-.02+q*.02)};
KI.kabebou=(c)=>{const{M,std}=NK.KH,h=c.hat,cs=['#b8705a','#c4806a','#a8604c'];const m=cs.map(q=>std({color:q,roughness:.95}));for(let i=0;i<9;i++){const a=(i-4)*.46;const b=M(NK.box(.19,.15,.13),m[i%3],h,S(a)*.45,.35+.02*(i%2),Co(a)*.40-.06,-.1,a,0)}for(let i=0;i<4;i++)M(NK.box(.19,.15,.15),m[(i+1)%3],h,(i%2-.5)*.22,.50,(i>1?.12:-.10)-.06)};
/* つりズボン */
KI.tsuri=(c,o)=>{const{wrap,M,std,surf}=NK.KH,m=std({color:o.a,side:2,roughness:.95});M(wrap(-PI,PI,-.88,-.02,.075,44,10,.03),m,c.out);M(wrap(-.62,.62,-.06,.42,.090,20,6),m,c.out);for(const e of[-1,1]){const L=[];for(let i=0;i<=8;i++)L.push(surf(e*(.42+.10*i/8),.38+.46*i/8,.10));NK.KH.tube(L,.035,m,c.out);const p=surf(e*.44,.38,.11);const b=M(new T.SphereGeometry(.05,12,10),std({color:o.b}),c.out,p.x,p.y,p.z);b.scale.z=.5}};
NK.WEAR={
  boss:[['fuku',{a:'#fff8ea',b:'#e8dcc0',eri:'#fff',f:.02}],['vest',{a:'#2f6a5a',b:'#3f8a74',pat:'uroko',eri:'#f0c95a'}],['mant',{a:'#c8483a',b:'#c8483a',fuchi:'#f0c95a',tome:'#ffe27a',y:-.45,f:.12}],['hanebou',{a:'#2f5a4e',b:'#f0c95a',c:'#ff8a6a'}]],
  mike:[['fuku',{a:'#f2b45a',b:'#fff4d8',pat:'mame',eri:'#fff',f:.13,suso:'#fff'}],['vest',{a:'#a8503f',b:'#a8503f',eri:'#fff'}],['kazari',{k:'kan',c:['#fff','#7ab0e0','#ffd257']}]],
  sabi:[['fuku',{a:'#6a5a8a',b:'#8a7ab0',pat:'kasuri',eri:'#fff8ea'}],['kake',{a:'#8a5a34',b:'#6a4024'}],['megane'],['kazari',{k:'zukin',a:'#e8c890',b:'#c8a060',pat:'mame'}]],
  saba:[['fuku',{a:'#f2e4c0',b:'#c8483a',pat:'shima',eri:'#fff'}],['tsuri',{a:'#4a7ab0',b:'#f0c95a'}]],
  chashiro:[['fuku',{a:'#4a3040',b:'#6a4458',eri:'#ffd257',bel:'#ffd257'}],['zukin2',{k:'ari',a:'#4a3040',b:'#ff9a5a'}]],
  koge:[['fuku',{a:'#8a3038',b:'#b04850',eri:'#ffd257',bel:'#ffd257'}],['zukin2',{k:'ari',a:'#8a3038',b:'#ffd257'}]],
  shiro:[['fuku',{a:'#bfe4f4',b:'#fff',pat:'nami',eri:'#fff',f:.17,suso:'#fff'}],['mant',{a:'#e4f6ff',b:'#bfe4f4',pat:'nami',fuchi:'#fff',tome:'#7ac8e8',f:.2}],['kaze',{a:'#fff',b:'#7ac8e8'}]],
  kuro:[['fuku',{a:'#b8705a',b:'#b8705a',eri:'#c8bca8'}],['kabe'],['kabebou']],
  hachi:[['fuku',{a:'#8a94a8',b:'#a8b0c4',eri:'#fff',btn:'#f2b03a'}],['eri',{a:'#f2b03a',b:'#e08a2a'}],['zukin2',{k:'nezumi',a:'#8a94a8',b:'#f4b4c0'}]],
  chatora:[['fuku',{a:'#fff',b:'#e8e8e8',eri:'#e0503a',btn:'#e0503a'}],['kake',{a:'#e0503a',b:'#fff'}],['bou',{k:'cas',a:'#fff',b:'#fff'}]],
  siam:[['fuku',{a:'#b04a7a',b:'#f0c8dc',pat:'ume',eri:'#fff',f:.17,suso:'#fff'}],['mant',{a:'#8a3a62',b:'#b04a7a',fuchi:'#fff',tome:'#f0c95a',f:.12}],['bou',{k:'oukan'}]],
  hai:[['fuku',{a:'#4a5a7a',b:'#6a7aa0',pat:'kasuri',eri:'#fff8ea'}],['kake',{a:'#c8a07a',b:'#a87a50'}],['megane'],['bou',{k:'beret',a:'#7a3f4a'}]]
};
/* 長靴 */
const naga=(k,a,b)=>{const L=[],m=new T.MeshStandardMaterial({color:a,roughness:.42}),n=new T.MeshStandardMaterial({color:b,roughness:.6}),g=new T.MeshStandardMaterial({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env});k.feet.forEach(f=>{const q=new T.Group();NK.me(new T.CylinderGeometry(.160,.125,.23,20),m,q,0,.055,-.01);NK.me(new T.TorusGeometry(.160,.034,10,26),n,q,0,.165,-.01,PI/2);const t=NK.me(new T.SphereGeometry(.128,20,14),m,q,0,-.035,.11);t.scale.set(1.02,.68,1.35);NK.me(NK.box(.23,.035,.36),'#4a2a1c',q,0,-.105,.09);NK.me(new T.TorusGeometry(.04,.012,8,16),g,q,0,.05,.135,-.2);f.add(q);L.push(q)});return v=>L.forEach(q=>q.visible=!!v)};
NK.naga2=()=>{const g=new T.Group(),m=NK.mt('#a83a2c',{roughness:.42}),n=NK.mt('#f2d8a8'),k=NK.mt('#f0c95a',{metalness:.75,roughness:.28,envMap:NK.env});for(const e of[-1,1]){const q=new T.Group();NK.me(new T.CylinderGeometry(.17,.13,.42,20),m,q,0,.27,0);NK.me(new T.TorusGeometry(.17,.045,10,26),n,q,0,.47,0,PI/2);const t=NK.me(new T.SphereGeometry(.14,20,14),m,q,0,.08,.13);t.scale.set(1,.68,1.4);NK.me(NK.box(.24,.04,.40),'#4a2a1c',q,0,.0,.09);NK.me(new T.TorusGeometry(.045,.013,8,16),k,q,0,.24,.15,-.1);q.position.x=e*.20;q.rotation.y=-e*.12;g.add(q)}return g};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72);const b=NK.cats.boss;b.naga=naga(b,'#a83a2c','#f2d8a8');b.naga(1)};
}
