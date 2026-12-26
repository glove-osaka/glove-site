// カードを作る画面：名前と文章を入れて、確かめて、送る
import { store, el } from './util.js';
const $ = s => document.querySelector(s);
const TEXT = {
  大切な人: '今年も一年、ありがとう。\nあなたがいてくれて、\nうれしい一年になりました。\n来年も、たくさん笑おうね。\n良いお年を。',
  友達: '今年も、たくさん笑わせてくれて\nありがとう。\n来年もまた、いっぱい遊ぼうね。\nどうぞ、良いお年を。',
  家族: '今年も一年、いつもそばに\nいてくれてありがとう。\n寒いので、体に気をつけてね。\n良いお年を。',
  恋人: '今年も、となりにいてくれて\nありがとう。\n来年も、たくさんの季節を\nいっしょに過ごそうね。',
  お世話になった方: '今年も大変お世話になり、\nありがとうございました。\n来年も、どうぞよろしく\nお願いいたします。\n良いお年をお迎えください。',
  お取引先: '本年は格別のお引き立てを賜り、\n誠にありがとうございました。\n来年も変わらぬお付き合いのほど、\nよろしくお願い申し上げます。\n良いお年をお迎えください。'
};
const enc = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// 確認用のページ（claude.ai）では、内容入りのリンクが相手に届かない
const trial = /claude|localhost|127\.0\.0\.1/.test(location.hostname) || !/^https?:$/.test(location.protocol) || window.top !== window.self;
export function maker({ open, preview, close }) {
  const box = $('#mk'), to = $('#f-to'), from = $('#f-from'), body = $('#f-body'), note = $('#mk-note'), chips = $('#chips');
  const now = () => ({ to: to.value.trim(), from: from.value.trim(), message: body.value.replace(/\s+$/, '') });
  const count = () => { const n = body.value.length, l = body.value.split('\n').length; $('#cn').textContent = `${n}／160文字　${l}／9行`; $('#cn').classList.toggle('ng', l > 9); };
  const save = () => { store.set('draft', now()); count(); note.textContent = ''; };
  const d = store.get('draft', {}); to.value = d.to || ''; from.value = d.from || ''; body.value = d.message || TEXT.大切な人; count();
  for (const k in TEXT) { const b = el('button', '', k); b.type = 'button'; b.onclick = () => { const own = body.value.trim() && !Object.values(TEXT).includes(body.value); if (own && b.dataset.sure !== '1') { b.dataset.sure = '1'; note.textContent = `今の文章が「${k}」の見本に置き換わります。よければ、もう一度押してください。`; return; } delete b.dataset.sure; body.value = TEXT[k]; save(); }; chips.append(b); }
  for (const f of [to, from, body]) f.addEventListener('input', save);
  const check = () => { if (body.value.split('\n').length > 9) { note.textContent = '文章は9行までです。'; body.focus(); return false; } if (!body.value.trim()) { note.textContent = '文章を入れてください。'; body.focus(); return false; } return true; };
  const link = () => location.href.split('#')[0].split('?')[0] + '#card~' + enc(now());
  const ready = () => { if (!check()) return false; if (trial) { note.textContent = 'ここは確認用のページなので、送れるリンクはまだ作れません。サイトに載せると使えます。'; return false; } return true; };
  const hide = () => { box.hidden = true; document.activeElement?.blur(); };
  $('#mk-see').onclick = () => { if (check()) { hide(); preview(now(), false); } };
  $('#mk-let').onclick = () => { if (check()) { hide(); preview(now(), true); } };
  $('#mk-copy').onclick = async () => { if (!ready()) return; const u = link(); try { await navigator.clipboard.writeText(u); note.textContent = 'リンクをコピーしました。LINEやメールに貼り付けて送れます。'; } catch { const o = $('#mk-url'); o.hidden = false; o.value = u; o.select(); note.textContent = '下のリンクを長押しして、コピーしてください。'; } };
  $('#mk-line').onclick = () => { if (ready()) (window.iejLineGo || function (u) { location.href = u; })('https://line.me/R/share?text=' + encodeURIComponent('あなたに、ちょっとした贈り物が届きました。\n' + link())); };
  $('#mk-x').onclick = () => { hide(); close(); };
  return () => { open(); box.hidden = false; box.scrollTop = 0; note.textContent = ''; $('#mk-url').hidden = true; };
}
