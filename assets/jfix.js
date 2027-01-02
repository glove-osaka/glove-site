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
