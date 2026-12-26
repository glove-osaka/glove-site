// 物語の進行と、カードを作る画面
{
  const cap = $('cap'), hint = $('hint'), letter = $('letter'), form = $('form');
  let run = 0, card = read() || fresh(), tapped = null, ended = false, idle = 0, lastPose = '';
  function fresh() { return { g: FIRST, to: '', from: '', msg: GREET[FIRST][2], ps: PS, k: [0, 0, 0, 0, 0] }; }
  function okLook(k) { return LOOK.map((g, i) => { const v = +(k || '')[i]; return g.of[v] ? v : 0; }); }
  function pack(c) { let s = ''; new TextEncoder().encode(JSON.stringify([c.g, c.to, c.from, c.msg, c.ps, c.k.join('')])).forEach(b => s += String.fromCharCode(b)); return 'c-' + btoa(s).replace(/=/g, '').replace(/\+/g, '-a').replace(/\//g, '-b'); }
  function read() { try { const h = location.hash.slice(1); if (!h.startsWith('c-')) return null; const b = atob(h.slice(2).replace(/-a/g, '+').replace(/-b/g, '/')), a = JSON.parse(new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)))); if (!GREET[a[0]]) return null; const t = (v, n) => String(v || '').slice(0, n); return { g: a[0], to: t(a[1], 16), from: t(a[2], 16), msg: t(a[3], 160), ps: t(a[4], 60), k: okLook(a[5]) }; } catch { return null; } }

  const GONE = Symbol(), wait = ms => { const r = run; return new Promise((ok, no) => setTimeout(() => r === run ? ok() : no(GONE), ms)); };
  const say = async (t, slip) => { if (cap.classList.contains('on')) { cap.classList.remove('on'); await wait(380); } cap.textContent = t; cap.classList.toggle('slip', !!slip); cap.offsetWidth; if (t) cap.classList.add('on'); };
  // さわるのを待つ。長く待つと自動で進む
  const touch = async (text, at, auto) => { const r = run; hint.textContent = text; hint.classList.add('on'); ring = at; await new Promise((ok, no) => { const t = auto && setTimeout(ok, auto); tapped = () => { clearTimeout(t); ok(); }; }); tapped = null; ring = null; hint.classList.remove('on'); if (r !== run) throw GONE; };

  function clear() {
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = 0; fall = null; ring = null; coming = null; ended = false; floor = 9e9; tally = 7;
    setLook(card.k); scene = 'white'; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: 'back', next: null, clip: null, nextClip: null, box: '', top: 0, x: .5, y: .77, s: 1, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, flip: 1, hop: 0, hv: 0, show: 1, shadow: 1 });
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = ms => wait(Math.max(1100, beat0 + ms - performance.now()));
  async function season(k, bg, bit, p, text, extra) {
    const before = paintTo(bg, 1300); for (const b of bits) b.l = Math.min(b.l, .7); fall = bit; await wait(330); pose(p, { hop: .3, clip: p }); extra && extra(); say(text, true); await before; await until(4800 * k);
  }
  async function story() {
    clear(); const back = () => spot(371, 380);
    try {
      if (!card.to) say('猫が、すねています。'); else wait(1800).then(() => say('\n猫が、すねています。'), () => {});
      await touch('そっと、つついてみる', back, 0);
      // 一回目：気づいたのに、知らんぷり
      Snd.start(); Snd.play(); Snd.pop(); $('skip').hidden = false; pose('glance', { hop: .5, bend: -3 }); $('to').style.opacity = 0; await say('……！'); await wait(1150);
      pose('back', { hop: .12, bend: 4 }); Snd.pop(0); await say('ぷいっ。'); await wait(1000);
      await touch('もう一度、つついてみる', back, 7000);
      // 二回目：強がり
      const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose('front', { ...o, clip: n }) : pose(still, o);
      Snd.pop(); act('look', 'side', { hop: .35 }); await say('べつに、\n待ってなんか いないもん。'); await wait(900);
      Snd.scratch(1900, .07); for (let i = 0; i < 48; i++) { tally += 1; await wait(38); }
      // 照れかくしに、顔を洗う
      await wait(500); act('wash', 'right', { hop: .08 }); await say('……いそがしいし。'); await wait(2300); const rem = Snd.till(16.06); if (rem > 700) { act('calm', 'front', { hop: .05 }); await wait(rem); } await say('……ほんとは。'); pose('up2', { hop: .08 }); await wait(1300);
      await Promise.all(['spring', 'summer', 'autumn', 'winter', 'dawn'].map(n => load('bg_' + n)));
      await wait(Snd.till(19.26) || Snd.toBar()); beat0 = performance.now();
      await season(1, 'spring', 'petal', 'up', '春も、待ってた。');
      await season(2, 'summer', 'light', 'lie', '夏も、とけながら\n待ってた。');
      await season(3, 'autumn', 'maple', 'leap', '秋は、ちょっと遊んで……\n待ってた。', () => { const [x, y] = [W / 2, H * .7]; burst('maple', x, y, 40); });
      await season(4, 'winter', 'snow', 'sleep', '冬も、まるくなって\n待ってた。');
      // 紙に戻って、本音
      fall = null; for (const b of bits) b.l = Math.min(b.l, .7); Snd.feel('plea'); const w = paintTo('white', 1300); await wait(420); pose('front', { hop: .1, clip: 'front' }); say('だって、'); await w; await wait(1100);
      pose('tilt', { hop: .05 }); await say('いちばんに、\n会いたかったから。'); await wait(2000);
      pose('wave', { hop: .12 }); await say('……手、あわせて。'); const paw = () => spot(599, 232);
      await touch('前足に、さわる', paw, Math.max(2800, Snd.till(50.9)));
      // 三回目：世界に色がつく
      const at = paw(), ms = Snd.chorus(); Snd.pop(); say(''); fall = 'light'; cat.sv -= 1.5; for (let i = 0, n = Math.floor(ms / 260); i < n; i++) { burst('heart', ...at, 2, .35); await wait(260); } await wait(ms % 260);
      Snd.feel('joy'); burst('heart', ...at, 14); burst('flower', ...at, 46, 1.3); say(''); const d = paintTo('dawn', 1700, at); await wait(260);
      pose('joy', { hop: .5, bend: 3, clip: 'joy' }); fall = 'light'; await wait(900); say('やっと、会えた。', true); await d; await wait(2300);
      say(''); Snd.pop(); pose('wave', { hop: .4, clip: 'wave' }); burst('flower', W / 2, H * .76, 50, 1.3);
      await wait(450); greet(); await wait(4300); await finish();
    } catch (e) { if (e !== GONE) throw e; }
  }
  function greet() { const h = $('greet'); h.textContent = ''; let k = 0; GREET[card.g][1].split('\n').forEach((l, i) => { if (i) h.append(document.createElement('br')); for (const c of l) { const s = document.createElement('span'); s.textContent = c; s.style.animationDelay = k++ * .13 + 's'; h.append(s); } }); }
  // 長い手紙は、紙に収まるまで字を小さくする（読める大きさまで）
  function fitLetter() { const b = letter.querySelector('.in'); let f = W < 300 ? 14 : 17; do letter.style.setProperty('--f', f + 'px'); while (b.scrollHeight > b.clientHeight + 1 && --f >= 13); more(); }
  function more() { const b = letter.querySelector('.in'); letter.classList.toggle('more', b.scrollHeight - b.scrollTop > b.clientHeight + 6); }
  letter.querySelector('.in').addEventListener('scroll', more);
  addEventListener('resize', () => { if (ended) { fitLetter(); cat.y = letter.offsetTop / H + .022; cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; floor = letter.offsetTop; } });
  async function finish() {
    $('skip').hidden = true; cap.classList.remove('on'); $('lto').textContent = card.to ? card.to + 'へ' : ''; $('lmsg').textContent = card.msg; $('lfrom').textContent = card.from ? card.from + 'より' : ''; $('lps').textContent = card.ps ? '追伸　' + card.ps : '';
    Snd.feel('letter'); fitLetter(); letter.inert = false; letter.classList.add('on'); Snd.scratch(300, .05); const top = letter.offsetTop / H; await wait(30);
    pose('sphinx', { hop: .3 }); move({ y: top + .022, s: Math.min(1, (top - .265) * H / unit() / .64) }, 650); cat.shadow = .5; floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_dawn'), load('sphinx'), load('sphinx_m')]); $('to').style.opacity = 0; scene = 'dawn'; fall = 'light'; pose('wave', { hop: .3, clip: 'wave' }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

  // 手紙のあとも、猫とあそべる
  const PLAY = ['roll', 'love', 'wave', 'scratch', 'lie', 'stretch', 'roll2', 'joy', 'paw', 'swat', 'up', 'calm'];
  function play(x, y) { Snd.pop(); let n; if (cat.pose === 'sleep') n = 'tilt'; else do n = PLAY[Math.random() * PLAY.length | 0]; while (n === lastPose); lastPose = n; pose(CLIPOF[n] || n, { clip: n, hop: n === 'joy' ? .5 : .22 }); burst('heart', x, y, 7, .5); idle = performance.now(); }
  setInterval(() => { if (ended && cat.pose !== 'sleep' && performance.now() - idle > 11000) pose('sleep', { hop: .05 }); }, 1000);

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('button,form,#line,#vol')) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (tapped) { e.preventDefault(); return; }
    if (ended && hitCat(x, y) && y < letter.offsetTop + 30) play(x, y); else if (!ended && !e.target.closest('#letter') && scene !== 'white') burst({ spring: 'petal', autumn: 'maple', winter: 'snow' }[scene] || 'light', x, y, 12, .6);
  });
  stage.addEventListener('click', e => { if (tapped && !e.target.closest('button,form,a,#vol')) tapped(); });
  stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); cat.aim = ((e.clientX - r.left) / W - .5) * .7; });
  addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && tapped && !e.target.closest('button,form,a,#vol')) { e.preventDefault(); tapped(); } });
  $('skip').onclick = jumpToLetter; $('again').onclick = () => { Snd.rest(); story(); };
