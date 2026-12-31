/* 第17話の衣装：船長・海賊・水夫・シンドバッド・そんごくう・大鳥の番人・火山の番人 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const kin=()=>NK.KH.std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env,envMapIntensity:1.1});
const ikari=(M,m,p,x,y,z,s,rx=0)=>{const g=new T.Group();M(new T.TorusGeometry(.03,.012,8,16),m,g,0,.10,0);M(NK.box(.022,.17,.018),m,g,0,0,0);M(NK.box(.10,.020,.018),m,g,0,.05,0);const a=M(new T.TorusGeometry(.075,.014,8,18,PI),m,g,0,-.015,0,0,0,PI);g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.x=rx;p.add(g)};
/* 船長の帽子 */
KI.sencho=(c,o)=>{const{M,std}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.85});const t=M(new T.SphereGeometry(.47,34,14,0,PI*2,0,PI*.5),w,h,0,.42,-.06,-.12);t.scale.set(1,.42,1);M(new T.CylinderGeometry(.385,.39,.12,34),std({color:o.b}),h,0,.37,-.045,-.12);const p=M(new T.SphereGeometry(.30,24,10,0,PI*2,0,PI*.5),std({color:'#1c2030',roughness:.3}),h,0,.33,.22,.25);p.scale.set(1.05,.16,.85);ikari(M,kin(),h,0,.47,.36,.95,-.35)};
/* 三角の帽子（むかしの船乗り） */
KI.sankaku=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85,side:2}),k=std({color:o.b,metalness:.4,roughness:.4});const s=M(new T.SphereGeometry(.38,28,14,0,PI*2,0,PI*.5),m,h,0,.38,-.07,-.12);s.scale.y=.80;const G=new T.RingGeometry(.36,.70,60,4),a=G.attributes.position;const L=[];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),r=Math.hypot(x,y),q=Math.atan2(x,-y),t=(r-.36)/.34,up=.34*t*t*(.45+.55*Math.pow(Math.abs(Co(q*1.5)),1.2)),rr=r-.20*t*t*(1-Math.abs(S(q*1.5))*.4);a.setXYZ(i,S(q)*rr,up,Co(q)*rr);if(Math.abs(r-.70)<.001)L.push(new T.Vector3(S(q)*rr,up,Co(q)*rr))}G.computeVertexNormals();const b=M(G,m,h,0,.38,-.07,-.12);const cv=new T.CatmullRomCurve3(L.slice(0,60),true);M(new T.TubeGeometry(cv,80,.022,6,true),k,h,0,.38,-.07,-.12)};
KI.hige=(c,o)=>{const{M,std}=NK.KH,m=std({color:o.a,roughness:1});for(let i=0;i<9;i++){const a=(i-4)/4;const q=M(new T.SphereGeometry(.085,10,8),m,c.hat,a*.27,-.36-.10*(1-a*a),.44-.12*a*a);q.scale.set(.8,1.5,.7)}};
/* ターバン */
KI.turban=(c,o)=>{const{M,std}=NK.KH,h=c.hat;for(let i=0;i<5;i++){const r=M(new T.TorusGeometry(.40-.055*i,.095,12,40),std({color:i%2?o.b:o.a,roughness:.95}),h,0,.31+.085*i,-.05-.01*i,PI/2-.16+(i%2?.07:-.07),(i%2?.06:-.06));r.scale.set(1.05,1.05,.9)}M(new T.SphereGeometry(.17,16,12),std({color:o.a,roughness:.95}),h,0,.62,-.10);const j=M(new T.SphereGeometry(.07,16,12),std({color:o.c,roughness:.08,envMap:NK.env,envMapIntensity:1.4}),h,0,.42,.44);j.scale.set(.9,1.2,.5)};
/* そんごくうの 金の輪 */
KI.kinwa=(c)=>{const{M}=NK.KH,h=c.hat,k=kin();const r=M(new T.TorusGeometry(.455,.035,12,46),k,h,0,.27,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(const e of[-1,1])M(new T.TorusGeometry(.055,.022,10,20,PI*1.5),k,h,e*.06,.36,.44,-.2,0,e>0?0:PI)};
/* 羽根のかんむり */
KI.hanekan=(c,o)=>{const{M,std}=NK.KH,h=c.hat;const r=M(new T.TorusGeometry(.45,.04,8,40),std({color:o.b}),h,0,.30,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(let i=0;i<9;i++){const a=(i-4)*.26,l=.30-.02*Math.abs(i-4);const q=M(new T.SphereGeometry(.075,12,10),std({color:o.c[i%o.c.length],roughness:1}),h,S(a)*.46,.42+l*.6,Co(a)*.10-.06,-.08,0,-a*.75);q.scale.set(.85,l*7.2,.35)}};
/* 麦わら帽子 */
KI.wara=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#e8c878',roughness:1});M(new T.CylinderGeometry(.66,.70,.035,40),m,h,0,.37,-.06,-.12);const s=M(new T.SphereGeometry(.36,28,14,0,PI*2,0,PI*.5),m,h,0,.38,-.07,-.12);s.scale.y=.75;M(new T.CylinderGeometry(.365,.37,.08,32),std({color:o.a}),h,0,.42,-.07,-.12)};
NK.WEAR={
  hachi:[['fuku',{a:'#2a3f78',b:'#2a3f78',eri:'#fff',btn:'#f0c95a',bel:'#8a4a2c',kin:1}],['eri',{a:'#fff',b:'#c8d4f0'}],['sencho',{a:'#fff',b:'#2a3f78'}]],
  boss:[['fuku',{a:'#fff',b:'#d0343c',pat:'shima',eri:'#fff',bel:'#3a2a22',kin:1}],['vest',{a:'#3a2f3a',b:'#3a2f3a',eri:'#f0c95a'}],['kazari',{k:'zukin',a:'#d0343c',b:'#fff',pat:'mame'}]],
  shiro:[['fuku',{a:'#fff',b:'#a8c8f0',pat:'nami',eri:'#3a6ac0',f:.13,suso:'#3a6ac0'}],['eri',{a:'#3a6ac0',b:'#fff'}],['kazari',{k:'ribon',a:'#3a6ac0',b:'#fff'}]],
  kuro:[['fuku',{a:'#f4e4c0',b:'#e0b060',pat:'uroko',eri:'#fff',bel:'#a83a6a'}],['vest',{a:'#7a3a8a',b:'#7a3a8a',eri:'#f0c95a'}],['turban',{a:'#fff8ea',b:'#e8d0f0',c:'#e0405a'}]],
  chatora:[['fuku',{a:'#f2c23a',b:'#fff4c0',pat:'uroko',eri:'#c8303a',bel:'#c8303a',f:.08}],['mant',{a:'#c8303a',b:'#c8303a',fuchi:'#f0c95a',tome:'#f0c95a',f:.10}],['kinwa']],
  sabi:[['fuku',{a:'#4a5a4a',b:'#6a7a5a',pat:'kasuri',eri:'#f0e4c8',btn:'#f0c95a',bel:'#5a3a24',kin:1}],['hige',{a:'#f4efe4'}],['sankaku',{a:'#3f4a3f',b:'#f0c95a'}]],
  siam:[['fuku',{a:'#3f9a8a',b:'#f0c95a',pat:'yabane',eri:'#fff',f:.17,suso:'#f0c95a'}],['hanekan',{b:'#f0c95a',c:['#3fb0a0','#fff','#f28a4a']}]],
  saba:[['fuku',{a:'#a83a2a',b:'#f0a03a',pat:'uroko',eri:'#ffd257',f:.08}],['hanekan',{b:'#5a3a24',c:['#f0682a','#ffd257','#c8303a']}]],
  mike:[['fuku',{a:'#fff',b:'#fff',eri:'#f0883a',btn:'#f0883a',f:.10}],['kake',{a:'#f0883a',b:'#fff'}],['kazari',{k:'kan',c:['#fff','#ff9ab0','#ffd257']}]],
  koge:[['fuku',{a:'#3faa5a',b:'#ffe27a',pat:'mame',eri:'#fff',f:.10,suso:'#e0405a'}],['hanekan',{b:'#ffe27a',c:['#3faa5a','#e0405a','#ffe27a']}]],
  chashiro:[['fuku',{a:'#4a9ad0',b:'#fff',pat:'nami',eri:'#fff'}],['wara',{a:'#4a9ad0'}]],
  hai:[['fuku',{a:'#c8a878',b:'#a88858',pat:'kasuri',eri:'#fff8ea',btn:'#8a5a34'}],['vest',{a:'#7a6a4a',b:'#7a6a4a',eri:'#f0e0c0'}],['megane'],['wara',{a:'#7a4a34'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
