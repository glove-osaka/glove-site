// 印刷用の無料資料（dl/*.pdf）を作る。使い方：node tools/mkpdf.js（playwright が必要）
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const box = t => `<tr><td class="b">□</td><td>${t}</td><td class="m"></td></tr>`;
const head = (t, lead) => `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
@page{size:A4;margin:16mm 15mm 18mm}
body{font-family:"Noto Sans CJK JP","Noto Sans JP",sans-serif;font-size:13pt;line-height:1.7;color:#1c2b26}
h1{font-size:20pt;margin:0 0 4px;color:#1F4A3D;border-bottom:3px solid #C99A4B;padding-bottom:6px}
h2{font-size:14.5pt;margin:18px 0 6px;color:#1F4A3D}
p.lead{margin:6px 0 10px}
table{width:100%;border-collapse:collapse;page-break-inside:auto}tr{page-break-inside:avoid}
td,th{border:1px solid #9fb3ab;padding:6px 8px;vertical-align:top}th{background:#e8efe9;text-align:left;font-size:12pt}
td.b{width:26px;text-align:center;font-size:15pt}td.m{width:30%}
.w{height:44px}.foot{margin-top:18px;font-size:10.5pt;color:#4b5a55;border-top:1px solid #ccc;padding-top:6px}
</style></head><body><h1>${t}</h1><p class="lead">${lead}</p>`;
const foot = `<p class="foot">家じまい123（家じまい相談窓口）　https://iejimai123.jp/　ご相談・お見積りは無料です。相談フォームは24時間受付。</p></body></html>`;
const sec = (h, items) => `<h2>${h}</h2><table><tr><th></th><th>やること</th><th>担当・メモ</th></tr>${items.map(box).join('')}</table>`;
const docs = {
 'jikka-jimai-checklist.pdf': head('実家じまいチェックリスト', 'ご家族で印刷して、担当と期限を書き込んでお使いください。上から順に進めると、やり直しが少なくなります。') +
  sec('1　始める前の準備', ['親本人（存命の場合）の希望を聞いた', 'きょうだい・相続人と、代表者を決めた', '費用の分け方を決めた', '期限（退去日・入居日・売却の目標）を決めた', '家の名義を確認した（登記事項証明書）', '情報を共有する方法を決めた']) +
  sec('2　片付け', ['重要書類を探した（通帳・印鑑・権利証・保険証券・年金の書類・遺言書）', '貴重品を探した（現金・貴金属・時計）', '探してほしい物のリストを業者に渡した', '形見分けする物を決めた', '処分の前に、売れる物を査定した', '仏壇・神棚の供養を手配した', '見積りを書面で取り、比べた', '近所へあいさつをした']) +
  sec('3　家の行き先', ['売る・貸す・管理する・解体するのどれにするか決めた', '不動産会社の査定を受けた', '相続した空き家の3,000万円特別控除の条件を確認した', '解体する場合、市区町村の補助制度を確認した', '空き家として残す場合、管理の方法を決めた']) +
  sec('4　手続き', ['相続登記（相続を知った日から3年以内）', '電気・ガス・水道・電話・インターネットの解約や名義変更', '郵便物の転送届', '固定資産税の納税通知の送り先', '火災保険の見直し・解約', '新聞・定期購入などの解約']) +
  sec('5　終わった後', ['鍵をすべて回収した（合鍵・物置の鍵）', '残した物の保管場所を家族に共有した', '費用の精算をして、領収書を全員に共有した']) + foot,
 'kazoku-kaigi-sheet.pdf': head('家族会議シート（実家じまい）', '実家じまいでもめないために、最初に決めておきたいことをまとめました。話し合いの場で書き込み、全員で控えを持ってください。') +
  `<table><tr><th style="width:30%">決めること</th><th>決まったこと</th><th style="width:18%">担当</th><th style="width:16%">期限</th></tr>` +
  ['親の希望（家・介護・葬儀）', '代表者（業者とのやり取り・鍵の管理）', '費用の分け方', '情報の共有方法', '家の行き先（売る・貸す・残す）', '残す物・形見分けの決め方', '重要書類の保管場所', '片付けの期限', '次の話し合いの日'].map(t => `<tr class="w"><td>${t}</td><td></td><td></td><td></td></tr>`).join('') +
  `</table><h2>話し合いのメモ</h2><table><tr class="w"><td style="height:120px"></td></tr></table><p style="margin-top:8px">日付：　　　年　　月　　日　　参加した人：</p>` + foot,
 'akiya-kanri-checklist.pdf': head('空き家管理チェックリスト', '空き家は、月に1回ほどの見回りが目安です。見回りのたびに、日付を書いて確認してください。') +
  `<table><tr><th>確認すること</th>${['月　日', '月　日', '月　日', '月　日', '月　日', '月　日'].map(d => `<th style="width:9%">${d}</th>`).join('')}</tr>` +
  ['窓を開けて換気した', '水道の蛇口をひらき、水を流した', '郵便受け・チラシを片付けた', '雨漏り・しみがないか見た', '外壁・屋根・塀の破損を見た', '庭木・雑草が隣や道にはみ出ていない', 'ごみの不法投棄がない', '戸締まりを確かめた', '家の外と中の写真を撮った', '近所の方に、変わったことがないか聞いた'].map(t => `<tr><td>${t}</td>${'<td></td>'.repeat(6)}</tr>`).join('') +
  `</table><h2>気づいたこと</h2><table><tr><td style="height:160px"></td></tr></table>` + foot,
 'gyosha-erabi-checklist.pdf': head('片付け業者選びのチェックリスト', '高額請求などのトラブルを防ぐために、頼む前と作業の当日に確かめることをまとめました。困ったときは、消費者ホットライン「188」に相談できます。') +
  sec('頼む前に', ['家庭のごみを運ぶ許可（または許可業者への委託）があるか聞いた', '現地を見てから、見積りを出してもらった', '見積書に「総額」が書かれている', '追加料金がかかる条件が書かれている', '会社の名前・住所・電話番号を確かめた', '買取できる物を、処分の前に分けてくれるか確かめた', '探してほしい物の一覧を渡した', '複数の業者の見積りを比べた']) +
  sec('作業の当日', ['積み込みの前に、見積りの金額で間違いないか確かめた', '見積りにない物を頼むときは、先に金額を確かめた', '家族が立ち会うか、電話で確認できるようにした', '領収書を受け取った']) + foot,
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [f, html] of Object.entries(docs)) { await p.setContent(html, { waitUntil: 'load' }); await p.pdf({ path: path.join(ROOT, 'dl', f), format: 'A4', printBackground: true }); console.log(f); }
  await b.close();
})();
