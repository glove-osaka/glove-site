/* 苗字を調べる。辞典のデータ（mjdata.js）を引き、土地と家紋に合わせて まとめる */
'use strict';
/* データの読み込みに失敗しても、漢字の話だけで最後まで進める */
if(typeof MJD==='undefined')window.MJD={d:'',y:'',ro:[],pr:[],lo:[],ha:[],mo:[],gd:[]};if(typeof MJD.e!=='string'){MJD.e='';MJD.cl=[];MJD.kl=[]}NK.SEI=NK.SEI||{};
{
const SB=NK.SB={},P36=c=>parseInt(c,36);let D=null,Y=null,KN=null,BASE=null;
/* 字のちがい（異体字）を、辞典の字へ直す */
const IT={藪:'薮',籔:'薮',嶋:'島',嶌:'島',邊:'辺',邉:'辺',髙:'高',﨑:'崎',嵜:'崎',碕:'崎',濱:'浜',濵:'浜',齋:'斎',齊:'斉',澤:'沢',廣:'広',國:'国',櫻:'桜',瀧:'滝',淵:'渕',龍:'竜',條:'条',圓:'円',惠:'恵',眞:'真',榮:'栄',藏:'蔵',德:'徳',關:'関',鹽:'塩',嶽:'岳',萬:'万',豐:'豊',與:'与',壽:'寿',桒:'桑','𠮷':'吉',曾:'曽',冨:'富',礒:'磯',舘:'館',埜:'野',峯:'峰',瀨:'瀬',塚:'塚',黑:'黒',靑:'青',增:'増',橫:'横',淺:'浅',寬:'寛',檜:'桧',莊:'荘',學:'学',會:'会',佛:'仏',瀬:'瀬',竝:'並',燒:'焼',鐵:'鉄',廳:'庁',劍:'剣',槇:'槙',彌:'弥',禮:'礼',祿:'禄',神:'神',福:'福',舟:'舟',縣:'県',來:'来',實:'実',當:'当',勳:'勲',靜:'静',應:'応',傳:'伝',步:'歩',處:'処',狹:'狭',鷗:'鴎',驒:'騨',籠:'篭',薗:'園',栁:'柳',桺:'柳',槗:'橋',蘆:'芦',栃:'栃',杤:'栃'},SOTO=[['島','嶋'],['沢','澤'],['野','埜'],['富','冨'],['渕','淵'],['峰','峯'],['館','舘'],['辺','部'],['崎','埼'],['斉','斎'],['浜','濱'],['芦','蘆'],['川','河'],['坂','阪'],['荘','庄'],['太','大'],['曽','曾'],['槙','槇'],['篭','籠'],['園','薗'],['竜','龍'],['滝','瀧'],['菊地','菊池'],['桧','檜'],['塚','冢'],['岳','嶽']];
const naosu=s=>[...s].map(c=>IT[c]||c).join('');
SB.naosu=naosu;const kata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)),hira=s=>s.replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));SB.hira=hira;
const yomu=()=>{if(D)return;D=new Map();Y=new Map();KN=new Map();BASE=Array(12).fill(0);let n=0;const k=(y,s,w)=>{if(!y)return;const L=KN.get(y);L?L.push([s,w]):KN.set(y,[[s,w]])};for(const l of MJD.d.split('\n')){const i=l.indexOf('|'),a=l.split('|');D.set(l.slice(0,i),l);const w=a[3]?a[3].split(';').length:0;k(a[1],a[0],w);if(w>=3){n++;const t=[...a[2]].reduce((q,c)=>q+P36(c),0)||1;[...a[2]].forEach((c,j)=>BASE[j]+=P36(c)/t)}}BASE=BASE.map(v=>v/n);for(const l of MJD.y.split('\n')){const[a,b]=l.split('|');Y.set(a,b);k(b,a,0)}};SB.jun=yomu;SB.base=()=>BASE;SB.aru=s=>{yomu();return D.has(s)||Y.has(s)};
let EX=null;const B62=c=>'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c);
/* 2つ目の辞典と、家紋の本 */
const mashi=n=>{if(!EX){EX=new Map();for(const l of MJD.e.split('\n'))EX.set(l.slice(0,l.indexOf('|')),l)}const l=EX.get(n);if(!l)return{cl:[],mo:[],ok:0};const[,c,m,k]=l.split('|');return{cl:c?c.split(',').map(t=>({n:MJD.cl[B62(t[0])],b:t.slice(2),sho:+t[1]&1,ok:+t[1]>>1})):[],mo:m?[...m].map(x=>MJD.kl[B62(x)]):[],ok:+k||0}};
const nl=(s,L)=>s?s.split(',').map(i=>L[+i]):[],nn=s=>s?s.split(',').map(Number):[];
const hiku=s=>{const l=D.get(s);if(!l)return null;const[n,y,c,f]=l.split('|'),cnt=Array(12).fill(0);[...c].forEach((q,i)=>cnt[i]=P36(q));return{key:n,yomi:y,cnt,fl:(f?f.split(';'):[]).map(t=>{const a=t.split('/');return{pr:nn(a[0]),ro:nn(a[1]),lo:nl(a[2],MJD.lo),ha:nl(a[3],MJD.ha),mo:nl(a[4],MJD.mo).map(m=>m==='酸草'?'片喰':m),gd:nl(a[5],MJD.gd),ok:a[6]||''}})}};
SB.kana=s=>/^[\u3041-\u3096\u30a1-\u30f6ー]+$/.test(s);
/* ひらがなで入れた時の、漢字の候補 */
SB.kouho=s=>{yomu();const y=kata(s),L=[...(KN.get(y)||[])];for(const[h,t]of Object.entries(HY))if(kata(t)===y&&!L.some(o=>o[0]===h))L.push([h,99]);return L.sort((a,b)=>(NK.HON[b[0]]?50:0)+b[1]-(NK.HON[a[0]]?50:0)-a[1]).slice(0,8).map(o=>o[0])};
/* 辞典の読みが今とちがう・読みを直したい苗字 */
const HY={中島:'なかじま',斉藤:'さいとう',菊地:'きくち',小鳥遊:'たかなし',明智:'あけち',上野:'うえの',小島:'こじま',菅原:'すがわら',河野:'こうの',藤原:'ふじわら',本田:'ほんだ',原:'はら',林:'はやし',辻:'つじ',源:'みなもと',平:'たいら',秦:'はた',安倍:'あべ',熊谷:'くまがい',五十嵐:'いがらし',山崎:'やまざき',宮崎:'みやざき',松田:'まつだ',吉田:'よしだ',藤田:'ふじた',太田:'おおた',多田:'ただ',服部:'はっとり',工藤:'くどう',千葉:'ちば',浅野:'あさの',福島:'ふくしま',上田:'うえだ',内田:'うちだ',石田:'いしだ',和田:'わだ',高田:'たかだ',原田:'はらだ',前田:'まえだ',小川:'おがわ',長谷川:'はせがわ',清水:'しみず',中村:'なかむら',山下:'やました',黒田:'くろだ',柴田:'しばた',西村:'にしむら',竹内:'たけうち',福田:'ふくだ',小野:'おの',山田:'やまだ',池田:'いけだ',勝山:'かつやま',井上:'いのうえ',石井:'いしい'};
/* 苗字を引く */
SB.hiku=s=>{yomu();const L=[s,naosu(s)];for(const[a,b]of SOTO)for(const q of[s,naosu(s)]){if(q.includes(a))L.push(q.replace(a,b));if(q.includes(b))L.push(q.replace(b,a))}let o=null,by='';for(const q of L)if(D.has(q)){o=hiku(q);break}for(const q of L)if(!o&&Y.has(q)){by=q;break}const hk=[s,naosu(s)].find(q=>NK.HON[q])||(o&&!/[渕部埼斎河大]/.test(o.key)&&NK.HON[o.key]?o.key:'');return{n:s,o,na:by,hon:hk?NK.HON[hk]:'',it:NK.IT[s]||NK.IT[naosu(s)]||(o&&NK.IT[o.key])||'',yomi:HY[s]||HY[naosu(s)]||(o&&HY[o.key])||''}};
/* 漢字の場所から、猫が見立てる役 */
const MI={yama:0,tani:0,kawa:9,hashi:6,tanbo:7,mori:8,take:8,mura:7,yashiro:4,kusa:7,hi:2,sora:2};
const TIHO=[[0],[1,2,3,4,5,6],[7,8,9,10,11,12,13],[14,15,16,17,18,19,20,21,22],[23,24,25,26,27,28,29],[30,31,32,33,34],[35,36,37,38],[39,40,41,42,43,44,45,46]];
SB.tn=n=>{let h=5381;for(const c of n)h=(h*33^c.codePointAt(0))>>>0;return h};
/* 結果をまとめる。k=県の番号（-1は分からない）、m=家紋 */
SB.matome=(n,k=-1,m='')=>{const r=SB.hiku(n),o=r.o,h=SB.tn(n),ex=mashi(o?o.key:n),R={...r,k,m,h,seed:h,mi:0,cl:ex.cl,ok2:ex.ok,sei:NK.SEI[n]||NK.SEI[naosu(n)]||(o&&NK.SEI[o.key])||null};
 if(!o){const c=[...naosu(n)].map(x=>NK.KJ[x]).filter(Boolean);R.mi=1;R.ro=c.length?MI[c[0][1]]:[7,9,6,10][h%4];R.cnt=null;R.fl=[];R.to=k<0?0:3;R.mo=m?3:0;R.kami=[];R.lord=[];R.ok=[];R.ken=[];R.monL=[];return R}
 const F=o.fl,ko=F.filter(f=>f.pr.includes(k)),ch=TIHO.find(t=>t.includes(k))||[],ki=F.filter(f=>!ko.includes(f)&&f.pr.some(p=>ch.includes(p))),nk=[...ko,...ki,...F.filter(f=>!ko.includes(f)&&!ki.includes(f))];
 /* 役：全体の割合を、ほかの苗字の平均とくらべて、この苗字らしい役を選ぶ。土地が合う流れがあれば、その役を重く見る */
 const s=o.cnt.reduce((a,b)=>a+b,0)||1,p=o.cnt.map(v=>v/s),w=p.map((v,i)=>v<=0?0:v/Math.pow(BASE[i]+.012,.62));ko.forEach(f=>f.ro.forEach(i=>w[i]*=1.25));if(F.length<3){const t=p.map((v,i)=>v<=0?0:v/Math.pow(BASE[i]+.03,.3));t.forEach((v,i)=>w[i]=v)}let ro=w.indexOf(Math.max(...w));if(!w[ro]){const c=[...o.key].map(x=>NK.KJ[x]).filter(Boolean);ro=c.length?MI[c[0][1]]:7;R.mi=2}if(TOKU[o.key]!==undefined)ro=TOKU[o.key];
 R.ro=ro;R.cnt=p;R.ooi=p.indexOf(Math.max(...p));R.fl=nk;R.nk=ko.length;R.to=k<0?0:ko.length?1:ki.length?2:3;R.mo=!m?0:ko.some(f=>f.mo.includes(m))?1:F.some(f=>f.mo.includes(m))||ex.mo.includes(m)?2:3;R.mpr=[...new Set(F.filter(f=>f.mo.includes(m)).flatMap(f=>f.pr))];
 const kc={};R.kami=nk.filter(f=>f.gd.length).flatMap(f=>f.gd.map(g=>({g,pr:f.pr}))).filter(x=>{const q=NK.KAMI[x.g][0];return kc[q]?0:kc[q]=1}).slice(0,3);R.tenno=nk.find(f=>f.ro.includes(3));R.umi=nk.find(f=>f.ro.includes(10));
 const cn={},ad=(L,z)=>L.forEach(f=>f.lo.forEach(l=>cn[l]=(cn[l]||0)+z));ad(F,1);ad(ko,3);delete cn[o.key];R.lord=Object.keys(cn).sort((a,b)=>cn[b]-cn[a]).slice(0,5);R.lordK=[...new Set(ko.flatMap(f=>f.lo))].filter(l=>l!==o.key);const hn={};F.forEach(f=>f.ha.forEach(l=>hn[l]=(hn[l]||0)+(ko.includes(f)?4:1)));R.han=Object.keys(hn).sort((a,b)=>hn[b]-hn[a]).slice(0,4);
 R.ok=[...new Set(nk.map(f=>f.ok).filter(Boolean))].slice(0,5);const pc={};F.forEach(f=>f.pr.forEach(q=>pc[q]=(pc[q]||0)+1));R.ken=Object.keys(pc).sort((a,b)=>pc[b]-pc[a]).map(Number);const mc={};F.forEach(f=>f.mo.forEach(q=>mc[q]=(mc[q]||0)+1));ex.mo.forEach((q,i)=>mc[q]=(mc[q]||0)+2.5-i*.3);R.monL=Object.keys(mc).sort((a,b)=>mc[b]-mc[a]);R.kazu=F.length;return R};
/* 読み直して、役を決めた苗字 */
const TOKU={佐藤:0,鈴木:4,高橋:5,田中:7,伊藤:0,渡辺:0,山本:7,中村:7,小林:0,加藤:0,吉田:4,山田:7,佐々木:0,藤原:5,秦:10,徳川:1,織田:1,出雲:4,諏訪:4,源:3,平:3,菅原:5,小野:5,三宅:10,服部:8,河野:9,村上:9,安倍:5,阿部:3,斎藤:4,林:0,千葉:0,本田:7,久保:7,島津:1,武田:1,伊達:1,五十嵐:4,池田:1,前田:1,橋本:6,平野:6,後藤:8,竹内:2,中島:2,薬袋:7,松本:6,辻:6,石川:5,酒井:1,浅野:1};SB.TOKU=TOKU;
}
