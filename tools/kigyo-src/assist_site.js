
/* ===== 相談アシスト：困りごとを入れると、合う分野・場面・よくある質問・相談の入口を案内する ===== */
const AKW = {
  subsidy: ['補助金', '助成金', '給付金', '公募', '採択', '設備投資', 'IT導入', 'ものづくり', '持続化', '省力化', '事業再構築', '支援制度', '公的支援', '実績報告'],
  permits: ['許可', '許認可', '免許', '届出', '建設業', '産廃', '産業廃棄物', '古物', '飲食店', '運送', '宅建', '更新', '経審', '入札', '役所', '申請'],
  experts: ['士業', '専門家', '行政書士', '税理士', '社労士', '社会保険労務士', '司法書士', '弁護士', '診断士', '弁理士', '誰に相談', 'どこに相談'],
  finance: ['資金', '融資', '借入', '資金繰り', '銀行', 'キャッシュ', '返済', 'リスケ', '資金調達', '出資', '運転資金', '日本政策金融公庫'],
  cost: ['経費', 'コスト', '電気', 'ガス代', '光熱費', '固定費', '電気代', '通信費', '家賃', '保険料', 'リース', '削減', '見直し', '値上がり'],
  hr: ['採用', '人手不足', '人が採れない', '採れない', '人が足りない', '辞める', '離職', '従業員', 'スタッフ', '求人', '人材', '労務', '就業規則', '残業', '社会保険', '雇用', '退職', '定着', '外国人', '給与', '評価制度'],
  ops: ['業務改善', '効率化', 'AI', 'システム', 'IT', 'DX', 'デジタル', '自動化', 'ペーパーレス', '在庫', '勤怠', 'クラウド', '手作業'],
  sales: ['集客', '売上', '営業', '販路', 'ホームページ', 'SNS', '広告', '顧客', '新規客', '問い合わせが少ない', 'ネット販売', 'EC'],
  newbiz: ['新規事業', '新しい事業', '商品開発', '新商品', '特許', '商標', '知的財産', 'ブランド', '試作', '起業', '創業', '事業計画'],
  global: ['在留資格', 'ビザ', '海外', '輸出', '輸入', '貿易', '越境', '外国', '展示会', '通関', 'インバウンド'],
  succession: ['事業承継', '後継者', '引退', '廃業', 'M&A', '売却', '相続', '株式', '世代交代', '会社の将来', '事業譲渡'],
  risk: ['トラブル', 'クレーム', '契約', '未払い', '債権', '訴訟', '災害', 'BCP', '事業継続', 'リスク', '情報漏えい', 'ハラスメント', '取引先']
};
const AEX = ['建設業の許可を取りたい', '設備を入れたいので補助金を使いたい', '人が採れない・すぐ辞める', '資金繰りが苦しい', '電気代や固定費を下げたい', '後継者がいない'];
const AFAQ = D.faq || [], ASIT = D.sits || [];
function aScore(text){
  const t = String(text || '').trim(); if (!t) return [];
  return D.cats.filter(c => c.id !== 'other').map(c => {
    const hit = (AKW[c.id] || []).filter(w => t.includes(w));
    const nameHit = c.name.split(/[・、]/).filter(w => w.length >= 2 && t.includes(w));
    return {c, hit: [...new Set(hit.concat(nameHit))], s: hit.length * 2 + nameHit.length * 3};
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);
}
function aFaq(text, cats){
  const t = String(text || ''); const ws = Object.values(AKW).flat().filter(w => t.includes(w));
  return AFAQ.map(([q, a]) => ({q, a, s: ws.filter(w => (q + a).includes(w)).length + (/費用|料金|無料/.test(t) && /費用|無料|料金/.test(q) ? 2 : 0) + (/遠い|遠方|Zoom|オンライン/.test(t) && /Zoom|全国|地域/.test(q + a) ? 2 : 0)}))
    .filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);
}
function aSits(cats){ const ids = cats.map(x => x.c.id); return ASIT.map(s => ({s, n: s.cats.filter(c => ids.includes(c)).length})).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.s); }
const AE = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* 料金のご案内：料金表（相談の流れ・費用のページ）と同じ内容だけを答える。金額はすべて税込 */
const APRICE_RE = /値引|割引|費用|料金|いくら|幾ら|値段|金額|価格|円|無料|有料|見積|成功報酬|手数料|紹介料|月額|払/;
const APRICE = [
  {k: /初回|最初|はじめ|初めて|無料/, t: '初回のご相談（60分まで）', p: '無料', d: '状況をうかがい、分野と進める順番を整理します。オンライン面談・お電話でも同じです。'},
  {k: /2回目|２回目|二回目|以降|追加|相談料|延長/, t: '2回目以降のご相談', p: '60分ごとに5,500円（税込）', d: '進め方の見直し、見積書・提案書の見方、取次ぎ先とのやり取りの整理などです。'},
  {k: /補助金|助成金|給付金|採択|成功報酬|申請/, t: '補助金の準備', p: '1件22,000円（税込）', d: '使えそうな制度の選び出し、締切から逆算した日程、事業内容の整理、そろえる書類の一覧づくり、行政書士へのおつなぎまでです。採択されても、窓口の成功報酬はいただきません。申請書類の作成・提出は行政書士の業務（雇用関係の助成金は社会保険労務士）で、費用は専門家から直接ご案内します。採択は審査で決まるため、お約束はできません。'},
  {k: /資金繰り|融資|借入|銀行|金融機関|収支計画|事業計画|キャッシュ/, t: '資金繰り表づくり', p: '33,000円（税込）', d: '12か月分の資金繰り表を一緒に作ります（社内用・金融機関向け）。3年分の収支計画と説明の資料を加える場合は88,000円（税込）です。窓口は融資の仲介をしません。作る作業の料金で、融資が通ったときの報酬はいただきません。'},
  {k: /継続|顧問|毎月|月額|月々|定期|ずっと|サポート/, t: '継続サポート', p: '月1回は月11,000円、月2回は月33,000円（税込）', d: '月1回のご相談（60分）、メールでのご相談、許認可の更新・補助金の締切などの期限の管理です。月2回のプランは、資金繰り表の毎月の更新や、複数の専門家・取次ぎ先の進行の管理も行います。どちらもいつでも解約できます。'},
  {k: /紹介|専門家|士業|行政書士|税理士|社労士|社会保険労務士|司法書士|弁護士|提携|おつなぎ|取次/, t: '専門家・提携先へのおつなぎ', p: '無料', d: 'ご紹介の費用はいただきません。専門家・提携先の費用は窓口の料金に含まれず、各専門家・提携先から直接お見積り・ご請求があります。窓口が上乗せすることはありません。'}
];
function aPrice(t){
  if (!APRICE_RE.test(t)) return '';
  let rows = APRICE.filter(x => x.k.test(t));
  const notes = [];
  if (/手数料|紹介料|マージン|キックバック|リベート/.test(t)) notes.push('士業の専門家からは、紹介料を受け取りません。士業以外の提携事業者から手数料を受け取る場合は、ご依頼の前にお伝えします。お客様のお見積りに上乗せすることはありません。');
  if (/値引|割引|安く|まけ|サービスして/.test(t)) notes.push('料金は料金表のとおりです。');
  if (/官公署|役所に出す|役所へ出す|届出書|許可申請書/.test(t)) notes.push('官公署に出す書類は、窓口では扱いません。専門家（行政書士など）におつなぎします。');
  if (!rows.length && !notes.length) rows = APRICE.slice(0, 2);
  const list = rows.map(x => `<li><b>${AE(x.t)}：${AE(x.p)}</b><small>${AE(x.d)}</small></li>`).join('');
  return `<div class="as-sec as-price"><b>料金のご案内</b>
    ${list ? `<ul class="as-plist">${list}</ul>` : ''}
    ${notes.map(n => `<p class="as-note">${AE(n)}</p>`).join('')}
    <p class="as-note">金額はすべて税込です。ご依頼の前に、作業の範囲と金額を書面（電子契約）でご確認いただき、範囲を超える作業は実施の前にご相談します。料金表にないご依頼は、初回の無料相談で内容をうかがい、お見積りします。</p>
    <p class="as-note">料金の詳しい表は<a href="/flow/">「相談の流れ・費用」</a>にあります。ご相談は<a href="#contact">相談内容をまとめる</a>、お電話 <a href="tel:${AE((D.tel || '').replace(/[^\d]/g, ''))}">${AE(D.tel || '')}</a>（平日10:00〜18:00）、メール <a href="mailto:info@bsd.osaka">info@bsd.osaka</a> から。</p></div>`;
}
const ast = document.createElement('div');
ast.innerHTML = `<button type="button" class="as-fab" id="asFab" aria-haspopup="dialog" aria-controls="asPanel"><span aria-hidden="true">🧭</span>相談アシスト</button>
<div class="as-panel" id="asPanel" role="dialog" aria-modal="false" aria-labelledby="asTtl" hidden>
  <div class="as-head"><b id="asTtl">相談アシスト</b><button type="button" class="as-x" id="asX" aria-label="閉じる">✕</button></div>
  <div class="as-body">
    <label for="asIn" class="as-lead">お困りごとを、ひとことで入れてください。合いそうな分野と、相談の進め方をご案内します。</label>
    <textarea id="asIn" rows="2" placeholder="例：建設業の許可を取りたい"></textarea>
    <div class="as-ex">${AEX.map(x => `<button type="button" data-ex="${AE(x)}">${AE(x)}</button>`).join('')}</div>
    <div id="asOut" aria-live="polite"></div>
    <div class="as-foot">お電話でもご相談いただけます（平日10:00〜18:00）　<a href="tel:${AE((D.tel || '').replace(/[^\d]/g, ''))}">${AE(D.tel || '')}</a><br>入力した内容は、この画面の中だけで使い、送信はしません。</div>
  </div>
</div>`;
document.body.appendChild(ast);
const asP = $('#asPanel'), asIn = $('#asIn'), asOut = $('#asOut'), asFab = $('#asFab');
function asOpen(on){ asP.hidden = !on; asFab.setAttribute('aria-expanded', on); document.body.classList.toggle('as-on', on); if (on) setTimeout(() => asIn.focus(), 30); }
asFab.addEventListener('click', () => asOpen(asP.hidden));
$('#asX').addEventListener('click', () => { asOpen(false); asFab.focus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !asP.hidden) { asOpen(false); asFab.focus(); } });
$$('[data-ex]', asP).forEach(b => b.addEventListener('click', () => { asIn.value = b.dataset.ex; asRun(); }));
let asT; asIn.addEventListener('input', () => { clearTimeout(asT); asT = setTimeout(asRun, 250); });
function asRun(){
  const t = asIn.value.trim();
  if (!t){ asOut.innerHTML = ''; return; }
  const cats = aScore(t), faq = aFaq(t, cats), sits = aSits(cats);
  const pick = cats.length ? cats : [{c: D.cats.find(c => c.id === 'other'), hit: []}];
  const priceHtml = aPrice(t);
  asOut.innerHTML = priceHtml + `${(cats.length || !priceHtml) ? `<div class="as-sec"><b>${cats.length ? '合いそうな分野' : '当てはまる分野が見つかりませんでした'}</b>
    ${cats.length ? '' : '<p class="as-note">「その他の企業相談」としてお受けできます。4つの質問で整理することもできます。</p>'}
    <ul class="as-cats">${pick.map((x, i) => `<li><a href="#svc-${x.c.id}"><span class="as-n">${i + 1}</span><span><b>${AE(x.c.name)}</b>${x.c.lead ? `<small>${AE(x.c.lead)}</small>` : ''}${x.hit.length ? `<small class="as-why">「${AE(x.hit.slice(0, 3).join('」「'))}」から</small>` : ''}</span><span aria-hidden="true">›</span></a></li>`).join('')}</ul></div>` : ''}
    ${sits.length ? `<div class="as-sec"><b>近い相談場面</b><ul class="as-links">${sits.map(s => `<li><a href="#${s.id}">${AE(s.name)}</a></li>`).join('')}</ul></div>` : ''}
    ${faq.length ? `<div class="as-sec"><b>関係しそうな質問</b>${faq.map(f => `<details class="as-faq"><summary>${AE(f.q)}</summary><p>${AE(f.a)}</p></details>`).join('')}</div>` : ''}
    ${pick.some(x => ['subsidy', 'finance'].includes(x.c.id)) || /補助金|助成金/.test(t) ? `<div class="as-sec"><b>使える補助金・助成金を調べる</b><p class="as-note">会社の情報を入れると、対象となる可能性を理由付きで判定します（無料）。</p><a class="btn btn-o" href="/hojokin/">公的支援マッチで調べる</a></div>` : ''}
    <div class="as-go"><button type="button" class="btn btn-g" id="asGo">この内容で相談をまとめる</button><a class="btn btn-o" href="#diagnosis">4つの質問で整理する</a><a class="btn btn-o" href="tel:${AE((D.tel || '').replace(/[^\d]/g, ''))}">電話で相談する</a></div>`;
  $('#asGo').addEventListener('click', () => {
    preselect(pick.map(x => x.c.id));
    const f = $('#cFree'); if (f && !f.value.includes(t)) { f.value = (f.value ? f.value + '\n' : '') + t; saveDraft(); }
    asOpen(false); location.hash = '#contact';
  });
  $$('a[href^="#"],a[href^="/"]', asOut).forEach(a => a.addEventListener('click', () => { if (matchMedia('(max-width:900px)').matches) asOpen(false); }));
}
