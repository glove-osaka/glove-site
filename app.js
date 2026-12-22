/* 画面の動き。内容は data.js、予約の計算は core.js。 */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const yen = n => n.toLocaleString("ja-JP") + "円";
const hm = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
const durText = m => (m >= 60 ? Math.floor(m / 60) + "時間" : "") + (m % 60 ? m % 60 + "分" : "");
const DOW = "日月火水木金土", C = PadomaCore, RULE = CONFIG.RULE;
const jday = d => { const [y, m, n] = d.split("-").map(Number); return `${m}月${n}日（${DOW[C.weekday(d)]}）`; };
const nowJST = () => { const t = new Date(Date.now() + 9 * 36e5); return { date: t.toISOString().slice(0, 10), min: t.getUTCHours() * 60 + t.getUTCMinutes() }; };

/* 動き方： live=予約システムにつながっている / demo=見本（この端末だけ） / hp=未接続で公開中（予約はホットペッパーへ） */
const PREVIEW = !location.hostname || /claude|localhost|127\.0\.0\.1/.test(location.hostname) || CONFIG.DEMO;
const MODE = CONFIG.API_URL ? "live" : PREVIEW ? "demo" : "hp";
const STATUS = { pending: "お店の確認待ち", confirmed: "予約確定", done: "ご来店済み", cancelled: "取消済み", noshow: "ご来店なし" };

const mem = {};
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return mem[k] ?? d; } };
const save = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 保存できない環境 */ } };
const ME = "padoma.me.v1", DBK = "padoma.demo.v1";
let me = Object.assign({ codes: [], favs: [], info: {}, big: false }, load(ME, {}));
const saveMe = () => save(ME, me);

async function api(action, p = {}, token) {
  if (MODE === "live") {
    try { const r = await fetch(CONFIG.API_URL, { method: "POST", body: JSON.stringify({ action, p, token }) }); return await r.json(); }
    catch { return { ok: false, error: "通信できませんでした。電波を確かめて、もう一度お試しください。" }; }
  }
  const db = Object.assign(C.empty(), load(DBK, {}));
  const r = C.handle(db, action, p, { rule: RULE, now: nowJST(), admin: true, rand: Math.random });
  if (r.ok) save(DBK, db);
  return JSON.parse(JSON.stringify(r));
}
let PUB = { busy: [], closedDates: [], openDates: [], hidden: [], reviews: [], posts: [], notice: "" };
async function refresh() { const r = await api("public"); if (r.ok) PUB = r; return r; }

let tt; const toast = m => { const t = $("#toast"); (dlg.open ? dlg : document.body).append(t); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3200); };
const dlg = $("#dlg");
function openDlg(title, html, wide) { $("#dt").textContent = title; $("#db").innerHTML = html; dlg.classList.toggle("wide", !!wide); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
$("#dx").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg && !$(".sum", dlg)) dlg.close(); });
const press = (box, b) => $$("button", box).forEach(x => x.setAttribute("aria-pressed", x === b));
const visible = () => COUPONS.filter(c => !(PUB.hidden || []).includes(c.id));
const byId = id => COUPONS.find(c => c.id === id) || MENUS.find(m => m.id === id);
const cp = s => COUPONS.find(c => c.id === "CP000000" + s);
const hpLink = b => CONFIG.HP_RESERVE + (b.coupon ? "&couponId=" + b.coupon.id + "&add=2&addMenu=0&rootCd=10" : b.menus[0] ? "&menuId=" + b.menus[0].id : "&stylistId=T000347387");

/* ---- お気に入り ---- */
const isFav = id => me.favs.includes(id);
const favBtn = (id, name) => `<button type="button" class="sm" data-fav="${id}" aria-pressed="${isFav(id)}" aria-label="${esc(name)}をお気に入りに${isFav(id) ? "入れています" : "入れる"}">${isFav(id) ? "保存済み" : "保存"}</button>`;
function toggleFav(id) {
  me.favs = isFav(id) ? me.favs.filter(x => x !== id) : [...me.favs, id]; saveMe(); favCount();
  $$(`[data-fav="${id}"]`).forEach(b => { b.setAttribute("aria-pressed", isFav(id)); b.textContent = isFav(id) ? "保存済み" : "保存"; });
  toast(isFav(id) ? "お気に入りに保存しました" : "お気に入りから外しました");
}
const favCount = () => $("#favcnt").textContent = me.favs.length || "";
function showFav() {
  const st = STYLES.filter(s => isFav(s.id)), it = [...COUPONS, ...MENUS].filter(c => isFav(c.id));
  openDlg("お気に入り", st.length + it.length ? (st.length ? `<h3>スタイル</h3><div class="grid">${st.map(styleCard).join("")}</div>` : "") + (it.length ? `<h3>クーポン・メニュー</h3><div class="list">${it.map(itemRow).join("")}</div>` : "")
    : `<p>まだ何も保存されていません。スタイルやクーポンの「保存」を押すと、ここに並びます。</p><button type="button" class="line" data-close="#style">スタイルを見る</button>`);
}

