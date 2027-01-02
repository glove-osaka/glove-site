/* 家じまい123：iPhone（Safari）で、言葉の区切りでしか折り返さない設定（keep-all）の文が
   枠からはみ出さないようにする。はみ出しそうな時だけ、言葉の途中でも折り返す。 */
(function(){
  function fix(root){
    if(!root||root.nodeType!==1)return;
    var L=[root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));
    for(var i=0;i<L.length;i++){var e=L[i];try{var cs=getComputedStyle(e);if(cs.wordBreak==='keep-all'&&cs.overflowWrap!=='anywhere')e.style.overflowWrap='anywhere'}catch(x){}}
  }
  var q=[],on=false;
  function run(){on=false;var a=q;q=[];for(var i=0;i<a.length;i++)fix(a[i])}
  function start(){
    fix(document.body);
    try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++)if(m.addedNodes[j].nodeType===1)q.push(m.addedNodes[j])}else if(m.target.nodeType===1)q.push(m.target)}if(q.length&&!on){on=true;requestAnimationFrame(run)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','lang']})}catch(x){}
    // 言葉を切り替えた時（html の lang が変わる）も見直す
    try{new MutationObserver(function(){fix(document.body)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']})}catch(x){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* 家じまい123：スマホでほかの画面へ移って戻ると、音が止まったままになる事がある（iPhoneなどは、画面を触った時しか音を再開できない）。
   戻った後の最初のタッチで、戻る前に鳴っていた音だけを再開する。音を消す設定にしていた時は、何もしない。 */
(function(){
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  var ctxs=[],els=[],was=[],wasEl=[];
  function reg(c){if(c&&ctxs.indexOf(c)<0)ctxs.push(c)}
  ['createGain','createBufferSource','createOscillator','createBiquadFilter','createMediaElementSource','decodeAudioData','createDynamicsCompressor'].forEach(function(m){
    var f=AC.prototype[m];if(typeof f!=='function')return;
    AC.prototype[m]=function(){reg(this);return f.apply(this,arguments)};
  });
  document.addEventListener('play',function(e){var a=e.target;if(a&&a.tagName&&/AUDIO|VIDEO/.test(a.tagName)&&els.indexOf(a)<0)els.push(a)},true);
  var need=false;
  window.addEventListener('visibilitychange',function(){
    if(document.hidden){
      was=ctxs.filter(function(c){return c.state==='running'});
      wasEl=els.filter(function(a){return !a.paused&&!a.muted&&a.volume>0});
    }else{need=was.length>0||wasEl.length>0}
  },true);
  function kick(){
    if(!need)return;need=false;
    setTimeout(function(){
      was.forEach(function(c){if(c.state!=='running'&&c.state!=='closed'){try{c.resume()}catch(x){}}});
      wasEl.forEach(function(a){if(a.paused){try{var p=a.play();p&&p.catch&&p.catch(function(){})}catch(x){}}});
    },0);
  }
  ['pointerdown','touchend','click','keydown'].forEach(function(t){document.addEventListener(t,kick,true)});
})();
