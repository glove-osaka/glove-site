/* 予約の中心部分。サイト（見本モード）と Google 側（gas/core.gs）で同じものを使う。
   db = { bookings:[], blocks:[], reviews:[], posts:[], customers:[], settings:{} } */
var PadomaCore = (function () {
  function fail(msg) { return { ok: false, error: msg }; }
  function s(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, n || 200); }
  function digits(v) { return s(v, 40).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }).replace(/\D/g, ""); }
  function isDate(d) { return /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + "T00:00:00Z")) && new Date(d + "T00:00:00Z").toISOString().slice(0, 10) === d; }
  function weekday(d) { return new Date(d + "T00:00:00Z").getUTCDay(); }
  function addDays(d, n) { return new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10); }
  function empty() { return { bookings: [], blocks: [], reviews: [], posts: [], customers: [], settings: {} }; }
  function live(b) { return b.status !== "cancelled" && b.status !== "noshow"; }

  function isClosed(rule, set, d) {
    if ((set.openDates || []).indexOf(d) >= 0) return false;
    if ((set.closedDates || []).indexOf(d) >= 0) return true;
    return rule.closedWeekdays.indexOf(weekday(d)) >= 0;
  }
  /* now = {date:'YYYY-MM-DD', min:分} 日本時間 */
  function canStart(rule, set, busy, d, start, dur, now) {
    if (!isDate(d) || d < now.date || d > addDays(now.date, rule.maxDays)) return false;
    if (isClosed(rule, set, d)) return false;
    if (start % rule.step || start < rule.open || start + dur > rule.close) return false;
    if (d === now.date && start < now.min + rule.leadMinutes) return false;
    // 重なりの最大数が席数（担当者数）に届くなら不可
    for (var t = start; t < start + dur; t += 10) {
      var n = 0;
      for (var i = 0; i < busy.length; i++) {
        var b = busy[i];
        if (b.date === d && b.start <= t && t < b.start + b.dur) n += b.all ? 99 : 1;
      }
      if (n >= rule.capacity) return false;
    }
    return true;
  }
  function busyList(db, exceptId) {
    var out = [];
    db.bookings.forEach(function (b) { if (live(b) && b.id !== exceptId) out.push({ date: b.date, start: b.start, dur: b.dur }); });
    db.blocks.forEach(function (b) { out.push({ date: b.date, start: b.start, dur: b.dur, all: true }); });
    return out;
  }
  function pub(b) { // お客様本人に返す項目
    return { id: b.id, code: b.code, date: b.date, start: b.start, dur: b.dur, items: b.items, couponId: b.couponId, menuIds: b.menuIds, length: b.length, total: b.total, from: b.from, name: b.name, status: b.status, retouch: b.retouch, reviewed: b.reviewed, paid: b.paid };
  }

  function handle(db, action, p, ctx) {
    // ctx = { rule, now, admin:bool, rand:()=>0..1, extraBusy:[] }
    p = p || {}; var rule = ctx.rule, now = ctx.now, set = db.settings;
    var busy = function (ex) { return busyList(db, ex).concat(ctx.extraBusy || []); };
    var id = function (pre) { return pre + now.date.replace(/-/g, "") + Math.floor(ctx.rand() * 1e9).toString(36); };
    var find = function (list, i) { return list.filter(function (x) { return x.id === i; })[0]; };
    var mine = function () {
      var b = find(db.bookings, s(p.id, 40));
      if (!b && p.phone) b = db.bookings.filter(function (x) { return x.code === digits(p.code) && x.phone === digits(p.phone); })[0];
      return b && b.code === digits(p.code) ? b : null;
    };
    var changeable = function (b) { return live(b) && b.status !== "done" && now.date <= addDays(b.date, -rule.cancelDays); };

    switch (action) {
      case "public":
        return { ok: true, now: now, busy: busy().filter(function (b) { return b.date >= now.date; }).map(function (b) { return { date: b.date, start: b.start, dur: b.dur, all: !!b.all }; }),
          closedDates: set.closedDates || [], openDates: set.openDates || [], hidden: set.hidden || [], notice: set.notice || "",
          reviews: db.reviews.filter(function (r) { return r.status === "ok"; }).map(function (r) { return { id: r.id, name: r.name, who: r.who, sex: r.sex, age: r.age, menu: r.menu, scores: r.scores, text: r.text, date: r.date, reply: r.reply }; }),
          posts: db.posts };

      case "book": {
        var phone = digits(p.phone), name = s(p.name, 40), mail = s(p.email, 100), dur = Math.round(+p.dur), start = +p.start;
        if (!name) return fail("お名前を入れてください。");
        if (!/^0\d{9,10}$/.test(phone)) return fail("電話番号は0から始まる10桁か11桁で入れてください。");
        if (mail && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(mail)) return fail("メールアドレスの形を確かめてください。");
        if (!s(p.items, 400)) return fail("メニューを選んでください。");
        if (!(dur >= 10 && dur <= 600)) return fail("施術時間を計算できませんでした。メニューを選び直してください。");
        if (!canStart(rule, set, busy(), s(p.date, 10), start, dur, now)) return fail("この時間は埋まりました。別の時間を選んでください。");
        if (db.bookings.filter(function (b) { return b.phone === phone && live(b) && b.status !== "done" && b.date >= now.date; }).length >= 3) return fail("同じ電話番号の予約が3件入っています。お電話でご相談ください。");
        var b = { id: id("R"), code: ("" + (100000 + Math.floor(ctx.rand() * 900000))), created: now.date, date: p.date, start: start, dur: dur,
          items: s(p.items, 400), couponId: s(p.couponId, 30), menuIds: (p.menuIds || []).slice(0, 10).map(function (x) { return s(x, 30); }), length: s(p.length, 10),
          total: Math.max(0, Math.round(+p.total || 0)), from: !!p.from, retouch: !!p.retouch, stylist: s(p.stylist, 30), name: name, kana: s(p.kana, 40), phone: phone, email: mail,
          visit: s(p.visit, 10), counsel: s(p.counsel, 600), note: s(p.note, 600), usePoint: !!p.usePoint, status: rule.instant ? "confirmed" : "pending" };
        db.bookings.push(b);
        return { ok: true, booking: pub(b), notify: { type: "book", id: b.id } };
      }
      case "mine": { var m = mine(); return m ? { ok: true, booking: pub(m), changeable: changeable(m) } : fail("予約が見つかりません。電話番号と予約番号を確かめてください。"); }
      case "cancel": {
        var c = mine(); if (!c) return fail("予約が見つかりません。");
        if (!changeable(c)) return fail("前日を過ぎているため、お電話でご連絡ください。");
        c.status = "cancelled"; return { ok: true, booking: pub(c), notify: { type: "cancel", id: c.id } };
      }
      case "move": {
        var v = mine(); if (!v) return fail("予約が見つかりません。");
        if (!changeable(v)) return fail("前日を過ぎているため、お電話でご連絡ください。");
        if (!canStart(rule, set, busy(v.id), s(p.date, 10), +p.start, v.dur, now)) return fail("この時間は埋まりました。別の時間を選んでください。");
        v.date = p.date; v.start = +p.start; v.status = rule.instant ? "confirmed" : "pending";
        return { ok: true, booking: pub(v), notify: { type: "move", id: v.id } };
      }
      case "review": {
        var sc = (p.scores || []).slice(0, 4).map(Number);
        if (sc.length !== 4 || sc.some(function (x) { return !(x >= 1 && x <= 5 && x === Math.floor(x)); })) return fail("4つの項目に点数をつけてください。");
        if (s(p.text, 1000).length < 5) return fail("感想を5文字以上で入れてください。");
        var bk = mine(); if (!bk || bk.status !== "done") return fail("口コミは、ご来店後に予約番号を入れて投稿できます。");
        if (bk.reviewed) return fail("この予約の口コミは投稿済みです。");
        bk.reviewed = true;
        db.reviews.push({ id: id("V"), bookingId: bk.id, date: now.date, name: s(p.name, 20) || "匿名", sex: s(p.sex, 6), age: s(p.age, 8), menu: bk.items, scores: sc, text: s(p.text, 1000), status: "wait", reply: "" });
        return { ok: true, notify: { type: "review" } };
      }
    }

    // ここから店舗用
    if (!ctx.admin) return fail("ログインしてください。");
    switch (action) {
      case "admin": return { ok: true, now: now, db: db, extraBusy: ctx.extraBusy || [] };
      case "status": {
        var x = find(db.bookings, p.id); if (!x) return fail("予約が見つかりません。");
        if (["pending", "confirmed", "done", "cancelled", "noshow"].indexOf(p.status) < 0) return fail("状態が正しくありません。");
        if (!live(x) && p.status !== "cancelled" && p.status !== "noshow") {
          var hit = busy(x.id).some(function (q) { return q.date === x.date && q.start < x.start + x.dur && x.start < q.start + q.dur; });
          if (hit) return fail("その時間には別の予約が入っています。");
        }
        x.status = p.status; if (p.paid != null) x.paid = Math.max(0, Math.round(+p.paid || 0));
        return { ok: true, notify: p.status === "confirmed" || p.status === "cancelled" ? { type: "status", id: x.id } : null };
      }
      case "block": {
        if (!isDate(p.date) || !(+p.dur >= 10) || !(+p.start >= 0)) return fail("日付と時間を入れてください。");
        db.blocks.push({ id: id("B"), date: p.date, start: +p.start, dur: +p.dur, label: s(p.label, 60) }); return { ok: true };
      }
      case "unblock": db.blocks = db.blocks.filter(function (q) { return q.id !== p.id; }); return { ok: true };
      case "day": {
        if (!isDate(p.date)) return fail("日付を入れてください。");
        set.closedDates = (set.closedDates || []).filter(function (q) { return q !== p.date; });
        set.openDates = (set.openDates || []).filter(function (q) { return q !== p.date; });
        var reg = rule.closedWeekdays.indexOf(weekday(p.date)) >= 0;
        if (p.closed && !reg) set.closedDates.push(p.date);
        if (!p.closed && reg) set.openDates.push(p.date);
        return { ok: true };
      }
      case "notice": set.notice = s(p.text, 200); return { ok: true };
      case "coupon": set.hidden = (set.hidden || []).filter(function (q) { return q !== p.id; }); if (p.hide) set.hidden.push(s(p.id, 30)); return { ok: true };
      case "reviewSet": {
        var r = find(db.reviews, p.id); if (!r) return fail("口コミが見つかりません。");
        if (["ok", "wait", "hide"].indexOf(p.status) >= 0) r.status = p.status; if (p.reply != null) r.reply = s(p.reply, 1000); return { ok: true };
      }
      case "post": if (!s(p.title, 80)) return fail("題名を入れてください。"); db.posts.unshift({ id: id("P"), date: now.date, cat: s(p.cat, 20), title: s(p.title, 80), text: s(p.text, 2000) }); return { ok: true };
      case "unpost": db.posts = db.posts.filter(function (q) { return q.id !== p.id; }); return { ok: true };
      case "karte": {
        var ph = digits(p.phone), k = db.customers.filter(function (q) { return q.id === ph; })[0];
        if (!k) { k = { id: ph }; db.customers.push(k); } k.memo = s(p.memo, 2000); k.date = now.date; return { ok: true };
      }
    }
    return fail("この操作はありません。");
  }
  return { handle: handle, canStart: canStart, isClosed: isClosed, weekday: weekday, addDays: addDays, empty: empty, digits: digits };
})();
if (typeof module !== "undefined") module.exports = PadomaCore;
