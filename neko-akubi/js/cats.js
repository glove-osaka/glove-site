/* 猫の人形：羊毛フェルト風の毛・表情・しぐさ */
'use strict';
{
const T=THREE,{clamp,mix,smooth}=NK,S=Math.sin,PI=Math.PI;
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const m3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const n3=(x,y,z)=>S(x*7+S(y*5))*S(y*8+S(z*6)*1.3)*S(z*7+S(x*6));
/* ── 毛色と模様（全場面でこの設定だけを使う） ── */
const tabby=(base,str,cream)=>({
  head:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;let c=m3(base,cream,.12);let s=0;
    if(y>.12)s=Math.max(s,smooth(.25,.7,Math.cos((x+j*.3)*19))*smooth(.2,.5,y)*(z>0?smooth(.62,.45,Math.abs(x)):1)*(z>0?1:.9));
    if(Math.abs(x)>.5)s=Math.max(s,smooth(.35,.75,S(y*13+Math.abs(x)*4+j*5))*smooth(.55,.75,Math.abs(x))*smooth(.75,.2,y));
    if(z<0)s=Math.max(s,smooth(.3,.8,S(y*14+j*6)));
    c=m3(c,str,s*.9);
    const mz=Math.hypot(x*1.05,(y+.33)*1.25);if(z>0)c=m3(c,cream,smooth(.46,.3,mz));
    for(const e of[-1,1]){const d=Math.hypot(x-e*.41,(y-.08)*1.05);if(z>0)c=m3(c,cream,smooth(.29,.24,d)*.55)}
    return c},
  body:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.1;let c=m3(base,str,smooth(.25,.7,S(y*15+j*8+Math.abs(x)*2))*.85);if(z>0)c=m3(c,cream,smooth(.55,.35,Math.hypot(x,(y-.1)*.6)));return c},
  limb:t=>t>.86?cream:m3(base,str,smooth(.2,.6,S(t*24))*.8),tail:t=>t>.9?str:m3(base,str,smooth(0,.5,S(t*34))*.9),ear:base,lid:m3(base,cream,.3)});
const K=hex('#a08463'),KS=hex('#33261b'),CR=hex('#efe3d0'),OR=hex('#d6935a'),OS=hex('#a9602c'),W=hex('#f4efe8'),B=hex('#26211f'),BL=hex('#1d1a1a');
const GB=hex('#4c463f'),GL=hex('#6c655b'),GK=hex('#1f1b1a'),GN=hex('#5a4736'),GM=hex('#7f6b54'),GW=hex('#d9cfc0'),GT=hex('#8d7049'),GO=hex('#ad7a38');
const COATS={
  kijitora:{name:'キジトラ',tick:.55,iris:['#d9c24a','#7d8a2a'],nose:'#b8685a',...tabby(K,KS,CR)},
  /* 写真の子：灰みの濃いキジトラ。頭のてっぺんと足先・尻尾の先が黒く、いつも少し眠そうな目 */
  kurokiji:{name:'黒キジトラ',tick:.8,iris:['#bdb04a','#6d6a28'],nose:'#b5664e',sleepy:0,
    head:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;let c=m3(GB,GL,clamp(.35+n3(x*1.5,y*2,z)*.5));let s=smooth(.62,.86,y+j*.3)*.92;
      if(y>.14&&z>0)s=Math.max(s,smooth(.1,.6,Math.cos((x+j*.25)*27))*smooth(.2,.42,y)*smooth(.5,.34,Math.abs(x)));
      if(Math.abs(x)>.48)s=Math.max(s,smooth(.4,.8,S(y*15+Math.abs(x)*5+j*5))*smooth(.52,.72,Math.abs(x))*smooth(.7,.2,y)*.85);
      if(z<0)s=Math.max(s,smooth(.2,.7,S(y*15+j*6)));
      if(z>0){for(const e of[-1,1]){const u=(x*e-.2)*1.0,w=y-.02;s=Math.max(s,smooth(.055,.02,Math.abs(u+w*.35))*smooth(-.26,-.12,w)*smooth(.1,-.02,w)*.8)}c=m3(c,GN,smooth(.2,.08,Math.abs(x))*smooth(.2,0,y)*.7);const mz=Math.hypot(x*1.1,(y+.36)*1.4);c=m3(c,GM,smooth(.4,.24,mz)*.75);s*=1-smooth(.36,.24,mz)}
      c=m3(c,GK,s);if(z>0)c=m3(c,GW,smooth(.17,.08,Math.hypot(x*.8,(y+.6)*1.3))*.75);return c},
    /* お腹：黄金色がかった薄茶。下ほど濃い。斑点は入れない。しまは脇だけ */
    body:(x,y,z)=>{const j=n3(x*2,y*2,z*2)*.12;const base=m3(GB,GL,clamp(.3+n3(x,y*2,z)*.5));const st=smooth(.1,.6,S(y*19+j*9+Math.abs(x)*2))*.92;let c=m3(base,GK,st);if(z<=0)return c;
      const e=n3(x*1.7+1,y*1.5,z)*.035,m=smooth(.68,.40,Math.hypot(x,(y+.30)*.66)+e)*smooth(0,.25,z);
      let b=m3(m3(GT,GO,smooth(.15,-.55,y)),GW,.18*smooth(-.5,.3,y));
      const bars=smooth(.35,.8,S(y*19+j*9+Math.abs(x)*2))*smooth(.30,.44,Math.abs(x))*.6;
      b=m3(b,GK,bars);return m3(c,b,m)},
    limb:t=>t>.74?GK:m3(GB,GK,smooth(.1,.6,S(t*30))*.9),tail:t=>t>.66?GK:m3(GL,GK,smooth(-.1,.5,S(t*36))*.92),ear:hex('#4c4744'),lid:hex('#3e3833')},
  chatora:{name:'茶トラ',tick:.3,iris:['#e8a93a','#a5661a'],nose:'#d98873',...tabby(OR,OS,hex('#fbe6c6'))},
  kuro:{name:'黒猫',iris:['#f2cf4a','#b88a12'],nose:'#3a2c30',head:(x,y,z)=>m3(BL,hex('#3b343c'),clamp(.25+n3(x,y,z)*.5)),body:(x,y,z)=>m3(BL,hex('#38323a'),.3),limb:()=>BL,tail:()=>BL,ear:BL,lid:hex('#1e1a1b')},
  /* 隠し結末で生まれる、金色の子猫 */
  kogane:{name:'金色の子猫',iris:['#7fc4e8','#3f7fb0'],nose:'#eba09a',head:(x,y,z)=>{const q=n3(x*2,y*2,z*2)*.12;let c=m3(hex('#fbe9bd'),hex('#eebd62'),smooth(-.1,.55,y+q));if(z>0)c=m3(c,W,smooth(.34,.14,Math.hypot(x*.9,(y+.42)*1.25)+q*.4));return c},body:(x,y,z)=>m3(m3(hex('#fbe3ae'),hex('#edb95c'),smooth(-.2,.6,Math.abs(x)+n3(x*2,y*2,z*2)*.2)),W,smooth(.48,.34,Math.hypot(x,(y-.05)*.6))*(z>0?1:0)),limb:t=>t>.66?W:hex('#f3cd84'),tail:t=>t>.82?W:hex('#eebd62'),ear:hex('#efc06a'),lid:hex('#f3d9a0')},
  shiro:{name:'白猫',iris:['#8ccbea','#3a79b0'],nose:'#eba09a',head:()=>W,body:()=>W,limb:()=>W,tail:()=>W,ear:W,lid:hex('#efe3d6')},
  mike:{name:'三毛',iris:['#b9c65a','#6d7d2a'],nose:'#e3978c',head:(x,y,z)=>{let c=W;const q=n3(x*1.3,y*1.4,z)*.16;const a=Math.hypot(x-.62,y-.62,(z-.25)*.7)+q,b=Math.hypot(x+.62,y-.6,(z-.1)*.6)+q;c=m3(c,B,smooth(.72,.66,a));c=m3(c,OR,smooth(.78,.72,b));if(z<-.2){c=m3(c,OR,smooth(.0,.1,n3(x*.9+1,y*.9,z)+.05));}return c},
    body:(x,y,z)=>{const n=n3(x*.8+2,y*.7,z*.8+1);return n>.16?OR:n<-.2?B:W},limb:t=>t<.35?OR:W,tail:t=>t%.4<.2?B:OR,ear:null,ears:[B,OR],lid:hex('#efe3d6')},
  hachi:{name:'ハチワレ',iris:['#a6cf62','#4f8a34'],nose:'#e08f88',head:(x,y,z)=>{const v=smooth(.03,-.03,Math.abs(x)-(.07+Math.max(0,.52-y)*.62));return z>-.05||y<-.5?m3(BL,W,v*smooth(-.1,.1,z+(y<-.5?.6:0))):BL},
    body:(x,y,z)=>m3(BL,W,smooth(.5,.4,Math.hypot(x,(y-.1)*.55))*(z>0?1:0)),limb:t=>t>.68?W:BL,tail:t=>t>.86?W:BL,ear:BL,lid:hex('#1c1819')}
};
/* ── 十二匹：新しい6匹 ── */
{const BK=hex('#241d1b'),SO=hex('#a0622f'),SY=hex('#c08a50'),CM=hex('#efe2cc'),SP=hex('#4a352c'),SV=hex('#a9adb2'),SS=hex('#34373d'),GR=hex('#7b8594'),GD=hex('#59616f'),KG=hex('#56402f'),KD=hex('#33241b'),SC=hex('#e2a566');
COATS.sabi={name:'サビ猫',tick:.35,iris:['#e6b040','#94641a'],nose:'#5a3f3a',
 head:(x,y,z)=>{const n=n3(x*2.1+1,y*2.3,z*2)+.55*n3(x*4.3+2,y*6.1+1,z*3.7+1);let c=m3(BK,SO,smooth(-.08,.30,n)*.9);c=m3(c,SY,smooth(.34,.5,n)*.7);/* 顔の半分ずつ、色がちがう */if(z>0&&y<.35)c=m3(c,x>0?SO:BK,smooth(.03,.12,Math.abs(x))*smooth(.62,.3,Math.hypot(x,y+.1))*.72);return c},
 body:(x,y,z)=>{const n=n3(x*2.4,y*2.2+2,z*2)+.35*n3(x*5+2,y*5,z*5);return m3(m3(BK,SO,smooth(-.10,.32,n)*.85),SY,smooth(.45,.7,n)*.5)},limb:t=>S(t*17)>.35?SO:BK,tail:t=>S(t*15+1)>.3?SO:BK,ear:null,ears:[SO,BK],lid:hex('#5a4032')};
COATS.siam={name:'シャム',tick:.1,iris:['#6db4ee','#2a62ae'],nose:'#4a3430',
 head:(x,y,z)=>{const q=n3(x*2,y*2,z*2)*.05;let c=m3(CM,hex('#d9c4a4'),smooth(.2,-.6,z)*.5);if(z>0)c=m3(c,SP,smooth(.60,.26,Math.hypot(x*1.02,(y+.10)*.98)+q)*.96);return c},
 body:(x,y,z)=>m3(CM,hex('#c9ae8a'),smooth(.2,-.7,y)*.55+smooth(.2,-.5,z)*.25),limb:t=>m3(hex('#d9c4a4'),SP,smooth(.35,.72,t)),tail:t=>m3(hex('#8a6a52'),SP,smooth(0,.4,t)),ear:SP,lid:hex('#4a362d')};
COATS.sabatora={name:'サバトラ',tick:.6,iris:['#c6d06a','#6b8038'],nose:'#c07a70',...tabby(SV,SS,hex('#f3f2ee'))};
COATS.hai={name:'灰色猫',tick:.12,iris:['#8fd47a','#3c8a4a'],nose:'#5b6270',head:(x,y,z)=>m3(GR,GD,clamp(.35+n3(x*1.5,y*1.5,z)*.5)),body:(x,y,z)=>m3(GR,GD,clamp(.35+.4*y+n3(x,y,z)*.4)),limb:()=>GR,tail:()=>GD,ear:GR,lid:hex('#646d7b')};
COATS.shirocha={name:'茶白',tick:.2,iris:['#e9b54a','#a8701e'],nose:'#e8988c',
 head:(x,y,z)=>{const v=smooth(.03,-.03,Math.abs(x)-(.10+Math.max(0,.30-y)*.85));const j=n3(x*2,y*2,z*2)*.12;const o=m3(SC,hex('#c47c3c'),smooth(.35,.75,Math.cos((x+j*.3)*19))*smooth(.2,.5,y)*.7);return z>-.05||y<-.5?m3(o,W,v*smooth(-.1,.1,z+(y<-.5?.6:0))):o},
 body:(x,y,z)=>{const n=n3(x*.9+5,y*.8+1,z*.8);return m3(W,SC,z<0?smooth(-.35,-.2,n+.1):smooth(.12,.2,n+Math.abs(x)*.35-.1))},limb:t=>t<.3?SC:W,tail:t=>t>.88?W:m3(SC,hex('#c47c3c'),smooth(0,.5,S(t*30))*.7),ear:SC,lid:hex('#e8b983')};
/* 宿の主：夜の色の毛に、銀の毛先。しっぽは二本 */
COATS.nushi={name:'宿の主',tick:.34,iris:['#ffd84a','#c07a08'],nose:'#2a2628',head:(x,y,z)=>m3(hex('#1d1b20'),hex('#403d46'),clamp(.25+.35*y+n3(x*1.4,y*1.4,z)*.5)),body:(x,y,z)=>m3(hex('#1b191e'),hex('#3a3740'),clamp(.3+.3*y+n3(x,y,z)*.4)),limb:t=>m3(hex('#232127'),hex('#4c4954'),smooth(.6,1,t)),tail:t=>m3(hex('#26242b'),hex('#d4d8ea'),smooth(.55,1,t)),ear:hex('#1d1b20'),lid:hex('#2c2a30')};
COATS.koge={name:'こげ茶猫',tick:.2,iris:['#f0b23a','#b06a12'],nose:'#6e4038',head:(x,y,z)=>{let c=m3(KG,KD,clamp(.4+n3(x*1.5,y*1.5,z)*.5));if(z>0)c=m3(c,hex('#7a5c46'),smooth(.34,.16,Math.hypot(x*1.05,(y+.36)*1.3))*.8);return c},body:(x,y,z)=>m3(m3(KG,KD,.45+n3(x,y,z)*.3),hex('#70533e'),smooth(.45,.2,Math.hypot(x,(y-.1)*.6))*(z>0?.7:0)),limb:t=>m3(KG,KD,t),tail:()=>KD,ear:KG,lid:hex('#58382a')}}
/* ── あとから仲間に入る、新しい12匹 ──
   len=毛の長さ　mimi=耳（tare たれ耳／dai 大きい耳）　iris2=右目だけ ちがう色　o=しっぽの長さ */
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
NK.COATS=COATS;
/* ── 毛（薄い層を重ねる） ── */
let shells=15;const MAXS=15;
let baseN=15,curN=15;NK.setShells=n=>{baseN=n;applyN(n)};
/* 画面で小さく見えるときは、毛の層を減らす */
NK.furLOD=ppu=>{const k=ppu>250?1:ppu>150?.8:.6,n=Math.max(5,Math.round(baseN*k));if(n!==curN)applyN(n)};
const applyN=n=>{curN=n;shells=n;NK.furGeos.forEach(g=>{g.instanceCount=n;const a=g.attributes.aS;for(let k=0;k<MAXS;k++)a.setX(k,Math.max(0,1-k/(n-1)));a.needsUpdate=true})};NK.furGeos=[];
/* 毛の専用の描き方。光の計算は頂点で一度だけ行い、重なった層は外側から描いて無駄を省く
   flow: 0=体(下へ寝る) 1=顔(鼻から後ろへ) 2=尻尾・耳(立てぎみ)  uTick: 一本の毛の中の濃淡 */
