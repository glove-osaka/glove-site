/* カードの内容：リンクの # の後ろにだけ入れる。サーバーへは送らない */
const Card = (() => {
  const LIM = { f:20, t:20, m:140 };
  const clean = (s, n) => Array.from(String(s ?? '').replace(/\r/g,'').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'')).slice(0, n).join('');
  const cleanMsg = s => clean(s, LIM.m).split('\n').slice(0, 6).join('\n').trim();
  // 日本時間で 2027年1月1日以降か
  const isNew = () => location.hash === '#shinnen' || Date.now() >= Date.UTC(2026, 11, 31, 15, 0, 0);
  const enc = o => { const b = new TextEncoder().encode(JSON.stringify([1, o.from, o.to, o.kind, o.msg, o.season])); let s=''; b.forEach(x => s += String.fromCharCode(x)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
  const dec = h => { try {
      const m = /^#c-([A-Za-z0-9_-]{4,4000})$/.exec(h); if (!m) return null;
      const s = atob(m[1].replace(/-/g,'+').replace(/_/g,'/')); const a = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(s, c => c.charCodeAt(0))));
      if (!Array.isArray(a) || a[0] !== 1) return null;
      return { from:clean(a[1],LIM.f).trim(), to:clean(a[2],LIM.t).trim(), kind:Object.hasOwn(TEXT.types,a[3])?a[3]:'free', msg:cleanMsg(a[4]), season:a[5]==='new'?'new':'end', made:true };
    } catch { return null; } };
  const base = () => { const season = isNew() ? 'new' : 'end'; return { from:CONFIG.DEFAULT_FROM, to:'', kind:'free', msg:TEXT.types.free[season], season, made:false }; };
  const honor = n => !n ? '' : /(様|さま|さん|ちゃん|くん|君|先生|殿|御中|へ)$/.test(n) ? n.replace(/へ$/,'') : n + ' 様';
  return { LIM, clean, cleanMsg, isNew, enc, dec, base, honor, url:c => CONFIG.PAGE_URL + '#c-' + enc(c) };
})();
