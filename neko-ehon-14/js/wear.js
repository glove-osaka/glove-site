/* 第14話の衣装：ナイルの川べりと、ピラミッドの中 */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const kin=()=>NK.KH.std({color:'#f0c95a',metalness:.75,roughness:.28,envMap:NK.env,envMapIntensity:1.1});
/* しまの頭巾 */
KI.nemes=(c,o)=>{const{M,std,kire}=NK.KH,h=c.hat,m=kire(o.a,o.b,'shima',0,5,5);const s=M(new T.SphereGeometry(.50,32,16,0,PI*2,0,PI*.42),m,h,0,.03,-.05,-.22);s.scale.set(1.07,1.05,1.05);for(const e of[-1,1]){const q=M(new T.SphereGeometry(.20,18,14),m,h,e*.49,-.10,-.02,0,0,e*.20);q.scale.set(.42,1.75,.95)}const r=M(new T.TorusGeometry(.455,.032,8,40),kin(),h,0,.29,-.03,PI/2-.22);r.scale.set(1.06,1.06,1);if(o.j){M(new T.SphereGeometry(.055,14,12),std({color:o.j,roughness:.12,envMap:NK.env}),h,0,.335,.45);const k=M(new T.ConeGeometry(.045,.17,6),kin(),h,0,.44,.42,-.15);k.scale.z=.5}};
/* 広い首かざり */
KI.kubi=(c,o)=>{const{wrap,M,std}=NK.KH;[[.30,.50],[.48,.66],[.64,.82],[.80,.93]].forEach(([a,b],i)=>M(wrap(-PI,PI,a,b,.115-.012*i,44,2,.02),std({color:o.c[i%o.c.length],side:2,roughness:.5,metalness:i%2?.0:.3}),c.out))};
/* ほうたい（ミイラ役） */
KI.miira=(c,o)=>{const{wrap,M,std}=NK.KH,m=std({color:'#f0e6cc',side:2,roughness:1}),n=std({color:'#d8cbaa',side:2,roughness:1});for(let i=0;i<11;i++){const y=-.86+i*.16;const q=M(wrap(-PI,PI,y,y+.135,.062+.012*(i%2),44,2),i%3===1?n:m,c.out);q.rotation.z=.04*S(i*2.3)}for(let i=0;i<4;i++){const r=M(new T.TorusGeometry(.475-.05*i,.062,8,40),i%2?n:m,c.hat,0,.26+.085*i,-.05,PI/2-.18+.09*S(i*2));r.scale.set(1.04,1.05,.75)}M(new T.SphereGeometry(.30,20,12),m,c.hat,0,.42,-.08).scale.y=.6;const t=M(NK.box(.10,.34,.02),n,c.hat,.46,.12,-.18,.2,0,.35);c.arms.forEach(a=>{for(let i=0;i<5;i++)M(new T.TorusGeometry(.118,.036,8,20),i%2?n:m,a,0,-.05-.075*i,0,PI/2+.12*S(i*2))})};
/* 料理帽 */
KI.kok=(c)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#fff',roughness:1});M(new T.CylinderGeometry(.33,.30,.26,28),m,h,0,.50,-.05,-.08);for(let i=0;i<8;i++){const a=i*PI/4;M(new T.SphereGeometry(.17,14,12),m,h,S(a)*.22,.70,Co(a)*.22-.07)}M(new T.SphereGeometry(.22,14,12),m,h,0,.76,-.07)};
/* はすの花の頭かざり */
KI.hasu=(c,o)=>{const{M,std}=NK.KH,h=c.hat,r=M(new T.TorusGeometry(.45,.030,8,40),kin(),h,0,.30,-.03,PI/2-.16);r.scale.set(1.05,1.05,1);for(let i=0;i<7;i++){const a=(i-3)*.40,q=M(new T.SphereGeometry(.07,12,10),std({color:i%2?'#fff':o.a}),h,.0+S(a)*.16,.43+Co(a)*.13,.34,.25,0,-a);q.scale.set(.55,1.7,.35)}M(new T.SphereGeometry(.05,10,8),std({color:'#ffd257'}),h,0,.42,.40)};
/* スズメのしるし：ほっぺ */
KI.hoppe=(c)=>{const{M,std}=NK.KH;for(const e of[-1,1]){const q=M(new T.SphereGeometry(.075,12,10),std({color:'#3a2418'}),c.hat,e*.42,.20,.24);q.scale.set(.6,1,.8)}};
NK.WEAR={
  hachi:[['fuku',{a:'#fff8e8',b:'#e8dcc0',pat:'shima',eri:'#3f8a9a',bel:'#3f8a9a',kin:1,f:.05}],['kubi',{c:['#3f8a9a','#f0c95a']}],['nemes',{a:'#f7e2a0',b:'#3f7ab0',j:'#e0465e'}]],
  mike:[['fuku',{a:'#fff',b:'#f4e8f0',eri:'#f0c95a',f:.13,suso:'#e0607a',bel:'#e0607a'}],['kubi',{c:['#e0607a','#f0c95a','#4aa0a0','#f0c95a']}],['hasu',{a:'#f7a0c0'}]],
  koge:[['fuku',{a:'#a87448',b:'#c89a68',pat:'uroko',eri:'#fff4e0'}],['hane',{a:'#7a4c2c'}],['zukin2',{k:'kotori',a:'#8a5430',b:'#fff4e0'}],['hoppe']],
  chashiro:[['fuku',{a:'#b8844f',b:'#d8a870',pat:'uroko',eri:'#fff4e0'}],['hane',{a:'#8a5a34'}],['zukin2',{k:'kotori',a:'#9a6238',b:'#fff4e0'}],['hoppe']],
  siam:[['fuku',{a:'#fffaf0',b:'#e8dcc8',eri:'#f0c95a',f:.16,suso:'#3a5ab0',bel:'#3a5ab0',kin:1}],['kubi',{c:['#3a5ab0','#f0c95a','#e0465e','#f0c95a']}],['mant',{a:'#3a5ab0',b:'#5a7ad0',fuchi:'#f0c95a',f:.14}],['nemes',{a:'#f0c95a',b:'#2a4a9a',j:'#46b8e8'}]],
  kuro:[['miira']],
  saba:[['fuku',{a:'#6a4ab0',b:'#8a6ad0',pat:'nami',eri:'#f0c95a',bel:'#f0c95a',kin:1}],['vest',{a:'#f0c95a',b:'#f0c95a',eri:'#e0465e'}],['bou',{k:'turban',a:'#fff4d8',b:'#6a4ab0',j:'#5fe0a0',hane:'#f0c95a'}]],
  boss:[['fuku',{a:'#fff',b:'#eee',eri:'#e8a050',btn:'#e8a050'}],['kake',{a:'#e8a050',b:'#c87a30'}],['kok']],
  chatora:[['fuku',{a:'#5ab0a0',b:'#c4ecdc',pat:'nami',eri:'#fff'}],['bou',{k:'mugi',a:'#e0563c'}]],
  shiro:[['fuku',{a:'#f4b8cc',b:'#fff',pat:'ume',eri:'#fff',f:.13,suso:'#fff'}],['kubi',{c:['#fff','#f0c95a','#f7a0c0','#fff']}],['hasu',{a:'#7ab8f0'}]],
  sabi:[['fuku',{a:'#8a5a7a',b:'#b088a4',pat:'kasuri',eri:'#f0e0c0'}],['kazari',{k:'zukin',a:'#c8a878',b:'#8a6a44',pat:'shima'}]],
  hai:[['fuku',{a:'#d8c090',b:'#c0a470',eri:'#fff8ea',btn:'#8a5a34',bel:'#8a5a34',kin:1}],['megane'],['bou',{k:'mugi',a:'#8a5a34'}]]
};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
/* いまの姿のまま、金の像にする */
let gm;NK.kinzou=k=>{gm=gm||new T.MeshStandardMaterial({color:'#f7c64a',metalness:.80,roughness:.30,envMap:NK.env,envMapIntensity:1.25,emissive:'#6a3c00',emissiveIntensity:.40,side:2});k.root.updateMatrixWorld(true);const inv=k.root.matrixWorld.clone().invert(),g=new T.Group(),oya=o=>{while(o&&o!==k.root){if(!o.visible)return false;o=o.parent}return true};k.root.traverse(o=>{if(!o.isMesh||!oya(o)||o.material.colorWrite===false||o===k.blob||o.material.blending===T.AdditiveBlending||k.whisk.some(w=>w===o.parent))return;let q=o.geometry;if(q.isInstancedBufferGeometry){const n=new T.BufferGeometry();n.setIndex(q.index);n.setAttribute('position',q.attributes.position.clone());n.setAttribute('normal',q.attributes.normal.clone());q=n}else q=q.clone();const m=new T.Mesh(q,gm);m.applyMatrix4(inv.clone().multiply(o.matrixWorld));m.castShadow=m.receiveShadow=true;m.userData.keep=1;g.add(m)});return g};
NK.kinM=()=>{NK.kinzou.m=NK.kinzou.m||new T.MeshStandardMaterial({color:'#f7c64a',metalness:.80,roughness:.30,envMap:NK.env,envMapIntensity:1.2,emissive:'#5a3400',emissiveIntensity:.35,side:2});return NK.kinzou.m};
}
