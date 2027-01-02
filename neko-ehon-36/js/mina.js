/* 『占猫術』で仲間に入った12匹を加えて、24匹にする。毛色は占猫術と同じ設定
   len=毛の長さ　mimi=耳（tare たれ耳／dai 大きい耳）　iris2=右目だけ ちがう色 */
'use strict';
{
const T=THREE,{clamp,mix,smooth}=NK,S=Math.sin,PI=Math.PI,COATS=NK.COATS,{hex,m3,n3}=NK.KH,BL=hex('#1d1a1a');
{const H=hex,W2=[250,246,238],belly=(x,y)=>smooth(.5,.34,Math.hypot(x,(y-.06)*.6)),muz=(x,y,q=0)=>smooth(.40,.16,Math.hypot(x*.9,(y+.40)*1.25)+q*.4),hachi=(x,y)=>smooth(.17,.09,Math.abs(x)-.16*smooth(.35,-.35,y)-.02);
const cr=H('#f6e2c0'),cr2=H('#e9c795');
COATS.cream={name:'クリーム',tick:.25,iris:['#e8b04a','#a8691c'],nose:'#ee9f92',head:(x,y,z)=>{let c=m3(cr,cr2,clamp(.25+.5*smooth(.1,.7,y)*smooth(.2,.6,Math.cos(x*15))));if(z>0)c=m3(c,W2,muz(x,y));return c},body:(x,y,z)=>m3(m3(cr,cr2,.3+.35*S(y*14)*smooth(.2,.6,Math.abs(x))),W2,belly(x,y)*(z>0?.9:0)),limb:t=>m3(cr2,cr,t),tail:t=>m3(cr2,cr,.5+.5*S(t*30)),ear:cr2,lid:H('#e8c89c')};
const ab=H('#b9713a'),ab2=H('#7a4220');
COATS.abi={name:'アビシニアン',tick:1.0,mimi:'dai',len:.62,iris:['#d9c23c','#7a8a1c'],nose:'#c4604a',head:(x,y,z)=>{let c=m3(ab,ab2,clamp(.25+.6*smooth(.1,.7,y)*smooth(.4,0,Math.abs(x))));if(z>0)c=m3(c,H('#f0cfa2'),muz(x,y)*.95);return c},body:(x,y,z)=>m3(m3(ab,ab2,z<0?.6:.2),H('#dc9c62'),belly(x,y)*(z>0?.9:0)),limb:t=>m3(ab,H('#c98a52'),t),tail:t=>t>.86?H('#3a2012'):m3(ab2,ab,.5),ear:ab,lid:H('#8a5028')};
const pg=H('#8f98ae'),po=H('#f0b57e');
COATS.usumike={name:'うす三毛',tick:.18,len:1.25,iris:['#7fc0a8','#3a7a68'],nose:'#eba09a',head:(x,y,z)=>{const n=n3(x*1.1+2,y*1.1+1,z*1.1);let c=y>-.02+n*.3?(x>.03?pg:po):W2;if(z>0)c=m3(c,W2,Math.max(muz(x,y),hachi(x,y)));return c},body:(x,y,z)=>{const n=n3(x*.8+5,y*.8+2,z*.8);return z>0&&belly(x,y)>.4?W2:n>.12?pg:n<-.12?po:W2},limb:t=>t<.34?pg:W2,tail:t=>t%.5<.25?po:pg,ear:null,ears:[po,pg],lid:H('#e8d8c8')};
const si=H('#c9ccd2'),sk=H('#2c2d33');
COATS.gin={name:'銀のうずまき',tick:.22,iris:['#8fce5a','#3f7a2a'],nose:'#c96f5e',head:(x,y,z)=>{let c=si,s2=0;if(y>.08)s2=smooth(.2,.6,Math.cos((x)*17))*smooth(.12,.4,y);if(Math.abs(x)>.42)s2=Math.max(s2,smooth(.3,.7,S(y*11+Math.abs(x)*5))*smooth(.42,.65,Math.abs(x)));c=m3(c,sk,s2);if(z>0)c=m3(c,W2,muz(x,y)*.9);return c},body:(x,y,z)=>{const a=Math.abs(x),r=Math.hypot((z+.05)*1.0,(y-.02)*.95);let k=smooth(.35,.75,Math.cos(r*17));if(z<0&&a<.35)k=smooth(.3,.7,Math.cos(x*22));return m3(m3(si,sk,k),W2,belly(x,y)*(z>0?.75:0))},limb:t=>m3(si,sk,smooth(.3,.7,S(t*26))),tail:t=>t>.84?sk:m3(si,sk,smooth(.2,.6,S(t*34))),ear:H('#9a9da6'),lid:H('#a4a7af')};
const be=H('#dba24e'),bk=H('#3a2110');
COATS.hyou={name:'ひょう柄',tick:.2,len:.7,iris:['#6fd0a0','#1f7a5a'],nose:'#b8604a',head:(x,y,z)=>{let s2=0;if(y>.1)s2=smooth(.35,.7,Math.cos(x*21))*smooth(.1,.4,y);const n=n3(x*2.4,y*2.4+1,z*2.4);if(Math.abs(x)>.4||z<0)s2=Math.max(s2,smooth(.18,.32,n));let c=m3(be,bk,s2);if(z>0)c=m3(c,H('#f8ead0'),muz(x,y));return c},body:(x,y,z)=>{/* 輪のような もよう */const u=Math.atan2(x,z)*3.2,v=y*6.2,ix=Math.round(u),iy=Math.round(v+(ix%2)*.5),d=Math.hypot(u-ix+.18*S(ix*7+iy*3),(v+(ix%2)*.5-iy+.18*S(iy*5+ix))*.95);const k=smooth(.44,.36,d)*smooth(.16,.24,d);let c=m3(be,H('#b8742c'),smooth(.24,.16,d)*.8);c=m3(c,bk,k);return m3(c,H('#f8ead0'),belly(x,y)*(z>0?.55:0)*(1-k))},limb:t=>m3(be,bk,smooth(.35,.65,S(t*28))),tail:t=>t>.85?bk:m3(be,bk,smooth(.25,.6,S(t*32))),ear:H('#a8743a'),lid:H('#a87434')};
COATS.ginge={name:'銀の長毛',tick:.7,len:2.5,iris:['#5fc79a','#17805c'],nose:'#c8705e',head:(x,y,z)=>m3(H('#f7f7f6'),H('#a9b0ba'),clamp(.10+.7*smooth(.05,.75,y)+.2*n3(x*2,y*2,z*2))),body:(x,y,z)=>m3(H('#f8f8f6'),H('#aab1bb'),clamp((z<0?.7:.1+.5*smooth(.3,.8,Math.abs(x)))+.2*n3(x,y,z))),limb:()=>H('#f3f3f2'),tail:t=>m3(H('#d2d6db'),H('#f4f4f3'),t),ear:H('#dfe2e5'),lid:H('#cfd3d8')};
const li=H('#c3aeb4'),li2=H('#a48d98');
COATS.lilac={name:'うす紫',tick:.15,len:1.15,iris:['#e3a34a','#9a5a18'],nose:'#b98a90',head:(x,y,z)=>m3(li,li2,clamp(.3+.5*n3(x*1.4,y*1.4,z)+.2*y)),body:(x,y,z)=>m3(li,li2,clamp(.35+.35*y+.4*n3(x,y,z))),limb:t=>m3(li,li2,t*.8),tail:t=>m3(li2,li,t),ear:li2,lid:H('#a08a94')};
COATS.kemuri={name:'黒けむり',tick:.9,len:1.9,iris:['#f0a02c','#a85a0c'],nose:'#33292c',head:(x,y,z)=>{let c=m3(H('#2b2a30'),H('#55545d'),clamp(.25+.5*n3(x*1.6,y*1.6,z*1.6)));c=m3(c,H('#b9b7bd'),.75*smooth(.42,.8,Math.abs(x))*smooth(.12,-.3,y));return c},body:(x,y,z)=>m3(H('#2a292f'),H('#a9a7ae'),z>0?smooth(.05,.5,y)*smooth(.42,.1,Math.abs(x))*.9:.1),limb:t=>m3(H('#3a3940'),H('#26252a'),t),tail:t=>m3(H('#2a292f'),H('#6a6972'),t*.7),ear:H('#2c2b30'),lid:H('#3a383f')};
const kj=H('#a58a66'),kd=H('#3f2f20');
COATS.kijishiro={name:'キジ白',tick:.2,iris:['#b8cc58','#5f7a20'],nose:'#e39a8c',head:(x,y,z)=>{let s2=0;if(y>.12)s2=smooth(.25,.7,Math.cos(x*19))*smooth(.15,.45,y);if(Math.abs(x)>.5)s2=Math.max(s2,smooth(.3,.7,S(y*13+Math.abs(x)*4))*smooth(.5,.7,Math.abs(x)));let c=m3(kj,kd,s2);if(z>0)c=m3(c,W2,Math.max(muz(x,y),smooth(.02,-.16,y-.25+Math.abs(x)*.75)*smooth(.62,.5,Math.abs(x))));return c},body:(x,y,z)=>m3(m3(kj,kd,smooth(.25,.7,S(y*17+Math.abs(x)*3))),W2,Math.max(belly(x,y)*(z>0?1:0),smooth(-.3,-.5,y))),limb:t=>t>.42?W2:m3(kj,kd,smooth(.2,.6,S(t*36))),tail:t=>t>.88?kd:m3(kj,kd,smooth(.1,.5,S(t*34))),ear:kj,lid:H('#86704f')};
COATS.kinme={name:'金目銀目',tick:0,len:1.2,iris:['#f0b52c','#b87808'],iris2:['#6fc4f0','#2a78b8'],nose:'#f0a8a4',head:()=>[253,251,247],body:()=>[253,251,247],limb:()=>[253,251,247],tail:()=>[253,251,247],ear:[253,251,247],lid:H('#efe6dc')};
COATS.ushi={name:'うし柄',tick:0,iris:['#9ad06a','#4a8a2a'],nose:'#e8908a',head:(x,y,z)=>{const d=Math.hypot(x-.42,y-.30),e=Math.hypot(x+.62,y-.52),h=Math.hypot(x*1.2-.05,(y+.62)*1.4);return d<.42||e<.30||(z<0&&n3(x*.9,y*.9+3,z*.9)>.1)?BL:W2},body:(x,y,z)=>n3(x*1.0+1.4,y*.95+.6,z*1.0+2)>.17?BL:W2,limb:t=>t>.25&&t<.52?BL:W2,tail:t=>t>.55?BL:W2,ear:null,ears:[BL,BL],lid:H('#d8d0c8')};
const bl=H('#8391a6'),bl2=H('#6b788e');
COATS.tare={name:'たれ耳',tick:.12,mimi:'tare',len:1.2,iris:['#f0b23a','#b06a12'],nose:'#7b7f90',head:(x,y,z)=>{let c=m3(bl,bl2,clamp(.3+.5*n3(x*1.5,y*1.5,z)));if(z>0)c=m3(c,W2,Math.max(muz(x,y)*.98,hachi(x,y+.28)*smooth(.35,.05,y)));return c},body:(x,y,z)=>m3(m3(bl,bl2,.4+.4*n3(x,y,z)),W2,belly(x,y)*(z>0?1:0)),limb:t=>t>.66?W2:bl,tail:t=>t>.86?W2:bl2,ear:H('#5d6a80'),lid:H('#66728a')};}
/* 毛の長さ・耳・左右でちがう目 */
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const me2=(a,b)=>NK.texDir((x,y,z)=>{const d=Math.hypot(x,y),A=hx(a),B=hx(b);let c=m3(A,B,smooth(.35,.85,d));const f=.5+.5*S(Math.atan2(y,x)*26);c=m3(c,B,f*.18);if(y<-.1)c=m3(c,[255,250,200],smooth(.1,.6,-y)*.35);return z<0||d>.93?[40,28,20]:c},128,64);
const P=NK.Cat.prototype,s0=P.setCoat,u0=P.update;
P.setCoat=function(k){if(this.coat===k)return;s0.call(this,k);const c=COATS[k],L=c.len||1;if(c.iris2){c._e2=c._e2||me2(...c.iris2);const e=this.eyes[1].e.material;e.map=c._e2;e.needsUpdate=true}this.furHead.uniforms.uLen.value=.078*L;this.tail.material.uniforms.uLen.value=.055*(c.len>1.3?2.1:L);if(k==='kemuri')this.arcM.color.set('#8d7466');this.ears.forEach((e,i)=>{const q=i?1:-1;if(c.mimi==='tare'){e.scale.set(1.12,.66,1.0);e.position.set(q*-.02,.075,.10)}else if(c.mimi==='dai')e.scale.set(1.16,1.24,1.1);e.kata=c.mimi==='tare'?[1.98,-q*.34]:null})};
P.update=function(dt){u0.call(this,dt);for(const e of this.ears)if(e.kata){e.rotation.x=e.kata[0]+e.rotation.x*.25;e.rotation.z=e.kata[1]+e.rotation.z*.2}};
const m0=NK.makeCats,w0=()=>NK.wearAll();
NK.makeCats=()=>{const f=NK.wearAll;NK.wearAll=()=>{for(const r of['cream','abi','usumike','gin','hyou','ginge','lilac','kemuri','kijishiro','kinme','ushi','tare']){const c=new NK.Cat(r,r);c.ny=new T.Group();c.nySl=[];NK.cats[r]=c}f()};m0();NK.wearAll=f};
/* 服を着る時に体の毛は短くするので、長い毛の猫も服からはみ出さない */
}