/* 音の設定 */
  const vr = $('vr'), box = $('vol'), show = o => { box.hidden = !o; $('snd').setAttribute('aria-expanded', o); };
  vr.value = MUSIC; try { const v = localStorage.getItem('neko-music'); if (v !== null && +v >= 0 && +v <= 100) vr.value = +v; } catch { /* 保存できない環境 */ } Snd.volume(vr.value / 100);
  vr.oninput = () => { Snd.volume(vr.value / 100); try { localStorage.setItem('neko-music', vr.value); } catch { /* 同上 */ } };
  $('snd').onclick = () => show(box.hidden);
  $('mute').onclick = () => { const on = Snd.toggle(); $('snd').setAttribute('aria-pressed', on); $('mute').textContent = on ? '音をすべて消す' : '音を出す'; };
  document.addEventListener('pointerdown', e => { if (!box.hidden && !e.target.closest('#vol,#snd')) show(false); }, true);

  /* 猫をえらぶ */
  let pickK = [0, 0, 0, 0, 0]; const pv = $('pv'), pc = pv.getContext('2d');
  LOOK.forEach((gr, gi) => { if (!gr.id) return; const f = document.createElement('fieldset'), l = document.createElement('legend'); l.textContent = gr.name; f.append(l); gr.of.forEach((o, i) => { if (!o) return; const b = document.createElement('label'), r = document.createElement('input'); r.type = 'radio'; r.name = 'k-' + gr.id; r.id = r.name + i; r.value = i; b.append(r); if (o[1]) { const s = document.createElement('i'); s.style.background = o[1]; b.append(s); } b.append(o[0]); r.onchange = () => { pickK[gi] = i; if (!gi) { pickK[1] = o[3]; } showPick(); }; f.append(b); }); $('picks').append(f); });
  async function showPick() { pickK.forEach((v, i) => { if (LOOK[i].id) $('k-' + LOOK[i].id + v).checked = true; }); await Promise.all([load('front'), load('front_m')]); const i = stillCat('front', [...pickK]), s = (i.naturalWidth || i.width) / 760; pc.clearRect(0, 0, 520, 520); if (i.width) pc.drawImage(i, 85 * s, 20 * s, 680 * s, 680 * s, 0, 0, 520, 520); }

  /* カードを作る */
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'ushiromuki-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = [...pickK]; return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft) pickK = okLook(draft.k);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('あなたに会いたがっている猫がいます。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, box: () => catBox().edge };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k); Promise.all([load('bg_white'), load('back'), load('back_m')]).then(() => { requestAnimationFrame(frame); story(); Object.keys(POSE).forEach(n => { load(n); load(n + '_m'); }); ['spring', 'summer', 'autumn', 'winter', 'dawn'].forEach(n => load('bg_' + n)); Object.keys(CLIPOF).reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
