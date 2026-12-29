// 軽い版：動く版が開けない機種でも、ご挨拶が必ず届くようにする（古い機種でも読める書き方だけを使う）
(function(){
  var C={keys:['to','hon','co','g','m','g2','m2','from','fco','ex','v'],pre:'t-',ny:new Date(2027,0,1).getTime(),
    before:{img:'assets/light-a.jpg',g:'良いお年を',d:'令和八年 師走'},after:{img:'assets/light-b.jpg',g:'謹賀新年',d:'令和九年 元旦'}};
  var ready=false,shown=false,last=+new Date(),el=null;
  function id(x){return document.getElementById(x)}
  function read(){try{var h=location.hash.replace(/^#/,'');if(h.indexOf(C.pre)!==0)return null;
    var b=atob(h.slice(C.pre.length).replace(/-a/g,'+').replace(/-b/g,'/')),s='',i;for(i=0;i+1<b.length;i+=2)s+=String.fromCharCode(b.charCodeAt(i)<<8|b.charCodeAt(i+1));
    var p=s.split('\u0001'),o={};if(p.length<C.keys.length)return null;for(i=0;i<C.keys.length;i++)o[C.keys[i]]=p[i].slice(0,200);return o}catch(e){return null}}
  function add(p,t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.appendChild(document.createTextNode(s));p.appendChild(e);return e}
  function lines(p,c,s){var e=add(p,'p',c),a=String(s).split('\n'),i;for(i=0;i<a.length;i++){if(i)add(e,'br');e.appendChild(document.createTextNode(a[i]))}return e}
  function btn(p,c,s,f){var b=add(p,'button',c,s);b.type='button';b.onclick=f;return b}
  function close(){if(el&&el.parentNode)el.parentNode.removeChild(el);el=null;shown=false}
  function show(d,o){
    o=o||{};if(shown)return;d=d||read();shown=true;var i,b=id('boot');if(b)b.style.display='none';
    el=document.createElement('div');el.id='light';document.body.appendChild(el);
    if(!d){var n=add(el,'div','lp');lines(n,'lg','画面を開けませんでした');lines(n,'lm','お使いの端末では、この画面の動きを表示できないようです。\nSafari や Chrome を新しくするか、別の端末でお試しください。');btn(n,'lb','もう一度開く',function(){location.reload()});return}
    var af=o.after!=null?o.after:+new Date()>=C.ny,v=af?C.after:C.before,g=(af&&d.g2!=null?d.g2:d.g)||v.g,m=(af&&d.m2!=null?d.m2:d.m)||'';
    var pic=add(el,'div','li');pic.style.backgroundImage='url('+v.img+')';for(i=0;i<14;i++){var f=add(pic,'i',af?'pt':'');f.style.left=(i*37%100)+'%';f.style.animationDelay=-(i*1.7)+'s';f.style.animationDuration=(9+i%5*2)+'s'}
    if(d.co)lines(pic,'lc',d.co);lines(pic,'ln',d.to?d.to+(d.hon?' '+d.hon:''):'あなたへ');lines(pic,'lh',g);
    var p=add(el,'div','lp');lines(p,g.length>10?'lg n':'lg',g);if(m)lines(p,'lm',m);lines(p,'ld',v.d);if(d.fco)lines(p,'lf s',d.fco);if(d.from)lines(p,'lf',d.from);if(d.ex)lines(p,'lf s',d.ex);
    if(!af&&C.ny){var q=Math.max(1,Math.ceil((C.ny-new Date())/6e4)),D=Math.floor(q/1440),H=Math.floor(q%1440/60);lines(el,'lt','新年まで あと'+(D?D+'日と'+H+'時間':H?H+'時間'+q%60+'分':q+'分')+'\n年が明けると、新年のご挨拶に変わります')}
    var z=add(el,'div','lz');if(o.back)btn(z,'lb',o.backText||'お返しを送る',function(){close();o.back()});btn(z,'lb w','動く版をもう一度試す',function(){location.reload()});
  }
  function fail(d,o){if(shown)return;show(d,o)}
  window.LIGHT={show:show,close:close,isOn:function(){return shown},prog:function(){last=+new Date()},
    ready:function(){ready=true;var b=id('boot');if(b)b.style.display='none'},wait:function(){ready=false;last=+new Date()},stop:null};
  function dead(){if(!ready&&!shown){if(window.LIGHT.stop)window.LIGHT.stop();else show()}}
  // 部品が読めない・途中で止まった
  window.addEventListener('error',function(e){var t=e.target||{};if(t.tagName==='SCRIPT'||(e.filename&&e.filename.indexOf(location.host)>=0&&/\.js/.test(e.filename)))setTimeout(dead,50)},true);
  // 長く進まない
  setInterval(function(){var s=+new Date()-last;if(document.hidden){last=+new Date();return}if(!ready&&!shown){var b=id('bs');if(b&&s>5000)b.style.display='';if(s>14000)dead()}},1000);
  window.addEventListener('load',function(){var b=id('bs');if(b)b.onclick=function(){dead()}});
})();
