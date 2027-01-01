/* 第28話の衣装：ハイキングの ねこ・くまの いっか・おおかみの はいたつやさん */
'use strict';
{
const T=THREE,PI=Math.PI,S=Math.sin,Co=Math.cos,KI=NK.KI;
const Fk=(a,b,pat,eri,x={})=>['fuku',{a,b,pat,eri,...x}],Ct=(a,b,pat,e,k)=>[Fk(a,b,pat,'#fff8ea',{btn:k||'#f0c95a',f:.06}),['eri',{a:e,b:'#fff'}]],E=(k,a,b)=>['eto',{k,a,b}];
/* エプロン */
KI.epuron=(c,o)=>{const{wrap,M,std,kire,surf,tube}=NK.KH,m=o.pat?kire(o.a,o.b,o.pat,0,5,4):std({color:o.a,roughness:.95,side:2});M(wrap(-.85,.85,-.80,.30,.115,24,10,.05),m,c.out);M(wrap(-PI,PI,.20,.27,.108,40,1),std({color:o.b||'#fff',side:2}),c.out);const p=surf(.28,-.28,.165),q=M(NK.box(.26,.20,.02),std({color:o.b||'#fff'}),c.out,p.x-.06,p.y,p.z,-.08,.2)};
/* コックぼう */
KI.kokku=(c,o)=>{const{M,std}=NK.KH,h=c.hat,m=std({color:'#fffdf8',roughness:.9});M(new T.CylinderGeometry(.27,.26,.20,28),m,h,0,.50,-.05,-.08);for(let i=0;i<8;i++){const a=i/8*PI*2;M(new T.SphereGeometry(.13,14,10),m,h,S(a)*.19,.66,Co(a)*.19-.06)}M(new T.SphereGeometry(.18,16,12),m,h,0,.73,-.06)};
const ry=a=>['kaban27',{a:'#8a5a34',b:a}];
KI.kaban27=(c,o)=>{const{M,std,surf,tube}=NK.KH,m=std({color:o.a,roughness:.75});for(const e of[-1,1]){const L=[];for(let i=0;i<=6;i++)L.push(surf(e*(.38+.03*i),.90-i*.15,.110));tube(L,.030,m,c.out)}const q=M(new T.SphereGeometry(.30,20,14),std({color:o.b,roughness:.9}),c.out,0,.38,-.58);q.scale.set(1.15,1.15,.62)};
NK.WEAR={
  chatora:[...Ct('#e08a3a','#f8c888','shima','#4a9a7a'),ry('#4a9a7a'),['bou',{k:'yama28',a:'#4a9a7a'}]],
  boss:[...Ct('#6a7a4a','#98a870','ichimatsu','#e0904a'),ry('#a8683a'),['bou',{k:'mugi',a:'#6a7a4a'}]],
  hachi:[...Ct('#4a8ab8','#98c8e4','ichimatsu','#f0c95a'),ry('#3a6a98'),['bou',{k:'cas',a:'#4a8ab8',b:'#2f6a94'}]],
  mike:[...Ct('#d8586a','#f4a8b0','kasuri','#fff0d0'),ry('#a84452'),['bou',{k:'beret',a:'#d8586a'}]],
  shiro:[...Ct('#a88ad0','#dccaf0','ume','#fff'),ry('#8a6ab4'),['kazari',{k:'ribon',a:'#a88ad0',b:'#fff'}]],
  kuro:[...Ct('#4a4a64','#70708e','shima','#d8b04a'),ry('#33334a'),['bou',{k:'nitto',a:'#4a4a64',b:'#d8d8e8'}]],
  ushi:[Fk('#8a5a3a','#b08058','shima','#fff',{btn:'#f0c95a'}),['epuron',{a:'#fff8ea',b:'#e0604a'}],E('kuma','#6a4226','#c8986a')],
  siam:[Fk('#e07a8a','#f8c0c8','mame','#fff',{f:.14}),['epuron',{a:'#fff8ea',b:'#f0a0ac'}],E('kuma','#a8713e','#f0d0a0')],
  tare:[Fk('#7ab8d8','#d0ecf8','shima','#fff',{btn:'#f0c95a'}),E('kuma','#c8925a','#f8e0b8')],
  kijishiro:[Fk('#4a6a9a','#7a98c4','muji','#fff',{btn:'#f0c95a',bel:'#3a2a20',kin:1}),['kaban27',{a:'#8a5a34',b:'#c8935c'}],['zukin2',{k:'ookami',a:'#70788a',b:'#d8dce4'}]],
  hai:[Fk('#7a6a4a','#a89468','kasuri','#fff',{btn:'#f0c95a'}),['mant',{a:'#5a7a4a',b:'#789a62',fuchi:'#f0e0b0',tome:'#f0c95a',y:-.55}],['megane'],['bou',{k:'cas',a:'#7a6a4a',b:'#5a4c34'}]],
  sabi:[Fk('#8a6a4a','#b0906a','ume','#fff',{f:.1}),['zukin',{a:'#c87a4a',b:'#f0d0a0',pat:'ichimatsu'}],['bou',{k:'zukin',a:'#a84a3a',b:'#f0d0a0'}]],
  cream:[Fk('#f8d0a0','#fff0d8','mame','#fff',{f:.12}),['kokku',{}]],
  gin:[Fk('#fffdf8','#f0e8e0','muji','#e0604a',{btn:'#e0604a'}),['kokku',{}]],
  koge:[Fk('#7a5a3a','#a88258','shima','#fff',{btn:'#f0c95a'}),E('risu','#a8683a','#f0d0a0')],
  hyou:[...Ct('#c89a4a','#ecd090','mame','#5a8a5a'),E('tora','#f0a840','#fff0d0')],
  chashiro:[...Ct('#f0a060','#fff','shima','#fff'),E('kitsune','#e8924a','#fff4e4')],
  saba:[...Ct('#7a90a8','#b0c0d0','shima','#e0904a'),['zukin2',{k:'nezumi',a:'#98a4b4',b:'#f4c0c8'}]],
  abi:[...Ct('#b87a4a','#e0b088','mame','#fff'),E('risu','#c87a42','#f8d8b0')],
  usumike:[...Ct('#f0b0c0','#fff','ume','#fff'),E('usagi','#fff4f0','#f8b0c0')],
  lilac:[...Ct('#c0a0d8','#e8d8f4','mame','#fff'),E('usagi','#d8c4e8','#f8c0d8')],
  ginge:[...Ct('#8ac0a8','#d0ecdc','shima','#fff'),E('hitsuji','#fffaf0','#f0d8c0')],
  kemuri:[...Ct('#5a5a6a','#88889a','kasuri','#e0c870'),['zukin2',{k:'inu',a:'#6a6470',b:'#4a4450'}]],
  kinme:[...Ct('#f4d068','#fff4c8','mame','#fff'),['zukin2',{k:'ahiru',a:'#fff0a0',b:'#fff'}]]
};
const b0=KI.bou;KI.bou=(c,w)=>{if(w.k!=='yama28')return b0(c,w);const{M,std}=NK.KH,h=c.hat,m=std({color:w.a,roughness:.95});const s=M(new T.SphereGeometry(.34,28,14,0,PI*2,0,PI*.55),m,h,0,.40,-.07,-.10);M(new T.CylinderGeometry(.48,.52,.04,36),m,h,0,.37,-.05,-.12);M(new T.TorusGeometry(.345,.035,8,32),std({color:'#f0c95a'}),h,0,.425,-.06,PI/2-.12)};
NK.wearAll=()=>{for(const k in NK.WEAR)NK.wear(NK.cats[k],NK.WEAR[k]);NK.cats.shiro.tail.material.color.setRGB(1.7,1.7,1.72)};
}
