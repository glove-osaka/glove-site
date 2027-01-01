/* 守りのしるし（28種）と、お守りの絵。神様と仏様の姿は描かず、持ち物と光で表す */
'use strict';
{
const S=Math.sin,C=Math.cos,PI=Math.PI,f=v=>v.toFixed(1),maru=(n,r,d,x=50,y=50,k=1,o=0)=>Array.from({length:n},(_,i)=>{const a=o+i*PI*2/n;return'<circle cx="'+f(x+C(a)*d)+'" cy="'+f(y+S(a)*d)+'" r="'+r*k+'"/>'}).join(''),sen=(n,a,b,w=4,o=0)=>Array.from({length:n},(_,i)=>{const q=o+i*PI*2/n;return'<path d="M'+f(50+C(q)*a)+' '+f(50+S(q)*a)+'L'+f(50+C(q)*b)+' '+f(50+S(q)*b)+'" stroke-width="'+w+'"/>'}).join(''),L=(d,w=5)=>'<path d="'+d+'" stroke-width="'+w+'"/>',M=d=>'<path d="'+d+'" stroke="none" fill="#fff"/>',G=(...a)=>'<g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">'+a.join('')+'</g>',W=s=>'<g fill="#fff" stroke="none">'+s+'</g>';
const I={
yama:G(M('M14 72L40 30l14 22 8-11 24 31z'),L('M33 42l7 6 6-7',3).replace('stroke-width','stroke="#0005" stroke-width')),
umi:G(L('M18 42q8-10 16 0t16 0 16 0 16 0'),L('M18 56q8-10 16 0t16 0 16 0 16 0'),L('M18 70q8-10 16 0t16 0 16 0 16 0')),
mizu:G(M('M50 20c14 20 22 30 22 42a22 22 0 01-44 0c0-12 8-22 22-42z'),L('M38 62a12 12 0 0010 12',4).replace('stroke-width','stroke="#0004" stroke-width')),
bu:G(M('M50 16l7 9v35H43V25z'),L('M34 62h32',6),L('M50 64v18',7)),
en:G('<circle cx="39" cy="50" r="18" stroke-width="6"/><circle cx="61" cy="50" r="18" stroke-width="6"/>'),
waza:G(M('M62 24a24 24 0 00-34 30c5 14 20 24 38 24-9-7-12-15-9-22 12 1 20-8 18-18a18 18 0 00-13-14z'),'<circle cx="52" cy="40" r="6" fill="#0005"/>'),
michi:G(M('M44 22h12l16 56H28z'),L('M50 28v8M50 44v10M50 62v12',4).replace('stroke-width','stroke="#0005" stroke-width')),
hira:G(M('M28 66a22 22 0 0144 0z'),L('M16 74h68',5),sen(7,30,39,5,PI).replace(/50/g,'50'),''),
t0:G(sen(16,15,34,4),W('<circle cx="50" cy="50" r="11"/>'),W(maru(16,3.4,38))),
t1:G(M('M50 18l8 23h24L63 55l7 24-20-14-20 14 7-24-19-14h24z')),
t2:G(M('M30 30h40v40H30z'),L('M38 41h24M38 50h24M38 59h14',3.5).replace('stroke-width','stroke="#0006" stroke-width'),L('M26 28v44M74 28v44',7)),
t3:G(M('M50 30c10 10 12 24 0 38-12-14-10-28 0-38z'),M('M26 42c12 2 20 12 22 27-14-2-22-12-22-27z'),M('M74 42c-12 2-20 12-22 27 14-2 22-12 22-27z'),L('M28 76h44',5)),
t4:G(M('M42 22h16v10c0 6 12 10 12 26 0 12-8 20-20 20s-20-8-20-20c0-16 12-20 12-26z'),L('M38 22h24',5)),
t5:G(W('<circle cx="50" cy="50" r="17"/>'),sen(12,24,35,5)),
t6:G(M('M52 16c4 16 22 24 20 42-1 14-11 22-22 22S28 72 28 58c0-10 7-14 9-24 5 4 7 8 7 12 6-8 10-16 8-30z')),
t7:G('<circle cx="50" cy="50" r="31" stroke-width="5"/>',W(maru(8,6.5,16)),W('<circle cx="50" cy="50" r="7"/>')),
te:G(W(maru(5,12,17,50,50,1,-PI/2)),'<circle cx="50" cy="50" r="7" fill="#0005" stroke="none"/>'),
da:G(M('M28 32h34v22H28z'),L('M62 43h6M45 54L60 82',7),L('M36 32v22M54 32v22',3).replace('stroke-width','stroke="#0005" stroke-width')),
in:G(L('M50 82V40',4),W([[50,26],[41,34],[59,34],[39,46],[61,46],[41,58],[59,58]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="8" transform="rotate('+(x-50)*2.4+' '+x+' '+y+')"/>').join(''))),
sa:G(M('M50 18c6 9 12 13 12 21a12 12 0 01-24 0c0-8 6-12 12-21z'),M('M38 54h24l-5 10H43z'),L('M50 64v18',7)),
ta:G(M('M56 14L28 54h18l-6 32 32-44H53z')),
uz:G(M('M50 78L20 42a44 44 0 0160 0z'),L('M50 78L34 34M50 78V30M50 78l16-44',3).replace('stroke-width','stroke="#0005" stroke-width')),
su:G(W('<circle cx="50" cy="36" r="13"/><circle cx="50" cy="62" r="19"/>'),L('M50 24v-8',5),L('M39 48h22',4).replace('stroke-width','stroke="#0005" stroke-width')),
sk:G(W(Array.from({length:5},(_,i)=>'<path transform="rotate('+i*72+' 50 50)" d="M50 48c-12-8-13-20-6-28l6 6 6-6c7 8 6 20-6 28z"/>').join('')),'<circle cx="50" cy="50" r="5" fill="#0005" stroke="none"/>'),
om:G(M('M50 18a22 22 0 0112 40c-3 3-4 5-4 9H42c0-4-1-6-4-9a22 22 0 0112-40z'),L('M43 75h14M46 82h8',5)),
ku:G(M('M50 48C38 28 20 30 22 46s20 12 28 2zM50 48c12-20 30-18 28-2s-20 12-28 2z'),L('M48 52L34 78M52 52l14 26',6),W('<circle cx="50" cy="48" r="7"/>')),
eb:G(M('M18 50c12-20 36-20 46 0-10 20-34 20-46 0z'),M('M62 50l20-15v30z'),'<circle cx="32" cy="46" r="4" fill="#0006" stroke="none"/>'),
td:G(M('M24 30h22v46H24z'),M('M54 30h22v46H54z'),L('M18 24h64',6),L('M40 53h1M59 53h1',5).replace('stroke-width','stroke="#0006" stroke-width'))};
I.hira=G(M('M28 66a22 22 0 0144 0z'),L('M16 74h68',5),L('M50 34V22M31 42l-8-9M69 42l8-9M22 58l-11-4M78 58l11-4',5));
NK.IR={tochi:'#2f7a4a',toshi:'#b8801c'};
NK.naka=(s,k)=>I[s==='tochi'?NK.TOCHI[k][6]:s==='toshi'?'t'+k:k];NK.iro=(s,k)=>s==='kokoro'?NK.KOKORO[k][9]:NK.IR[s];
/* 丸いしるし */
NK.shirushi=(s,k)=>'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="'+NK.iro(s,k)+'"/><circle cx="50" cy="50" r="43" fill="none" stroke="#ffe7a8" stroke-width="2"/>'+NK.naka(s,k)+'</svg>';
/* お守り：袋の色は心の守り、まん中が心、上が土地、下が年 */
NK.omamori=q=>{const c=NK.iro('kokoro',q.k),g=(s,k,x,y,r)=>'<g transform="translate('+(x-r)+' '+(y-r)+') scale('+r/50+')"><circle cx="50" cy="50" r="48" fill="'+NK.iro(s,k)+'" stroke="#ffe7a8" stroke-width="4"/>'+NK.naka(s,k)+'</g>',moyo=Array.from({length:5},(_,i)=>Array.from({length:4},(_,j)=>'<path d="M'+(20+j*40+(i%2?20:0))+' '+(92+i*44)+'l14 14-14 14-14-14z"/>').join('')).join('');
return'<svg viewBox="0 0 200 310" width="400" height="620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="fk"><path d="M24 82L52 54h96l28 28v200a16 16 0 01-16 16H40a16 16 0 01-16-16z"/></clipPath></defs><path d="M100 60C74 10 60 4 78 4s22 18 22 30c0-12 4-30 22-30S126 10 100 60z" fill="none" stroke="#fff6dc" stroke-width="6"/><path d="M24 82L52 54h96l28 28v200a16 16 0 01-16 16H40a16 16 0 01-16-16z" fill="'+c+'"/><g clip-path="url(#fk)"><g fill="#fff" opacity=".10">'+moyo+'</g><path d="M24 82L52 54h96l28 28z" fill="#000" opacity=".16"/></g><path d="M24 82L52 54h96l28 28v200a16 16 0 01-16 16H40a16 16 0 01-16-16z" fill="none" stroke="#ffe7a8" stroke-width="4"/><g fill="#fff6dc"><circle cx="100" cy="66" r="9"/><ellipse cx="82" cy="66" rx="14" ry="8" transform="rotate(-18 82 66)"/><ellipse cx="118" cy="66" rx="14" ry="8" transform="rotate(18 118 66)"/></g>'+g('tochi',q.l,62,114,27)+g('toshi',q.y,138,114,27)+g('kokoro',q.k,100,206,58)+'</svg>'};
}
