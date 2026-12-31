/* 第11話の衣装：南の島（花かざり・腰みの）と、氷の国（雪の女王・オオカミ・ペンギン） */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
KI.kani=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:o.a,roughness:.7});const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.36),m,h,0,.05,-.05,-.18);s.scale.set(1.05,1.05,1.03);for(const e of[-1,1]){M(new T.CylinderGeometry(.03,.03,.24,8),m,h,e*.30,.64,0,0,0,-e*.5);const a=M(new T.SphereGeometry(.15,16,12),m,h,e*.44,.82,.02,0,0,-e*.5);a.scale.set(.75,1.15,.6);for(const q of[-1,1]){const b=M(new T.ConeGeometry(.065,.20,10),m,h,e*.50+q*.055,.98,.02,0,0,-e*.45-q*.30);b.scale.z=.7}M(new T.SphereGeometry(.05,12,10),std({color:'#fffdf4',roughness:.3}),h,e*.14,.52,.27);M(new T.SphereGeometry(.026,10,8),std({color:'#161210',roughness:.2}),h,e*.145,.53,.312)}};
const LE=['#f7588a','#fff','#ffd257'],LB=['#ff8a3a','#ffe27a','#fff'];
NK.WEAR={
  hachi:[['fuku',{a:'#f2a03a',b:'#ffe0a0',pat:'ume',eri:'#fff',f:.03}],['mino',{a:'#5fa04a',b:'#8ac45a',o:'#f2c14a'}],['lei',{c:LB}],['zukin2',{k:'saru',a:'#9a6238',b:'#f4c8a0'}]],
  mike:[['fuku',{a:'#f27a8a',b:'#fff',pat:'ume',eri:'#fff',f:.03}],['mino',{a:'#5fa04a',b:'#a4d46a',o:'#fff'}],['lei',{c:LE}],['kani',{a:'#e8503a'}]],
  boss:[['fuku',{a:'#2f8a9a',b:'#8fd8dc',pat:'nami',eri:'#ffe9a0'}],['mino',{a:'#c8a04a',b:'#e8cc7a',o:'#c8372f'}],['lei',{c:['#e0465e','#ffd257']}],['kazari',{k:'kan',c:['#4fa05a','#e0465e','#6fc06a','#ffd257']}]],
  chatora:[['fuku',{a:'#3f6ab8',b:'#fff',pat:'shima',eri:'#fff',btn:'#f0c95a'}],['bou',{k:'mugi',a:'#3f6ab8'}]],
  sabi:[['fuku',{a:'#8a4a9a',b:'#e8b0dc',pat:'ume',eri:'#ffe27a',f:.08}],['lei',{c:['#fff','#c8a4f0']}],['kazari',{k:'kan',c:['#fff','#f7a9c0','#c8a4f0']}]],
  siam:[['fuku',{a:'#5f9fe0',b:'#a8d0f6',pat:'uroko',eri:'#fff',bel:'#fff',f:.16,suso:'#fff'}],['mant',{a:'#3a5fb0',b:'#6a8fd8',pat:'nami',fuchi:'#fff',tome:'#bfe6ff',f:.18}],['bou',{k:'koori',a:'#bfe6ff'}]],
  kuro:[['fuku',{a:'#4a5068',b:'#6a7290',pat:'kasuri',eri:'#c8d0e4'}],['mant',{a:'#5a6078',b:'#7a82a0',fuchi:'#d8dcec',y:-.2}],['zukin2',{k:'ookami',a:'#5a6078',b:'#c8cce0'}]],
  chashiro:[['fuku',{a:'#2c3a58',b:'#3a4a70',eri:'#fff'}],['kake',{a:'#fff',b:'#fff'}],['zukin2',{k:'ahiru',a:'#2c3a58',b:'#fff'}]],
  hai:[['fuku',{a:'#33507a',b:'#46659a',eri:'#fff'}],['kake',{a:'#fff',b:'#fff'}],['megane'],['zukin2',{k:'ahiru',a:'#33507a',b:'#fff'}]],
  saba:[['fuku',{a:'#3fa08a',b:'#c4f0dc',pat:'nami',eri:'#fff',btn:'#ffe27a'}],['lei',{c:['#5ab4e0','#fff']}],['bou',{k:'mugi',a:'#e0563c'}]],
  shiro:[['fuku',{a:'#ffd257',b:'#fff6d0',pat:'ume',eri:'#fff',f:.10,suso:'#f7588a'}],['lei',{c:LE}],['hana',{a:'#f7588a',x:.33}]],
  koge:[['fuku',{a:'#e0465e',b:'#ffb0a0',pat:'uroko',eri:'#ffe27a'}],['zukin2',{k:'tori',a:'#e0465e',b:'#ffd257'}],['hane',{a:'#3f8ad8'}]]
};
/* あとから着ける物を、体に付けておく */
const soeru=(k,L)=>{const f={hat:new T.Group(),out:new T.Group(),arms:[]};for(const[n,w]of L)KI[n](f,w);k.hat.parent.add(f.hat);k.out.parent.add(f.out);const g=v=>{f.hat.visible=f.out.visible=!!v};g(0);[f.hat,f.out].forEach(o=>o.traverse(q=>{if(q.isMesh)q.receiveShadow=true}));return g};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);const c=NK.cats;c.shiro.tail.material.color.setRGB(1.7,1.7,1.72);
 {const z=soeru(c.mike,[['mant',{a:'#d8283a',b:'#d8283a',fuchi:'#fff',tome:'#ffe27a',y:-.55,f:.10}],['bou',{k:'zukin',a:'#d8283a',b:'#fff'}]]);c.mike.zukin=v=>{z(v);c.mike.hat.visible=!v}}
 {const h=c.hachi,z=soeru(h,[['bou',{k:'koori',a:'#cfeaff'}]]);const g=new T.Group(),m=new T.MeshStandardMaterial({color:'#bfe6ff',roughness:.08,transparent:true,opacity:.9,envMap:NK.env,envMapIntensity:1.4,emissive:'#4aa0e8',emissiveIntensity:.5});for(let i=0;i<7;i++){const a=i*2.4,q=NK.me(new T.ConeGeometry(.055,.30-.02*i,5),m,g,Co(a)*.05*i*.5,.68+S(a)*.05*i*.5,.46,1.3+S(a)*.5,0,Co(a)*.6);q.castShadow=false}h.out.parent.add(g);g.visible=false;h.koori=v=>{z(v);h.hat.visible=!v;g.visible=!!v;g.scale.setScalar(Math.max(.01,v));m.opacity=.9*Math.min(1,v+.2)}}};
}
