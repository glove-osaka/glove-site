/* 店舗用の画面。公開後は Google 側（gas/）のパスワードがないと中身を読めない。 */
let ATK = "", AD = null, AT = "today", ADAY = "";
const adm = async (a, p) => { const r = await api(a, p, ATK); if (!r.ok) toast(r.error); return r; };
async function showAdmin() {
  if (MODE === "live" && !ATK) {
    openDlg("店舗用ログイン", `<form id="alog" class="f"><label>パスワード<input id="apw" type="password" autocomplete="current-password"></label><button class="go">ログイン</button></form><p class="err" id="ferr" role="alert"></p>`);
    $("#alog").onsubmit = async e => { e.preventDefault(); const r = await api("login", { password: $("#apw").value }); if (!r.ok) { $("#ferr").textContent = r.error; return; } ATK = r.token; showAdmin(); }; return;
  }
  const r = await api("admin", {}, ATK); if (!r.ok) { ATK = ""; toast(r.error); if (MODE === "live") showAdmin(); return; }
  AD = r; ADAY = ADAY || r.now.date; drawAdmin();
}
const sel = (id, v, o) => `<select id="${id}">${o.map(([k, n]) => `<option value="${k}" ${k === v ? "selected" : ""}>${n}</option>`).join("")}</select>`;
const times = [...Array((RULE.close - RULE.open) / 30 + 1)].map((_, i) => [String(RULE.open + i * 30), hm(RULE.open + i * 30)]);
const live = b => !["cancelled", "noshow"].includes(b.status);
function bookRow(b) {
  return `<div class="bk"><p class="st ${b.status}">${STATUS[b.status]}</p><p><b>${jday(b.date)} ${hm(b.start)}〜${hm(b.start + b.dur)}</b>　${esc(b.name)}様${b.kana ? `（${esc(b.kana)}）` : ""}　${esc(b.visit)}<br>${esc(b.items)}　${yen(b.total)}　${esc(b.length)}${b.stylist ? "　指名" : ""}${b.usePoint ? "　ポイント利用希望" : ""}<br>電話 ${esc(b.phone)}${b.email ? "　" + esc(b.email) : ""}</p>${b.counsel || b.note ? `<p class="demo">${esc([b.counsel, b.note].filter(Boolean).join("／"))}</p>` : ""}
  <div class="cta">${b.status === "pending" ? `<button type="button" class="go" data-st="confirmed" data-id="${b.id}">予約を確定</button>` : ""}${["pending", "confirmed"].includes(b.status) ? `<button type="button" class="line" data-st="done" data-id="${b.id}">来店済みにする</button><button type="button" class="line" data-st="cancelled" data-id="${b.id}">取り消す</button><button type="button" class="line" data-st="noshow" data-id="${b.id}">来店なし</button>` : ""}<button type="button" class="line" data-karte="${esc(b.phone)}">カルテ</button></div></div>`;
}
function drawAdmin() {
  const db = AD.db, bs = [...db.bookings].sort((a, b) => (a.date + String(a.start).padStart(4, 0)).localeCompare(b.date + String(b.start).padStart(4, 0))), today = AD.now.date, mon = today.slice(0, 7);
  const pend = bs.filter(b => b.status === "pending" && b.date >= today), done = bs.filter(b => b.status === "done" && b.date.startsWith(mon));
  const tabs = [["today", "予約表"], ["pend", `確認待ち ${pend.length}`], ["days", "休み・受付止め"], ["cust", "お客様"], ["rev", `口コミ ${db.reviews.filter(r => r.status === "wait").length}`], ["post", "お知らせ"], ["cp", "クーポン"]];
  let h = (MODE === "demo" ? `<p class="demo">見本モードです。データはこの端末の中だけにあります。<button type="button" class="sm" data-ad="seed">見本の予約を入れる</button><button type="button" class="sm" data-ad="wipe">すべて消す</button></p>` : "") + `<div class="tabs" style="flex-wrap:wrap">${tabs.map(([k, n]) => `<button type="button" data-at="${k}" aria-selected="${k === AT}">${n}</button>`).join("")}</div><br>`;
  if (AT === "today") {
    const L = bs.filter(b => b.date === ADAY), W = RULE.close - RULE.open, x = m => (m - RULE.open) / W * 100, off = C.isClosed(RULE, db.settings, ADAY);
    h += `<div class="adm"><div>今日の予約<b>${bs.filter(b => b.date === today && live(b)).length}件</b></div><div>確認待ち<b>${pend.length}件</b></div><div>今月のご来店<b>${done.length}件</b></div><div>今月の売上<b>${yen(done.reduce((a, b) => a + (b.paid || b.total), 0))}</b></div></div>
    <div class="calnav"><button type="button" class="line" data-ad="prev">前の日</button><label><input type="date" id="aday" value="${ADAY}" aria-label="表示する日"></label><button type="button" class="line" data-ad="next">次の日</button></div>
    <h3>${jday(ADAY)}${off ? "　休み" : ""}</h3><div class="tl">${[...Array(W / 60)].map((_, i) => `<i style="left:${i * 60 / W * 100}%">${10 + i}</i>`).join("")}${L.filter(live).map(b => `<button type="button" class="${b.status}" data-jump="${b.id}" style="left:${x(b.start)}%;width:${b.dur / W * 100}%">${hm(b.start)} ${esc(b.name)}<br>${esc(b.items)}</button>`).join("")}${[...db.blocks, ...AD.extraBusy].filter(b => b.date === ADAY).map(b => `<button type="button" class="blk" style="left:${x(b.start)}%;width:${b.dur / W * 100}%">${esc(b.label || "受付止め")}</button>`).join("")}</div>${L.map(bookRow).join("") || "<p>この日の予約はありません。</p>"}`;
  } else if (AT === "pend") h += pend.map(bookRow).join("") || "<p>確認待ちの予約はありません。</p>";
  else if (AT === "days") h += `<h3>お店の休み</h3><p>定休日は火曜日です。臨時の休みと、火曜の臨時営業をここで決めます。</p><div class="f"><label>日付<input type="date" id="dd" value="${ADAY}"></label><div class="cta"><button type="button" class="go" data-ad="close">休みにする</button><button type="button" class="line" data-ad="open">営業日にする</button></div></div>
    <p>${[...(db.settings.closedDates || []).map(d => jday(d) + " 休み"), ...(db.settings.openDates || []).map(d => jday(d) + " 臨時営業")].join("<br>")}</p>
    <h3>時間を指定して受付を止める</h3><p>ホットペッパーや電話で入った予約の時間をここに入れると、このサイトでは予約できなくなります。</p><div class="f"><label>日付<input type="date" id="bd" value="${ADAY}"></label><label>理由（お客様には見えません）<input id="bl" placeholder="例：ホットペッパー予約"></label><label>開始${sel("bs", "600", times.slice(0, -1))}</label><label>終了${sel("be", "720", times.slice(1))}</label><button type="button" class="go" data-ad="block">受付を止める</button></div>
    ${db.blocks.filter(b => b.date >= today).map(b => `<div class="bk">${jday(b.date)} ${hm(b.start)}〜${hm(b.start + b.dur)}　${esc(b.label)}<button type="button" class="sm" data-ub="${b.id}">受付を再開</button></div>`).join("")}`;
  else if (AT === "cust") {
    const m = {}; bs.forEach(b => (m[b.phone] ??= []).push(b)); const L = Object.entries(m).sort((a, b) => b[1].at(-1).date.localeCompare(a[1].at(-1).date));
    h += L.length ? `<table class="adt"><thead><tr><th>お名前</th><th>電話</th><th>来店</th><th>合計</th><th>最後の予約</th><th></th></tr></thead><tbody>${L.map(([p, a]) => { const d = a.filter(b => b.status === "done"); return `<tr><td><b>${esc(a.at(-1).name)}様</b></td><td>${esc(p)}</td><td>${d.length}回</td><td>${yen(d.reduce((x, b) => x + (b.paid || b.total), 0))}</td><td>${jday(a.at(-1).date)}</td><td><button type="button" class="sm" data-karte="${esc(p)}">カルテ</button></td></tr>`; }).join("")}</tbody></table>` : "<p>予約が入ると、お客様ごとにまとまります。</p>";
  } else if (AT === "rev") h += [...db.reviews].reverse().map(r => `<div class="bk"><p><b>${esc(r.name)}</b>　${esc(r.age)}　${jday(r.date)}　${r.scores.join("・")}　${{ wait: "確認待ち", ok: "掲載中", hide: "非掲載" }[r.status]}</p><p>${esc(r.text)}</p><textarea id="rp${r.id}" rows="2" aria-label="返信" placeholder="お店からの返信">${esc(r.reply)}</textarea><div class="cta"><button type="button" class="go" data-rv="ok" data-id="${r.id}">掲載する・返信を保存</button><button type="button" class="line" data-rv="hide" data-id="${r.id}">掲載しない</button></div></div>`).join("") || "<p>口コミはまだありません。来店済みにした予約のお客様が投稿できます。</p>";
  else if (AT === "post") h += `<h3>画面上部のお知らせ</h3><div class="f"><label class="w">短い文（空にすると消えます）<input id="nt" maxlength="200" value="${esc(db.settings.notice)}" placeholder="例：12月31日から1月3日までお休みします"></label><button type="button" class="line" data-ad="notice">保存する</button></div>
    <h3>記事を書く</h3><div class="f"><label>種類${sel("pc", "", ["サロンのNEWS", "おすすめスタイル", "おすすめメニュー"].map(x => [x, x]))}</label><label>題名<input id="pt" maxlength="80"></label><label class="w">本文<textarea id="px" rows="4" maxlength="2000"></textarea></label><button type="button" class="go" data-ad="post">掲載する</button></div>${db.posts.map(p => `<div class="bk">${p.date}　<b>${esc(p.title)}</b><button type="button" class="sm" data-up="${p.id}">削除</button></div>`).join("")}`;
  else h += `<p>チェックを外すと、サイトのクーポン一覧に出なくなります。</p><div class="opts" style="max-height:none">${COUPONS.map(c => `<label><input type="checkbox" data-hide="${c.id}" ${(db.settings.hidden || []).includes(c.id) ? "" : "checked"}><span>${c.name}</span><b>${yen(c.price)}</b></label>`).join("")}</div>`;
  const y = dlg.scrollTop; openDlg("店舗用", h, true); dlg.scrollTop = y;
}
const redo = async r => { if (r?.ok) { await showAdmin(); refresh().then(() => { drawList(); drawReviews(); drawPosts(); drawToday(); }); } };
document.addEventListener("click", async e => {
  const t = e.target.closest("button"); if (!t) return; const d = t.dataset;
  if (d.at) { AT = d.at; drawAdmin(); }
  else if (d.st) redo(await adm("status", { id: d.id, status: d.st }));
  else if (d.jump) { /* 下の一覧に詳細あり */ $(`[data-id="${d.jump}"]`)?.scrollIntoView({ block: "center" }); }
  else if (d.ub) redo(await adm("unblock", { id: d.ub })); else if (d.up) redo(await adm("unpost", { id: d.up }));
  else if (d.rv) redo(await adm("reviewSet", { id: d.id, status: d.rv, reply: $("#rp" + d.id).value }));
  else if (d.karte) { const k = AD.db.customers.find(c => c.id === d.karte), L = AD.db.bookings.filter(b => b.phone === d.karte).reverse(); openDlg(`${L[0]?.name || ""}様のカルテ`, `<p>電話 ${esc(d.karte)}</p><textarea id="km" rows="8" aria-label="カルテ" placeholder="薬剤、色、仕上がり、次回の提案など">${esc(k?.memo)}</textarea><div class="cta" style="margin:12px 0"><button type="button" class="go" data-ks="${esc(d.karte)}">保存する</button><button type="button" class="line" data-act="admin">戻る</button></div><h3>履歴</h3>${L.map(b => `<div class="bk">${jday(b.date)}　${esc(b.items)}　${STATUS[b.status]}${b.counsel || b.note ? "<br>" + esc([b.counsel, b.note].filter(Boolean).join("／")) : ""}</div>`).join("")}`); }
  else if (d.ks) { const r = await adm("karte", { phone: d.ks, memo: $("#km").value }); if (r.ok) toast("カルテを保存しました"); redo(r); }
  else if (d.ad === "prev" || d.ad === "next") { ADAY = C.addDays(ADAY, d.ad === "next" ? 1 : -1); drawAdmin(); }
  else if (d.ad === "close" || d.ad === "open") redo(await adm("day", { date: $("#dd").value, closed: d.ad === "close" }));
  else if (d.ad === "block") redo(await adm("block", { date: $("#bd").value, start: +$("#bs").value, dur: $("#be").value - $("#bs").value, label: $("#bl").value }));
  else if (d.ad === "notice") { const r = await adm("notice", { text: $("#nt").value }); if (r.ok) toast("お知らせを保存しました"); redo(r); }
  else if (d.ad === "post") redo(await adm("post", { cat: $("#pc").value, title: $("#pt").value, text: $("#px").value }));
  else if (d.ad === "wipe") { save(DBK, C.empty()); me.codes = []; saveMe(); await showAdmin(); refresh(); }
  else if (d.ad === "seed") {
    const n = nowJST(), day = i => { let x = C.addDays(n.date, 1), k = 0; while (true) { if (!C.isClosed(RULE, PUB, x) && k++ === i) return x; x = C.addDays(x, 1); } };
    for (const [i, s, c, nm, tel] of [[0, 600, "05847648", "見本 花子", "09000000001"], [0, 780, "05851392", "見本 太郎", "09000000002"], [1, 660, "07952711", "見本 さくら", "09000000003"]]) { const k = cp(c); await api("book", { name: nm, phone: tel, date: day(i), start: s, dur: k.min, items: k.name, couponId: k.id, total: k.price, length: "肩まで", visit: "2回目以降", counsel: i ? "カラーでかぶれたことがある" : "", retouch: true }); }
    ADAY = day(0); toast("見本の予約を3件入れました"); await showAdmin(); refresh();
  }
});
dlg.addEventListener("change", async e => { if (e.target.id === "aday" && e.target.value) { ADAY = e.target.value; drawAdmin(); } if (e.target.dataset.hide) { const r = await adm("coupon", { id: e.target.dataset.hide, hide: !e.target.checked }); if (r.ok) { AD = await api("admin", {}, ATK); refresh().then(drawList); } } });
