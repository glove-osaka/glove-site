// 小さな共通部品
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const ease = {
  io: t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2,
  out: t => 1 - (1 - t) ** 3,
  in: t => t ** 3,
  back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
  line: t => t
};
export const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text; // 文字は必ず文字として入れる（プログラムとして動かさない）
  return e;
};
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('sora:' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sora:' + k, JSON.stringify(v)); } catch { /* 保存できない環境では何もしない */ } }
};
// 共有リンク  #カード名~符号化した内容  を読む。壊れていれば見本の文面を使う
export function readLink() {
  const [name, data] = decodeURIComponent(location.hash.slice(1)).split('~');
  let d = {};
  if (data) try {
    const raw = atob(data.replace(/-/g, '+').replace(/_/g, '/'));
    d = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0))));
  } catch { d = {}; }
  const s = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  return { name, to: s(d.to, 24), from: s(d.from, 24), message: s(d.message, 200), secret: s(d.secret, 90) };
}
