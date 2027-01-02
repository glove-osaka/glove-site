'use strict';
NK.SH=({px,K,G,tor,nuno,ten2,hosi2,sima,hisi,tsubaB,yama,hachimaki,hane,eri,kata,kusari,hon,fuku,PI,tama,tsue})=>{
/* 本を 作る人たち：そろいの 前かけと、色ちがいの 本 */
const g0=(c,L,a,b,f,o,q)=>{const g=fuku(c,L,{a,b,t:1,f,o});g.add(eri(px('#fff6e0',.8),.055),hon(q));return g};
return[
(c,L,h)=>{g0(c,L,'#8a6a2a','#5a4216',ten2('#ffe9a8aa',6),'#ffd27a','#b8402f');h.add(hachimaki(px('#ffd27a',.6)))},
(c,L,h)=>{g0(c,L,'#3c4a8c','#1e2650',hosi2('#c8d4ffbb'),'#c8d4f0','#d8a83a');const m=px('#1e2650',.7);h.add(tsubaB(.56,m,.31),yama(.30,.34,.22,m,.43),tor(.345,.026,K,0,.35,-.03,PI/2-.06))},
(c,L,h)=>{g0(c,L,'#cfe2f2','#8fb0cc',ten2('#ffffffdd',8),'#fff','#4a6a86');h.add(tor(.41,.03,px('#8fb0cc',.6),0,.29,-.02,PI/2-.10))},
(c,L,h)=>{g0(c,L,'#ffc46a','#d8801c',sima('#fff4',10,9),'#fff','#2f7a4a');h.add(hachimaki(px('#d8402f',.6)),hane('#ffe07a',.30,.48,-.05,-.4))},
(c,L,h)=>{g0(c,L,'#f29ab8','#b8406a',hisi('#f29ab8','#e07a9c'),'#ffe0ea','#2c6a8a');const m=px('#9c2f58',.75);h.add(tsubaB(.50,m,.33),yama(.24,.30,.16,m,.42))},
(c,L,h)=>{g0(c,L,'#4aa890','#1f5a4c',sima('#ffffff33',6,14),'#d8fff2','#e0902a');h.add(hachimaki(px('#d8fff2',.6)),hane('#a8f0d8',-.30,.48,-.05,.4))}]};
