/* 入口：開いた本の絵、最後の遊び、送る文 */
'use strict';
{
const S=NK.S,{rnd}=NK,IM={};
/* 48の姿の絵 */
NK.sugata=(w,y)=>'pic/s_'+w+'_'+y+'.webp';
NK.im=u=>IM[u]||(IM[u]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{delete IM[u];r(null)};i.src=u}));
const rr=(g,a,b,w,h,q)=>{g.beginPath();g.moveTo(a+q,b);g.arcTo(a+w,b,a+w,b+h,q);g.arcTo(a+w,b+h,a,b+h,q);g.arcTo(a,b+h,a,b,q);g.arcTo(a,b,a+w,b,q);g.closePath()};NK.rr=rr;
/* ページの場所（本の絵の中の 0〜1） */
NK.SL=[0,1,2,3,4,5,6,7].map(i=>{const p=i>>2,k=i&3;return[.145+p*.50+(k&1)*.21,.285+(k>>1)*.44]});
/* 開いた本。L＝[番号, 結果] の組、min＝金の本 */
NK.honTex=async(L,kin)=>{const im=await Promise.all(L.map(([i,y])=>NK.im(NK.sugata(NK.W8[i][0],y)))),M=new Map(L.map(([i,y],k)=>[i,[y,im[k]]]));return NK.tex('hon',1100,720,(g,W,H)=>{g.fillStyle=kin?'#8a5a10':'#4a2412';rr(g,6,20,W-12,H-26,26);g.fill();g.strokeStyle='#e8bc58';g.lineWidth=kin?12:6;rr(g,18,32,W-36,H-50,20);g.stroke();
 for(const p of[0,1]){const x=30+p*(W/2-22),w=W/2-38;for(let k=3;k>=0;k--){g.fillStyle=k?'#e0d0ac':'#fff9ea';rr(g,x+(p?k*3:-k*3),22+k*3,w,H-60,10);g.fill()}const q=g.createLinearGradient(x,0,x+w,0),d='rgba(120,84,40,.38)',n='rgba(120,84,40,0)';q.addColorStop(0,p?d:n);q.addColorStop(p?.12:.88,n);q.addColorStop(1,p?n:d);g.fillStyle=q;g.fillRect(x,22,w,H-60)}
 g.textAlign='center';g.textBaseline='middle';const s=212;NK.SL.forEach(([u,v],i)=>{const x=u*W,y=v*H-6,o=M.get(i);if(o){g.save();rr(g,x-s/2,y-s/2,s,s,20);g.clip();if(o[1])g.drawImage(o[1],x-s/2,y-s/2,s,s);else{g.fillStyle=NK.HON[NK.W8[i][0]].Y[o[0]].i;g.fill()}g.restore();g.lineWidth=7;g.strokeStyle=kin?'#d89a20':NK.HON[NK.W8[i][0]].Y[o[0]].i;rr(g,x-s/2,y-s/2,s,s,20);g.stroke();g.fillStyle='#2c1a0e';g.font='600 34px "NK Klee",serif';g.fillText(NK.HON[NK.W8[i][0]].Y[o[0]].r,x,y+s/2+26,226)}else{g.setLineDash([12,11]);g.lineWidth=4;g.strokeStyle='#c8b080';rr(g,x-s/2,y-s/2,s,s,20);g.stroke();g.setLineDash([]);g.fillStyle='#d8c498';g.font='600 96px "NK Klee",serif';g.fillText('？',x,y)}})})};
