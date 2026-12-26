/* カード作成画面。入力した内容は、この端末と、できたリンクの中だけに入る */
window.CardMaker = (function () {
  "use strict";
  var KEY = "card-maker-arigatou", built = false;
  function el(t, a, kids) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === "text") e.textContent = a[k]; else if (k in e && k !== "list") e[k] = a[k]; else e.setAttribute(k, a[k]); }); (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
  return function (root, preview, close, reply) {
    if (built && !reply) return; built = true; root.textContent = ""; var C = window.CARD_CONFIG, L = C.limits, saved = null; try { saved = reply || JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    var d = CardLink.fill(saved), made = "", f = {};
    function msgs() { return window.CARD_MESSAGES[window.CARDS[d.card].messages]; }
    function save() { made = ""; out.hidden = true; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
    function choice(name, list, val, on) { return el("div", { className: "chips", role: "radiogroup", "aria-label": name }, list.map(function (o) { var i = el("input", { type: "radio", name: "m-" + name, id: "m-" + name + "-" + (o[0] || "none"), checked: o[0] === val }); i.onchange = function () { on(o[0]); }; return el("label", { htmlFor: i.id }, o[2] ? [i, el("span", {}, [el("img", { src: o[2], alt: "", loading: "lazy" }), el("b", { text: o[1] })])] : [i, el("span", { text: o[1] })]); })); }
    function step(n, t, kids, note) { return el("section", {}, [el("h2", { text: t })].concat(note ? [el("p", { className: "note", text: note })] : [], kids)); }
    function area(k, max, rows, lab) { var c = el("span", { className: "count" }), a = el("textarea", { id: "m-" + k, rows: rows, value: d[k], "aria-label": lab }); function n() { var x = Array.from(a.value).length; c.textContent = x + "／" + max + "文字"; c.classList.toggle("over", x > max); } a.oninput = function () { d[k] = a.value; n(); save(); }; n(); f[k] = function () { a.value = d[k]; n(); }; return el("div", { className: "field" }, [a, c]); }
    function line(k, ph, lab) { var i = el("input", { id: "m-" + k, type: "text", value: d[k], placeholder: ph, maxLength: L.name, autocomplete: "off" }); i.oninput = function () { d[k] = i.value; save(); }; return el("label", { className: "field", htmlFor: i.id }, [el("span", { text: lab }), i]); }
    function honor() { var s = el("select", { id: "m-honor", "aria-label": "敬称" }, ["様", "さん", "ちゃん", "くん", "御中", ""].map(function (h) { return el("option", { value: h, text: h || "敬称なし" }); })); s.value = d.honor; s.onchange = function () { d.honor = s.value; save(); }; f.honor = function () { s.value = d.honor; }; return s; }
    var types = el("div");
    function drawTypes() { types.textContent = ""; types.appendChild(choice("相手", msgs().map(function (m) { return [m.id, m.name]; }), d.type, function (v) {
      var a = CardLink.preset(d.card, d.type), b = CardLink.preset(d.card, v), edited = d.front !== a.front || d.back !== a.back;
      d.type = v; if (!edited || b.id === "free" || confirmed(b)) { d.front = b.front; d.back = b.back; f.front(); f.back(); } d.honor = b.honor; d.size = b.size || "m"; f.honor(); drawLook(); save(); })); }
    var undo = el("p", { className: "undo", hidden: true });
    function confirmed() { var o = { front: d.front, back: d.back }; undo.textContent = "文章を入れ替えました。"; var b = el("button", { type: "button", text: "元の文章に戻す" }); b.onclick = function () { d.front = o.front; d.back = o.back; f.front(); f.back(); undo.hidden = true; save(); }; undo.appendChild(b); undo.hidden = false; return true; }
    var look = el("div");
    function drawLook() { look.textContent = ""; look.appendChild(el("p", { className: "lab", text: "文字の大きさ" })); look.appendChild(choice("大きさ", [["s", "小"], ["m", "中"], ["l", "大"]], d.size, function (v) { d.size = v; save(); })); look.appendChild(el("p", { className: "lab", text: "文字の並べ方" })); look.appendChild(choice("並べ方", [["center", "中央"], ["left", "左ぞろえ"]], d.align, function (v) { d.align = v; save(); })); look.appendChild(el("p", { className: "lab", text: "音" })); look.appendChild(choice("音", [["1", "あり"], ["0", "なし"]], d.sound ? "1" : "0", function (v) { d.sound = v === "1"; save(); })); }
    var out = el("div", { id: "m-out", hidden: true }), err = el("p", { className: "err", role: "alert", hidden: true });
    function bad() { var a = Array.from(d.front).length > L.front, b = Array.from(d.back).length > L.back; err.hidden = !(a || b); err.textContent = a ? "表の挨拶は" + L.front + "文字までにしてください。" : b ? "裏のメッセージは" + L.back + "文字までにしてください。" : ""; return a || b; }
    function now() { return CardLink.fill(d); }
    function make() {
      if (bad()) return; var x = now(), T = window.CARDS[x.card].text; made = CardLink.base() + "#" + CardLink.make(x); out.textContent = "";
      var u = el("textarea", { id: "m-url", rows: 3, readOnly: true, value: made, "aria-label": "できたリンク" }); u.onfocus = function () { u.select(); };
      var c = el("button", { type: "button", className: "sub", text: "リンクをコピー" }); c.onclick = function () { window.cardCopy(made); c.textContent = "コピーしました"; setTimeout(function () { c.textContent = "リンクをコピー"; }, 1800); };
      out.appendChild(el("h2", { text: x.to ? x.to + (x.honor ? " " + x.honor : "") + " へのカードができました" : "カードができました" })); out.appendChild(u);
      out.appendChild(el("div", { className: "row" }, [el("a", { className: "line", href: "https://line.me/R/share?text=" + encodeURIComponent(T.share + "\n" + made), target: "_blank", rel: "noopener", text: "LINEで送る" }), c]));
      out.appendChild(el("p", { className: "note", text: "宛名と文章は、このリンクの中だけに入り、サイトには保存されません。リンクを知っている人は読めます。" })); out.hidden = false; out.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    var pv = el("button", { type: "button", className: "sub", text: "プレビュー" }), mk = el("button", { type: "button", className: "main", text: "LINEで送る" }); pv.onclick = function () { if (!bad()) preview(now()); }; mk.onclick = function () { if (bad()) return; make(); var T = window.CARDS[now().card].text; window.open("https://line.me/R/share?text=" + encodeURIComponent(T.share + "\n" + made), "_blank", "noopener"); };
    var W = window.CARDS[d.card], pics = choice("景色", Object.keys(W.places).map(function (k) { return [k, W.places[k].name, W.places[k].thumb]; }), d.place, function (v) { d.place = v; save(); }); pics.className += " pics";
    drawTypes(); drawLook();
    var see = el("button", { type: "button", className: "see", text: "見本を見る" }), all = C.cardList ? [el("a", { className: "see", href: C.cardList, text: "ほかのカード" })] : []; see.onclick = close;
    root.appendChild(el("header", {}, [el("h1", { text: reply ? "ありがとうを返す" : "ありがとうカードを作る" }), el("p", { className: "note", text: reply ? "宛名と送り主を入れておきました。文章は自由に直せます。" : "無料です。登録もログインもいりません。" }), el("div", { className: "row links" }, [see].concat(all))]));
    root.appendChild(el("div", { id: "m-form" }, [
      Object.keys(window.CARDS).length < 2 ? el("i", { hidden: true }) : step(1, "カードの種類", [choice("種類", Object.keys(window.CARDS).map(function (k) { return [k, window.CARDS[k].name]; }), d.card, function (v) { d.card = v; d = CardLink.fill({ card: v, to: d.to, from: d.from }); drawTypes(); drawLook(); f.front(); f.back(); f.honor(); save(); })]),
      step(2, "送る相手", [types, undo]),
      step(3, "窓の外の景色", [pics], "扉がひらいた先に見える場所です。"),
      step(3, "お名前", [el("div", { className: "row name" }, [line("to", "例：山田 花子", "宛名"), honor()]), line("from", "例：自分の名前や会社名", "送り主")]),
      step(4, "表の挨拶", [area("front", L.front, 2, "表の挨拶")]), step(5, "裏のメッセージ", [area("back", L.back, 7, "裏のメッセージ")], "住所や電話番号は書かないでください。リンクを知っている人は読めます。"), step(6, "見た目と音", [look]),
      err, el("div", { className: "row acts" }, [pv, mk]), out ]));
  };
})();