/* ---- 染め方の見くらべ ---- */
$("#dyechips").innerHTML = DYES.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}"><i style="background:${d.chip}"></i>${d.name}</button>`).join("");
let dyeCoupon;
function dye(i) {
  const d = DYES[i]; press($("#dyechips"), $$("#dyechips button")[i]);
  $("#dyeimg").src = `img/dye-${d.k}.jpg`; $("#dyeimg").alt = d.name + "の仕上がりイメージ";
  const c = d.coupon && cp(d.coupon); dyeCoupon = c;
  $("#dyetext").innerHTML = d.text + (c ? `<br><b>カットつき ${yen(c.price)}</b>` : ""); $("#dyebook").hidden = !c;
}
$("#dyechips").onclick = e => { const b = e.target.closest("button"); if (b) dye(+b.dataset.i); };
$("#dyebook").onclick = () => startBook({ coupon: dyeCoupon });
dye(0); DYES.forEach(d => { new Image().src = `img/dye-${d.k}.jpg`; });

/* ---- 3つの質問 ---- */
function answer() {
  const v = n => $(`input[name=${n}]:checked`)?.value, a = v("q1"), b = v("q2"), c = v("q3");
  if (!a || !b || !c) return;
  const re = c === "re"; let id, why;
  if (b === "nature") { id = re ? "10073781" : "07952711"; why = "香草カラーの「色葉カラー」が合います。白髪の部分だけが染まり、ハリ・コシを出したい方にも向いています。ヘナを試したい方は、カウンセリング欄に書いてください。"; }
  else if (a === "no" && b === "light") { id = "10900689"; why = "全体を明るくして白髪を目立ちにくくする「白髪ぼかし」が合います。前回暗めに染めた方は、明るくなりにくいためご相談ください。"; }
  else if (a === "no") { id = re ? "05837278" : "05837280"; why = "白髪染めにも使える「オーガニックカラー」が合います。"; }
  else if (b === "dark") { id = re ? "11537101" : "11392703"; why = "ジアミンを使わずに暗く染められる「プライムカラー」が合います。"; }
  else { id = re ? "06966133" : "06906743"; why = "白髪が明るい茶色に染まる「ノンジアミンカラー」が合います。"; }
  const k = cp(id);
  $("#answer").innerHTML = `<h3>${k.name}</h3><p class="pr">${yen(k.price)}　<small>約${durText(k.min)}</small></p><p>${why}</p>${a === "yes" ? "<p>かぶれたことがある方は、先にパッチテストをおすすめします。症状が強かった場合は、ご来店前に皮膚科でご相談ください。</p>" : ""}<button type="button" class="go" data-book="${k.id}">このカラーで空席を見る</button>`;
}
$("#quiz").onchange = answer;
$("#kinds").innerHTML = [["ノンジアミンカラー", "明るい茶色", "全体の色も変わる", "明るめが好きな方", "06906743"], ["プライムカラー", "暗い茶色から黒", "全体の色も変わる", "黒髪に近づけたい方", "11392703"], ["色葉カラー", "もみじ色など", "白髪だけが染まる", "香草で染めたい方", "07952711"], ["ヘナカラー", "天然ヘナ100%の色", "白髪だけが染まる", "2度塗りでしっかり染めたい方", "06582668"]]
  .map(r => `<div><h4>${r[0]}</h4><dl><dt>白髪の色</dt><dd>${r[1]}</dd><dt>黒い髪は</dt><dd>${r[2]}</dd><dt>向いている方</dt><dd>${r[3]}</dd><dt>カットつき</dt><dd><b>${yen(cp(r[4]).price)}</b></dd></dl></div>`).join("");

/* ---- クーポン・メニュー ---- */
let tab = "coupon", cat = "", limit = 8;
const rank = { "CP00000005847648": "人気1位", "CP00000005851411": "人気2位", "CP00000007227101": "人気3位" };
function itemRow(c) {
  const cou = c.id.startsWith("CP");
  return `<div class="item"><div><h4>${rank[c.id] ? `<span class="tag">${rank[c.id]}</span>` : ""}${c.tags?.includes("n") ? '<span class="tag">ノンジアミン</span>' : ""}${esc(c.name)}</h4><p>${esc(c.note)}</p></div>
  <div class="yen">${yen(c.price)}${c.from ? "〜" : ""}<small>${c.est ? "目安 " : ""}${durText(c.min)}</small></div>
  <div class="act">${favBtn(c.id, c.name)}${cou ? `<button type="button" class="sm" data-print="${c.id}">印刷</button>` : ""}<button type="button" class="go" data-book="${c.id}">予約する</button></div></div>`;
}
function drawList() {
  const q = $("#q").value.trim().normalize("NFKC").toLowerCase(), so = $("#sort").value;
  let L = tab === "coupon" ? visible().filter(c => !cat || c.tags.includes(cat)) : MENUS.filter(m => !cat || m.kind === cat);
  if (q) L = L.filter(c => (c.name + c.note).normalize("NFKC").toLowerCase().includes(q));
  const f = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, fast: (a, b) => a.min - b.min }[so]; if (f) L = [...L].sort(f);
  $("#hits").textContent = `${L.length}件`;
  $("#list").innerHTML = L.slice(0, limit).map(itemRow).join("") || `<p style="padding:24px 0">当てはまるものがありません。種類を「すべて」に戻すか、別の言葉でお試しください。</p>`;
  $("#more").hidden = L.length <= limit; $("#more").textContent = `残り${L.length - limit}件を見る`;
}
function drawCats() { const L = tab === "coupon" ? CATS : [["", "すべて"], ...[...new Set(MENUS.map(m => m.kind))].map(k => [k, k])]; $("#cats").innerHTML = L.map(([k, n]) => `<button type="button" data-c="${k}" aria-pressed="${k === cat}">${n}</button>`).join(""); }
function setCat(t, c) { tab = t; cat = c; limit = 8; $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t)); $("#who").hidden = t !== "coupon"; drawCats(); drawList(); }
$(".tabs").onclick = e => e.target.dataset.tab && setCat(e.target.dataset.tab, "");
$("#cats").onclick = e => { if (e.target.dataset.c != null) { cat = e.target.dataset.c; limit = 8; drawCats(); drawList(); } };
$("#who").onclick = e => { const b = e.target.closest("button"); if (!b) return; press($("#who"), b); if (b.dataset.w) toast("いまのクーポンは、初めての方も2回目以降の方も使えます"); };
$("#q").oninput = $("#sort").onchange = () => { limit = 8; drawList(); };
$("#more").onclick = () => { limit += 20; drawList(); };
$("#mens").onclick = () => { setCat("coupon", "m"); $("#menu").scrollIntoView(); };

