/* 名前と一言を入れて送る。リンクの形は、家じまい123のほかのカードと同じ */
window.Card = (() => {
  "use strict";
  const C = window.NENGA, K = C.card, $ = id => document.getElementById(id), LIM = 16, T = K.types;
  // 入力はすべて文字として扱い、見えない制御文字は取り除く
  const chars = s => { try { return [...new Intl.Segmenter("ja").segment(s)].map(i => i.segment); } catch (e) { return [...s]; } };
  const clean = (s, n) => [...String(s == null ? "" : s).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b\u200c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")].slice(0, n).join("");
  const line = s => clean(s, LIM).replace(/\n/g, " ").trim(), text = s => clean(s, K.max).split("\n").map(i => i.trim()).filter(Boolean).join("\n");
  const enc = o => { let s = ""; new TextEncoder().encode(JSON.stringify(o)).forEach(x => s += String.fromCharCode(x)); return btoa(s).replace(/=+$/, "").replace(/\+/g, "-p").replace(/\//g, "-s"); };
  const dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-p/g, "+").replace(/-s/g, "/")), c => c.charCodeAt(0))));
  const honor = s => /(様|さま|さん|ちゃん|くん|君|たん|先生|先輩|殿|御中|一同|へ|パパ|ママ|じいじ|ばあば)$/.test(s) ? s : s + (/[ 　]/.test(s) ? "　様" : "様");
  // 縦書きの行の長さ。長い行は折り返し、行の頭に「、。」などを置かない
  const wrap = (m, n = 13) => { const o = []; for (const l of m.split("\n")) { let a = chars(l); while (a.length > n) { let k = n; while (k < a.length && k < n + 2 && /^[、。，．）」』！？!?ー…ゃゅょっャュョッ]$/.test(a[k])) k++; o.push(a.slice(0, k).join("")); a = a.slice(k); } if (a.length) o.push(a.join("")); } return o; };
  const A = { data: null, made: false, honor, wrap, chars };
  const read = () => { const m = location.hash.match(/^#c-([A-Za-z0-9-]{8,4000})$/); if (!m) return; try { const o = dec(m[1]); if (o && o.v === 1) { A.data = { s: line(o.s), r: line(o.r), m: text(o.m) }; A.made = !!(A.data.s || A.data.r || A.data.m); } } catch (e) {} };
  let wide = false; A.fonts = () => { if (wide) return; wide = true; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/wide.css"; document.head.append(l); return new Promise(ok => { l.onload = l.onerror = ok; }); };
  // 挨拶の画面に出す内容
  A.view = () => { const d = A.data; return { to: d && d.r ? honor(d.r) : "", rows: d && d.m ? wrap(d.m) : T.std[1].split("\n"), std: !(d && d.m), by: d && d.s ? d.s : A.made ? "" : K.from }; };
  let kind = "family", first = true, H = {};
  const form = () => ({ s: line($("fs").value), r: line($("fr").value), m: text($("fm").value) });
  const link = d => { const u = H.url(); return u ? u + "#c-" + enc({ v: 1, ...d }) : ""; };
  const words = d => (d.r ? honor(d.r) + "\n" : "") + C.shareText.replace("。", "。\n").trim() + (d.s ? "\n（" + d.s + "より）" : "");
  const say = t => { $("st").textContent = t; };
  function update() {
    const d = form(), n = wrap(clean($("fm").value, 999)).length, len = [...$("fm").value].length, u = link(d); $("cnt").textContent = len + " / " + K.max + "文字";
    $("fw-note").textContent = len > K.max ? "文字が多すぎます。" + K.max + "文字までに短くしてください。" : n > K.lines ? "列が多すぎます。改行を減らして、" + K.lines + "列までにしてください。" : ""; A.over = len > K.max || n > K.lines;
    $("bline").href = u ? "https://line.me/R/share?text=" + encodeURIComponent(words(d) + "\n" + u) : "#"; $("bmail").href = u ? "mailto:?subject=" + encodeURIComponent("新年のご挨拶") + "&body=" + encodeURIComponent(words(d) + "\n\n" + u) : "#";
    for (const b of $("types").children) b.setAttribute("aria-checked", b.dataset.t === kind); say(""); try { sessionStorage.setItem("kaiun-form", JSON.stringify({ ...d, t: kind })); } catch (e) {}
  }
  const good = send => { const d = form(); if (!d.s) { say("送る方のお名前を入れてください。"); $("fs").focus(); return false; } if (A.over) { say("一言を短くしてください。"); $("fm").focus(); return false; } if (send && !link(d)) { say(H.not); return false; } return true; };
  A.open = () => { A.fonts(); $("form").hidden = false; $("form").scrollTop = 0; if (first) { first = false; let v = {}; try { v = JSON.parse(sessionStorage.getItem("kaiun-form") || "{}"); } catch (e) {} kind = T[v.t] && v.t !== "std" ? v.t : "family"; $("fs").value = v.s || ""; $("fr").value = v.r || ""; $("fm").value = v.m || T[kind][1]; } update(); };
  A.close = () => { if (document.activeElement) document.activeElement.blur(); $("form").hidden = true; };
  A.init = h => {
    H = h; read(); if (A.made) A.fonts(); $("others").href = K.list;
    for (const t in T) if (T[t][0]) { const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio"); b.dataset.t = t; b.textContent = T[t][0]; $("types").append(b); }
    $("types").onclick = e => { const b = e.target.closest("button"); if (!b) return; const cur = text($("fm").value), same = !cur || Object.keys(T).some(t => text(T[t][1]) === cur); kind = b.dataset.t; if (same) $("fm").value = T[kind][1]; if (kind === "free") $("fm").focus(); update(); if (!same && kind !== "free") $("fw-note").textContent = "書きかけの一言は残しています。見本に替える時は、消してから選んでください。"; };
    $("form").addEventListener("input", update); $("form").addEventListener("submit", e => e.preventDefault()); $("fx-close").onclick = A.close; $("mk0").onclick = A.open;
    $("btry").onclick = () => { if (!good()) return; A.data = form(); A.made = true; A.close(); H.preview(); };
    $("bline").onclick = $("bmail").onclick = e => { if (!good(true)) e.preventDefault(); };
    $("bcopy").onclick = async () => { if (!good(true)) return; say(await H.copy(link(form())) ? "コピーしました。LINEやメールに貼り付けて送れます。" : "コピーできませんでした。LINEかメールのボタンをお使いください。"); };
    if (navigator.share) $("bshare").onclick = async () => { if (!good(true)) return; try { await navigator.share({ title: "新年のご挨拶", text: words(form()), url: link(form()) }); } catch (e) { if (e.name !== "AbortError") say("開けませんでした。「リンクをコピー」をお使いください。"); } }; else $("bshare").hidden = true;
    addEventListener("hashchange", () => { if (/^#c-/.test(location.hash)) location.reload(); else if (location.hash === "#make") A.open(); });
    const d = $("dear"); if (A.made) { if (A.data.r) { const b = document.createElement("b"); b.textContent = honor(A.data.r); d.append(b); } for (const t of [A.data.s ? A.data.s + "　より" : "", "新年のご挨拶です。"]) if (t) { const e = document.createElement("span"); e.textContent = t; d.append(e); } $("mk0").hidden = true; }
    if (location.hash === "#make") A.open();
  };
  return A;
})();
