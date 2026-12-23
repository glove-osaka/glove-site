/* ---- 共通：項目・ひな形・会費の計算・文面の組み立て（サイトのお試し表示と Apps Script で同じものを使う） ---- */
var ISSUER = { name: "株式会社グローブ", service: "医療介護支援会", rep: "代表取締役 藤原 重郎", addr: "〒544-0021 大阪府大阪市生野区勝山南2-2-7", tel: "0120-659-470", hours: "10:00〜19:00", invoice: "T1120001257469" };
var FIELDS = {
  company: { label: "事業所名・法人名", type: "text", ac: "organization" },
  address: { label: "所在地・ご住所", type: "text", ac: "street-address" },
  rep: { label: "代表者名", type: "text" },
  name: { label: "お名前（ご担当者名）", type: "text", ac: "name" },
  kana: { label: "ふりがな", type: "text" },
  title: { label: "役職", type: "text", ac: "organization-title" },
  phone: { label: "電話番号", type: "tel", ac: "tel" },
  birth: { label: "生年月日", type: "date", ac: "bday" },
  bank: { label: "紹介料の振込口座（銀行名・支店・種別・口座番号・名義）", type: "textarea" }
};
var TEMPLATES = [
  { key: "kaiin", title: "会員申込書（事業所・法人・協賛会員）", cond: true, fields: ["company", "address", "rep", "name", "phone"], required: ["company", "address", "rep", "name", "phone"], requireId: false, seal: "square", note: "", labels: { name: "ご担当者名", address: "所在地", company: "事業所名・法人名" } },
  { key: "kojin", title: "個人会員（営業協力者）登録書", cond: false, fields: ["name", "kana", "address", "phone", "birth", "bank"], required: ["name", "kana", "address", "phone", "birth", "bank"], requireId: true, adult: true, seal: "round", note: "特記事項", labels: { name: "お名前", address: "ご住所" } },
  { key: "nda", title: "秘密保持契約書（ご相談）", cond: false, fields: ["company", "name", "address", "phone"], required: ["name", "address", "phone"], requireId: false, seal: "round", note: "特記事項" },
  { key: "teikei", title: "業務提携契約書（提携先）", cond: false, fields: ["company", "rep", "name", "title", "address", "phone"], required: ["company", "rep", "address", "phone"], requireId: false, seal: "square", note: "その他の取り決め（任意）", tcond: true }
];
var MEMBER_LABEL = { jigyosho: "事業所会員", hojin: "法人会員", kyosan: "協賛会員" };
/* 入会金（税込）。創設会員と年間払いは免除。協賛会員はなし */
var ENTRY_FEE = { jigyosho: 5500, hojin: 11000, kyosan: 0 };
function memberTitle(type) { return (MEMBER_LABEL[type] || "会員") + " 申込書"; }
/* 会員申込書は「事業所会員」「法人会員」「協賛会員」の3種類に分ける（保存するときは kaiin として扱い、会員区分は固定） */
(function () { var b = TEMPLATES[0], add = ["jigyosho", "hojin", "kyosan"].map(function (m) { var o = {}; for (var k in b) o[k] = b[k]; o.key = "kaiin_" + m; o.base = "kaiin"; o.mtype = m; o.title = memberTitle(m); return o; }); b.hidden = true; TEMPLATES.splice.apply(TEMPLATES, [1, 0].concat(add)); })();
/* 業務提携契約書の「提携の条件」：選んだ・入れた内容から、契約書らしい文章を作る */
var TK_MODE = { sales: "売上（会員への請求額）の割合", profit: "純利益の割合", fixed: "成約1件ごとの定額", other: "その他（文章で決める）" };
var TK_TERM = { year: "紹介を受けた日から1年以内に成約した紹介案件を対象とする。", contract: "本契約の有効期間中に成約した紹介案件を対象とし、同じ会員からの継続・追加の依頼も含む。", once: "紹介を受けた会員ごとに、最初に成約した1件を対象とする。" };
var TK_CLOSE = ["月末", "10日", "15日", "20日", "25日"], TK_PAY = ["翌月末日", "翌月10日", "翌月15日", "翌月20日", "翌月25日", "翌々月末日"];
function normTeikei(c) {
  c = c || {};
  var num = function (x) { var n = parseFloat(String(x == null ? "" : x).replace(/[^0-9.]/g, "")); return isFinite(n) ? n : 0; };
  return { biz: String(c.biz || "").trim().slice(0, 120), mode: TK_MODE[c.mode] ? c.mode : "sales", rate: Math.max(0, Math.min(100, Math.round(num(c.rate) * 10) / 10)), amount: Math.max(0, Math.round(num(c.amount))),
    other: String(c.other || "").trim().slice(0, 300), term: TK_TERM[c.term] ? c.term : "year", close: TK_CLOSE.indexOf(c.close) >= 0 ? c.close : "月末", pay: TK_PAY.indexOf(c.pay) >= 0 ? c.pay : "翌月末日", fee: c.fee === "甲" ? "甲" : "乙", nofee: c.nofee === true || c.nofee === "true" };
}
function teikeiCheck(c) {
  var o = normTeikei(c);
  if (!o.biz) return "提携の条件の「紹介する業務」を入れてください";
  if (o.nofee) return "";
  if ((o.mode === "sales" || o.mode === "profit") && !(o.rate > 0)) return "手数料の割合（％）を入れてください";
  if (o.mode === "fixed" && !(o.amount > 0)) return "1件あたりの手数料（円）を入れてください";
  if (o.mode === "other" && !o.other) return "手数料の決め方を文章で入れてください";
  return "";
}
function teikeiText(c, note) {
  var o = normTeikei(c), L = [], n = 0, no = function () { n++; return n + "　"; };
  L.push(no() + "対象となる業務　甲が乙に紹介した会員（会員から紹介を受けた方を含む。）から、乙が受けた" + (o.biz || "［紹介する業務］") + "の依頼（以下「紹介案件」という。）を対象とする。");
  if (o.nofee) {
    L.push(no() + "紹介手数料　本契約による紹介について、乙は甲に手数料を支払わない。");
    if (note) L.push(no() + "その他　" + String(note).trim());
    return L.join("\n");
  }
  var fee = o.mode === "sales" ? "紹介案件の売上（会員への請求額。消費税を除く。）の" + o.rate + "％に当たる額（消費税別）" :
    o.mode === "profit" ? "紹介案件の純利益（売上から、仕入れ・外注費など、その案件に直接かかった費用を差し引いた額。消費税を除く。）の" + o.rate + "％に当たる額（消費税別）" :
    o.mode === "fixed" ? "紹介案件の成約1件につき" + yen(o.amount) + "（消費税別）" : "";
  L.push(no() + "紹介手数料　" + (o.mode === "other" ? o.other : "乙は甲に、" + fee + "を、紹介手数料として支払う。"));
  if (o.mode === "profit") L.push(no() + "純利益の明細　乙は、純利益の計算の根拠（売上と費用の明細）を、支払いのつど甲に示す。甲が求めたときは、その裏づけとなる資料を見せる。");
  L.push(no() + "対象となる期間　" + TK_TERM[o.term]);
  L.push(no() + "締めと支払い　紹介手数料は毎月" + o.close + "に締め、乙は" + o.pay + "までに、対象となる紹介案件と手数料の明細を添えて支払う。");
  L.push(no() + "支払方法　甲の指定する銀行口座への振込とし、振込手数料は" + o.fee + "の負担とする。");
  if (note) L.push(no() + "その他　" + String(note).trim());
  return L.join("\n");
}
function tplOf(key) { for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].key === key) return TEMPLATES[i]; return null; }
function fieldLabel(t, k) { return (t && t.labels && t.labels[k]) || FIELDS[k].label; }
/* 項目の並びをひな形の順にそろえ、必須の項目を必ず入れる */
function orderFields(t, arr) {
  arr = (arr || t.fields).filter(function (k) { return FIELDS[k]; });
  t.required.forEach(function (k) { if (arr.indexOf(k) < 0) arr.push(k); });
  var first = t.fields.filter(function (k) { return arr.indexOf(k) >= 0; });
  return first.concat(Object.keys(FIELDS).filter(function (k) { return arr.indexOf(k) >= 0 && first.indexOf(k) < 0; }));
}
function yen(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "円"; }
function monthlyFee(c) {
  var s = Math.max(1, parseInt(c.sites, 10) || 1), n = Math.max(0, parseInt(c.staff, 10) || 0);
  if (c.type === "jigyosho") return 5500 + Math.max(0, n - 5) * 500;
  if (c.type === "hojin") return 5500 + (s - 1) * 5000 + Math.max(0, n - 5 * s) * 500;
  if (c.type === "kyosan") return 33000;
  return 0;
}
function ymd(d) { return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日"; }
function nextFirst(from) { var d = from ? new Date(from) : new Date(); return new Date(d.getFullYear(), d.getMonth() + 1, 1); }
/* 契約の条件をそろえる（金額は必ずここで計算し直す） */
function normCond(c) {
  c = c || {};
  var o = { type: MEMBER_LABEL[c.type] ? c.type : "jigyosho", pay: c.pay === "year" ? "year" : "month", sites: Math.max(1, parseInt(c.sites, 10) || 1), staff: Math.max(0, parseInt(c.staff, 10) || 0), founder: c.founder !== false && c.founder !== "false", referrer: String(c.referrer || "").slice(0, 60), entryFee: String(c.entryFee || "").slice(0, 40) };
  if (o.type === "jigyosho") o.sites = 1;
  var st = c.start && /^\d{4}-\d{2}/.test(c.start) ? new Date(+c.start.slice(0, 4), +c.start.slice(5, 7) - 1, 1) : nextFirst();
  o.start = st.getFullYear() + "-" + ("0" + (st.getMonth() + 1)).slice(-2) + "-01";
  o.monthly = monthlyFee(o);
  o.fee1 = o.pay === "year" ? o.monthly * 10 : o.monthly;
  o.entry = o.founder || o.pay === "year" ? 0 : (ENTRY_FEE[o.type] || 0);
  o.entryNote = o.founder ? "創設会員のため免除" : o.pay === "year" ? "年間払いのため免除" : o.entry ? yen(o.entry) + "（税込・初回のみ）" : "なし";
  o.first = o.fee1 + o.entry;
  o.startText = ymd(st);
  o.endText = ymd(new Date(st.getFullYear() + 1, st.getMonth(), 0));
  o.dueText = "入会日（承認した日）から7日以内";
  return o;
}
function condText(c) {
  var o = normCond(c), L = [];
  L.push("　会員区分：" + MEMBER_LABEL[o.type] + (o.type === "kyosan" ? "" : "（事業所数 " + o.sites + "か所、職員数 " + o.staff + "名）"));
  L.push("　支払方法：" + (o.pay === "year" ? "年間払い（12か月分を10か月分の額で）" : "月払い") + "　銀行振込・前払い。振込手数料は申込者の負担");
  L.push("　月額会費（税込）：" + yen(o.monthly) + (o.pay === "year" ? "　→　年間払いの額（税込）：" + yen(o.monthly * 10) : ""));
  L.push("　初回のお振込み額（税込）：" + yen(o.first) + (o.entry ? "（会費 " + yen(o.fee1) + "＋入会金 " + yen(o.entry) + "）" : "") + "（" + o.dueText + "。入会した月の会費は無料）");
  L.push("　2回目以降：毎月1日に翌月分" + (o.pay === "year" ? "（年間払いは更新の前月1日に12か月分）" : "") + "の請求書をメールで送ります。お支払期限は毎月10日です");
  L.push("　会費の発生日：" + o.startText);
  L.push("　契約期間：" + o.startText + "〜" + o.endText + "（1年。期間が終わる1か月前までに申し出がなければ1年ごとに自動更新）");
  L.push("　入会金：" + o.entryNote);
  L.push("　紹介者：" + (o.referrer || "なし"));
  return L.join("\n");
}
/* 文面を組み立てる。[[項目]] は相手が記入する欄（画面では「記入欄」、PDFでは記入した内容になる） */
function buildBody(key, cond, note, party) {
  var t = tplOf(key), b = "";
  var who = party || "[[name]]";
  if (key === "kaiin" || /^kaiin_/.test(key)) {
    if (t && t.mtype) cond = Object.assign({}, cond || {}, { type: t.mtype });
    b = "医療介護支援会　" + memberTitle(normCond(cond).type) + "\n\n株式会社グローブ　御中\n\n申込者は、下に続く「医療介護支援会 会員規約」に同意し、次のとおり入会を申し込みます。\n\n1．申込者\n　事業所名・法人名：[[company]]\n　所在地：[[address]]\n　代表者名：[[rep]]\n　ご担当者名：[[name]]\n　電話番号：[[phone]]\n\n2．契約の内容\n" + condText(cond) +
      "\n\n3．特にご確認いただく事項\n　・契約期間は1年で、月払いも同じです。終了日の1か月前までに解約の申し出がない場合は、1年ごとに自動で更新されます。\n　・月払いで途中解約する場合は、残りの月数分の会費をお支払いいただきます。年間払いの途中解約は返金しません。\n　・会費が発生してから3か月の時点で、当社の提案を実施しても効果が会費を下回った場合は、会員規約第11条により途中解約できます。\n　・当社は、本会を紹介した個人会員に会費・手数料の一部を紹介料として支払うことがあります（会費に上乗せはありません）。\n\n――――――――――――――――――――\n\n" + KIYAKU_TEXT;
  } else if (key === "kojin") {
    b = "医療介護支援会　個人会員（営業協力者）登録書\n\n株式会社グローブ　御中\n\n私は、下に続く「医療介護支援会 個人会員（営業協力者）規約」に同意し、個人会員として登録を申し込みます。\n\n1．登録者\n　お名前：[[name]]（[[kana]]）\n　ご住所：[[address]]\n　電話番号：[[phone]]\n　生年月日：[[birth]]\n　紹介料の振込口座：[[bank]]\n\n2．確認事項\n　・個人会員の登録と継続に費用はかかりません。本会の支援サービスは利用できません。\n　・紹介料は、紹介先の会費の20%と、手数料の20%（紹介先へ還元した額を差し引いた残り）です。毎月末日締め、翌月15日までに計算し、翌月末日に振り込みます。\n　・個人会員を紹介しても紹介料はありません。\n　・紹介料の税金の申告は、ご自身で行っていただきます。\n\n――――――――――――――――――――\n\n" + KOJIN_TEXT;
  } else if (key === "nda") {
    b = "秘密保持契約書\n\n" + NDA_TEXT.replace("[[party]]", who);
  } else if (key === "teikei") {
    b = "業務提携契約書\n\n" + TEIKEI_TEXT.replace("[[party]]", who);
    if (cond && typeof cond === "object") {
      if (normTeikei(cond).nofee) b = b.replace(/第3条（手数料）[\s\S]*?(?=\n\n第4条)/, "第3条（手数料）\n本契約による紹介について、乙は甲に手数料を支払わない。乙は、会員への請求額を、本会の会員であることを理由に引き上げてはならない。");
      b += "\n\n提携の条件\n" + teikeiText(cond, note); note = "";
    }
  }
  if (note) b += "\n\n" + (t && t.note ? t.note : "特記事項") + "\n" + note;
  return b;
}

/* 英語のまま出るエラー（Googleの仕組み・ブラウザが出すもの）を日本語に直す */
function jaErr(m) {
  m = String(m == null ? "" : m).replace(/^(Error|Exception|TypeError|ReferenceError)\s*:\s*/i, "");
  if (!m) return "うまくいきませんでした。もう一度お試しください。";
  if (/[ぁ-んァ-ヶ一-龥]/.test(m)) return m;
  var L = [
    [/failed to fetch|networkerror|load failed|network request failed|err_internet|offline/i, "通信できませんでした。電波やインターネットの接続を確かめて、もう一度お試しください。"],
    [/too many|invoked too many|rate limit|quota|limit exceeded|bandwidth/i, "混み合っています。1分ほどおいて、もう一度お試しください。"],
    [/timed? ?out|time limit|maximum execution time|deadline/i, "時間がかかりすぎて止まりました。少しおいて、もう一度お試しください。"],
    [/lock/i, "ほかの操作と重なりました。少しおいて、もう一度お試しください。"],
    [/authoriz|permission|access denied|not have access|forbidden|unauthori[sz]ed|login required|sign in/i, "権限がないため実行できませんでした。いったんログアウトして入り直してください。直らないときは管理者に連絡してください。"],
    [/not found|no item with the given id|does not exist|cannot find|could not find|missing/i, "対象が見つかりませんでした。画面を読み込み直して、もう一度お試しください。"],
    [/request failed|returned code|address unavailable|dns|unexpected error while getting the method|bad gateway|service unavailable|503|502|500/i, "外部との通信に失敗しました。少しおいて、もう一度お試しください。"],
    [/server error|internal error|backend error|unexpected error|temporar/i, "Google側で一時的な問題が起きました。少しおいて、もう一度お試しください。"],
    [/json|unexpected token|syntax/i, "受け取ったデータを読めませんでした。画面を読み込み直して、もう一度お試しください。"],
    [/invalid|must be|required|cannot be|null|undefined|is not a function|cannot read/i, "処理の途中で問題が起きました。画面を読み込み直して、もう一度お試しください。続くときは管理者に連絡してください。"]
  ];
  for (var i = 0; i < L.length; i++) if (L[i][0].test(m)) return L[i][1];
  return "うまくいきませんでした。もう一度お試しください。続くときは管理者に連絡してください。";
}