/* ---- スタイル ---- */
let sex = "", len = "";
const styleCard = s => `<figure><button type="button" class="open" data-style="${s.id}"><img src="img/${s.img}.jpg" alt="" loading="lazy"><span>${esc(s.name)}</span></button>${favBtn(s.id, s.name)}</figure>`;
function drawStyles() {
  $("#sexs").innerHTML = [["", "すべて"], ["w", "レディース"], ["m", "メンズ"]].map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === sex}">${n}</button>`).join("");
  $("#lens").innerHTML = ["", "ショート", "ボブ", "ミディアム", "ロング"].map(k => `<button type="button" data-v="${k}" aria-pressed="${k === len}">${k || "長さすべて"}</button>`).join("");
  $("#styles").innerHTML = STYLES.filter(s => (!sex || s.sex === sex) && (!len || s.len === len)).map(styleCard).join("") || `<p style="padding:0 24px 40px;grid-column:1/-1">この組み合わせのスタイルはまだありません。</p>`;
}
$("#sexs").onclick = e => { if (e.target.dataset.v != null) { sex = e.target.dataset.v; drawStyles(); } };
$("#lens").onclick = e => { if (e.target.dataset.v != null) { len = e.target.dataset.v; drawStyles(); } };
function showStyle(id) {
  const s = STYLES.find(x => x.id === id), c = cp(s.coupon), i = STYLES.indexOf(s), n = STYLES[(i + 1) % STYLES.length];
  openDlg(s.name, `<div class="sd"><img src="img/${s.img}.jpg" alt="${esc(s.name)}"><div><p>${s.text}</p><p>長さ：${s.len}<br>担当：野村 裕樹</p><h3>おすすめクーポン</h3><p>${c.name}<br><b>${yen(c.price)}</b>　約${durText(c.min)}</p><div class="cta"><button type="button" class="go" data-book="${c.id}" data-from="${s.id}">この髪型で予約</button>${favBtn(s.id, s.name)}</div><p style="margin-top:2rem"><button type="button" class="line" data-style="${n.id}">次のスタイル</button></p></div></div>`);
}

/* ---- 口コミ・傾向・お知らせ ---- */
const bar = (n, v, max, t) => `<div class="bar"><span>${n}</span><i><b style="width:${v / max * 100}%"></b></i><span>${t}</span></div>`;
$("#bars").innerHTML = [["技術・仕上がり", 5], ["接客サービス", 4.8], ["メニュー・料金", 4.6], ["雰囲気", 4.2]].map(r => bar(r[0], r[1], 5, r[1].toFixed(1))).join("");
$("#dist").innerHTML = [17, 1, 0, 0, 1].map((v, i) => bar(`星${5 - i}つ`, v, 17, v + "件")).join("");
$("#trend").innerHTML = `<div><h4>性別</h4>${bar("女性", 67, 100, "67%")}${bar("男性", 33, 100, "33%")}</div><div><h4>年代</h4>${[["20代", 7], ["30代", 6], ["40代", 21], ["50代〜", 66]].map(r => bar(r[0], r[1], 100, r[1] + "%")).join("")}</div><div><h4>平均予約金額</h4><p>初めての方<br><b>9,000〜9,999円</b></p><p>2回目以降の方<br><b>8,000〜8,999円</b></p></div>`;
let rvMin = 0, ncat = "";
function drawReviews() {
  const all = PUB.reviews || []; $("#rvf").hidden = !all.length; if (!all.length) { $("#reviews").innerHTML = ""; return; }
  const av = r => r.scores.reduce((a, b) => a + b, 0) / 4;
  $("#rvs").innerHTML = [[0, "すべて"], [5, "星5"], [4, "星4以上"]].map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === rvMin}">${n}</button>`).join("");
  $("#reviews").innerHTML = all.filter(r => av(r) >= rvMin).reverse().map(r => `<article class="rv"><b>${esc(r.name)}さん</b>　${esc([r.sex, r.age].filter(Boolean).join("・"))}　${jday(r.date)}<p><b>${av(r).toFixed(1)}</b>　雰囲気${r.scores[0]}　接客${r.scores[1]}　技術${r.scores[2]}　料金${r.scores[3]}</p><p>${esc(r.text)}</p><p class="fine">${esc(r.menu)}</p>${r.reply ? `<p class="re">お店から：${esc(r.reply)}</p>` : ""}</article>`).join("");
}
$("#rvs").onclick = e => { if (e.target.dataset.v != null) { rvMin = +e.target.dataset.v; drawReviews(); } };
function drawPosts() {
  const all = [...(PUB.posts || []), ...POSTS], cs = ["", ...new Set(all.map(p => p.cat).filter(Boolean))];
  $("#ncat").innerHTML = cs.map(k => `<button type="button" data-v="${esc(k)}" aria-pressed="${k === ncat}">${esc(k) || "すべて"}</button>`).join("");
  $("#posts").innerHTML = all.filter(p => !ncat || p.cat === ncat).slice(0, 12).map(p => `<article class="post"><time datetime="${p.date}">${p.date.replace(/-/g, ".")}</time><span>${esc(p.cat)}</span><b>${esc(p.title)}</b><p>${esc(p.text)}</p></article>`).join("");
}
$("#ncat").onclick = e => { if (e.target.dataset.v != null) { ncat = e.target.dataset.v; drawPosts(); } };
function drawToday() {
  const n = nowJST(), off = C.isClosed(RULE, PUB, n.date);
  $("#today").textContent = `今日 ${jday(n.date)}は` + (off ? "お休みです。ネット予約は24時間受け付けています。" : n.min >= RULE.close ? "営業を終えました。ネット予約は24時間受け付けています。" : "10:00〜20:00の営業です。");
  const nt = PUB.notice || (CONFIG.DEMO ? "制作中の見本ページです。ここで入れた予約はお店に届きません。" : "");
  $("#notice").hidden = !nt; $("#notice").textContent = nt;
}

