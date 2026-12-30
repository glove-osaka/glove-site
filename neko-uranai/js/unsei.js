/* 占猫術の運勢の計算。同じ人・同じ日なら、いつでも同じ結果になる（くじのような当てずっぽうは使わない）
   月の猫神様＝その月の干と、生まれた日の干の関係
   たずねてくる猫神様＝その月の支と、生まれた日の関係
   勢い＝生まれた日の力の強さ */
'use strict';
{
const S=KOYOMI,U=NK.UN={},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const kumi=(k,s,p)=>{const g=S.kankei(k,p[0]),q=S.kyaku(k,s,p[1]),u=S.juuniOf(k,p[1]),e=S.TSU[u],v=NK.TEN[g].map((t,i)=>{let x=t+(e-6.5)/6.5*.9;for(const j of q)x+=NK.TENK[j][i]*.8;return Math.round(cl(34+(x-1)*11.6,18,98))}),so=Math.round(cl(56+(v.reduce((a,b)=>a+b,0)/8-62)*1.7,20,98));return{p,g,q,u,e,v,so,iki:cl(Math.ceil(e/12*5),1,5)}};
/* 年：立春から次の立春の前まで。7月1日の年柱でみる */
U.nen=(q,y)=>kumi(q.P[2][0],q.P[2][1],S.hashiraOf(y,7,1).P[0]);
U.tsuki=(q,y,m)=>{const o=kumi(q.P[2][0],q.P[2][1],S.hashiraOf(y,m,15,12).P[1]);o.y=y;o.m=m;o.kara=new Date(Date.UTC(y,0,1)+S.setsu(y,m-1)*6e4).getUTCDate();return o};
U.hi=(q,y,m,d)=>{const o=kumi(q.P[2][0],q.P[2][1],S.hashiraOf(y,m,d).P[2]);return Object.assign(o,{y,m,d})};
/* 月の中の、追い風の日（助け・実り・縁が来る日）と、休むとよい日（変わり目） */
U.yoihi=(q,y,m)=>{const n=new Date(Date.UTC(y,m,0)).getUTCDate(),a=[],b=[];for(let d=1;d<=n;d++){const o=U.hi(q,y,m,d),k=o.q;if(o.so>=72&&(k.includes(0)||k.includes(5)||k.includes(8))&&!k.includes(9)&&!k.includes(7))a.push([o.so,d]);if(k.includes(9)||(k.includes(7)&&o.e<=3))b.push(d)}return{yoi:a.sort((x,y)=>y[0]-x[0]).slice(0,4).map(v=>v[1]).sort((x,y)=>x-y),yasu:b.slice(0,4)}};
U.siru=v=>v>=72?'◎':v>=52?'〇':'△';
/* 相性。ふたりの「生まれた日の柱」だけで決まる（1〜60） */
U.ai=(a,b)=>{const x=a%10,y=b%10,s=a%12,t=b%12,d=Math.abs(x-y),r=((y>>1)-(x>>1)+5)%5;const i=d===5?0:r===1||r===4?1:r===0?2:3,f=(s-t+12)%12,j=(s+t)%12===1?0:f===4||f===8?1:f===0?2:f===6?3:4;return{i,j,ten:[38,33,30,26][i]+[36,34,30,24,27][j]+25}};
/* 時間ごと（2時間ずつ12。子＝午前0時台） */
U.jikan=(q,y,m,d)=>Array.from({length:12},(_,b)=>kumi(q.P[2][0],q.P[2][1],S.hashiraOf(y,m,d,b*2,0).P[3]));
/* 十年ごとの流れ。向きは、生まれた年の陰陽と性別で変わる。s 0=男性 1=女性 */
U.jyunen=(q,o,s)=>{const jun=(q.P[0][0]%2===0)===(s===0),t0=Date.UTC(o.y,o.m-1,o.d,o.h<0?12:o.h,0),L=[];for(let y=o.y-1;y<=o.y+1;y++)for(let i=0;i<12;i++)L.push(Date.UTC(y,0,1)+S.setsu(y,i)*6e4);const e=jun?L.find(v=>v>t0):L.filter(v=>v<=t0).pop(),a=cl(Math.round(Math.abs(e-t0)/864e5/3),1,10),[k,b]=q.P[1];return Array.from({length:9},(_,n)=>{const z=jun?n+1:-(n+1);return Object.assign(kumi(q.P[2][0],q.P[2][1],[((k+z)%10+10)%10,((b+z)%12+12)%12]),{a:a+n*10,b:a+n*10+9})})};
/* 目的に合う日。今日から n日の中 */
U.sagasu=(q,t,M,n,do_)=>{const L=[];for(let i=0;i<n;i++){const d=new Date(Date.UTC(t.y,t.m-1,t.d+i)),w=d.getUTCDay();if(do_&&w%6)continue;const o=U.hi(q,d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate());o.w=w;o.pt=M.k.reduce((a,k)=>a+o.v[k],0)/M.k.length+(o.so-56)*.15+M.p.filter(k=>o.q.includes(k)).length*9-M.x.filter(k=>o.q.includes(k)).length*16;L.push(o)}return L.sort((a,b)=>b.pt-a.pt).slice(0,6).sort((a,b)=>a.y-b.y||a.m-b.m||a.d-b.d)};
/* 相性を、間がらごとに見る。i芯の関係 j支の関係 → [恋人,友だち,仕事,家族] */
U.aiS=o=>[0,1,2,3].map(n=>cl(o.ten+[[6,0,-4,1],[2,3,5,5],[-4,6,1,0],[3,-3,4,-3]][o.i][n]+[[3,1,0,4],[1,2,5,0],[-1,3,0,3],[4,-2,-1,-4],[0,0,0,0]][o.j][n],40,99));
/* 運気の上げ方。o その時の運勢 i 項目 n ずらし → 3つ。助けになる気＝その人の五つの気で、いちばん少ないもの */
U.ageru=(o,i,n)=>{const L=NK.AGE[i],k=(o.g+n+i)%6;return[L[k],L[(k+2)%6],L[(k+5)%6]]};
U.tasuke=q=>{const m=Math.min(...q.go);return q.go.indexOf(m)};
/* その月の中で、項目 i に良い日（上から3日） */
U.koudi=(q,y,m,i)=>{const n=new Date(Date.UTC(y,m,0)).getUTCDate(),L=[];for(let d=1;d<=n;d++){const o=U.hi(q,y,m,d);L.push([o.v[i]*2+o.so,d])}return L.sort((a,b)=>b[0]-a[0]).slice(0,3).map(v=>v[1]).sort((a,b)=>a-b)};
/* 五つの気 */
U.neko=hi=>{const k=hi%10,b=hi%12;return S.juuniOf(k,b)*2+k%2};
}