const V3=()=>({value:new T.Vector3()}),CO=()=>({value:new T.Color()});
const FU=NK.furU={uHs:CO(),uHg:CO(),uDc:CO(),uDd:V3(),uP1:V3(),uC1:CO(),uP2:V3(),uC2:CO(),uFc:CO(),uFn:{value:22},uFf:{value:60}};
const furMat=(o,len=.05,dens=30,flow=0,lean=1)=>{const u={...FU,uMap:{value:null},uCol:{value:new T.Color('#fff')},uLen:{value:len},uD:{value:dens},uLean:{value:lean},uTick:{value:0}};
  const m=new T.ShaderMaterial({uniforms:u,defines:{FLOW:flow,...(o.vertexColors?{VC:1}:{}),...('map'in o?{MAPPED:1}:{})},vertexShader:`
  attribute float aS;attribute vec3 aR;
  #ifdef VC
  attribute vec3 color;
  #endif
  uniform float uLen,uLean,uD,uTick,uFn,uFf;uniform vec3 uHs,uHg,uDc,uDd,uP1,uC1,uP2,uC2,uCol;
  varying vec3 vQ,vLit,vRim;varying vec2 vU;varying float vS,vCl,vFog;
  float att(float d,float c){return pow(clamp(1.-d/c,0.,1.),1.6);}
  void main(){vU=uv;vS=aS;vQ=aR*uD+50.;vQ+=sin(vQ.yzx*.31)*.7;
   vCl=.5+.3*sin(aR.x*47.+3.*sin(aR.y*39.))+.2*sin(aR.y*53.+2.5*sin(aR.z*44.+aR.x*31.));
   vec3 p=position,n=normalize(normal);float L=uLen;vec3 fl=vec3(0.,-1.,0.);
  #if FLOW==1
   vec3 np=position-vec3(0.,-.09,.60);float nd=length(np);fl=np/max(nd,.001)+vec3(0.,-.25,0.);L*=mix(.16,1.,smoothstep(.10,.62,nd));
   float ed=length(vec3(abs(position.x)-.205,(position.y-.045)*1.1,position.z-.40));L*=mix(.10,1.,smoothstep(.10,.24,ed));
   L*=1.+.75*smoothstep(.1,-.35,position.y)*smoothstep(.12,.45,abs(position.x));
  #elif FLOW==2
   fl=vec3(0.);
  #endif
   fl-=n*dot(fl,n);p+=n*aS*L*(1.-.45*uLean*aS)+fl*pow(aS,1.35)*L*uLean;p.y-=aS*aS*L*.18;
   vec4 w=modelMatrix*vec4(p,1.);vec3 N=normalize(mat3(modelMatrix)*n);vec4 mv=viewMatrix*w;
   vec3 lit=mix(uHg,uHs,.5*N.y+.5)+uDc*clamp(dot(N,uDd)*.86+.14,0.,1.);
   vec3 a=uP1-w.xyz;float d=length(a);lit+=uC1*att(d,9.)*max(0.,dot(N,a/d));a=uP2-w.xyz;d=length(a);lit+=uC2*att(d,11.)*max(0.,dot(N,a/d));
   float band=smoothstep(.35,.6,aS)*(1.-smoothstep(.74,.95,aS));
   float sh=mix(.34,1.12,smoothstep(0.,.75,aS));sh*=mix(1.,.62+band*.95,uTick);
   vLit=lit*sh*uCol;
  #ifdef VC
   vLit*=color;
  #endif
   vec3 V=normalize(cameraPosition-w.xyz);float rim=pow(1.-abs(dot(N,V)),3.)*.5*aS;vRim=vec3(1.,.93,.84)*rim;
   vFog=smoothstep(uFn,uFf,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`
  uniform sampler2D uMap;uniform vec3 uFc;varying vec3 vQ,vLit,vRim;varying vec2 vU;varying float vS,vCl,vFog;
  void main(){vec3 c=floor(vQ),f=vQ-c-.5;vec3 h=fract(c*.1031);h+=dot(h,h.zyx+31.32);float r=fract((h.x+h.y)*h.z);
   if(vS>.01&&(mix(.45,1.,r)*(.72+.36*vCl)<vS||dot(f,f)>mix(.9,.09,vS)))discard;
  #ifdef MAPPED
   vec3 d=texture2D(uMap,vU).rgb;
  #else
   vec3 d=vec3(1.);
  #endif
   float k=(.80+.40*fract(r*57.3))*(.86+.24*vCl);vec3 o=d*k*(vLit+vRim*.75*(vLit+.2))+.012*vRim;
   gl_FragColor=vec4(mix(o,uFc,vFog),1.);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
  }`});m.color=u.uCol.value;m.userData.tick=u.uTick;Object.defineProperty(m,'map',{get:()=>u.uMap.value,set:v=>{u.uMap.value=v}});return m};
const furGeo=g=>{const i=new T.InstancedBufferGeometry();i.index=g.index;for(const k in g.attributes)i.setAttribute(k,g.attributes[k]);i.setAttribute('aR',new T.BufferAttribute(g.attributes.position.array.slice(),3));const a=new Float32Array(MAXS);for(let k=0;k<MAXS;k++)a[k]=Math.max(0,1-k/(shells-1));i.setAttribute('aS',new T.InstancedBufferAttribute(a,1));i.instanceCount=shells;NK.furGeos.push(i);return i};
const once=f=>{let v;return()=>v||(v=f())};
const g2=(a,b,sa,sb)=>Math.exp(-(a*a)/(sa*sa)-(b*b)/(sb*sb));
const gHead=once(()=>{const W=46,H=36,g=new T.SphereGeometry(.5,W,H).rotateY(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.5,y=p.getY(i)/.5,z=p.getZ(i)/.5,f=z>0?smooth(0,.5,z):0;
  let r=1;r+=f*(.17*g2(x,y+.30,.34,.24)+.075*(g2(x-.15,y+.36,.14,.13)+g2(x+.15,y+.36,.14,.13))+.09*g2(x,y+.12,.15,.3)+.05*g2(x,y+.60,.17,.12)); /* 鼻筋・ひげ袋・あご */
  r-=f*(.055*(g2(x-.40,y-.06,.17,.15)+g2(x+.40,y-.06,.17,.15))+.05*g2(x,y-.52,.4,.25)); /* 目のくぼみ・ひたい */
  const ch=1+.10*smooth(.25,-.25,y)*smooth(-.85,-.1,y)*Math.abs(x);
  p.setXYZ(i,x*r*.5*.965*ch*(1-.10*smooth(-.2,-.75,y)),y*r*.5*.93,z*r*.5*(z>0?.98:1.02))}g.computeVertexNormals();fixSeam(g,W,H);return furGeo(g)});
const fixSeam=(g,w,h)=>{const n=g.attributes.normal;for(let y=0;y<=h;y++){const a=y*(w+1),b=a+w;const v=new T.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}};
const bodyShape=(x,y,z,o=0)=>{const w=(y<0?1+.17*Math.sin(-y*PI*.9):1-.24*y*y);const f=z>0?.07*Math.exp(-Math.pow((y-.42)/.34,2))*(1-Math.min(1,Math.abs(x)*1.1)):0;return[x*(.305+o)*w,y*(.48+o),z*(.285+o)*w+f]};
const gBody=(o=0,p0=0,pl=PI*2,t0=0,tl=PI,seg=26)=>{const g=new T.SphereGeometry(1,seg,20,p0,pl,t0,tl);if(pl>=PI*2)g.rotateY(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...bodyShape(p.getX(i),p.getY(i),p.getZ(i),o));g.computeVertexNormals();if(pl>=PI*2)fixSeam(g,seg,20);return g};
const fBody=once(()=>furGeo(gBody()));
const limb=(r0,r1,len,rings,seg,colf,end=.09)=>{const pts=[];const pos=[],col=[],idx=[],nor=[];for(let i=0;i<=rings;i++){const t=i/rings;let r=mix(r0,r1,t)*(1-.2*Math.sin(clamp(t/.8)*PI))*(t>.78?1+.16*Math.sin((t-.78)/.22*PI):1);const cap=(1-t)*len;if(cap<end)r*=Math.sqrt(Math.max(0,1-Math.pow(1-cap/end,2)));const tp=Math.min(.12,len*.3);if(t*len<tp)r*=Math.sqrt(Math.max(0,1-Math.pow(1-t*len/tp,2)));for(let k=0;k<=seg;k++){const a=k/seg*PI*2;pos.push(Math.cos(a)*r,-t*len,S(a)*r);nor.push(Math.cos(a),0,S(a));const c=colf(t);const cc=new T.Color(c[0]/255,c[1]/255,c[2]/255).convertSRGBToLinear();col.push(cc.r,cc.g,cc.b)}}
  for(let i=0;i<rings;i++)for(let k=0;k<seg;k++){const a=i*(seg+1)+k,b=a+seg+1;idx.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);return g};
const gEar=once(()=>{const g=new T.SphereGeometry(1,16,14),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=(y+1)/2,w=(1-t)*.98+.05;const c=Math.sqrt(1-y*y)||1e-3;p.setXYZ(i,x/c*w*.19*Math.min(1,c*2.4),t*.43,z/c*w*.06*Math.min(1,c*2.4)-Math.abs(x/c)*w*.05)}g.computeVertexNormals();return g});
const tuft=once(()=>new T.ConeGeometry(.006,.2,4).translate(0,.1,0));
const corM=once(()=>new T.MeshStandardMaterial({color:'#000',transparent:true,opacity:.16,roughness:.02,metalness:0,envMap:NK.env,envMapIntensity:3.2,blending:T.AdditiveBlending,depthWrite:false}));
const fEar=once(()=>furGeo(gEar()));
const thighGeo=colf=>{const g=new T.SphereGeometry(1,14,12),p=g.attributes.position,col=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const c=colf(clamp((.5-y*.5)*.62)),k=new T.Color(c[0]/255,c[1]/255,c[2]/255).convertSRGBToLinear();col.push(k.r,k.g,k.b);p.setXYZ(i,x*.135,y*.235,z*(.20-.03*y))}g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g};
const std=(o)=>new T.MeshStandardMaterial({roughness:.85,envMapIntensity:.4,...o});
const brass=once(()=>std({color:'#d8a24a',metalness:1,roughness:.28,envMap:NK.env}));
const cloth=(a,b,rx=3,ry=3)=>std({map:NK.tex(NK.draw.weave(a,b),rx,ry),side:2,roughness:.95});
const yarn=(a,b,rx=10,ry=2)=>std({map:NK.tex(NK.draw.knit(a,b),rx,ry),roughness:1});
const M=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.receiveShadow=true;p.add(o);return o};

const eyeTex=(a,b)=>NK.texDir((x,y,z)=>{const d=Math.hypot(x,y);const A=hex(a),Bk=hex(b);let c=m3(A,Bk,smooth(.35,.85,d));const f=.5+.5*S(Math.atan2(y,x)*26);c=m3(c,Bk,f*.18);if(y<-.1)c=m3(c,[255,250,200],smooth(.1,.6,-y)*.35);return z<0||d>.93?[40,28,20]:c},128,64);
/* 目線・姿勢のつまみ。どれも滑らかに追いつく */
const REST={hy:0,hp:0,hr:0,alx:0,alz:.12,arx:0,arz:.12,lx:0,lz:0,hop:0,sq:1,lid:0,tilt:0,mouth:0,pup:.36,el:0,er:0,elf:0,tc:.9,ts:.25,ex:0,ey:0,tw:0,smile:0};

NK.Cat=class{
  constructor(coat,role){this.role=role;this.P={...REST};this.C={...REST};this.rate=14;this.act='';this.acc=Math.random()*.08;this.t=Math.random()*9;this.blink=1+Math.random()*3;this.bl=0;this.tw=2;this.look=null;this.speed=0;this.taps=0;
    const r=this.root=new T.Group(),tl=this.tiltG=new T.Group(),sq=this.sqG=new T.Group();r.add(tl);tl.add(sq);
    this.tailPivot=new T.Vector3(0,.3,-.26);
    /* 毛 */
    this.furHead=furMat({map:null},.078,105,1,1.0);this.furBody=furMat({map:null},.062,96,0,1.0);
    const body=this.body=M(fBody(),this.furBody,sq,0,.6,0);
    const neck=this.neck=new T.Group();neck.position.set(0,.93,.03);sq.add(neck);
    const head=this.head=new T.Group();head.position.set(0,.335,.02);head.scale.setScalar(.9);neck.add(head);
    M(gHead(),this.furHead,head);
    /* 影だけを落とす簡単な形 */
    const pm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});for(const[p,rr,y,s]of[[head,.52,0,.95],[sq,.42,.55,1.1]]){const o=new T.Mesh(new T.SphereGeometry(rr,10,8),pm);o.position.y=y;o.scale.y=s;o.castShadow=true;p.add(o)}
    this.furEar=[furMat({color:'#fff'},.026,115,2),furMat({color:'#fff'},.026,115,2)];this.inner=std({color:'#e6a79a',roughness:.75});this.tuftM=std({color:'#f3e8da',roughness:1});const rs=k=>{const v=Math.sin(k*91.7+3)*43758.5;return v-Math.floor(v)};
    this.ears=[-1,1].map((s,i)=>{const g=new T.Group();g.position.set(s*.285,.285,-.03);g.rotation.z=-s*.30;g.rotation.y=s*.28;head.add(g);const e=new T.Group();g.add(e);M(fEar(),this.furEar[i],e);const n=M(gEar(),this.inner,e,0,.02,.034);n.scale.set(.74,.82,.5);for(let k=0;k<11;k++){const h=M(tuft(),this.tuftM,e,(k/10-.5)*.17,.02,.062,-.12-rs(k)*.25,0,-(k/10-.5)*1.5+rs(k+9)*.25);h.scale.setScalar(.75+rs(k+3)*.6)}return e});
    /* 顔 */
    this.lidMat=std({color:'#fff',roughness:1,envMapIntensity:.12});const dark=this.dark=std({color:'#2a1a18',roughness:.7});this.arcM=std({color:'#2a1a18',roughness:.8});this.linerM=std({color:'#1c1312',roughness:.45});
    this.eyes=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.198,.045,.372);g.rotation.set(-.04,s*.36,s*.2,'YXZ');g.scale.set(1.16,1.08,1.0);head.add(g);const ball=new T.Group();g.add(ball);const e=M(new T.SphereGeometry(.112,24,18).rotateY(-PI/2),new T.MeshStandardMaterial({roughness:.08,envMap:NK.env,envMapIntensity:.7}),ball);
      const pu=M(new T.SphereGeometry(.1145,20,8,0,PI*2,0,.74).rotateX(PI/2),new T.MeshBasicMaterial({color:'#070505',polygonOffset:true,polygonOffsetFactor:-14,polygonOffsetUnits:-160}),ball);
      const hl=M(new T.SphereGeometry(.0155,8,8),new T.MeshBasicMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:-20,polygonOffsetUnits:-320}),g,-.03,.042,.106);const h2=M(new T.SphereGeometry(.005,6,6),hl.material,g,.03,-.03,.111);
      const rim=M(new T.TorusGeometry(.107,.0088,8,36),this.linerM,g,0,0,.052);rim.scale.set(1.0,.93,1);const cn=M(new T.SphereGeometry(.02,10,8),this.linerM,g,-s*.1,-.045,.06);cn.scale.set(1.5,.7,.6);cn.rotation.z=s*.55;const cor=M(new T.SphereGeometry(.117,20,14),corM(),ball);cor.scale.z=1.04;
      const up=new T.Group();up.scale.set(1,1,.98);g.add(up);M(new T.SphereGeometry(.125,20,10,0,PI*2,0,PI/2),this.lidMat,up);
      const lo=new T.Group();g.add(lo);M(new T.SphereGeometry(.122,20,10,0,PI*2,0,PI/2).rotateX(PI),this.lidMat,lo);
      const arc=M(new T.TorusGeometry(.082,.0085,6,18,PI),this.arcM,g,0,-.03,.105);arc.rotation.x=-.12;
      return{g,ball,e,pu,up,lo,arc,s}});
    this.noseM=std({color:'#d98873',roughness:.38,envMap:NK.env,envMapIntensity:.5});const ng=new T.SphereGeometry(.05,18,14),np=ng.attributes.position;for(let i=0;i<np.count;i++){const y=np.getY(i)/.05;np.setX(i,np.getX(i)*(y>-.1?1.0+.12*y:1.0+.85*(y+.1)))}ng.computeVertexNormals();const nose=M(ng,this.noseM,head,0,-.082,.583);nose.scale.set(1.12,.72,.62);
    for(const s of[-1,1]){const h=M(new T.SphereGeometry(.0125,8,6),dark,head,s*.028,-.09,.607);h.scale.set(1.25,.7,.6);h.rotation.z=s*.5}
    M(new T.CylinderGeometry(.0042,.0042,.055,5),dark,head,0,-.14,.598,.12);for(const s of[-1,1])M(new T.TorusGeometry(.06,.0055,6,14,PI*.62),dark,head,s*.056,-.152,.585,-.12,s*.42,s>0?PI*1.02:PI*1.36);
    this.mouth=M(new T.SphereGeometry(.075,14,10),std({color:'#7a2a2a',roughness:.6}),head,0,-.215,.53);const tg=M(new T.SphereGeometry(.05,10,8),std({color:'#e58a84'}),this.mouth,0,-.03,.04);
    const wm=new T.MeshBasicMaterial({color:'#efe8dc'});const wk=(L,dr)=>new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0,0,0),new T.Vector3(L*.5,.035,0),new T.Vector3(L,-dr,-L*.28)),9,.0024,4);const wgs=[.5,.56,.6,.54,.46].map((l,i)=>wk(l,.03+i*.035));wm.side=2;
    this.whisk=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.105,-.165,.575);head.add(g);for(let i=0;i<5;i++){const w=M(wgs[i],wm,g,s*(i%2)*.035,.03-i*.017,-.02*(i%2));w.scale.x=s;w.rotation.z=s*(.2-i*.14);w.receiveShadow=false}return g});
    for(const s of[-1,1])for(let i=0;i<2;i++){const w=M(wgs[4],wm,head,s*(.19+i*.03),.17,.42);w.scale.set(s*.5,.6,.5);w.rotation.z=s*(1.05-i*.22);w.receiveShadow=false}
    this.cheek=[-1,1].map(s=>{const c=new T.Sprite(new T.SpriteMaterial({map:NK.softTex,color:'#ff7a6a',transparent:true,opacity:0,depthWrite:false}));c.position.set(s*.33,-.1,.5);c.scale.setScalar(.2);head.add(c);return c});
    /* 手足・尻尾 */
    this.arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.232,.9,.06);sq.add(g);return g});
    this.feet=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.155,.11,.07);sq.add(g);for(const q of[-.042,.0,.042]){const l=M(new T.CapsuleGeometry(.0055,.05,3,6),this.linerM,g,q,.02,.208-Math.abs(q)*.4,.55);l.receiveShadow=false}return g});
    {const b=new T.Mesh(new T.PlaneGeometry(1.25,1.1).rotateX(-PI/2),new T.MeshBasicMaterial({map:NK.softTex,color:'#000',transparent:true,opacity:.62,depthWrite:false}));b.position.set(0,.014,.02);b.visible=false;tl.add(b)}this.out=new T.Group();this.out.scale.set(.985,1,1.02);sq.add(this.out);this.hat=new T.Group();head.add(this.hat);this.props=new T.Group();sq.add(this.props);
    [...this.ears,...this.whisk,...this.feet,head].forEach(g=>NK.fuse(g,[this.mouth,nose]));this.tailN=20;this.setCoat(coat);NK.scene.add(r)}
  setCoat(key){if(this.coat===key)return;this.coat=key;const c=COATS[key];c._h=c._h||NK.texDir(c.head,512,256);c._b=c._b||NK.texDir(c.body,512,256);const tk=c.tick||0;[this.furHead,this.furBody,...this.furEar].forEach(m=>m.userData.tick.value=tk);this.furHead.map=c._h;this.furBody.map=c._b;this.furHead.needsUpdate=this.furBody.needsUpdate=true;
    const rgb=a=>new T.Color(a[0]/255,a[1]/255,a[2]/255).convertSRGBToLinear();
    [0,1].forEach(i=>this.furEar[i].color.copy(rgb(c.ears?c.ears[i]:c.ear)));this.lidMat.color.copy(rgb(c.lid));this.noseM.color.set(c.nose);this.inner.color.set(key==='kuro'?'#4a3638':key==='kurokiji'?'#a27f74':'#d99c8f');this.tuftM.color.set({kuro:'#3a3436',kurokiji:'#b3a698',hachi:'#8d8583'}[key]||'#f3e8da');this.arcM.color.set(key==='kuro'?'#8d7466':'#2a1a18');
    c._e=c._e||eyeTex(...c.iris);if(c.iris2)c._e2=c._e2||eyeTex(...c.iris2);this.eyes.forEach((e,i)=>{e.e.material.map=i&&c._e2||c._e;e.e.material.needsUpdate=true});{const L=c.len||1;this.furHead.uniforms.uLen.value=.078*L;this.furBody.uniforms.uLen.value=.062*L;this.furLen=L;this.ears.forEach((e,i)=>{const q=i?1:-1;if(c.mimi==='tare'){e.scale.set(1.12,.66,1.0);e.position.set(q*-.02,.075,.10)}else if(c.mimi==='dai'){e.scale.set(1.16,1.24,1.1);e.rotation.set(0,0,0);e.position.set(0,0,0)}else{e.scale.setScalar(1);e.rotation.set(0,0,0);e.position.set(0,0,0)}e.kata=c.mimi==='tare'?[1.98,-q*.34]:null})}
    c._l=c._l||{arm:furGeo(limb(.1,.105,.53,20,12,c.limb,.1)),foot:furGeo(limb(.092,.118,.33,12,14,t=>c.limb(.6+t*.4),.13)),thigh:furGeo(thighGeo(c.limb)),m:furMat({vertexColors:true},.04,98,0,.9),mf:furMat({vertexColors:true},.024,110,2)};
    if(this.armMesh)[...this.armMesh,...this.footMesh,...this.thigh,this.tail].forEach(o=>o.parent.remove(o));
    this.armMesh=this.arms.map(a=>M(c._l.arm,c._l.m,a));this.thigh=[-1,1].map(q=>{const t=M(c._l.thigh,c._l.m,this.sqG,q*.175,.33,.075,-.12,0,q*.10);return t});this.footMesh=this.feet.map(a=>M(c._l.foot,c._l.mf,a,0,.0,-.12,-PI/2+.1));
    const g=limb(.075,.068,1,this.tailN,9,c.tail,.08);this.tailBase=g.attributes.position.array.slice();g.attributes.position.usage=g.attributes.normal.usage=T.DynamicDrawUsage;this.tail=M(furGeo(g),furMat({vertexColors:true},.055,95,2),this.sqG);c._l.mf.userData.tick.value=c._l.m.userData.tick.value=this.tail.material.userData.tick.value=tk;this.tail.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.7,-.4),1.3);this.tail.material.uniforms.uLen.value=.055*(c.len>1.3?2.1:c.len||1);this.bendTail()}
  bendTail(){const p=this.tail.geometry.attributes.position,n=this.tail.geometry.attributes.normal,N=this.tailN,R=10,L=.98,b=this.tailBase;let x=0,y=.3,z=-.27,a=-1.15;const cu=this.C.tc,sw=this.C.ts,ds=L/N;
    for(let i=0;i<=N;i++){const t=i/N;const ang=a+cu*2.1*t*(1.35-t*.5)-(cu>1?Math.pow(t,3)*2:0);const side=S(this.t*2.6-t*2.6)*sw*t+this.C.tw*t;const dy=S(ang),dz=-Math.cos(ang)*Math.cos(side),dx=S(side)*Math.cos(ang)*.9+S(side)*.5;const l=Math.hypot(dx,dy,dz);const d=[dx/l,dy/l,dz/l];
      if(i){x+=d[0]*ds;y+=d[1]*ds;z+=d[2]*ds}if(y<.09)y=.09;
      const ul=Math.hypot(d[1],d[2])||1,u=[1,0,0],v=[0,-d[2]/ul,d[1]/ul];
      for(let k=0;k<R;k++){const j=i*R+k,bx=b[j*3],bz=b[j*3+2],ca=Math.cos(k/9*PI*2),sa=S(k/9*PI*2);p.setXYZ(j,x+u[0]*bx+v[0]*bz,y+v[1]*bz,z+v[2]*bz);n.setXYZ(j,ca,v[1]*sa,v[2]*sa)}}
    p.needsUpdate=n.needsUpdate=true}
  pose(o,rate){if(o===null)this.P={...REST};else Object.assign(this.P,o);if(rate)this.rate=rate;return this}
  snap(){Object.assign(this.C,this.P);return this}
  face(k){const F={normal:{lid:0,tilt:0,pup:.36,el:0,er:0,elf:0,mouth:0,smile:0},happy:{lid:1,tilt:0,mouth:0,smile:1,el:0,er:0,elf:0},shock:{lid:-.1,pup:1,mouth:.8,elf:.15,tilt:0,smile:0},angry:{lid:.35,tilt:.45,pup:.35,elf:.7,mouth:.3,smile:0},flat:{lid:.5,tilt:0,pup:.4,elf:.25,mouth:0,smile:0},sad:{lid:.3,tilt:-.45,pup:.8,elf:.8,mouth:0,smile:0},sleep:{lid:1,tilt:0,mouth:0,smile:0},wide:{lid:-.1,pup:.95,mouth:0,elf:0,tilt:0,smile:0},hunt:{lid:0,pup:1,elf:.1,mouth:0,tilt:.1,smile:0}};this.P={...this.P,...F[k]};return this}
  at(x,z,yaw=0,y=0){this.root.position.set(x,y,z);this.root.rotation.y=yaw;this.act='';this.moving=0;this.tiltG.rotation.set(0,0,0);this.tiltG.position.set(0,0,0);return this}
  /* 歩く・走る */
  go(x,z,sp=2.2,yaw){const r=this.root,id=this.moveId=(this.moveId||0)+1;return NK.until(dt=>{if(this.moveId!==id)return true;const dx=x-r.position.x,dz=z-r.position.z,d=Math.hypot(dx,dz);if(d<.05){this.moving=0;if(yaw!==undefined)this.turn(yaw);return true}const s=Math.min(d,sp*dt),a=Math.atan2(dx,dz);let da=a-r.rotation.y;da=Math.atan2(S(da),Math.cos(da));r.rotation.y+=da*Math.min(1,dt*10);r.position.x+=dx/d*s;r.position.z+=dz/d*s;this.moving=sp;return false})}
  turn(a,d=.35){const r=this.root,b=r.rotation.y;let da=a-b;da=Math.atan2(S(da),Math.cos(da));return NK.tween(d,k=>r.rotation.y=b+da*k)}
  hopUp(h=.5,d=.4){return NK.tween(d,(k,t)=>{this.tiltG.position.y=h*4*t*(1-t);this.kick=t<1?1-Math.abs(t-.5):0},'lin')}
  headPos(o=.75){const v=new T.Vector3(0,o,0);this.head.updateWorldMatrix(true,false);return v.applyMatrix4(this.head.matrixWorld)}
  update(dt){this.t+=dt;if(!this.root.visible)return;const h=Math.min(dt,.05);
    const P=this.P,C=this.C,t=this.t,k=1-Math.exp(-this.rate*h);for(const q in P)C[q]+=(P[q]-C[q])*k;
    this.blink-=h;if(this.blink<0){this.bl=1;this.blink=NK.rnd(1.6,5)}const bl=this.bl;this.bl=Math.max(0,this.bl-h*7);
    this.tw-=h;if(this.tw<0){this.tw=NK.rnd(1.5,4.5);this.twS=NK.rnd()<.5?0:1;this.twV=.7}this.twV=(this.twV||0)*Math.exp(-8*h);
    let hy=C.hy,hp=C.hp,hr=C.hr,alx=C.alx,alz=C.alz,arx=C.arx,arz=C.arz,lid=C.lid,sq=1+S(t*2.4)*.012,lx=C.lx,mouth=C.mouth,ex=C.ex,ey=C.ey;
    if(this.look){const w=this.look.isVector3?this.look:this.look.position;const hpz=this.root.position;const dx=w.x-hpz.x,dy=w.y-hpz.y-1.25,dz=w.z-hpz.z,d=Math.hypot(dx,dz);let a=Math.atan2(dx,dz)-this.root.rotation.y;a=Math.atan2(S(a),Math.cos(a));const lk=1-Math.exp(-9*h);this.lh=mix(this.lh||0,clamp(a,-1.05,1.05),lk);this.lp=mix(this.lp||0,clamp(Math.atan2(dy,Math.max(.6,d)),-.6,.65),lk);hy+=this.lh*.8;hp-=this.lp*.7;ex+=clamp(a-this.lh*.8,-.5,.5)*.8;ey+=this.lp*.35}else{const lk=Math.exp(-7*h);this.lh=(this.lh||0)*lk;this.lp=(this.lp||0)*lk;hy+=this.lh;hp-=this.lp}
    const A=this.act;
    if(A==='groom'){arx=-2.35+S(t*7)*.22;arz=-.35;hp+=.12+S(t*7)*.1;hr=.22;lid=1}
    if(A==='sleep'){sq=1+S(t*1.7)*.035;lid=1}
    if(A==='eat'){alx=arx=-1.85+S(t*9)*.12;alz=arz=-.32;mouth=.25+.3*Math.abs(S(t*9));hp+=.08}
    if(A==='work'){arx=-1.5+S(t*8)*.7;alx=-1.3;hp+=.18+S(t*8)*.05}
    if(A==='write'){arx=-1.25+S(t*11)*.06;arz=-.1+S(t*5)*.12;hp+=.3}
    if(A==='panic'){alx=-2.4+S(t*16)*.5;arx=-2.4+S(t*16+2)*.5;alz=arz=.35;hy+=S(t*8)*.35}
    if(A==='pull'){alx=arx=-1.7;alz=arz=-.2;lx=-.42+S(t*13)*.05;hp+=.2;lid=Math.max(lid,.8)}
    if(A==='drink'){alx=arx=-1.5+S(t*1.4)*.25;alz=arz=-.4;lid=Math.max(lid,.6+.3*S(t*1.4))}
    if(A==='dance'){hr=S(t*5)*.18;alx=-1.2+S(t*5)*.8;arx=-1.2-S(t*5)*.8;sq+=Math.abs(S(t*5))*.04}
    if(A==='tap'){arx=-.2;hp+=.05}
    const mv=this.moving||0,wk=t*(6+mv*2.6),wa=mv?Math.min(1,.45+mv*.16):0;
    if(mv){alx+=S(wk)*.7*wa;arx-=S(wk)*.7*wa;lx+=mv>3?.26:.06}
    const kc=this.kick||0;
    this.feet.forEach((f,i)=>{const ph=wk+(i?PI:0);f.position.z=.07+S(ph)*.17*wa;f.position.y=.11+Math.max(0,Math.cos(ph))*.12*wa;f.rotation.x=kc*.9+(A==='sit'?-1.1:0)});
    const bob=Math.abs(S(wk))*.05*wa;this.sqG.position.y=bob+C.hop+(A==='sit'?-.12:0);this.sqG.scale.set(1/Math.sqrt(C.sq*sq),C.sq*sq,1/Math.sqrt(C.sq*sq));this.sqG.rotation.set(lx,0,C.lz+S(wk)*.04*wa);
    this.neck.rotation.set(hp,hy,hr);this.arms[0].rotation.set(alx,0,-alz);this.arms[1].rotation.set(arx,0,arz);
    this.ears.forEach((e,i)=>{const v=i?C.er:C.el,s=i?1:-1;e.rotation.set(-.5*C.elf+(this.twS===i?this.twV*.5:0),s*(.12+C.elf*.5),-s*(C.elf*.75)+v);if(e.kata){e.rotation.x=e.kata[0]+e.rotation.x*.25;e.rotation.z=e.kata[1]+e.rotation.z*.2}});
    const zz=COATS[this.coat].sleepy;if(zz&&lid>=0&&C.mouth<.6)lid=Math.max(lid,zz);const L=Math.max(clamp(Math.max(lid,C.pup>.9?-.1:.24),-.1,1),bl);
    this.eyes.forEach(e=>{e.ball.rotation.set(-ey,ex*.9-e.s*.1,0);const w=mix(.4,1.02,clamp(C.pup));e.pu.scale.set(w,mix(.93,1.03,C.pup),1);const cl=L>.86;e.ball.visible=e.up.visible=e.lo.visible=e.g.children[3].visible=!cl;e.up.rotation.set(mix(-1.25,.36,L),0,e.s*C.tilt*(L>.8?0:1));e.lo.rotation.set(mix(.95,-.12,L),0,0);e.arc.visible=cl;e.arc.rotation.z=C.smile>.5?0:PI;e.arc.position.y=C.smile>.5?-.045:.005;e.g.children[1].visible=e.g.children[2].visible=!cl});
    const mo=clamp(mouth,0,2.6),mz=Math.max(0,mo-1);this.mouth.position.set(0,-.215-mz*.055,.53+mz*.045);this.mouth.visible=mo>.04;this.mouth.scale.set(.6+mo*.5,.25+mo*.95,.55);this.cheek.forEach(c=>c.material.opacity=C.smile*.55+.08);
    this.whisk.forEach((w,i)=>w.rotation.z=S(t*3+i)*.05+(i?1:-1)*mo*.15);
    this.bendTail()}
};
/* ── 衣装（普段着と正月） ── */
const kimono=(cat,a,b,obi,pat)=>{const[c,g]=NK.cv(256,256);g.drawImage(NK.draw.weave(a,b,256,4),0,0);if(pat){for(let i=0;i<26;i++){const x=NK.rnd(256),y=NK.rnd(256),r=NK.rnd(9,17);g.fillStyle=pat[i%pat.length];for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*r*.6,y+S(k*1.257)*r*.6,r*.48,0,7);g.fill()}g.fillStyle='#ffe9a8';g.beginPath();g.arc(x,y,r*.28,0,7);g.fill()}}
  const m=std({map:NK.tex(c,2,1.2),side:2}),o=cat.ny=new T.Group();o.scale.set(.985,1,1.02);cat.sqG.add(o);M(gBody(.05,0,PI*2,.42,PI*.78),m,o,0,.6,0);const ob=M(new T.CylinderGeometry(.45,.475,.2,28,1,true),std({map:NK.tex(NK.draw.weave(obi,'#fff1c0'),6,1),side:2}),o,0,.55,0);ob.scale.z=.87;M(NK.box(.2,.2,.1),std({color:obi}),o,0,.58,-.42);
  const w=std({color:'#fdf8ee',side:2});for(const s of[-1,1]){const l=M(new T.TorusGeometry(.33,.028,6,14,1.5),w,o,s*.1,.72,.14,.15,s*.25,s>0?2.1:-.45);l.scale.set(.8,1,.8)}
  cat.nySl=cat.arms.map(ar=>{const s=M(new T.CylinderGeometry(.13,.2,.3,14,1,true),m,ar,0,-.17,0);return s})};
const sleeves=(cat,m,len=.24)=>cat.sl=cat.arms.map(a=>M(new T.CylinderGeometry(.118,.138,len,14,1,true),m,a,0,-len/2-.01,0));
const DRESS={
  boss(c){const o=c.out,v=cloth('#6b4427','#3c2413',2,2);M(gBody(.045,PI*.62,PI*1.76,.5,1.9),v,o,0,.6,0);/* 革の前掛け */
    sleeves(c,cloth('#e9dcc0','#b8a27c'));const s=yarn('#c8372f','#7d1a18',14,2);const sc=M(new T.TorusGeometry(.26,.085,10,28),s,o,0,.95,.03,PI/2+.12);M(new T.CylinderGeometry(.07,.1,.34,10),yarn('#c8372f','#7d1a18',3,3),o,.13,.76,.34,-.2,0,.18);
    const cap=cloth('#24375c','#131f38',3,2),h=c.hat;const cp=M(new T.SphereGeometry(.36,24,12,0,PI*2,0,PI*.5),cap,h,0,.34,-.04,-.12);cp.scale.set(1,.72,1);M(new T.CylinderGeometry(.365,.37,.08,28,1,true),std({color:'#16233f',side:2}),h,0,.34,-.04,-.12);const br=M(new T.CylinderGeometry(.3,.3,.03,24,1,false,-PI/2,PI),std({color:'#101a30',roughness:.4}),h,0,.335,.25,.2);br.scale.z=.7;M(new T.CylinderGeometry(.055,.055,.03,16),brass(),h,0,.45,.27,PI/2-.35)},
  chatora(c){const o=c.out,d=cloth('#4a6c94','#2b4566',3,3);M(gBody(.045,0,PI*2,1.55,PI-1.55),d,o,0,.6,0);M(gBody(.05,PI*.5-.6,1.2,.95,.75,14),d,o,0,.6,0);for(const s of[-1,1]){M(new T.TorusGeometry(.4,.03,6,18,PI),d,o,s*.19,.58,0,0,PI/2,0).scale.set(.85,1.12,1);M(new T.CylinderGeometry(.03,.03,.02,12),brass(),o,s*.17,.8,.33,PI/2)}M(NK.box(.24,.14,.02),cloth('#3d5b80','#2b4566'),o,0,.56,.42,-.05);M(new T.TorusGeometry(.25,.045,8,24),cloth('#d8b13c','#a37d1d',8,1),o,0,.96,.03,PI/2+.1)},
  kuro(c){const o=c.out,v=cloth('#3f5f4a','#243a2c',3,3);M(gBody(.045,PI*.62,PI*1.76,.55,1.55),v,o,0,.6,0);const b=M(new T.CylinderGeometry(.43,.445,.09,26,1,true),std({color:'#7a4a22',side:2,roughness:.6}),o,0,.45,0);b.scale.z=.87;M(NK.box(.1,.09,.03),brass(),o,0,.45,.39);M(NK.box(.12,.15,.08),std({color:'#6a3f1d'}),o,.33,.42,.2,0,.8);
    const h=c.hat;const st=M(new T.CylinderGeometry(.485,.5,.06,28,1,true),std({color:'#5a3518',side:2}),h,0,.24,-.02,-.2);for(const s of[-1,1]){M(new T.TorusGeometry(.1,.028,8,20),brass(),h,s*.13,.33,.41,-.65,s*.25);const l=M(new T.SphereGeometry(.09,14,8,0,PI*2,0,1.2),new T.MeshStandardMaterial({color:'#5aa7a0',roughness:.05,metalness:.3,envMap:NK.env,transparent:true,opacity:.85}),h,s*.13,.305,.38,PI/2-.65,0,0);l.scale.y=.5}},
  shiro(c){const o=c.out,v=cloth('#b7d3e6','#86a9c4',3,3);M(gBody(.05,0,PI*2,.55,PI*.72),v,o,0,.6,0);sleeves(c,v,.3);const f=std({color:'#fff7ea',side:2});const col=M(new T.TorusGeometry(.24,.06,8,24),f,o,0,.95,.03,PI/2+.1);const r=std({color:'#d8586a'});for(const s of[-1,1]){const w=M(new T.SphereGeometry(.09,12,8),r,o,s*.09,.88,.33);w.scale.set(1.1,.75,.5)}M(new T.SphereGeometry(.04,10,8),r,o,0,.88,.36);
    const h=c.hat,b=M(new T.SphereGeometry(.3,24,12),yarn('#a38bc9','#71599a',10,6),h,.1,.44,-.02,-.05,0,-.25);b.scale.set(1.1,.35,1.05);M(new T.CylinderGeometry(.015,.02,.09,6),std({color:'#71599a'}),h,.13,.57,-.02,0,0,-.25)},
  mike(c){const o=c.out,v=yarn('#d9a13a','#96661a',8,7);v.side=2;M(gBody(.05,PI*.56,PI*1.88,.5,PI*.6),v,o,0,.6,0);sleeves(c,v,.3);for(let i=0;i<3;i++)M(new T.SphereGeometry(.025,8,6),std({color:'#5a3518'}),o,.075,.75-i*.12,.375+(.02*i));
    const h=c.hat;for(const s of[-1,1])M(new T.TorusGeometry(.142,.013,8,26),brass(),h,s*.205,.03,.51,0,s*.24);M(new T.CylinderGeometry(.01,.01,.12,6),brass(),h,0,.05,.55,0,0,PI/2);
    const cb=c.clip=new T.Group();cb.position.set(0,-.5,.1);cb.rotation.set(1.5,0,0);c.arms[0].add(cb);M(NK.box(.36,.48,.025),std({color:'#8a5a30'}),cb);M(NK.box(.31,.4,.01),std({color:'#fbf4e2'}),cb,0,-.02,.02);M(NK.box(.12,.05,.04),brass(),cb,0,.22,.02)},
  hachi(c){const o=c.out,v=cloth('#49a39a','#2b736d',3,3);M(gBody(.045,PI*.5-1.0,2.0,.75,1.7,18),v,o,0,.6,0);M(new T.TorusGeometry(.25,.035,8,24),v,o,0,.96,.03,PI/2+.1);const[t,g]=NK.cv(128,64);g.fillStyle='#fff8e4';g.fillRect(0,0,128,64);g.strokeStyle='#c8372f';g.lineWidth=6;g.strokeRect(3,3,122,58);g.fillStyle='#b32a22';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('新人',64,47);M(new T.PlaneGeometry(.22,.11),std({map:NK.tex(t),side:2}),o,-.13,.77,.392,-.1,-.32);
    const h=c.hat,y=std({color:'#f2b92c',roughness:.35,envMap:NK.env,envMapIntensity:.35});const d=M(new T.SphereGeometry(.4,28,14,0,PI*2,0,PI*.5),y,h,.03,.3,-.03,-.06,0,-.1);d.scale.y=.8;M(new T.TorusGeometry(.41,.03,8,30),y,h,.03,.3,-.03,PI/2-.06,.1);M(new T.TorusGeometry(.385,.025,6,16,PI),y,h,.03,.31,-.03,0,PI/2,.0).scale.y=.85}
};
const NYD={boss:['#2b2630','#111','#b08a3a',null],chatora:['#c8492c','#8a2a18','#f0d060',['#f7c948','#fff3d0']],kuro:['#3c4f86','#22305a','#c8b0e0',['#e8ecff','#9fb4ff']],shiro:['#f0a5b8','#cc6f88','#c8372f',['#fff','#e5536b']],mike:['#5a8a5a','#335a38','#e8a13a',['#ffd66a','#ffffff']],hachi:['#54b0c8','#2a7488','#f2c14a',['#fff','#ff9e7a']]};
/* ━━ 神様の衣 ━━ 判定の時だけ着る。24匹で1着ずつちがう
   a衣 b衣の影 o帯 p模様の形 q模様の色 r羽衣 k冠 h光の輪 t玉の色 */
const SHIN=[
{a:'#fff3e2',b:'#e8b48a',o:'#d8432c',p:'hi',q:['#e8582c','#f2b23a'],r:'#ff9a5a',k:'hi',h:'hi',t:'#e8432c'},
{a:'#fbe3e4',b:'#dba6a8',o:'#c98a3a',p:'hana',q:['#fff','#f4b06a'],r:'#ffd9c0',k:'hana',h:'hana',t:'#f29a9a'},
{a:'#3f9c96',b:'#1f625f',o:'#f2e6c4',p:'uzu',q:['#bff0e4','#fff'],r:'#a8f0e0',k:'hane',h:'uzu',t:'#bff0e4'},
{a:'#e59a3c',b:'#a0561a',o:'#5a2a6a',p:'ha',q:['#fff0b0','#b8481c'],r:'#ffd88a',k:'ha',h:'maru',t:'#8a3aa8'},
{a:'#fffaf0',b:'#d8c48a',o:'#c9982a',p:'hoshi',q:['#e6b93a','#f6dc8a'],r:'#fff2b8',k:'hoshi',h:'hi2',t:'#6ac0f0'},
{a:'#e8bcd8',b:'#b880ac',o:'#7a5aa8',p:'hana',q:['#fff','#ffd0e4'],r:'#f8d0f0',k:'hana',h:'hana',t:'#a88ae0'},
{a:'#c4302a',b:'#7e1614',o:'#e2b03a',p:'hana',q:['#f8d870','#fff'],r:'#ffd06a',k:'kan',h:'maru2',t:'#2f9a5a'},
{a:'#2b3c6e',b:'#151f44',o:'#c8ccd8',p:'uzu',q:['#aebce0','#e8ecf8'],r:'#c8d4f8',k:'tama',h:'maru',t:'#c8dcff'},
{a:'#4a2470',b:'#260f42',o:'#e6b63a',p:'tsuki',q:['#f0ca5a','#a874d8'],r:'#c89aff',k:'kan',h:'hi2',t:'#f0c040'},
{a:'#a81c3c',b:'#5a0a1e',o:'#1e1218',p:'hana',q:['#f0c050','#2a0a12'],r:'#ff8aa0',k:'kan',h:'hono',t:'#1fae8a'},
{a:'#a8763a',b:'#64401a',o:'#3f5a34',p:'ha',q:['#f0d08a','#d8662c'],r:'#f0cf90',k:'ha',h:'maru',t:'#d8662c'},
{a:'#dcecf8',b:'#92b4d0',o:'#6a8ab8',p:'yuki',q:['#fff','#7aa8d8'],r:'#e8f6ff',k:'yuki',h:'yuki',t:'#8ad0ff'},
{a:'#1c2660',b:'#0b1034',o:'#c8a84a',p:'hoshi',q:['#ffe27a','#8aa8ff'],r:'#8aa0ff',k:'tsuki',h:'hoshi',t:'#ffe27a'},
{a:'#a07ac8',b:'#6a4690',o:'#e8884a',p:'tsuki',q:['#ffd0a0','#f0e0ff'],r:'#ffb898',k:'tsuki',h:'maru',t:'#ffb060'},
{a:'#e9ecf0',b:'#a0a8b4',o:'#2c3440',p:'uzu',q:['#7a8898','#2c3440'],r:'#d0dcf0',k:'tama',h:'maru2',t:'#48d0a0'},
{a:'#23243e',b:'#0e0f20',o:'#7a6ac8',p:'hoshi',q:['#b8b0ff','#fff'],r:'#8078d8',k:'hoshi',h:'hoshi',t:'#b8a0ff'},
{a:'#2f6a48',b:'#143c26',o:'#e0b040',p:'hi',q:['#f0cc60','#e8883a'],r:'#a8e0a0',k:'tama',h:'tama',t:'#ffc850'},
{a:'#7a8a3a',b:'#48541c',o:'#c86a2a',p:'ha',q:['#f4e08a','#fff4c8'],r:'#dce88a',k:'ho',h:'maru',t:'#f0b030'},
{a:'#2a62c0',b:'#123474',o:'#ffd030',p:'inazuma',q:['#ffe24a','#a8d8ff'],r:'#ffe870',k:'inazuma',h:'inazuma',t:'#ffe24a'},
{a:'#f6f2ff',b:'#a8b8dc',o:'#d8a83a',p:'tsuki',q:['#e8b83a','#5aa0e0'],r:'#c8e4ff',k:'nichi',h:'maru2',t:'#5aa8e8'},
{a:'#f07a2c',b:'#b04a10',o:'#1f8a90',p:'hi',q:['#ffe08a','#30b0b0'],r:'#80e8e0',k:'suzu',h:'suzu',t:'#30c0b8'},
{a:'#fdfaf2',b:'#b8b0a4',o:'#c8302a',p:'ichi',q:['#28242a','#28242a'],r:'#ff9088',k:'suzu',h:'maru',t:'#d83028'},
{a:'#1f58a8',b:'#0c2c60',o:'#f0e4c8',p:'yuki',q:['#cfe8ff','#f4d890'],r:'#a8d8ff',k:'tama',h:'tama',t:'#3aa0ff'},
{a:'#bcd8ec',b:'#86a8c4',o:'#f0a0b0',p:'hana',q:['#fff','#ffb8c8'],r:'#ffd8e4',k:'hana',h:'hana',t:'#ff9ab0'},
/* ここから、月とおとずれの猫神様20柱（絵の書き出し用） */
{a:'#fff0d8',b:'#d89060',o:'#b81c14',p:'hi',q:['#e8481c','#f2b23a'],r:'#ffb070',k:'hi',h:'hono',t:'#ff5a2a'},
{a:'#6a3c1c',b:'#3a1c08',o:'#f0a830',p:'ha',q:['#ffd070','#fff'],r:'#ffcf80',k:'ha',h:'maru',t:'#f0a830'},
{a:'#e85a30',b:'#a03010',o:'#fff0c8',p:'uzu',q:['#ffe0a0','#fff'],r:'#ffc8a0',k:'suzu',h:'tama',t:'#ffe08a'},
{a:'#6a2a90',b:'#381050',o:'#f6c84a',p:'hoshi',q:['#ffe07a','#ffb0e0'],r:'#ffb0e8',k:'suzu',h:'suzu',t:'#ff70c0'},
{a:'#1f8a90',b:'#0c4a50',o:'#ffd84a',p:'uzu',q:['#fff0a0','#fff'],r:'#a8f0f0',k:'kan',h:'maru2',t:'#ffd84a'},
{a:'#5a3c1c',b:'#301c08',o:'#e0b84a',p:'hana',q:['#ffe08a','#fff'],r:'#ffe8b0',k:'tama',h:'tama',t:'#3fae6a'},
{a:'#f0f4ff',b:'#98a8dc',o:'#2a2f90',p:'inazuma',q:['#5a68e0','#ffd84a'],r:'#c0d0ff',k:'inazuma',h:'inazuma',t:'#ffd84a'},
{a:'#fdf6e0',b:'#c8b880',o:'#14583a',p:'ha',q:['#2f8a58','#e0b040'],r:'#b8f0c8',k:'kan',h:'hi2',t:'#2f8a58'},
{a:'#3a2c80',b:'#181040',o:'#e8d070',p:'tsuki',q:['#ffe890','#b8a0ff'],r:'#c0a8ff',k:'tsuki',h:'hoshi',t:'#ffe890'},
{a:'#2a68b0',b:'#123a6c',o:'#f0f6ff',p:'uzu',q:['#cfe6ff','#fff'],r:'#d8ecff',k:'hane',h:'uzu',t:'#8ad0ff'},
{a:'#ffd86a',b:'#d89a20',o:'#fffaf0',p:'hi',q:['#fff','#e88a20'],r:'#fff2b0',k:'nichi',h:'hi2',t:'#ff9a3a'},
{a:'#2a2a30',b:'#101014',o:'#c8302a',p:'hana',q:['#fff','#c8302a'],r:'#e8e8e8',k:'ha',h:'maru2',t:'#c8302a'},
{a:'#ff8ab0',b:'#c84a78',o:'#fff0f4',p:'hana',q:['#fff','#ffd0e0'],r:'#ffc8dc',k:'hana',h:'hana',t:'#ff5a90'},
{a:'#186a78',b:'#083840',o:'#f0b860',p:'uzu',q:['#a8f0e8','#ffe0a0'],r:'#a8f0e8',k:'hane',h:'uzu',t:'#f0b860'},
{a:'#f8e8ff',b:'#b088d0',o:'#5a2080',p:'tsuki',q:['#8a48b8','#e8b83a'],r:'#e0b0ff',k:'tsuki',h:'maru',t:'#c070ff'},
{a:'#3a7a30',b:'#1c4418',o:'#f0c84a',p:'ha',q:['#f4e8a0','#f0c84a'],r:'#d8f0a0',k:'ho',h:'tama',t:'#f0c84a'},
{a:'#1c1418',b:'#080406',o:'#e02a20',p:'inazuma',q:['#ff5a3a','#ffd060'],r:'#ff9080',k:'kan',h:'hono',t:'#ff3a20'},
{a:'#a898d8',b:'#6858a0',o:'#fff4e0',p:'hoshi',q:['#fff8d0','#e8e0ff'],r:'#e0d8ff',k:'hoshi',h:'hoshi',t:'#fff0a0'},
{a:'#2f8a78',b:'#14504a',o:'#ffb090',p:'hana',q:['#ffd8c8','#fff'],r:'#b0f0d8',k:'hana',h:'hana',t:'#ff9070'},
{a:'#ffd23a',b:'#c88a10',o:'#1870a8',p:'hi',q:['#fff','#2888c8'],r:'#a0e0ff',k:'hi',h:'hi',t:'#2888c8'}];
{const kin=()=>new T.MeshStandardMaterial({color:'#e9b93c',roughness:.28,metalness:.75,envMap:NK.env,envMapIntensity:1.5,side:2,emissive:'#6a4208',emissiveIntensity:.55});let KIN=null;
const moyo=(g,p,x,y,r,c)=>{g.save();g.translate(x,y);g.fillStyle=g.strokeStyle=c;g.lineWidth=r*.16;g.lineCap='round';const st=(n,a)=>{g.beginPath();for(let i=0;i<n*2;i++){const q=i%2?r*a:r,w=i*PI/n-PI/2;g[i?'lineTo':'moveTo'](Math.cos(w)*q,S(w)*q)}g.closePath();g.fill()};
 if(p==='hana'){for(let k=0;k<5;k++){g.beginPath();g.arc(Math.cos(k*1.257)*r*.55,S(k*1.257)*r*.55,r*.46,0,7);g.fill()}g.fillStyle='#ffe9a8';g.beginPath();g.arc(0,0,r*.26,0,7);g.fill()}else if(p==='hoshi')st(5,.42);else if(p==='hi'){st(12,.72);g.fillStyle='#fff3';g.beginPath();g.arc(0,0,r*.5,0,7);g.fill()}else if(p==='tsuki'){g.beginPath();g.arc(0,0,r*.8,.9,5.4);g.arc(r*.34,0,r*.62,5.1,1.2,true);g.closePath();g.fill()}else if(p==='uzu'){g.beginPath();for(let i=0;i<34;i++){const q=i/34*r*.95,w=i*.42;g.lineTo(Math.cos(w)*q,S(w)*q)}g.stroke()}else if(p==='ha'){g.rotate(.6);g.beginPath();g.ellipse(0,0,r*.45,r,0,0,7);g.fill();g.strokeStyle='#0003';g.beginPath();g.moveTo(0,-r);g.lineTo(0,r);g.stroke()}else if(p==='yuki'){for(let i=0;i<6;i++){g.rotate(PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r);g.moveTo(-r*.28,-r*.85);g.lineTo(0,-r*.55);g.lineTo(r*.28,-r*.85);g.stroke()}}else if(p==='inazuma'){g.beginPath();for(const[a,b]of[[.2,-1],[-.5,.1],[-.05,.1],[-.25,1],[.55,-.2],[.08,-.2],[.45,-1]])g.lineTo(a*r,b*r);g.fill()}g.restore()};
const nuno=(o,eri=1,fu=0)=>{if(fu)o={...o,a:o.o,b:o.b};const[c,g]=NK.cv(512,512);g.fillStyle=o.a;g.fillRect(0,0,512,512);const q=g.createLinearGradient(0,0,0,512);q.addColorStop(.35,'transparent');q.addColorStop(1,o.b);g.fillStyle=q;g.fillRect(0,0,512,512);if(o.p==='ichi'){g.fillStyle=o.q[0];for(let y=0;y<8;y++)for(let x=0;x<16;x++)if((x+y)%2&&y>3)g.fillRect(x*32,y*64,32,64)}else{let k=0;for(let y=0;y<5;y++)for(let x=0;x<8;x++,k++)moyo(g,o.p,x*64+(y%2)*32+10,y*104+44,k%3?20:27,o.q[k%2])}/* 金のふち */g.fillStyle='#e0ae34';g.fillRect(0,478,512,20);g.fillRect(0,4,512,8);if(eri){for(const[w,c]of[[64,'#e0ae34'],[56,o.o],[30,'#e0ae34'],[25,'#fffaf0']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='miter';g.beginPath();g.moveTo(168,-10);g.lineTo(256,205);g.lineTo(344,-10);g.stroke()}g.fillStyle='#fffaf0';g.beginPath();g.moveTo(190,-10);g.lineTo(256,160);g.lineTo(322,-10);g.fill();g.fillStyle='#e0ae34'}g.fillStyle='#fff0a8';g.fillRect(0,484,512,4);const t=NK.tex(c,1,1);return t};
const katachi=(k,m,r)=>{const G=new T.Group(),sh=(pts,d=.03)=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x*r,y*r):s.moveTo(x*r,y*r));return new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m)},star=(n,a)=>sh(Array.from({length:n*2},(_,i)=>{const q=i%2?a:1,w=i*PI/n+PI/2;return[Math.cos(w)*q,S(w)*q]}));
 const mk=()=>{const s=new T.Shape();s.absarc(0,0,r*.95,.75,5.53);s.absarc(r*.42,0,r*.70,5.2,1.08,true);const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),m);return q};
 if(k==='hi'){G.add(star(14,.72))}else if(k==='hoshi')G.add(star(5,.42));else if(k==='tsuki'){const q=mk();q.rotation.z=PI/2;G.add(q)}else if(k==='nichi'){const q=mk();q.rotation.z=PI/2;q.position.y=-r*.3;G.add(q);const d=new T.Mesh(new T.SphereGeometry(r*.42,16,12),m);d.position.set(0,r*.35,.02);d.scale.z=.4;G.add(d)}else if(k==='hana'){for(let i=0;i<5;i++){const d=new T.Mesh(new T.SphereGeometry(r*.44,14,10),m);d.position.set(Math.cos(i*1.257+.3)*r*.58,S(i*1.257+.3)*r*.58,0);d.scale.z=.35;G.add(d)}}else if(k==='yuki'){for(let i=0;i<3;i++){const b=new T.Mesh(new T.BoxGeometry(r*.16,r*2.1,.03),m);b.rotation.z=i*PI/3;G.add(b)}for(let i=0;i<6;i++){const b=new T.Mesh(new T.OctahedronGeometry(r*.17),m);b.position.set(Math.cos(i*PI/3+PI/2)*r,S(i*PI/3+PI/2)*r,0);G.add(b)}}else if(k==='inazuma')G.add(sh([[.2,1.2],[-.55,-.05],[-.05,-.05],[-.3,-1.1],[.6,.25],[.1,.25],[.5,1.2]]));else if(k==='ha'||k==='ho'){for(const a of k==='ha'?[-.75,0,.75]:[-.9,-.45,0,.45,.9]){const d=new T.Mesh(new T.SphereGeometry(r*.5,12,10),m);d.scale.set(k==='ha'?.55:.34,1.35,.3);d.position.set(S(a)*r*.7,Math.cos(a)*r*.7-r*.2,0);d.rotation.z=-a;G.add(d)}}else if(k==='hane'){for(const a of[-.8,-.35,.1,.55]){const d=new T.Mesh(new T.SphereGeometry(r*.6,12,10),m);d.scale.set(.30,1.7,.16);d.position.set(S(a)*r*.95,Math.cos(a)*r*.95-r*.3,0);d.rotation.z=-a;G.add(d)}}else if(k==='kan'){for(const[a,l]of[[-.62,.9],[-.3,1.25],[0,1.7],[.3,1.25],[.62,.9]]){const d=new T.Mesh(new T.ConeGeometry(r*.22,r*l,8),m);d.position.set(S(a)*r*1.5,r*l*.5-r*.55,-Math.abs(a)*r*.7);d.rotation.z=-a*.5;G.add(d)}}else if(k==='suzu'){for(const x of[-.75,0,.75]){const d=new T.Mesh(new T.SphereGeometry(r*.38,14,12),m);d.position.set(x*r,-Math.abs(x)*r*.1,0);G.add(d)}}else{const d=new T.Mesh(new T.SphereGeometry(r*.62,18,14),m);G.add(d)}return G};
NK.shinso=(c,i,on=true)=>{if(!on){if(c.shin){c.shin.L.forEach(o=>o.visible=false);c.furBody.uniforms.uLen.value=c.shin.f;c.pose({alx:0,arx:0,alz:.1,arz:.1})}return}
 if(!c.shin){const o=SHIN[i],K=KIN=KIN||kin(),L=[],add=(p,q)=>{q.traverse(m=>{m.castShadow=false});p.add(q);L.push(q);return q},g=new T.Group();add(c.sqG,g);const cl=new T.MeshStandardMaterial({map:nuno(o),side:2,roughness:.62,envMap:NK.env,envMapIntensity:.45});
  const cl2=new T.MeshStandardMaterial({map:nuno(o,0),side:2,roughness:.62,envMap:NK.env,envMapIntensity:.45});
  /* 衣 */const ro=gBody(.068,0,PI*2,.50,PI*.74,40);const rb=new T.Mesh(ro,cl);rb.position.y=.6;rb.scale.set(1.0,1,1.04);g.add(rb);
  /* 裳（後ろに広がるすそ） */const mt=new T.MeshStandardMaterial({map:nuno(o,0,1),side:2,roughness:.6,envMap:NK.env,envMapIntensity:.45});for(const[a,h,w]of[[1.02,.40,.60],[1.25,.47,.69]]){const q=new T.CylinderGeometry(.435,w,h,40,4,true,a,PI*2-a*2),v=q.attributes.position;for(let k=0;k<v.count;k++){const y=(h/2-v.getY(k))/h,t=Math.atan2(v.getX(k),v.getZ(k)),d=1+S(t*11)*.035*y;v.setXYZ(k,v.getX(k)*d,v.getY(k)-Math.pow(y,2)*.0,v.getZ(k)*d*.92)}q.computeVertexNormals();const z=new T.Mesh(q,a<1.1?mt:cl2);z.position.y=.53-h/2;g.add(z)}
  /* 帯と飾りひも */const ob=new T.Mesh(new T.CylinderGeometry(.452,.462,.13,30,1,true),std({map:NK.tex(NK.draw.weave(o.o,'#ffe9a8'),6,1),side:2}));ob.position.y=.52;ob.scale.z=.87;g.add(ob);const hi=new T.Mesh(new T.TorusGeometry(.462,.014,8,36),K);hi.position.y=.52;hi.rotation.x=PI/2;hi.scale.set(1,.87,1);g.add(hi);const tm=new T.MeshStandardMaterial({color:o.t,roughness:.12,metalness:.1,envMap:NK.env,envMapIntensity:1.4,emissive:o.t,emissiveIntensity:.28});const ob2=new T.Mesh(new T.SphereGeometry(.055,16,12),tm);ob2.position.set(0,.52,.425);g.add(ob2);
  /* 首かざり */const nx=new T.Mesh(new T.TorusGeometry(.262,.018,8,30),K);nx.position.set(0,.93,.045);nx.rotation.x=PI/2+.28;g.add(nx);for(let k=-2;k<=2;k++){const b=new T.Mesh(new T.SphereGeometry(k?.024:.04,12,10),k?K:tm);b.position.set(S(k*.36)*.29,.885-Math.cos(k*.36)*.045,.05+Math.cos(k*.36)*.29);g.add(b)}
  /* そで */c.arms.forEach((a,s)=>{const e=new T.Mesh(new T.CylinderGeometry(.112,.172,.25,20,1,true),cl2);e.position.y=-.125;add(a,e);const f=new T.Mesh(new T.TorusGeometry(.171,.012,6,22),K);f.position.y=-.25;f.rotation.x=PI/2;add(a,f)});
  /* 羽衣 */const V2=(x,y,z)=>new T.Vector3(x,y,z),cv=new T.CatmullRomCurve3([V2(-.62,.12,.36),V2(-.70,.42,.22),V2(-.55,.72,.18),V2(-.62,1.05,-.15),V2(-.55,1.62,-.46),V2(0,1.92,-.55),V2(.55,1.62,-.46),V2(.62,1.05,-.15),V2(.55,.72,.18),V2(.70,.42,.22),V2(.62,.12,.36)]),N=56,W=.135,ps=[],ix=[],uu=[];for(let k=0;k<=N;k++){const t=k/N,p=cv.getPoint(t),w=W*(.55+.45*S(t*PI*5+1));ps.push(p.x-(p.x>0?1:-1)*w*.35,p.y-w*.5,p.z,p.x+(p.x>0?1:-1)*w*.35,p.y+w*.5,p.z+.03);uu.push(0,t,1,t);if(k<N){const q=k*2;ix.push(q,q+1,q+2,q+2,q+1,q+3)}}const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(ps,3));hg.setAttribute('uv',new T.Float32BufferAttribute(uu,2));hg.setIndex(ix);hg.computeVertexNormals();const hr=new T.Mesh(hg,new T.MeshStandardMaterial({color:o.r,side:2,transparent:true,opacity:.78,roughness:.4,emissive:o.r,emissiveIntensity:.25,depthWrite:false}));g.add(hr);
  /* 冠 */const ka=new T.Group();ka.position.set(0,.02,0);const bd=new T.Mesh(new T.TorusGeometry(.418,.022,8,40),K);bd.position.set(0,.315,-.02);bd.rotation.x=PI/2-.16;ka.add(bd);const kz=katachi(o.k,K,o.k==='kan'?.13:.125);kz.position.set(0,.43,.375);kz.rotation.x=-.30;ka.add(kz);if(!['tama','kan'].includes(o.k)){const d=new T.Mesh(new T.SphereGeometry(.036,14,10),tm);d.position.set(0,.43,.425);ka.add(d)}else{const d=new T.Mesh(new T.SphereGeometry(o.k==='tama'?.085:.045,16,12),tm);d.position.set(0,o.k==='tama'?.44:.375,.43);ka.add(d)}add(c.head,ka);
  /* 光の輪 */const wa=new T.Group();wa.position.set(0,1.36,-.62);const R=.80,to=(r,w)=>{const q=new T.Mesh(new T.TorusGeometry(r,w,8,64),K);wa.add(q)};to(R,.02);const nn={hi:16,hi2:24,hana:10,uzu:8,maru:0,maru2:12,hono:14,yuki:8,hoshi:8,tama:12,inazuma:8,suzu:8}[o.h]||0;if(o.h==='maru2'||o.h==='hi2')to(R-.09,.011);for(let k=0;k<nn;k++){const a=k/nn*PI*2+PI/2;let q;if(o.h==='hi'||o.h==='hi2'||o.h==='hono'){q=new T.Mesh(new T.ConeGeometry(o.h==='hono'?.055:.03,k%2?.17:.27,6),K);q.position.set(Math.cos(a)*(R+(k%2?.10:.15)),S(a)*(R+(k%2?.10:.15)),0);q.rotation.z=a-PI/2}else if(o.h==='tama'||o.h==='maru2'){q=new T.Mesh(new T.SphereGeometry(o.h==='tama'?.05:.028,12,10),k%2?K:tm);q.position.set(Math.cos(a)*(R+.0),S(a)*R,.02)}else{q=katachi({hana:'hana',uzu:'tsuki',yuki:'yuki',hoshi:'hoshi',inazuma:'inazuma',suzu:'suzu1'}[o.h],K,o.h==='suzu'?.09:.085);q.position.set(Math.cos(a)*(R+.02),S(a)*(R+.02),0);q.rotation.z=a-PI/2}wa.add(q)}NK.fuse&&NK.fuse(wa,[]);add(c.sqG,wa);c.shinWa=wa;
  c.shin={L,f:c.furBody.uniforms.uLen.value}}
 c.shin.L.forEach(o=>o.visible=true);c.pose({alx:-1.0,arx:-1.0,alz:-.10,arz:-.10});c.furBody.uniforms.uLen.value=.028};/*K0*//* ━━ 12の身分の衣 ━━ */
const MB=[
{n:'武士',a:'#2b2f3a',b:'#14161c',o:'#b8322a',nu:'yoroi',e:'#fff'},
{n:'将軍・大名',a:'#f2e6c0',b:'#c8a040',o:'#8a1420',nu:'jin',e:'#fff'},
{n:'神の子孫',a:'#fffdf4',b:'#d8d2bc',o:'#c8322a',nu:'muji',e:'#fff'},
{n:'天皇の子孫',a:'#c98a28',b:'#8a5610',o:'#3a1a4a',nu:'hana',e:'#fff'},
{n:'神主',a:'#fdfdfa',b:'#c8d0d8',o:'#2f8aa0',nu:'muji',e:'#fff'},
{n:'公家',a:'#7a4a9c',b:'#4a2468',o:'#f0e2f4',nu:'hana',e:'#ffd8e8'},
{n:'商人',a:'#6a4a2c',b:'#3c2612',o:'#20365c',nu:'shima',e:'#f0e6d0'},
{n:'村の名家・農民',a:'#2c4a78',b:'#182c4c',o:'#8a6a3a',nu:'kasuri',e:'#e8dcc0'},
{n:'職人・芸',a:'#1f3f7a',b:'#122650',o:'#f4efe4',nu:'happi',e:'#d83a2c'},
{n:'海の民',a:'#2a78b0',b:'#12466c',o:'#d8432c',nu:'nami',e:'#fff'},
{n:'海をわたって来た人',a:'#2f8a6a',b:'#175040',o:'#e8a83a',nu:'nishiki',e:'#f0c860'},
{n:'お寺・僧',a:'#2a2830',b:'#141218',o:'#d8842a',nu:'muji',e:'#fff'}];
{const px=(c,r=.7,m=0,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:2,envMap:NK.env,envMapIntensity:m?1.4:.4,...x}),
nunoB=o=>{const[c,g]=NK.cv(512,512),q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,o.a);q.addColorStop(1,o.b);g.fillStyle=q;g.fillRect(0,0,512,512);
 if(o.nu==='yoroi'){for(let y=0;y<9;y++){g.fillStyle='#20242e';g.fillRect(0,y*57,512,50);g.fillStyle='#3e4658';g.fillRect(0,y*57,512,9);for(let x=0;x<26;x++){g.fillStyle=o.o;g.fillRect(x*20+3,y*57+14,9,30);g.fillStyle='#e9b93c';g.fillRect(x*20+6,y*57+2,4,4)}}}
 else if(o.nu==='jin'){for(let y=0;y<5;y++)for(let x=0;x<8;x++)moyo(g,'hana',x*64+(y%2)*32+16,y*104+50,24,y%2?'#c8982a':'#8a1420')}
 else if(o.nu==='hana'){for(let y=0;y<5;y++)for(let x=0;x<8;x++)moyo(g,'hana',x*64+(y%2)*32+16,y*104+50,20,'#ffe9b055')}
 else if(o.nu==='shima'){for(let x=0;x<26;x++){g.fillStyle=x%2?'#8a6640':'#3c2612';g.fillRect(x*20,0,x%2?7:3,512)}}
 else if(o.nu==='kasuri'){g.fillStyle='#dfe8f4';for(let y=0;y<10;y++)for(let x=0;x<13;x++){const a=x*40+(y%2)*20,b=y*52+14;g.fillRect(a-8,b-2,16,4);g.fillRect(a-2,b-8,4,16)}}
 else if(o.nu==='happi'){g.fillStyle='#fff';g.fillRect(0,330,512,16);g.fillRect(0,360,512,8);for(let x=0;x<16;x++){g.beginPath();g.moveTo(x*32,440);g.lineTo(x*32+16,404);g.lineTo(x*32+32,440);g.fill()}}
 else if(o.nu==='nami'){g.strokeStyle='#e8f6ff';g.lineWidth=5;for(let y=0;y<11;y++)for(let x=-1;x<10;x++)for(const r of[26,16,7]){g.beginPath();g.arc(x*56+(y%2)*28+14,y*48+40,r,PI,0);g.stroke()}}
 else if(o.nu==='nishiki'){for(let y=0;y<6;y++)for(let x=0;x<8;x++){g.save();g.translate(x*64+(y%2)*32+16,y*86+44);g.rotate(PI/4);g.strokeStyle='#ffe08a';g.lineWidth=5;g.strokeRect(-17,-17,34,34);g.fillStyle='#e8603a';g.fillRect(-7,-7,14,14);g.restore()}}
 /* えり */for(const[w,k]of[[62,'#0004'],[56,o.o],[28,'#fffaf0']]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(168,-10);g.lineTo(256,205);g.lineTo(344,-10);g.stroke()}g.fillStyle='#fffaf0';g.beginPath();g.moveTo(190,-10);g.lineTo(256,160);g.lineTo(322,-10);g.fill();return NK.tex(c,1,1)},
mesh=(ge,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const q=new T.Mesh(ge,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);return q},
cyl=(a,b,h,m,x,y,z,rx,ry,rz,n=16,o=false)=>mesh(new T.CylinderGeometry(a,b,h,n,1,o),m,x,y,z,rx,ry,rz),box=(a,b,c,m,x,y,z,rx,ry,rz)=>mesh(new T.BoxGeometry(a,b,c),m,x,y,z,rx,ry,rz),
bou=(m,h=1.7,r=.024,x=.66,z=.22)=>cyl(r,r*1.1,h,m,x,h/2-.02,z);
let K2=null;
/* かぶる物と持ち物。h=頭につける物 g=体につける物 */
const DOGU=[
(h,g,o)=>{const k=px('#23262e',.35,.5);const b=mesh(new T.SphereGeometry(.44,28,14,0,PI*2,0,PI*.40),k,0,.10,-.03);b.scale.set(1,1.02,1);h.add(b,mesh(new T.TorusGeometry(.415,.028,8,36),K2,0,.235,-.02,PI/2-.12));for(const s of[-1,1]){const f=cyl(.05,.085,.40,K2,s*.17,.60,.34,-.2,0,-s*.55,4);f.scale.z=.22;h.add(f)}h.add(mesh(new T.SphereGeometry(.06,14,10),px('#c8322a',.3),0,.36,.40));for(const s of[-1,1]){for(let i=0;i<3;i++)g.add(box(.20,.085,.26,px(i%2?'#b8322a':'#2b2f3a',.5,.2),s*(.40+i*.035),.80-i*.085,.03,0,0,s*-.35))}const t=new T.Group();t.add(cyl(.022,.03,.95,px('#1a1a20',.3,.2),0,0,0,0,0,0),cyl(.06,.06,.015,K2,0,.40,0),cyl(.026,.026,.2,px('#7a1c18',.6),0,.51,0));t.position.set(-.50,.50,.05);t.rotation.set(-1.05,0,.35);g.add(t)},
(h,g,o)=>{const b=mesh(new T.SphereGeometry(.44,28,14,0,PI*2,0,PI*.40),px('#3a0a10',.3,.4),0,.10,-.03);h.add(b,mesh(new T.TorusGeometry(.415,.03,8,36),K2,0,.235,-.02,PI/2-.12));const s=katachi('hi',K2,.27);s.position.set(0,.50,.30);s.rotation.x=-.2;h.add(s);const m=mesh(new T.CylinderGeometry(.50,.74,.74,32,1,true,1.0,PI*2-2.0),px('#8a1420',.6),0,.50,-.02);g.add(m);const f=new T.Group();f.add(cyl(.02,.02,.32,px('#3a1a10'),0,-.12,0),mesh(new T.CircleGeometry(.17,28),px('#d8a838',.5,.2),0,.16,0),mesh(new T.CircleGeometry(.075,24),px('#c8202a',.6),0,.16,.008));f.position.set(.52,.72,.40);f.rotation.z=-.25;g.add(f)},
(h,g,o)=>{const w=new T.Group();w.add(mesh(new T.TorusGeometry(.78,.022,8,64),K2));for(let i=0;i<20;i++){const a=i/20*PI*2;w.add(mesh(new T.ConeGeometry(.028,i%2?.18:.32,6),K2,Math.cos(a)*(.78+(i%2?.1:.17)),S(a)*(.78+(i%2?.1:.17)),0,0,0,a-PI/2))}w.position.set(0,1.36,-.60);g.add(w);h.add(mesh(new T.TorusGeometry(.416,.02,8,36),K2,0,.31,-.02,PI/2-.15));const j=px('#1f9a6a',.15,.1,{emissive:'#0a5a3a',emissiveIntensity:.4});for(let i=-3;i<=3;i++){const a=i*.33;g.add(mesh(new T.SphereGeometry(i?.036:.062,14,12),i%2?px('#fff',.3):j,S(a)*.31,.87-Math.cos(a)*.06,.06+Math.cos(a)*.30))}},
(h,g,o)=>{const k=px('#15131c',.55);h.add(cyl(.27,.30,.16,k,0,.43,-.02),cyl(.10,.13,.24,k,0,.58,-.16));const e=box(.12,.62,.02,k,0,.78,-.34,-.35);h.add(e);h.add(mesh(new T.TorusGeometry(.30,.012,6,30),K2,0,.37,-.02,PI/2));const s=box(.075,.46,.02,px('#e8d2a0',.6),.30,.84,.50,-.1,0,-.12);g.add(s)},
(h,g,o)=>{const k=px('#17161d',.5);const e=mesh(new T.SphereGeometry(.24,20,14),k,0,.50,-.05);e.scale.set(1,1.25,.85);h.add(e,mesh(new T.TorusGeometry(.262,.014,6,30),k,0,.355,-.03,PI/2));const n=px('#fdfdfa',.8);const t=new T.Group();t.add(cyl(.018,.018,1.0,px('#c89a5a'),0,0,0));for(let i=0;i<9;i++){const a=i/9*PI*2;t.add(box(.055,.42,.004,n,Math.cos(a)*.09,.36,S(a)*.09,S(a)*.32,-a,-Math.cos(a)*.32))}t.position.set(.60,.62,.30);t.rotation.z=-.16;g.add(t)},
(h,g,o)=>{const k=px('#17161d',.45);const e=cyl(.12,.25,.62,k,0,.62,-.05,-.08);e.scale.z=.7;h.add(e);const f=new T.Group();for(let i=0;i<9;i++)f.add(mesh(new T.CircleGeometry(.36,3,PI/2-.95+i*.211,.212),px(i%2?'#f6dc92':'#e88aa8',.7),0,0,i*.002));f.position.set(.42,.52,.52);f.rotation.z=-.5;g.add(f)},
(h,g,o)=>{h.add(mesh(new T.CylinderGeometry(.425,.43,.12,34,1,true),px('#f2ead8',.9),0,.28,-.02,-.12));for(const s of[-1,1]){const m=mesh(new T.SphereGeometry(.09,12,10),px('#f2ead8',.9),s*.09,.36,.42);m.scale.set(1.2,.6,.5);m.rotation.z=s*.5;h.add(m)}const m=mesh(new T.CylinderGeometry(.465,.60,.42,24,1,true,-.62,1.24),px('#20365c',.85),0,.30,.0);g.add(m);const s=new T.Group(),w=px('#5a3418',.5),b=px('#c87a3a',.4);s.add(box(.56,.03,.05,w,0,.12,0),box(.56,.03,.05,w,0,-.12,0),box(.03,.27,.05,w,-.28,0,0),box(.03,.27,.05,w,.28,0,0),box(.56,.018,.05,w,0,.045,0));for(let i=0;i<9;i++){s.add(cyl(.004,.004,.24,w,-.225+i*.056,0,0));for(const y of[-.09,-.055,-.02,.085]){const q=mesh(new T.OctahedronGeometry(.026),b,-.225+i*.056,y,0);q.scale.y=.6;s.add(q)}}s.position.set(0,.68,.60);s.rotation.x=-.35;g.add(s)},
(h,g,o)=>{const[c,x]=NK.cv(256,256);x.fillStyle='#d8b878';x.fillRect(0,0,256,256);x.strokeStyle='#a8844a';x.lineWidth=2;for(let i=0;i<60;i++){x.beginPath();x.moveTo(i*4.4,0);x.lineTo(i*4.4,256);x.stroke()}for(let i=0;i<6;i++){x.lineWidth=3;x.beginPath();x.moveTo(0,i*44+20);x.lineTo(256,i*44+20);x.stroke()}h.add(mesh(new T.ConeGeometry(.66,.36,40,1,true),px('#fff',.95,0,{map:NK.tex(c,1,1)}),0,.50,-.03,-.10));const w=px('#8a5a2c',.8);g.add(bou(w,1.65));g.add(box(.09,.30,.03,px('#5a6068',.4,.6),.66,1.50,.38,1.1),box(.12,.07,.09,w,.66,1.60,.25));const r=px('#e6bc42',.75),st=px('#b8b04a',.9),t=new T.Group();for(let i=0;i<34;i++){const a=i*2.4,q=Math.sqrt(i/34)*.075,y=Math.cos(a)*q,z=S(a)*q;const m=cyl(.007,.007,.62,st,-.06,y,z,0,0,PI/2+y*.9,5);t.add(m);for(let k=0;k<5;k++)t.add(mesh(new T.SphereGeometry(.021,6,5),r,.25+k*.042+(i%5)*.012,y*(1.7+k*.35)-k*k*.006,z*(1.7+k*.35)))}t.add(mesh(new T.TorusGeometry(.082,.02,8,20),px('#a8803a',.8),-.06,0,0,0,PI/2));t.position.set(0,.60,.58);t.rotation.z=.22;g.add(t)},
(h,g,o)=>{h.add(mesh(new T.TorusGeometry(.42,.035,8,40),px('#fdfaf0',.9),0,.28,-.02,PI/2-.12));const k=px('#fdfaf0',.9);for(const s of[-1,1])h.add(mesh(new T.ConeGeometry(.045,.20,8),k,.34+s*.02,.40+s*.03,.24,0,0,-.5-s*.6));const w=px('#8a5a2c',.7),t=new T.Group();t.add(cyl(.026,.03,.62,w,0,0,0),box(.30,.13,.13,px('#6a7078',.35,.7),0,.33,0));t.position.set(.56,.74,.40);t.rotation.z=-.35;g.add(t);const f=new T.Group();f.add(cyl(.024,.024,.58,px('#c88a4a'),0,0,0),cyl(.034,.03,.06,K2,0,-.30,0),mesh(new T.ConeGeometry(.036,.17,12),px('#1a1a20',.9),0,-.41,0,PI));f.position.set(-.56,.74,.40);f.rotation.z=PI+.35;g.add(f)},
(h,g,o)=>{const a=px('#fdfaf0',.9),b=px('#d8432c',.9);for(let i=0;i<30;i++){const q=i/30*PI*2;h.add(mesh(new T.SphereGeometry(.046,8,6),i%3?a:b,Math.cos(q)*.42,.285+S(q)*.04,-.02+S(q)*.42))}g.add(bou(px('#9a6a34',.7),1.75,.026,.68));const w=box(.19,.60,.03,px('#a87840',.7),.68,1.50,.22);g.add(w);const t=new T.Group(),r=px('#e8543a',.4,.05),y=mesh(new T.SphereGeometry(.2,22,16),r);y.scale.set(1.35,.85,.42);t.add(y);const e=new T.Shape();e.moveTo(0,0);e.lineTo(-.2,.17);e.lineTo(-.14,0);e.lineTo(-.2,-.17);const l=mesh(new T.ShapeGeometry(e),r,-.24,0,0);t.add(l);const d=new T.Shape();d.moveTo(-.16,0);d.quadraticCurveTo(0,.17,.16,0);t.add(mesh(new T.ShapeGeometry(d),px('#c8382a'),0,.14,0));for(const s of[-1,1])t.add(mesh(new T.SphereGeometry(.032,10,8),px('#fff',.2),.16,.045,s*.062),mesh(new T.SphereGeometry(.017,8,6),px('#101014',.2),.172,.045,s*.083));t.position.set(-.05,.62,.62);t.rotation.z=.25;g.add(t)},
(h,g,o)=>{const k=px('#7a1c3a',.6);h.add(cyl(.22,.29,.22,k,0,.45,-.03),mesh(new T.TorusGeometry(.29,.026,8,30),K2,0,.35,-.03,PI/2),mesh(new T.SphereGeometry(.05,14,10),K2,0,.59,-.03));const L=['#e8a83a','#d8432c','#3a7ac0'];L.forEach((c,i)=>{g.add(cyl(.075,.075,.5,px(c,.45),0,.50+(i===2?.13:0),.56+(i===2?0:(i?-.08:.08)),0,0,PI/2),cyl(.079,.079,.05,K2,.12,.50+(i===2?.13:0),.56+(i===2?0:(i?-.08:.08)),0,0,PI/2),cyl(.079,.079,.05,K2,-.12,.50+(i===2?.13:0),.56+(i===2?0:(i?-.08:.08)),0,0,PI/2))})},
(h,g,o)=>{const m=mesh(new T.TorusGeometry(.40,.085,10,40,PI*1.25),px('#d8842a',.7),.02,.66,.02,PI/2+.1,.62,-.2);m.scale.set(1,1.05,1.3);g.add(m);const j=px('#6a3418',.3);for(let i=0;i<22;i++){const a=i/22*PI*2;g.add(mesh(new T.SphereGeometry(i%11?.026:.042,10,8),i%11?j:px('#e8c86a',.3),Math.cos(a)*.17+.0,.60+S(a)*.20,.50+Math.cos(a*2)*.01))}g.add(bou(px('#7a4a20',.6),1.75,.022,.66));g.add(mesh(new T.TorusGeometry(.12,.016,8,28),K2,.66,1.84,.22));for(const s of[-1,1])g.add(mesh(new T.TorusGeometry(.045,.009,6,16),K2,.66+s*.09,1.74,.24))}];
/* 家紋（かんたんな形）。胸に光る */
const MON=(k,col='#fff6d8')=>{const[c,g]=NK.cv(256,256);g.translate(128,128);g.strokeStyle=g.fillStyle=col;g.lineWidth=9;const O=()=>{g.beginPath();g.arc(0,0,112,0,7);g.stroke()};
 if(k==='引'){O();g.fillRect(-100,-44,200,26);g.fillRect(-100,18,200,26)}else if(k==='亀甲'){g.beginPath();for(let i=0;i<6;i++)g.lineTo(Math.cos(i*PI/3)*114,S(i*PI/3)*114);g.closePath();g.stroke();g.fillRect(-84,-38,168,22);g.fillRect(-84,16,168,22)}else if(k==='菱'){for(const[x,y]of[[0,-54],[0,54],[-54,0],[54,0]]){g.beginPath();g.moveTo(x,y-48);g.lineTo(x+48,y);g.lineTo(x,y+48);g.lineTo(x-48,y);g.fill()}}else if(k==='巴'){O();for(let i=0;i<3;i++){g.save();g.rotate(i*PI*2/3);g.beginPath();g.arc(0,-48,30,0,7);g.fill();g.lineWidth=18;g.beginPath();g.arc(0,0,74,-PI/2,PI*.02);g.stroke();g.restore()}}else if(k==='九曜'){g.beginPath();g.arc(0,0,44,0,7);g.fill();for(let i=0;i<8;i++){g.beginPath();g.arc(Math.cos(i*PI/4)*86,S(i*PI/4)*86,25,0,7);g.fill()}}else if(k==='梅鉢'){for(let i=0;i<5;i++){g.beginPath();g.arc(Math.cos(i*1.2566-PI/2)*70,S(i*1.2566-PI/2)*70,36,0,7);g.fill()}g.beginPath();g.arc(0,0,20,0,7);g.fill()}else{O();moyo(g,'hana',0,0,78,col)}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
/* 旗の布 */const HATA=(k,col)=>{const[c,g]=NK.cv(256,550);g.fillStyle='#fffaf0';g.fillRect(0,0,256,550);g.fillStyle=col;g.fillRect(0,0,256,46);g.fillRect(0,500,256,50);g.fillStyle='#e0ae34';g.fillRect(0,46,256,7);g.fillRect(0,493,256,7);const m=NK.monE(k,'#1c1a24').image;g.drawImage(m,28,170,200,200);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};NK.monE=NK.monE||MON;
NK.mibun=(c,i,mon)=>{const X=c.mbs||(c.mbs={});for(const k in X)X[k].forEach(o=>o.visible=false);c.shin&&NK.shinso(c,0,false);const f0=c.furLen0||(c.furLen0=c.furBody.uniforms.uLen.value);if(i<0){c.furBody.uniforms.uLen.value=f0;return}
 if(!X[i]){K2=KIN=KIN||kin();const o=MB[i],L=X[i]=[],add=(p,q)=>{p.add(q);L.push(q)},g=new T.Group(),h=new T.Group(),cl=px('#fff',.7,o.nu==='yoroi'?.25:0,{map:nunoB(o)}),ro=new T.Mesh(gBody(.068,0,PI*2,.50,PI*.74,40),cl);ro.position.y=.6;ro.scale.set(1,1,1.04);g.add(ro);const sk=new T.Mesh(new T.CylinderGeometry(.435,o.nu==='happi'?.56:.63,o.nu==='happi'?.26:.38,40,1,true,.75,PI*2-1.5),i===4||i===5?px(o.o,.8):cl);sk.position.y=o.nu==='happi'?.42:.35;sk.scale.z=.92;g.add(sk);const ob=mesh(new T.CylinderGeometry(.452,.462,.11,30,1,true),px(o.o,.8),0,.52,0);ob.scale.z=.87;g.add(ob);DOGU[i](h,g,o);
  /* 家紋の旗 */const mt=new T.MeshStandardMaterial({color:'#fff',side:2,roughness:.9}),hf=new T.Group(),hg=new T.PlaneGeometry(.40,.86,8,10),hv=hg.attributes.position;for(let k=0;k<hv.count;k++)hv.setZ(k,S(hv.getX(k)*9+hv.getY(k)*3)*.018);hg.computeVertexNormals();hf.add(cyl(.016,.018,2.05,px('#3a2a1c',.6),0,1.0,0),cyl(.010,.010,.46,px('#3a2a1c',.6),-.20,2.0,0,0,0,PI/2),mesh(hg,mt,-.22,1.55,.01));hf.position.set(-.60,0,-.30);g.add(hf);g.hata=hf;g.monM=mt;
  c.arms.forEach(a=>{const e=new T.Mesh(new T.CylinderGeometry(.112,.172,.25,20,1,true),cl);e.position.y=-.125;add(a,e);const f=new T.Mesh(new T.TorusGeometry(.171,.012,6,22),px(o.e,.8));f.position.y=-.25;f.rotation.x=PI/2;add(a,f)});add(c.sqG,g);add(c.head,h);L.g=g}
 const G=X[i].g;X[i].forEach(o=>o.visible=true);G.hata.visible=!!mon;if(mon)G.monM.map=HATA(mon,MB[i].o);G.monM.needsUpdate=true;c.furBody.uniforms.uLen.value=.028;c.pose({alx:-1,arx:-1,alz:-.1,arz:-.1})};NK.MIBUN=MB.map(o=>o.n)}
/*K1*/NK.KOROMO=SHIN}
/* 使う猫だけを、その場で作る（24匹ぜんぶは作らない） */
NK.makeCats=()=>{NK.cats={}};
NK.yobu=k=>{let c=NK.cats[k];if(!c){c=NK.cats[k]=new NK.Cat(k,'us');c.ny=new T.Group();c.nySl=[];c.root.visible=false;NK.F.addSh(k)}return c};
}