/* ---- 予約 ---- */
let B;
const LEN = ["肩まで", "肩より下", "肩甲骨より下"];
function calc(b = B) {
  const items = [b.coupon, ...b.menus].filter(Boolean), li = LEN.indexOf(b.len);
  let total = items.reduce((a, x) => a + x.price, 0), extra = li > 0 ? items.reduce((a, x) => a + x.L[li - 1], 0) : 0;
  const washed = b.coupon || b.menus.some(m => (m.kind === "カット" && m.min >= 60) || m.kind === "セット");
  const sb = washed ? 0 : Math.max(0, ...b.menus.map(m => m.sb));
  const min = items.reduce((a, x) => a + x.min, 0);
  return { total: total + extra + sb, extra, sb, dur: Math.ceil(min / 30) * 30, from: items.some(x => x.from), est: items.some(x => x.est), names: items.map(x => x.name) };
}
async function startBook(o = {}) {
  const item = o.coupon; const cou = item?.id.startsWith("CP");
  B = { step: item ? 1 : 1, coupon: cou ? item : null, menus: item && !cou ? [item] : [], len: LEN[0], nominate: !!o.nominate, week: 0, date: null, start: null, visit: me.codes.length ? "2回目以降" : "初めて", counsel: [], note: o.note || "", move: o.move || null, info: { ...me.info } };
  if (MODE === "hp") { location.href = hpLink(B); return; }
  drawBook(); const r = await refresh(); if (!r.ok) toast(r.error); if (B.step === 2) drawBook();
}
const stepBar = () => `<ol class="steps">${["メニュー", "日時", "お客様情報", "確認"].map((n, i) => `<li class="${B.step >= i + 1 ? "on" : ""}" ${B.step === i + 1 ? 'aria-current="step"' : ""}>${n}</li>`).join("")}</ol>${MODE === "demo" ? '<p class="demo">見本モードです。ここで入れた予約はこの端末の中だけに残り、お店には届きません。</p>' : ""}`;
function sumBar(next, label, dis) {
  const c = calc(); return `<div class="sum"><p>${c.names.length ? `合計 <b>${yen(c.total)}</b>${c.from ? "〜" : ""}　約${durText(c.dur)}${c.extra ? `<br><small>長さの追加 ${yen(c.extra)}を含む</small>` : ""}${c.sb ? `<br><small>シャンプー・ブロー代 ${yen(c.sb)}を含む</small>` : ""}` : "メニューを選んでください"}</p><div>${B.step > 1 && !B.move ? '<button type="button" class="line" data-b="back">戻る</button>' : ""}<button type="button" class="go" data-b="${next}" ${dis ? "disabled" : ""}>${label}</button></div></div>`;
}
function drawBook(keep) {
  const y = dlg.scrollTop, ops = $$(".opts").map(o => o.scrollTop);
  if (B.step === 1) {
    openDlg("予約する", stepBar() + `<h3>選んだクーポン</h3>` + (B.coupon ? `<div class="pick"><div><b>${B.coupon.name}</b><p>${B.coupon.note}</p></div><button type="button" class="sm" data-b="nocoupon">変更</button></div>`
      : `<div class="opts">${visible().map(c => `<label><input type="radio" name="cp" id="o${c.id}" value="${c.id}"><span>${c.name}<small>約${durText(c.min)}</small></span><b>${yen(c.price)}</b></label>`).join("")}</div>`)
      + `<h3>${B.coupon ? "メニューを追加" : "または単品メニューから"}</h3><div class="opts">${MENUS.map(m => `<label><input type="checkbox" name="mn" id="o${m.id}" value="${m.id}" ${B.menus.includes(m) ? "checked" : ""}><span>${m.name}<small>${m.kind}　約${durText(m.min)}</small></span><b>${yen(m.price)}${m.from ? "〜" : ""}</b></label>`).join("")}</div>
      <h3>いまの髪の長さ</h3><div class="radios">${LEN.map((l, i) => `<label><input type="radio" name="len" id="len${i}" value="${l}" ${B.len === l ? "checked" : ""}>${l}</label>`).join("")}</div>` + sumBar("date", "日時を選ぶ", !calc().names.length));
  } else if (B.step === 2) {
    const n = nowJST(), first = C.addDays(n.date, B.week * 7), days = [...Array(7)].map((_, i) => C.addDays(first, i)), dur = B.move ? B.move.dur : calc().dur;
    const busy = B.move ? PUB.busy.filter(b => !(b.date === B.move.date && b.start === B.move.start && b.dur === B.move.dur)) : PUB.busy;
    const ok = (d, t) => C.canStart(RULE, PUB, busy, d, t, dur, n);
    B.ok = ok; let rows = ""; for (let t = RULE.open; t < RULE.close; t += RULE.step) rows += `<tr><th scope="row">${hm(t)}</th>${days.map(d => ok(d, t) ? `<td><button type="button" data-d="${d}" data-t="${t}" aria-pressed="${B.date === d && B.start === t}" aria-label="${jday(d)} ${hm(t)} 予約できます">◎</button></td>` : `<td>${C.isClosed(RULE, PUB, d) ? "休" : "×"}</td>`).join("")}</tr>`;
    openDlg(B.move ? "日時を変更する" : "予約する", (B.move ? "" : stepBar()) + `<div class="calnav"><button type="button" class="line" data-b="prev" ${B.week ? "" : "disabled"}>前の週</button><button type="button" class="line" data-b="soon">いちばん早い空き</button><button type="button" class="line" data-b="next" ${(B.week + 1) * 7 > RULE.maxDays ? "disabled" : ""}>次の週</button></div>
      <table class="cal"><colgroup><col style="width:58px"></colgroup><thead><tr><th></th>${days.map(d => `<th scope="col" class="${["sun", , , , , , "sat"][C.weekday(d)] || ""}">${+d.slice(5, 7)}/<b>${+d.slice(8)}</b>${DOW[C.weekday(d)]}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
      <p class="fine" style="margin-top:12px">◎は約${durText(dur)}の施術が閉店までに終わる開始時間です。空きがない日も、お電話（${CONFIG.PHONE}）で取れる場合があります。</p>`
      + (B.move ? `<div class="sum"><p>${B.date ? `<b>${jday(B.date)} ${hm(B.start)}</b>` : "新しい日時を選んでください"}</p><div><button type="button" class="go" data-b="domove" ${B.date ? "" : "disabled"}>この日時に変更する</button></div></div>` : sumBar("info", B.date ? `${jday(B.date)} ${hm(B.start)}で進む` : "日時を選んでください", !B.date)));
  } else if (B.step === 3) {
    const i = B.info, inp = (k, l, t, a, w) => `<label class="${w ? "w" : ""}">${l}<input id="f_${k}" type="${t}" value="${esc(i[k])}" ${a}></label>`;
    openDlg("予約する", stepBar() + `<form id="bf" class="f">${inp("name", "お名前（必須）", "text", 'autocomplete="name" maxlength="40"')}${inp("kana", "ふりがな", "text", 'maxlength="40"')}${inp("phone", "電話番号（必須）", "tel", 'autocomplete="tel" inputmode="tel" maxlength="16"')}${inp("email", "メールアドレス（確認メールが届きます）", "email", 'autocomplete="email" maxlength="100"')}</form>
      <h3>ご来店は</h3><div class="radios">${["初めて", "2回目以降"].map((v, k) => `<label><input type="radio" name="visit" id="vis${k}" value="${v}" ${B.visit === v ? "checked" : ""}>${v}</label>`).join("")}</div>
      <h3>事前カウンセリング（当てはまるものだけ）</h3><div class="radios">${["カラーでかぶれたことがある", "パッチテストをしたい", "白髪が気になる", "くせ・広がり", "ボリュームが出ない", "髪の傷み", "子どもと一緒に行く", "ヘアドネーション希望", "静かに過ごしたい"].map((v, k) => `<label><input type="checkbox" name="cs" id="cs${k}" value="${v}" ${B.counsel.includes(v) ? "checked" : ""}>${v}</label>`).join("")}</div>
      <h3>伝えておきたいこと</h3><textarea id="f_note" rows="3" maxlength="500" placeholder="なりたい髪型、これまでのカラーなど">${esc(B.note)}</textarea>
      <p style="margin-top:14px"><label><input type="checkbox" id="f_pt" ${B.usePoint ? "checked" : ""}> たまったポイントを使いたい（お会計のときに差し引きます）</label></p><p class="err" id="ferr" role="alert"></p>` + sumBar("confirm", "内容を確認する"));
  } else {
    const c = calc(); openDlg("予約する", stepBar() + `<dl class="kv">${[["日時", `${jday(B.date)} ${hm(B.start)}〜${hm(B.start + c.dur)}`], ["メニュー", c.names.join("\n")], ["髪の長さ", B.len], ["担当", B.nominate ? "野村 裕樹（指名）" : "指名なし"], ["お名前", `${B.info.name}${B.info.kana ? `（${B.info.kana}）` : ""}`], ["電話番号", B.info.phone], ["メール", B.info.email || "なし"], ["事前カウンセリング", [...B.counsel, B.note].filter(Boolean).join("\n") || "なし"], ["お支払い", "お店で"]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <p class="fine" style="margin-top:14px">${RULE.instant ? "送信すると予約が確定します。" : "送信のあと、お店が確認して予約が確定します。"}変更と取消は前日までこのサイトでできます。料金は当日の状態で変わることがあります。<a href="#privacy" data-act="privacy2">個人情報の取り扱い</a></p>
      <p class="err" id="ferr" role="alert"></p><p><a class="sm" href="${hpLink(B)}" target="_blank" rel="noopener">ポイントを使うなど、ホットペッパーで予約する</a></p>` + sumBar("send", "この内容で予約する"));
  }
  if (keep) { dlg.scrollTop = y; $$(".opts").forEach((o, i) => o.scrollTop = ops[i] || 0); }
}
function readInfo() { ["name", "kana", "phone", "email"].forEach(k => B.info[k] = $("#f_" + k).value.trim()); B.visit = $("input[name=visit]:checked").value; B.counsel = $$("input[name=cs]:checked").map(x => x.value); B.note = $("#f_note").value.trim(); B.usePoint = $("#f_pt").checked; }
async function bookAct(a, btn) {
  if (a === "nocoupon") { B.coupon = null; drawBook(); }
  if (a === "back") { if (B.step === 3) readInfo(); B.step--; drawBook(); }
  if (a === "date") { B.step = 2; B.date = null; drawBook(); }
  if (a === "prev" || a === "next") { B.week += a === "next" ? 1 : -1; drawBook(true); }
  if (a === "soon") {
    const n = nowJST(); for (let i = 0; i <= RULE.maxDays; i++) for (let t = RULE.open; t < RULE.close; t += RULE.step) { const d = C.addDays(n.date, i); if (B.ok(d, t)) { B.week = Math.floor(i / 7); B.date = d; B.start = t; drawBook(true); return; } }
    toast("60日先まで空きが見つかりませんでした。お電話でご相談ください");
  }
  if (a === "info") { B.step = 3; drawBook(); }
  if (a === "confirm") {
    readInfo(); const e = !B.info.name ? "お名前を入れてください。" : !/^0\d{9,10}$/.test(C.digits(B.info.phone)) ? "電話番号は0から始まる10桁か11桁で入れてください。" : B.info.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(B.info.email) ? "メールアドレスの形を確かめてください。" : "";
    if (e) { $("#ferr").textContent = e; $("#ferr").scrollIntoView({ block: "center" }); return; } B.step = 4; drawBook();
  }
  if (a === "send") {
    btn.disabled = true; const c = calc(), r = await api("book", { ...B.info, date: B.date, start: B.start, dur: c.dur, items: c.names.join("／"), couponId: B.coupon?.id, menuIds: B.menus.map(m => m.id), length: B.len, total: c.total, from: c.from, retouch: !!B.coupon?.tags.includes("o") || B.menus.some(m => /カラー/.test(m.kind)), stylist: B.nominate ? "野村 裕樹" : "", visit: B.visit, counsel: B.counsel.join("、"), note: B.note, usePoint: B.usePoint });
    if (!r.ok) { btn.disabled = false; $("#ferr").textContent = r.error; if (/埋まり/.test(r.error)) { await refresh(); B.step = 2; B.date = null; drawBook(); toast(r.error); } return; }
    me.codes.unshift({ id: r.booking.id, code: r.booking.code }); me.info = { ...B.info }; saveMe(); refresh(); doneView(r.booking, RULE.instant ? "予約が確定しました" : "予約を受け付けました");
  }
  if (a === "domove") {
    btn.disabled = true; const r = await api("move", { id: B.move.id, code: B.move.code, date: B.date, start: B.start });
    if (!r.ok) { toast(r.error); await refresh(); B.date = null; drawBook(); return; } refresh(); doneView(r.booking, "日時を変更しました");
  }
}
const gcal = b => { const z = (d, m) => d.replace(/-/g, "") + "T" + hm(m).padStart(5, "0").replace(":", "") + "00"; return "https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Asia/Tokyo&text=" + encodeURIComponent("美容室 PADOMA") + "&dates=" + z(b.date, b.start) + "/" + z(b.date, b.start + b.dur) + "&location=" + encodeURIComponent("大阪府大阪市福島区鷺洲2-10-4") + "&details=" + encodeURIComponent(b.items + "\n電話 " + CONFIG.PHONE); };
function doneView(b, title) {
  openDlg(title, `<p style="font:400 2rem/1.4 var(--mincho)">${jday(b.date)} ${hm(b.start)}</p><dl class="kv"><div><dt>予約番号</dt><dd><b style="font-size:1.4rem;letter-spacing:.1em">${b.code}</b></dd></div><div><dt>メニュー</dt><dd>${esc(b.items)}</dd></div><div><dt>状態</dt><dd>${STATUS[b.status]}</dd></div></dl><p style="margin-top:14px">予約番号は、変更や取消、口コミの投稿に使います。この端末では「予約の確認」からいつでも見られます。</p>${MODE === "demo" ? '<p class="demo">見本モードのため、この予約はお店に届いていません。</p>' : ""}<div class="cta"><button type="button" class="go" data-act="my">予約の確認へ</button><a class="line" target="_blank" rel="noopener" href="${esc(gcal(b))}">Googleカレンダーに入れる</a></div>`);
}

/* ---- 予約の確認（マイページ） ---- */
async function showMy() {
  if (MODE === "hp") { openDlg("予約の確認", `<p>ホットペッパーで取った予約は、ホットペッパービューティーのマイページで確認できます。</p><a class="line" target="_blank" rel="noopener" href="https://beauty.hotpepper.jp/CSP/my/top/">ホットペッパーを開く</a><p style="margin-top:1rem">お急ぎの方はお電話ください。${CONFIG.PHONE}</p>`); return; }
  openDlg("予約の確認", "<p>読み込んでいます。</p>");
  const rs = (await Promise.all(me.codes.slice(0, 20).map(c => api("mine", c)))).filter(r => r.ok);
  const today = nowJST().date, done = rs.filter(r => r.booking.status === "done"), pt = done.reduce((a, r) => a + Math.floor((r.booking.paid || r.booking.total) * RULE.pointRate), 0);
  const last = done.filter(r => r.booking.retouch).map(r => r.booking.date).sort().pop(); let re = "";
  if (last) { const d = new Date(last + "T00:00:00Z"), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + 2); const e = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(day, e)); const lim = d.toISOString().slice(0, 10); if (lim >= today) re = `<p class="demo">根元だけのリタッチ料金は、前回から2か月以内が目安です。${jday(lim)}までのご来店なら使えます。</p>`; }
  const row = r => { const b = r.booking; return `<div class="bk"><p class="st ${b.status}">${STATUS[b.status]}</p><p><b style="font-size:1.25rem">${jday(b.date)} ${hm(b.start)}</b>　約${durText(b.dur)}<br>${esc(b.items)}　${yen(b.total)}${b.from ? "〜" : ""}<br>予約番号 ${b.code}</p><div class="cta">${r.changeable ? `<button type="button" class="line" data-move="${b.id}">日時を変更</button><button type="button" class="line" data-cancel="${b.id}">取り消す</button>` : ["pending", "confirmed"].includes(b.status) ? `<p>変更と取消はお電話でお願いします。${CONFIG.PHONE}</p>` : ""}${b.status === "done" && !b.reviewed ? `<button type="button" class="line" data-review="${b.id}">口コミを書く</button>` : ""}${b.date < today || b.status !== "pending" ? `<button type="button" class="line" data-again="${b.id}">同じ内容で予約</button>` : ""}</div></div>`; };
  const up = rs.filter(r => r.booking.date >= today && ["pending", "confirmed"].includes(r.booking.status)), old = rs.filter(r => !up.includes(r));
  openDlg("予約の確認", re + `<h3>これからの予約</h3>${up.map(row).join("") || "<p>予約は入っていません。</p>"}${old.length ? `<h3>これまでの予約</h3>${old.map(row).join("")}` : ""}
    ${RULE.pointRate ? `<h3>ポイント</h3><p><b style="font-size:1.6rem">${pt}</b> ポイント　ご来店のたびに${RULE.pointRate * 100}%たまります。</p>` : ""}
    <h3>別の端末で取った予約を見る</h3><form id="find" class="f"><label>電話番号<input id="fd_phone" type="tel" autocomplete="tel"></label><label>予約番号（6桁）<input id="fd_no" inputmode="numeric" maxlength="6"></label><button class="line">予約を呼び出す</button></form><p class="err" id="ferr" role="alert"></p>`);
  MYR = rs;
}
let MYR = [];
async function reviewForm(id) {
  if (MODE === "hp") { open(CONFIG.HP + "review/"); return; }
  const b = MYR.find(r => r.booking.id === id)?.booking;
  openDlg("口コミを書く", `<form id="rf"><p>ご来店後に、予約番号で投稿できます。お店が確認してから掲載します。</p>${b ? `<p><b>${jday(b.date)}　${esc(b.items)}</b></p>` : `<div class="f"><label>電話番号<input id="r_phone" type="tel"></label><label>予約番号（6桁）<input id="r_no" inputmode="numeric" maxlength="6"></label></div>`}
    ${["雰囲気", "接客サービス", "技術・仕上がり", "メニュー・料金"].map((n, i) => `<h3>${n}</h3><div class="radios">${[5, 4, 3, 2, 1].map(v => `<label><input type="radio" name="s${i}" id="s${i}${v}" value="${v}">${v}</label>`).join("")}</div>`).join("")}
    <h3>感想</h3><textarea id="r_text" rows="5" maxlength="1000"></textarea><div class="f" style="margin-top:14px"><label>表示する名前<input id="r_name" maxlength="20" placeholder="書かなければ「匿名」"></label><label>年代<select id="r_age"><option value="">選ばない</option>${["10代", "20代", "30代", "40代", "50代", "60代〜"].map(a => `<option>${a}</option>`).join("")}</select></label></div><p class="err" id="ferr" role="alert"></p><button class="go" style="margin-top:12px">口コミを送る</button></form>`);
  $("#rf").onsubmit = async e => { e.preventDefault(); const r = await api("review", { id: b?.id, code: b ? b.code : $("#r_no").value, phone: b ? "" : $("#r_phone").value, scores: [0, 1, 2, 3].map(i => $(`input[name=s${i}]:checked`)?.value || 0), text: $("#r_text").value, name: $("#r_name").value, age: $("#r_age").value }); if (!r.ok) { $("#ferr").textContent = r.error; return; } openDlg("口コミを受け付けました", "<p>ありがとうございます。お店が確認したあとに掲載します。</p>"); };
}

/* ---- 印刷・共有・個人情報 ---- */
function doPrint(html) { $("#printarea").innerHTML = html; if (/claude/.test(location.hostname)) { toast("印刷は、公開したサイトで使えます（この確認画面では開きません）"); return; } window.print(); }
const printCoupon = id => { const c = byId(id); doPrint(`<div class="pc1"><h2>PADOMA クーポン</h2><h3>${esc(c.name)}</h3><p style="font-size:20pt"><b>${yen(c.price)}</b></p><p>${esc(c.note)}</p>${c.L[1] ? `<p>長さの追加：肩より下 ${yen(c.L[0])}、肩甲骨より下 ${yen(c.L[1])}</p>` : ""}<p>印刷日 ${nowJST().date}　大阪市福島区鷺洲2-10-4　電話 ${CONFIG.PHONE}</p></div>`); };
async function copy(t, m) { try { await navigator.clipboard.writeText(t); toast(m); } catch { openDlg("コピーできませんでした", `<p>長押しして写してください。</p><p><b>${esc(t)}</b></p>`); } }
const privacy = `<p>ご予約で入力されたお名前、電話番号、メールアドレス、髪や肌についての内容は、予約の管理、ご連絡、施術の準備のためだけに使います。</p><p>法令で必要な場合を除き、ご本人の同意なしに第三者へ渡しません。</p><p>内容の確認、訂正、削除のご希望は、お電話（${CONFIG.PHONE}）で承ります。</p><p>お気に入りと入力内容の控えは、お使いの端末の中に保存します。</p>`;

/* ---- まとめて受けるクリック ---- */
document.addEventListener("click", async e => {
  const t = e.target.closest("button,a"); if (!t) return; const d = t.dataset;
  if (d.fav) toggleFav(d.fav);
  else if (d.print) printCoupon(d.print);
  else if (d.style) showStyle(d.style);
  else if (d.book) { const s = STYLES.find(x => x.id === d.from); startBook({ coupon: byId(d.book), note: s ? `「${s.name}」のような髪型を希望` : "" }); }
  else if (d.b) bookAct(d.b, t);
  else if (d.t && d.d) { B.date = d.d; B.start = +d.t; drawBook(true); }
  else if (d.close) { dlg.close(); $(d.close).scrollIntoView(); }
  else if (d.move) { B = { step: 2, week: 0, date: null, start: null, menus: [], move: MYR.find(r => r.booking.id === d.move).booking }; await refresh(); drawBook(); }
  else if (d.cancel) { const b = MYR.find(r => r.booking.id === d.cancel).booking; openDlg("予約を取り消しますか", `<p><b>${jday(b.date)} ${hm(b.start)}</b><br>${esc(b.items)}</p><div class="cta"><button type="button" class="go" data-docancel="${b.id}">取り消す</button><button type="button" class="line" data-act="my">やめる</button></div>`); }
  else if (d.docancel) { const b = MYR.find(r => r.booking.id === d.docancel).booking, r = await api("cancel", { id: b.id, code: b.code }); toast(r.ok ? "予約を取り消しました" : r.error); refresh(); showMy(); }
  else if (d.again) { const b = MYR.find(r => r.booking.id === d.again).booking, m = b.menuIds.map(byId).filter(Boolean); await startBook({ coupon: byId(b.couponId) || m[0] }); if (B) { B.menus = m; B.len = b.length || LEN[0]; drawBook(); } }
  else if (d.review) reviewForm(d.review);
  else if (d.act === "book") startBook(); else if (d.act === "nominate") startBook({ nominate: true });
  else if (d.act === "fav") showFav(); else if (d.act === "my") showMy(); else if (d.act === "review") reviewForm();
  else if (d.act === "copyaddr") copy("大阪府大阪市福島区鷺洲2-10-4 PADOMA", "住所をコピーしました"); else if (d.act === "share") copy(location.href.split("#")[0], "サイトのアドレスをコピーしました");
  else if (d.act === "printmap") doPrint(`<h2>PADOMA への道順</h2>${$("#mapfig svg").outerHTML}${$(".access ol").outerHTML}<p>大阪府大阪市福島区鷺洲2-10-4　電話 ${CONFIG.PHONE}</p>`);
  else if (d.act === "privacy") { e.preventDefault(); openDlg("個人情報の取り扱い", privacy); } else if (d.act === "privacy2") { e.preventDefault(); openDlg("個人情報の取り扱い", privacy + '<button type="button" class="line" data-act="resume">予約に戻る</button>'); } else if (d.act === "resume") drawBook();
  else if (d.act === "admin") showAdmin();
});
dlg.addEventListener("change", e => {
  const x = e.target; if (!B || B.step !== 1) return;
  if (x.name === "cp") B.coupon = byId(x.value); else if (x.name === "mn") B.menus = $$("input[name=mn]:checked").map(i => byId(i.value)); else if (x.name === "len") B.len = x.value; else return;
  drawBook(true); $("#" + x.id)?.focus({ preventScroll: true });
});
dlg.addEventListener("submit", async e => {
  if (e.target.id === "bf") e.preventDefault();
  if (e.target.id === "find") { e.preventDefault(); const r = await api("mine", { phone: $("#fd_phone").value, code: $("#fd_no").value }); if (!r.ok) { $("#ferr").textContent = r.error; return; } if (!me.codes.some(c => c.id === r.booking.id)) me.codes.unshift({ id: r.booking.id, code: r.booking.code }); saveMe(); showMy(); }
});
$("#big").onclick = () => { me.big = !me.big; saveMe(); bigText(); };
const bigText = () => { document.documentElement.classList.toggle("big", me.big); $("#big").setAttribute("aria-pressed", me.big); $("#big").textContent = me.big ? "文字を戻す" : "文字を大きく"; };

$("#pdate").textContent = CONFIG.PRICE_DATE; $$(".pd").forEach(x => x.textContent = CONFIG.PRICE_DATE);
if (CONFIG.PAY_URL) { $("#pay").href = CONFIG.PAY_URL; $("#pay").hidden = false; }
$("#sns").innerHTML = [["LINE", CONFIG.LINE_URL], ["Instagram", CONFIG.INSTAGRAM_URL]].filter(x => x[1]).map(x => `<a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a> `).join("");
$("#kanri").hidden = MODE === "hp";
bigText(); favCount(); drawCats(); drawList(); drawStyles(); drawReviews(); drawPosts(); drawToday();
if (MODE !== "hp") refresh().then(() => { drawList(); drawReviews(); drawPosts(); drawToday(); });
