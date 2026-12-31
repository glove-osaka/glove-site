/* 第15話の衣装：車掌・赤い星・青い星・光の都のまほうつかい・天の川 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const kin=()=>NK.KH.std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env,envMapIntensity:1.1});
/* 車掌の帽子 */
KI.shashou=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85});M(new T.CylinderGeometry(.40,.36,.20,34),m,h,0,.46,-.05,-.10);M(new T.CylinderGeometry(.365,.37,.07,34),std({color:o.b}),h,0,.36,-.045,-.10);const t=M(new T.SphereGeometry(.30,24,10,0,PI*2,0,PI*.5),std({color:'#1c2030',roughness:.3}),h,0,.33,.22,.25);t.scale.set(1.05,.16,.85);const q=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=i%2?.035:.08;q.lineTo(Co(a)*r,S(a)*r)}M(new T.ExtrudeGeometry(q,{depth:.02,bevelEnabled:false}),kin(),h,0,.47,.345,-.10)};
KI.tonga=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.85});M(new T.CylinderGeometry(.60,.62,.035,38),m,h,0,.37,-.05,-.12);M(new T.ConeGeometry(.33,.72,30),m,h,.02,.72,-.10,-.16,0,-.08);M(new T.CylinderGeometry(.325,.335,.09,30),std({color:o.b}),h,0,.43,-.055,-.12);M(new T.SphereGeometry(.05,10,8),std({color:'#ffe27a',emissive:'#a87a10',emissiveIntensity:.4}),h,.10,1.06,-.16)};
/* 星のかざり（一つ・冠） */
KI.hoshi=(c,o)=>{const{M,std}=NK.KH,q=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=i%2?.055:.125;q.lineTo(Co(a)*r,S(a)*r)}const g=new T.ExtrudeGeometry(q,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1}),m=std({color:o.a,emissive:o.a,emissiveIntensity:.35,roughness:.4});if(o.kan){const r=M(new T.TorusGeometry(.45,.028,8,40),kin(),c.hat,0,.32,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(let i=0;i<5;i++){const a=(i-2)*.42;const s=M(g,m,c.hat,S(a)*.45,.42+.05*Co(a*1.5),Co(a)*.42-.04,-.1,a,0);s.scale.setScalar(i===2?1.15:.8)}}else M(g,m,c.hat,o.x??.32,.40,.26,-.2,.5,-.2)};
/* アンテナ（ほかの星の人） */
KI.tsuno=(c,o)=>{const{M,std,tube}=NK.KH,m=std({color:o.a}),b=std({color:o.b,emissive:o.b,emissiveIntensity:.5});for(const e of[-1,1]){tube([[e*.14,.50,.05],[e*.20,.74,.08],[e*.30,.88,.12]].map(p=>new T.Vector3(...p)),.018,m,c.hat,14);M(new T.SphereGeometry(.075,14,12),b,c.hat,e*.30,.90,.12)}};
/* 天の川の羽衣 */
KI.obi=(c,o)=>{const{tube,std,surf}=NK.KH,L=[];for(let i=0;i<=22;i++){const t=i/22,a=-2.2+t*4.4;const p=surf(a,.55-.35*Co(a),.17+.05*S(t*9));L.push(p)}tube(L,.045,std({color:o.a,transparent:true,opacity:.85,roughness:.5}),c.out,60)};
NK.WEAR={
  kuro:[['fuku',{a:'#2a2f4a',b:'#3a4268',pat:'mame',eri:'#c8d0f0',btn:'#ffe27a'}],['eri',{a:'#c8d0f0',b:'#8a94c0'}],['hoshi',{a:'#ffe27a'}]],
  hachi:[['fuku',{a:'#5ab4c8',b:'#c4ecf4',pat:'shima',eri:'#fff',btn:'#ff9a5a'}],['bou',{k:'beret',a:'#ff9a5a'}]],
  shiro:[['fuku',{a:'#f4c4d8',b:'#fff',pat:'ume',eri:'#fff',f:.14,suso:'#fff'}],['kazari',{k:'ribon',a:'#e8608a',b:'#fff'}]],
  boss:[['fuku',{a:'#2f4a7a',b:'#2f4a7a',eri:'#f0c95a',btn:'#f0c95a',bel:'#1c2030',kin:1}],['shashou',{a:'#2f4a7a',b:'#f0c95a'}]],
  siam:[['fuku',{a:'#d8303c',b:'#ff7a6a',pat:'uroko',eri:'#fff',f:.18,suso:'#ffd257'}],['mant',{a:'#a81c2c',b:'#d8303c',fuchi:'#ffd257',tome:'#ffd257',f:.16}],['hoshi',{a:'#ff5a5a',kan:1}]],
  saba:[['fuku',{a:'#2f6ad0',b:'#6a9af0',pat:'nami',eri:'#d8ecff',bel:'#d8ecff',kin:1}],['tsuno',{a:'#2f6ad0',b:'#6ad8ff'}]],
  sabi:[['fuku',{a:'#2f7a5a',b:'#5fc48a',pat:'mame',eri:'#ffe27a',f:.08}],['mant',{a:'#245f48',b:'#2f7a5a',fuchi:'#ffe27a',tome:'#ffe27a'}],['tonga',{a:'#245f48',b:'#ffe27a'}]],
  koge:[['fuku',{a:'#f7a0b8',b:'#fff',pat:'ume',eri:'#fff',f:.13,suso:'#ffe27a'}],['obi',{a:'#ffe4a0'}],['kazari',{k:'kan',c:['#fff','#ffb0c8','#ffe27a']}]],
  chatora:[['fuku',{a:'#3f8a6a',b:'#8ad0a8',pat:'yabane',eri:'#fff8ea',bel:'#c8803a'}],['kazari',{k:'ha',a:'#7ac46a'}]],
  mike:[['fuku',{a:'#ffd257',b:'#fff4c8',pat:'mame',eri:'#fff',f:.13,suso:'#ff9a5a'}],['tsuno',{a:'#e0a030',b:'#ffe27a'}]],
  chashiro:[['fuku',{a:'#a87ae0',b:'#d8c0ff',pat:'shima',eri:'#fff'}],['tsuno',{a:'#8a5ac0',b:'#f0b0ff'}]],
  hai:[['fuku',{a:'#4a4a7a',b:'#7a7ab0',pat:'kasuri',eri:'#fff8ea'}],['megane'],['tonga',{a:'#3a3a6a',b:'#c8d0f0'}]]
};
const soeru=(k,L)=>{const f={hat:new T.Group(),out:new T.Group(),arms:[]};for(const[n,w]of L)KI[n](f,w);k.hat.parent.add(f.hat);k.out.parent.add(f.out);const g=v=>{f.hat.visible=f.out.visible=!!v};g(0);[f.hat,f.out].forEach(o=>o.traverse(q=>{if(q.isMesh)q.receiveShadow=true}));return g};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72);
 /* 赤と青のマント（あとから着る） */for(const n of['kuro','hachi','shiro']){const k=NK.cats[n],a=soeru(k,[['mant',{a:'#d8303c',b:'#d8303c',fuchi:'#ffd257',tome:'#ffd257',f:.10,y:-.62}]]),b=soeru(k,[['mant',{a:'#2f6ad0',b:'#2f6ad0',fuchi:'#d8ecff',tome:'#6ad8ff',f:.10,y:-.62}]]);k.iro=v=>{a(v===1);b(v===2)};k.iro(0)}};
}
