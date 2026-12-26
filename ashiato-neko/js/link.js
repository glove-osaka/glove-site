/* 個別カードの中身を、リンクの # より後ろに入れる。# の後ろはサーバーへ送られず、一覧にも残らない */
(function () {
  "use strict";
  var C = window.CARD_CONFIG, L = C.limits;
  function enc(s) { var b = new TextEncoder().encode(s), t = ""; b.forEach(function (c) { t += String.fromCharCode(c); }); return btoa(t).replace(/=+$/, "").replace(/\+/g, "-p").replace(/\//g, "-s"); }
  function dec(s) { var t = atob(s.replace(/-p/g, "+").replace(/-s/g, "/")); return new TextDecoder().decode(Uint8Array.from(t, function (c) { return c.charCodeAt(0); })); }
  function cut(s, n) { return Array.from(String(s == null ? "" : s)).slice(0, n).join(""); }
  function preset(card, id) { var m = window.CARD_MESSAGES[window.CARDS[card].messages]; return m.filter(function (x) { return x.id === id; })[0] || m[0]; }
  function fill(d) {
    d = d || {}; var card = window.CARDS[d.card] ? d.card : C.defaultCard, p = preset(card, d.type);
    var W = window.CARDS[card]; return { card: card, type: p.id, place: Object.prototype.hasOwnProperty.call(W.places, d.place) ? d.place : W.place, to: cut(d.to, L.name), honor: cut(d.honor == null ? p.honor : d.honor, 4), from: cut(d.from == null ? window.CARDS[card].defaultFrom : d.from, L.name),
      front: cut(d.front == null ? p.front : d.front, L.front), back: cut(d.back == null ? p.back : d.back, L.back),
      size: /^[sml]$/.test(d.size) ? d.size : p.size || "m", align: d.align === "left" ? "left" : "center", sound: d.sound !== 0 };
  }
  window.CardLink = {
    fill: fill, preset: preset,
    make: function (x) {
      var p = preset(x.card, x.type), o = { card: x.card, type: x.type };
      if (x.place !== window.CARDS[x.card].place) o.place = x.place; ["to", "from"].forEach(function (k) { if (x[k]) o[k] = x[k]; });
      ["front", "back", "honor"].forEach(function (k) { if (x[k] !== p[k]) o[k] = x[k]; });
      if (x.size !== (p.size || "m")) o.size = x.size; if (x.align === "left") o.align = "left"; if (!x.sound) o.sound = 0;
      return "c-" + enc(JSON.stringify(o));
    },
    read: function (h) { h = (h || "").replace(/^#/, ""); if (h.slice(0, 2) !== "c-") return null; try { return fill(JSON.parse(dec(h.slice(2)))); } catch (e) { return null; } },
    base: function () { return C.publicUrl || location.href.split("#")[0]; }
  };
})();
