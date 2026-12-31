/* 第12話の衣装：とけいの まち・あべこべの くに・トランプの へいたい */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
/* うさぎの耳 */
KI.usagi=(c,o)=>{const{M,std}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.95}),p=std({color:o.b,roughness:.95});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.36),w,h,0,.05,-.05,-.18);s.scale.set(1.05,1.05,1.03);for(const e of[-1,1]){const a=M(new T.SphereGeometry(.12,16,14),w,h,e*.19,.86,-.06,-.10,0,-e*(e<0?.12:.30));a.scale.set(.95,2.9,.55);const b=M(new T.SphereGeometry(.075,14,12),p,h,e*.193,.86,-.005,-.10,0,-e*(e<0?.12:.30));b.scale.set(.9,3.2,.42)}};
/* 首からさげた時計 */
KI.kaichu=(c)=>{const{M,std,surf,tube}=NK.KH,o=c.out,g=std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env}),L=[];for(let i=0;i<=8;i++){const a=-.55+i*.138;L.push(surf(a,.72-.55*Math.sin(i/8*PI),.12))}tube(L,.012,g,o);const p=surf(0,.10,.15);const k=M(new T.CylinderGeometry(.12,.12,.04,26),g,o,p.x,p.y,p.z,PI/2-.05);M(new T.CylinderGeometry(.095,.095,.045,26),std({color:'#fffaf0'}),o,p.x,p.y,p.z+.004,PI/2-.05);M(NK.box(.014,.075,.01),std({color:'#2a2018'}),o,p.x,p.y+.03,p.z+.034);M(NK.box(.055,.014,.01),std({color:'#2a2018'}),o,p.x+.02,p.y,p.z+.034)};
/* ねむりぼうし */
KI.nemuri=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b,'shima',0,6,4),n=std({color:'#fff8ea',roughness:1});const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.38),m,h,0,.05,-.05,-.16);s.scale.set(1.05,1.08,1.05);const r=M(new T.TorusGeometry(.46,.065,10,38),n,h,0,.32,-.04,PI/2-.16);r.scale.set(1.04,1.06,1);const L=[[0,.50,-.05],[.16,.78,-.08],[.40,.80,-.10],[.56,.58,-.08]].map(p=>new T.Vector3(...p)),q=new T.CatmullRomCurve3(L),g=new T.TubeGeometry(q,22,1,14),a=g.attributes.position,u=new T.Vector3();for(let i=0;i<a.count;i++){const t=Math.floor(i/15)/22,k=.24*(1-t)+.035;q.getPointAt(Math.min(1,t),u);a.setXYZ(i,u.x+(a.getX(i)-u.x)*k,u.y+(a.getY(i)-u.y)*k,u.z+(a.getZ(i)-u.z)*k)}g.computeVertexNormals();M(g,m,h);M(new T.SphereGeometry(.085,14,12),n,h,.57,.53,-.08)};
/* トランプの へいたい */
KI.torampu=(c,o)=>{const{M,std}=NK.KH,red='#d0303a',col=o.k==='h'||o.k==='d'?red:'#25232c',[k,g]=NK.cv(256,320);g.fillStyle='#fffdf6';g.fillRect(0,0,256,320);g.strokeStyle=col;g.lineWidth=7;g.strokeRect(14,14,228,292);NK.mark(g,o.k,128,165,62,col);NK.mark(g,o.k,46,54,18,col);NK.mark(g,o.k,210,268,18,col);const m=std({map:NK.tex(k),roughness:.7});for(const e of[-1,1]){const b=M(NK.box(.78,.88,.03),std({color:'#fffdf6'}),c.out,0,.43,e*.50);const p=M(new T.PlaneGeometry(.76,.86),m,c.out,0,.43,e*.518,0,e<0?PI:0)}for(const e of[-1,1])M(NK.box(.05,.03,1.0),std({color:col}),c.out,e*.20,.885,0)};
/* トランプのしるし */
NK.mark=(g,k,x,y,r,c)=>{g.fillStyle=c;g.beginPath();if(k==='h'||k==='s'){const f=k==='h'?1:-1;g.moveTo(x,y+f*r*.95);g.bezierCurveTo(x-r*1.6,y-f*r*.1,x-r*.75,y-f*r*1.25,x,y-f*r*.35);g.bezierCurveTo(x+r*.75,y-f*r*1.25,x+r*1.6,y-f*r*.1,x,y+f*r*.95);g.fill()}else if(k==='d'){g.moveTo(x,y-r);g.lineTo(x+r*.72,y);g.lineTo(x,y+r);g.lineTo(x-r*.72,y);g.fill()}else{for(const[a,b]of[[0,-.45],[-.5,.25],[.5,.25]]){g.beginPath();g.arc(x+a*r,y+b*r,r*.46,0,7);g.fill()}}if(k==='s'||k==='c'){g.beginPath();g.moveTo(x,y+r*.1);g.lineTo(x+r*.34,y+r*1.05);g.lineTo(x-r*.34,y+r*1.05);g.fill()}};
/* ゴーグル */
KI.goggle=c=>{const{M,std}=NK.KH,h=c.hat,b=std({color:'#c88a3a',metalness:.8,roughness:.3,envMap:NK.env}),l=std({color:'#2f7f92',roughness:.18,metalness:.1,envMap:NK.env,envMapIntensity:.7});const r=M(new T.TorusGeometry(.455,.03,8,36),std({color:'#5a3a24'}),h,0,.30,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(const e of[-1,1]){M(new T.CylinderGeometry(.13,.14,.09,24),b,h,e*.155,.375,.42,PI/2-.55,0,0);M(new T.CylinderGeometry(.105,.105,.10,24),l,h,e*.155,.38,.428,PI/2-.55,0,0)}};
/* とんがり帽子・ティアラ・小さなかんむり */
KI.tonga=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85});M(new T.CylinderGeometry(.60,.62,.035,38),m,h,0,.37,-.05,-.12);const k=M(new T.ConeGeometry(.33,.72,30),m,h,.02,.72,-.10,-.16,0,-.08);M(new T.CylinderGeometry(.325,.335,.09,30),std({color:o.b}),h,0,.43,-.055,-.12);M(new T.SphereGeometry(.05,10,8),std({color:'#ffe27a',emissive:'#a87a10',emissiveIntensity:.4}),h,.10,1.06,-.16)};
KI.tiara=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#e8eef8',metalness:.8,roughness:.2,envMap:NK.env,envMapIntensity:1.3}),j=std({color:o.a,roughness:.08,envMap:NK.env,envMapIntensity:1.5});const r=M(new T.TorusGeometry(.43,.022,8,40),m,h,0,.33,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(let i=0;i<5;i++){const a=(i-2)*.34,l=[.10,.16,.25,.16,.10][i];const k=M(new T.ConeGeometry(.05,l,4),m,h,S(a)*.44,.38+l*.4,Co(a)*.42-.02,-.1,a,0);k.scale.z=.35;M(new T.SphereGeometry(.034,10,8),j,h,S(a)*.45,.37,Co(a)*.43)}};
const OK={a:'#fff8ea'};
NK.WEAR={
  chatora:[['fuku',{a:'#5f9fc8',b:'#eaf6ff',pat:'shima',eri:'#fff8ea',btn:'#f2b03a'}],['nemuri',{a:'#3f7ab0',b:'#eaf6ff'}]],
  hachi:[['fuku',{a:'#fff',b:'#e8e8f0',eri:'#fff'}],['vest',{a:'#c8483a',b:'#e87a5a',pat:'ichimatsu',eri:'#f0c95a'}],['kaichu'],['usagi',{a:'#fbfbff',b:'#f7a9b8'}]],
  mike:[['fuku',{a:'#4a9a7a',b:'#7ac49a',pat:'mame',eri:'#fff',f:.14,suso:'#fff'}],['kake',{a:'#fff',b:'#fff'}],['kazari',{k:'ribon',a:'#f2b03a',b:'#fff'}]],
  kuro:[['fuku',{a:'#5a3f7a',b:'#8a6ab0',pat:'yabane',eri:'#ffe27a'}],['bou',{k:'topp',a:'#3f2c5a',b:'#f2b03a'}],['eri',{a:'#f2b03a',b:'#c8803a'}]],
  boss:[['fuku',{a:'#efe0c0',b:'#c8a878',pat:'shima',eri:'#8a5a34',bel:'#6a4024',kin:1}],['kake',{a:'#8a5a34',b:'#6a4024'}],['bou',{k:'cas',a:'#6a4a30',b:'#4a3020'}],['goggle']],
  shiro:[['fuku',{a:'#c8b4f0',b:'#eee4ff',pat:'mame',eri:'#fff',f:.17,suso:'#fff'}],['mant',{a:'#e8dcff',b:'#fff',fuchi:'#fff',tome:'#ff9ac0',y:-.4,f:.12}],['tiara',{a:'#ff9ac0'}]],
  siam:[['fuku',{a:'#c8283a',b:'#2a1c24',pat:'uroko',eri:'#fff',f:.18,suso:'#f0c95a'}],['mant',{a:'#8a1a2c',b:'#c8283a',fuchi:'#fff',tome:'#f0c95a',f:.16}],['bou',{k:'oukan'}]],
  saba:[['fuku',{a:'#25232c',b:'#25232c',eri:'#fff'}],['torampu',{k:'s'}]],
  chashiro:[['fuku',{a:'#d0303a',b:'#d0303a',eri:'#fff'}],['torampu',{k:'h'}]],
  koge:[['fuku',{a:'#e8a0b0',b:'#fff',pat:'mame',eri:'#fff8ea',btn:'#c8483a'}],['zukin2',{k:'nezumi',a:'#a08a7a',b:'#f4b4c0'}]],
  sabi:[['fuku',{a:'#3a3a6a',b:'#ffe27a',pat:'mame',eri:'#f0c95a',f:.08}],['mant',{a:'#2a2a52',b:'#3a3a6a',fuchi:'#f0c95a',tome:'#ffe27a'}],['tonga',{a:'#2a2a52',b:'#f0c95a'}]],
  hai:[['fuku',{a:'#7a5a44',b:'#c8a07a',pat:'kasuri',eri:'#fff8ea'}],['vest',{a:'#4a6a7a',b:'#4a6a7a',eri:'#f0c95a'}],['megane'],['bou',{k:'cas',a:'#4a6a7a',b:'#3a5060'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
