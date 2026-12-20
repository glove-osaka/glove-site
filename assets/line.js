/* 2026-12-20 確認：サーバー上の追加分は各ページへ反映済みのため、この元ファイルにそろえる。LINE公式アカウントの友だち追加URL。ここに入れると、全ページのLINEボタンと、フォームの「LINE」の選択肢が表示されます。 */
(function(){var U='https://lin.ee/U8w26AP';
if(!U)return;document.documentElement.classList.add('has-line');
var a=document.querySelectorAll('.js-line');for(var i=0;i<a.length;i++){a[i].href=U;a[i].target='_blank';a[i].rel='noopener';a[i].hidden=false}
var o=document.querySelectorAll('.js-line-opt');for(var j=0;j<o.length;j++){o[j].hidden=false}})();
/* アクセス解析のイベント（GA4）。お名前・電話番号・メール・相談内容などの個人情報は送りません。 */
(function(){function ev(n,p){try{if(window.gtag)gtag('event',n,p||{})}catch(e){}}
var P=location.pathname;
if(/^\/services\/[^\/]+\.html$/.test(P))ev('service_view',{page_path:P});
if(/^\/area\/[^\/]+\.html$/.test(P))ev('area_view',{page_path:P});
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a,button'):null;if(!a)return;
var h=a.getAttribute('href')||'';
if(/^tel:/.test(h)){ev('tel_click');return}
if(a.classList.contains('js-line')||/line\.me|lin\.ee/.test(a.href||'')){ev('line_click');return}
if(a.id==='opOpen'||a.id==='opSound'||a.id==='opMute'){ev('video_play');return}
if(a.tagName==='A'&&a.hostname===location.hostname&&/^\/contact\/?$/.test(a.pathname)){ev('contact_click',{page_path:P})}
},true);
if(/^\/contact\/?/.test(P)){var st=false;document.addEventListener('input',function(){if(st)return;st=true;ev('contact_start')},true)}
})();