/* 1枚の絵の札 */
NK.fudaTex=async(w,y)=>{const i=await NK.im(NK.sugata(w,y)),n='f_'+w+y;return NK.TEX[n]?n:(NK.tex(n,300,300,(g,W)=>{g.save();rr(g,8,8,W-16,W-16,30);g.clip();g.fillStyle=NK.HON[w].Y[y].i;g.fillRect(0,0,W,W);i&&g.drawImage(i,8,8,W-16,W-16);g.restore();g.lineWidth=12;g.strokeStyle='#fffaf0';rr(g,8,8,W-16,W-16,30);g.stroke()}),n)};
Object.assign(S,{
fadeC:'#140c06',akari:{hon:'shoko',asa:'asa',kaze:'hiru'},tenki:{},shashin:'hon',shirushi:NK.IC.zukan,zukanT:'会えた猫',
hajime:{e:'hon',k:'kurokiji',L:[]},
seki:{e:'hon',kurai:.6,cap:'あなたの本に、いちばん 多く 出てくる 猫は……',L:'あなたの 相棒が、\n決まったみたい！',ato:'これからも、\nいっしょに 読もうニャ',f(){NK.story.oto='b'}},
hito:{e:'hon',k:'mike',t:'',L:'',h:'',p:'',b:'',p2:'',b2:'',kiku:'',dai:''},
TEI:{get m(){const n=NK.iri.L().length,d=NK.iri.dai();return n?[['気軽に','「わたしの本」を 作っています。いま '+n+'ページ。\n題名は『'+d+'』でした。\nあなたの本は、どんな 題名に なる？'],['ていねいに','自分の事を、8つの お話で 1ページずつ 見つける 猫の作品です。\nわたしの本の 題名は『'+d+'』に なりました。よろしければ、のぞいてみてください。']]:[['気軽に','「いま、いちばん 確かめたい わたし」は、どれ？\n6匹の猫と、自分だけの 1冊を 作る作品です。無料で、登録も ありません。'],['ていねいに','家での 役目、元気の もと、できる事……。自分の事を、猫と いっしょに 1つずつ 見つけて、1冊の本に する作品です。よろしければ、のぞいてみてください。']]},get h(){return this.m}},
kyoyu(){const n=NK.iri.L().length,d=NK.iri.dai();return n?(n>7?'「わたしの本」が、完成しました。':'「わたしの本」、'+n+'ページ目。')+'\n題名は『'+d+'』。\nあなたの本は、どんな 題名に なる？':'6匹の猫と、自分だけの 1冊を 作る作品です。\nいま、いちばん 確かめたい わたしは、どれ？'},
gazoL:()=>['',[]],
asobi:{e:'kaze',k:'chatora',ba:'風の テラス',L:'たいへんだ！\nページが 風で 飛んでいく！',t:'ページを つかまえろ！',p:'風に まう ページを、指で さわって つかまえる、30秒の 遊びです。',yari:'白い ページは 1枚、金の ページは 3枚に 数えます。葉っぱを さわると、1枚 へります。',na:'ページ取り',dan:[18,32,46],kotae:n=>n+'枚 つかまえた！',nakama:['kurokiji','mike'],
 junbi(h){h.kage();const v=h.yoko()?.80:.865,a=h.put('chatora',0,h.F.y(v),h.yoko()?.5:.62,.3,0);a.look=h.V(0,6,6);return{a}},
 async asobu(h,G,{a}){const{sfx}=h;let ten=0,t=0,tg=.2,n=0;const w=h.E('div','kazeb'),K=new Set();G.gd.append(w);G.sc.textContent='0枚';
  const dasu=()=>{const r=Math.random(),y=r<.13?'kin':r<.30?'ha':'kami',b=h.B('','pg '+y,()=>{}),L=Math.random()<.5,o={b,y,x:L?-50:innerWidth+50,vx:(L?1:-1)*rnd(.16,.30)*Math.max(390,Math.min(innerWidth,900)),yy:rnd(.20,.62)*innerHeight,p:rnd(6.28),t:0,s:rnd(.9,1.15),d:0};b.setAttribute('aria-label',y==='ha'?'葉っぱ':'ページ');b.innerHTML=y==='ha'?'<svg viewBox="0 0 60 60"><path d="M8 50C6 20 26 8 54 6c0 30-14 48-38 42-3 2-5 5-7 8z" fill="#5a9a3a"/><path d="M10 52C20 34 32 22 46 14" stroke="#2f6a1e" stroke-width="3" fill="none"/></svg>':'<svg viewBox="0 0 60 60"><path d="M12 6h26l12 12v36H12z" fill="'+(y==='kin'?'#ffd24a':'#fffdf4')+'" stroke="'+(y==='kin'?'#b87a10':'#9a8258')+'" stroke-width="2.500"/><path d="M38 6v12h12" fill="none" stroke="'+(y==='kin'?'#b87a10':'#9a8258')+'" stroke-width="2.500"/><path d="M20 28h22M20 36h22M20 44h14" stroke="'+(y==='kin'?'#b87a10':'#b8a27a')+'" stroke-width="3"/></svg>';
   b.onpointerdown=e=>{e.preventDefault();toru(o)};b.onclick=()=>toru(o);w.append(b);K.add(o)},toru=o=>{if(o.d||!G.iki()||t>=30)return;o.d=1;const q=o.y==='kin'?3:o.y==='ha'?-1:1;ten=Math.max(0,ten+q);G.sc.textContent=ten+'枚';sfx(q<0?'slip':q>2?'find':'snap',n++%8);o.b.classList.add(q<0?'iyan':'totta');o.b.dataset.q=(q>0?'+':'')+q;if(q>0){a.face('happy');a.hopUp(.14,.25)}h.wait(.3).then(()=>{o.b.remove();K.delete(o)})};
  await new Promise(r=>NK.each(dt=>{if(!G.iki()){r();return true}t+=dt;G.t(1-t/30);if(t>=30){r();return true}tg-=dt;if(tg<0){tg=Math.max(.28,.78-t*.018);dasu()}for(const o of K){o.t+=dt;if(!o.d){o.x+=o.vx*dt*(1+t*.016);const y=o.yy+Math.sin(o.t*2.2+o.p)*innerHeight*.055,z=Math.sin(o.t*3+o.p)*28;o.b.style.transform=`translate(${o.x-36}px,${y-36}px) rotate(${z}deg) scale(${o.s})`;if(o.x<-90||o.x>innerWidth+90){o.b.remove();K.delete(o)}}}return false}));w.remove();a.face('happy');return ten}},
TAB:[['hon','わたしの本',NK.IC.zukan],['matome','まとめ',NK.IC.te,'まとめ'],['aibou','相棒の猫',NK.IC.hitotsu,'相棒の猫'],['zukan','48匹',NK.IC.hoshi,'48匹の 図鑑']],
shirabe:[['この作品の 考え方','8つの作品の 結果を、1冊に ならべるだけです。新しく あなたを 決めつける事は しません。答えが 変われば、ページも 変わります。どの結果にも、上も下も ありません。'],['ページは、どこに あるの？','答えも 結果も、このスマホの この画面（ブラウザ）の中だけに あります。別の スマホや、LINEの中で 開いた画面とは、いっしょに なりません。'],['相棒の猫は、どう 決まるの？','8つの結果には、それぞれ 担当の猫が います。いちばん 多く 出てきた猫が、相棒です。同じ数の時は、先の ページの猫に なります。']]
});
}