/* ── 24匹の話で共通：名前・声・全員がならぶ段・動物のずきん ── */
{
const T=THREE,{mix,rnd}=NK,PI=Math.PI,S=Math.sin,Co=Math.cos,B=NK.B,KI=NK.KI,H=NK.H,mt=NK.mt,me=NK.me;
Object.assign(H.NM,{cream:'クリーム',abi:'アビ',usumike:'うすみけ',gin:'ぎんうず',hyou:'ひょうがら',ginge:'ふわぎん',lilac:'うすむらさき',kemuri:'くろけむり',kijishiro:'キジしろ',kinme:'きんめ',ushi:'うしがら',tare:'たれみみ'});
const V2={cream:1.35,abi:1.15,usumike:1.22,gin:.82,hyou:.70,ginge:.78,lilac:1.18,kemuri:.66,kijishiro:.95,kinme:1.1,ushi:.74,tare:1.5},s0=H.say;H.say=(n,x,o={})=>s0(n,x,V2[n]?{p:V2[n],...o}:o);
/* 三つの段。build の中で呼ぶ */
B.dan3=(G,c=['#96643a','#a8743f'],nu='#d8c48a')=>{for(let i=0;i<3;i++){const h=(3-i)*.44,g=new T.Group();me(NK.box(5.3,h,.86),c[i%2],g,0,h/2,0);me(NK.box(5.36,.05,.88),nu,g,0,h-.024,0);g.position.set(0,0,1.05+i*.86);g.userData.tata=1;g.traverse(q=>q.userData.keep=1);G.add(g)}};
/* 後ろの列から、6匹ずつ4列 */
H.nara24=N=>{const L=[];N.forEach((r,y)=>r.forEach((n,x)=>L.push([n,(x-2.5)*.80,1.05+y*.86,0,(3-y)*.44,.56])));L.dan=0;return L};
/* 動物のずきん（十二支・森の動物） */
KI.eto=(c,o)=>{const{M,std,tube}=NK.KH,h=c.hat,w=std({color:o.a,roughness:.95}),p=std({color:o.b||'#f4a9b6',roughness:.95}),dk=std({color:'#1b1614',roughness:.25}),V=(x,y,z)=>new T.Vector3(x,y,z),ball=(r,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const q=M(new T.SphereGeometry(r,16,12),m,h,x,y,z,rx,ry,rz);q.scale.set(sx,sy,sz);return q};const s=M(new T.SphereGeometry(.50,30,14,0,PI*2,0,PI*.39),w,h,0,.03,-.045,-.16);s.scale.set(1.05,1.05,1.03);const eyes=()=>{for(const e of[-1,1]){ball(.052,std({color:'#fffdf4',roughness:.3}),e*.17,.475,.33);ball(.027,dk,e*.178,.485,.376)}};
 switch(o.k){
 case'ushi':for(const e of[-1,1]){tube([V(e*.18,.50,-.02),V(e*.38,.62,-.02),V(e*.42,.84,.0)],.052,std({color:'#f4ead0',roughness:.5}),h,16);ball(.13,w,e*.50,.36,-.05,1.25,.55,.6,0,0,e*-.3)}ball(.14,p,0,.36,.44,1.2,.72,.7);for(const e of[-1,1])ball(.024,dk,e*.06,.37,.54);break;
 case'tora':for(const e of[-1,1]){ball(.14,w,e*.33,.50,-.04,1,1,.5);ball(.09,p,e*.33,.50,.01,1,1,.5)}for(let i=0;i<3;i++){const q=M(new T.TorusGeometry(.40-.06*i,.022,6,20,1.5),dk,h,0,.22+.0*i,.10-.16*i,-.2,0,PI/2-.75);q.scale.y=1.0}eyes();break;
 case'usagi':for(const e of[-1,1]){ball(.105,w,e*.19,.84,-.06,1,3.4,.6,-.08,0,-e*.14);ball(.06,p,e*.192,.84,.0,1,4.2,.4,-.08,0,-e*.14)}break;
 case'tatsu':for(const e of[-1,1]){const g=std({color:'#f0c95a',metalness:.6,roughness:.35,envMap:NK.env});tube([V(e*.17,.50,.0),V(e*.24,.74,-.05),V(e*.34,.94,-.10)],.038,g,h,16);tube([V(e*.24,.74,-.05),V(e*.38,.78,.0)],.028,g,h,8);ball(.10,p,e*.50,.30,-.05,1.5,.5,.5,0,0,e*.5)}for(let i=0;i<5;i++){const q=M(new T.ConeGeometry(.07,.2,6),p,h,0,.58-.045*i*i*.4,.12-.13*i,-.25*i);q.scale.x=.5}eyes();break;
 case'hebi':for(let i=0;i<3;i++){const q=M(new T.TorusGeometry(.30-.075*i,.075,10,28),i%2?p:w,h,0,.47+.10*i,-.05,PI/2-.12)}ball(.14,w,.0,.74,.12,1,.8,1.3);for(const e of[-1,1])ball(.03,dk,e*.08,.79,.24);tube([V(0,.72,.28),V(0,.71,.38),V(.03,.69,.44)],.010,std({color:'#e0465e'}),h,8);break;
 case'uma':for(const e of[-1,1]){const q=M(new T.ConeGeometry(.085,.30,8),w,h,e*.22,.62,-.03,0,0,-e*.15);q.scale.z=.55}for(let i=0;i<7;i++)ball(.085,p,0,.63-.05*Math.abs(i-1)*.8,.24-.115*i,.7,1.1,1);ball(.14,std({color:'#f0dcc0',roughness:.9}),0,.37,.44,1,.8,1.2);for(const e of[-1,1])ball(.022,dk,e*.05,.39,.59);break;
 case'hitsuji':for(let i=0;i<14;i++){const a=i*2.4,r=.10+.028*i;ball(.115,w,S(a)*r*.95,.60-r*.55,Co(a)*r*.9-.05)}for(const e of[-1,1]){const q=M(new T.TorusGeometry(.115,.045,8,20,PI*1.55),std({color:'#c8a068',roughness:.6}),h,e*.47,.30,.05,0,e*1.2,e>0?-.6:PI+.6-PI*1.55)}break;
 case'kitsune':for(const e of[-1,1]){const q=M(new T.ConeGeometry(.14,.36,4),w,h,e*.27,.60,-.03,.05,0,-e*.2);q.scale.z=.5;const r=M(new T.ConeGeometry(.08,.22,4),p,h,e*.27,.57,.03,.05,0,-e*.2);r.scale.z=.5}{const q=M(new T.ConeGeometry(.10,.26,12),p,h,0,.38,.50,PI/2+.2);q.scale.z=.7;ball(.032,dk,0,.36,.63)}break;
 case'kaeru':for(const e of[-1,1]){ball(.13,w,e*.21,.52,.12);ball(.085,std({color:'#fffdf4',roughness:.3}),e*.21,.55,.19);ball(.045,dk,e*.21,.56,.265)}break;
 case'kuma':for(const e of[-1,1]){ball(.15,w,e*.33,.50,-.04,1,1,.55);ball(.09,p,e*.33,.50,.02,1,1,.5)}ball(.13,p,0,.37,.44,1.1,.75,.8);ball(.04,dk,0,.41,.55);break;
 case'risu':for(const e of[-1,1]){ball(.09,w,e*.26,.56,-.04,1,1.5,.6);M(new T.ConeGeometry(.04,.15,6),w,h,e*.28,.72,-.04)}break}};
}
