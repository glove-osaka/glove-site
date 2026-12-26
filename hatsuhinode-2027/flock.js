// 羊の群れで文字をつくる：文字の形の中に、ちょうどN匹をならべる
const FF='"Mochiy Pop One","Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif';
const chars=s=>typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(s)].map(x=>x.segment):[...s];
function rnd(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// 行わけの候補から、いちばん大きく入るものを選ぶ
function bestLines(parts,W,H,x){
 const cand=[];const all=parts.join('');const L=chars(all).length;
 // 区切りを生かした分け方
 const m=parts.length-1;if(m<8)for(let b=0;b<1<<m;b++){const l=[parts[0]];for(let i=0;i<m;i++)b>>i&1?l.push(parts[i+1]):l[l.length-1]+=parts[i+1];cand.push([l,1])}
 for(let k=2;k<=Math.min(8,L);k++){const c=chars(all),n=Math.ceil(L/k),l=[];for(let i=0;i<L;i+=n)l.push(c.slice(i,i+n).join(''));cand.push([l,.58])}
 let best=null;x.font='100px '+FF;
 for(const[l,w]of cand){const mw=Math.max(...l.map(s=>x.measureText(s).width))/100,fs=Math.min(W/mw,H/(l.length*1.12));if(!best||fs*w>best.sc)best={l,fs,sc:fs*w}}
 return best}
function formation(parts,W,H,N=2027,seed=7){
 const k=Math.min(1,900/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.ceil(W*k);c.height=Math.ceil(H*k);const x=c.getContext('2d',{willReadFrequently:true});
 const b=bestLines(parts,W*k,H*k,x),fs=b.fs*.98;x.font=fs+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';
 const y0=H*k/2-(b.l.length-1)*fs*.56;b.l.forEach((s,i)=>x.fillText(s,W*k/2,y0+i*fs*1.12));
 const D=x.getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height;
 const fill=d=>{const r=rnd(seed),o=[];let row=0;for(let y=d/2;y<h;y+=d*.88,row++)for(let X=(row%2)*d/2;X<w;X+=d){const px=X+(r()-.5)*d*.28,py=y+(r()-.5)*d*.28,q=((py|0)*w+(px|0))*4+3;if(px>=0&&px<w&&py>=0&&D[q]>120)o.push([px/k,py/k])}return o};
 let lo=.6,hi=60,o=fill(lo);if(o.length<N){while(o.length&&o.length<N)o=o.concat(o.map(p=>[p[0]+1,p[1]+1]));if(!o.length)o=Array.from({length:N},()=>[W/2,H/2]);lo=1.2}
 else for(let i=0;i<22;i++){const m=(lo+hi)/2,t=fill(m);if(t.length>=N){lo=m;o=t}else hi=m}
 const r=rnd(3);while(o.length>N)o.splice(r()*o.length|0,1);
 o.sort((a,b)=>a[1]-b[1]);return{p:o,d:lo/k,fs:fs/k}}
