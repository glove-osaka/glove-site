// 物語の進行と、カードを作る画面
{
  const cap = $('cap'), hint = $('hint'), letter = $('letter'), form = $('form');
  let run = 0, card = read() || fresh(), tapped = null, ended = false, idle = 0, lastPose = '', brush = '', painting = null;
  function fresh() { return { g: FIRST, to: '', from: '', msg: GREET[FIRST][2], ps: PS, k: [[0, 0, 0, 0, 0], [4, 0, 0, 0, 1]] }; }
  function okLook(k) { return LOOK.map((g, i) => { const v = +(k || '')[i]; return g.of[v] ? v : 0; }); }
  function pack(c) { let s = ''; new TextEncoder().encode(JSON.stringify([c.g, c.to, c.from, c.msg, c.ps, c.k[0].join('') + c.k[1].join('')])).forEach(b => s += String.fromCharCode(b)); return 'c-' + btoa(s).replace(/=/g, '').replace(/\+/g, '-a').replace(/\//g, '-b'); }
  function read() { try { const h = location.hash.slice(1); if (!h.startsWith('c-')) return null; const b = atob(h.slice(2).replace(/-a/g, '+').replace(/-b/g, '/')), a = JSON.parse(new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)))); if (!GREET[a[0]]) return null; const t = (v, n) => String(v || '').slice(0, n); return { g: a[0], to: t(a[1], 16), from: t(a[2], 16), msg: t(a[3], 160), ps: t(a[4], 60), k: [okLook(String(a[5] || '').slice(0, 5)), okLook(String(a[5] || '').slice(5, 10))] }; } catch { return null; } }

  const GONE = Symbol(), wait = ms => { const r = run; return new Promise((ok, no) => setTimeout(() => r === run ? ok() : no(GONE), ms)); };
  const say = async (t, slip) => { if (cap.classList.contains('on')) { cap.classList.remove('on'); await wait(380); } cap.textContent = t; cap.classList.toggle('slip', !!slip); cap.offsetWidth; if (t) cap.classList.add('on'); };
  // 指でぬる（またはさわる）のを待つ。mode：fade＝消える色 stay＝残る色
  const touch = async (text, mode, auto) => { const r = run; hint.textContent = text; hint.classList.add('on'); ring = () => [W * .74, H * .56]; brush = mode; stage.classList.add('draw'); let byHand = true; await new Promise(ok => { const t = auto && setTimeout(() => { byHand = false; ok(); }, auto); tapped = () => { clearTimeout(t); ok(); }; }); tapped = null; ring = null; hint.classList.remove('on'); if (mode === 'fade') { brush = ''; stage.classList.remove('draw'); } if (r !== run) throw GONE; if (!byHand) stroke(W * .74, H * .56, W * .17); };
  function stroke(x, y, r) { if (!brush) return; dab(x, y, r, brush === 'stay'); if (painting) painting.last = [x, y]; if (x > W * .5) painted = true; }
  let painted = false; const lastXY = () => painting && painting.last || [W * .74, H * .56];

  function clear() {
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = dabs.length = pots.length = 0; filling = null; fall = null; ring = null; coming = null; ended = false; floor = 9e9; brush = ''; painting = null; painted = false; stage.classList.remove('draw');
    setLook(card.k[0], card.k[1]); scene = 'plaza'; whole = false; half = true; primer(); zoom = 0; for (const c of [me, pal]) c.clip && c.clip.pause(); Object.assign(me, BASE, HOME.me, { look: card.k[0], pose: 'right' }); Object.assign(pal, BASE, HOME.pal, { look: card.k[1], show: 0, flip: -1, mode: 'reveal' });
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = ms => wait(Math.max(1100, beat0 + ms - performance.now()));
  const both = (n, o = {}) => { pose(CLIPOF[o.clip] || n, { ...o, who: me }); pose(CLIPOF[o.clip] || n, { ...o, who: pal, bend: -(o.bend || 1) }); };
  // 静止画と動画のうち、使える方で動く
  const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose('front', { ...o, clip: n }) : pose(still, o);
  async function story() {
    clear();
    try {
      if (!card.to) say('この絵は、\n右半分が まっしろです。', true); else wait(1800).then(() => { $('to').style.opacity = 0; return say('この絵は、\n右半分が まっしろです。', true); }).catch(() => {});
      await touch('白いところを、指でぬってみる', 'fade', 0);
      if (!painted) dab(W * .74, H * .5, W * .2, false);
      // 一回目：ぬっても、色が消えてしまう
      Snd.start(); Snd.play(); Snd.wash(700); $('skip').hidden = false; $('to').style.opacity = 0; await say(''); await wait(650); act('look', 'right', { hop: .25 }); await wait(500); await say('……あれ？', true); await wait(1250); await say('消えちゃった。', true); await wait(900);
      await touch('もう一度、ぬってみる', 'fade', 6000); Snd.wash(700);
      // 二回目：猫が止める
      await say(''); await wait(350); act('swat', 'front', { hop: .3 }); Snd.pop(); await say('そこは、だめ。', true); await wait(1900); pose('side', { hop: .1 }); await say('なにを しても、\n色が つかないの。', true); await wait(2100);
      const rem = Snd.till(16.06); if (rem > 700) { act('calm', 'front', { hop: .05 }); await wait(rem); } await say('……じつは、\nやってみたんだ。', true); pose('front', { hop: .08 }); await wait(1300);
      await Promise.all(['flower', 'japan', 'night', 'fin'].map(n => load('bg_' + n)));
      await wait(Snd.till(19.26) || Snd.toBar()); beat0 = performance.now();
      // 花で、うめてみた
      paintTo('flower', 1200); fall = 'petal'; await wait(330); pose('up', { hop: .25, clip: 'up' }); say('お花を、\nいっぱい おいてみた。', true); await wait(500); plant(); Snd.pop(); await until(3000); say('……色が、ぬけた。', true); await until(4800);
      // ころがって、うめてみた
      fall = null; for (const b of bits) b.l = Math.min(b.l, .7); paintTo('japan', 1200); await wait(330); Object.assign(me, { mode: 'line', lo: 0, hi: 1 }); move({ x: .5, s: .95 }, 380); pose('lie', { hop: .3 }); Snd.pop(); say('ころがって、\nうめてみた。', true); await until(7600); say('……はんぶん、消えた。', true); await until(9600);
      // とびこんで、うめてみた
      paintTo('plaza', 1200); await wait(200); Object.assign(me, { x: .28, s: .56 }); pose('leap', { hop: .5, clip: 'leap' }); Snd.pop(); await wait(260); move({ x: .74 }, 900); say('とびこんで、\nうめてみた。', true); await until(12400); say('……しっぽだけ、\nのこった。', true); await until(14400);
      // あけて、待つことにした
      paintTo('night', 1200); await wait(330); Object.assign(me, { mode: '', ...HOME.me, s: .6 }); pose('sleep', { hop: .12 }); say('だから、あけたまま\n待つことにした。', true); await until(18900);
      // 本音
      Snd.feel('plea'); paintTo('plaza', 1300); await wait(420); pose('front', { hop: .1, clip: 'front' }); say('どこへ行っても、\nとなりは まっしろ。', true); await wait(3000);
      pose('tilt', { hop: .05 }); await say('だって、ここは……', true); await wait(1500);
      pose('wave', { hop: .12 }); await say('きみの 場所だから。', true); await wait(500);
      Object.assign(pal, { show: 1, pose: 'front' });
      await touch('となりを、指でぬって', 'stay', Math.max(2800, Snd.till(50.9)));
      // 三回目：色が残り、もう一匹が現れる
      const ms = Snd.chorus(); Snd.wash(900); say(''); for (let i = 0, n = Math.floor(ms / 260); i < n; i++) { burst('heart', ...lastXY(), 2, .35); await wait(260); } await wait(ms % 260);
      Snd.feel('joy'); const at = lastXY(); burst('flower', ...at, 40, 1.2); const d = fillAll(1900, ...at); await wait(700); pose('right', { hop: .15 }); await say('……いた。', true); await d; brush = ''; stage.classList.remove('draw'); pal.mode = ''; await wait(700);
      // ふたりで踊る
      paintTo('fin', 1500); fall = 'petal'; both('joy', { hop: .3, clip: 'joy' }); Snd.pop(); burst('heart', W / 2, H * .7, 14); await wait(500); say('やっと、そろった。', true); await wait(3500);
      say(''); Snd.pop(); both('wave', { hop: .25, clip: 'wave' }); burst('flower', W / 2, H * .8, 50, 1.2);
      await wait(450); greet(); await wait(4300); await finish();
    } catch (e) { if (e !== GONE) throw e; }
  }
  function greet() { const h = $('greet'); h.textContent = ''; let k = 0; GREET[card.g][1].split('\n').forEach((l, i) => { if (i) h.append(document.createElement('br')); for (const c of l) { const s = document.createElement('span'); s.textContent = c; s.style.animationDelay = k++ * .13 + 's'; h.append(s); } }); }
  // 長い手紙は、紙に収まるまで字を小さくする（読める大きさまで）
  function fitLetter() { const b = letter.querySelector('.in'); let f = W < 300 ? 14 : 17; do letter.style.setProperty('--f', f + 'px'); while (b.scrollHeight > b.clientHeight + 1 && --f >= 13); more(); }
  function more() { const b = letter.querySelector('.in'); letter.classList.toggle('more', b.scrollHeight - b.scrollTop > b.clientHeight + 6); }
  letter.querySelector('.in').addEventListener('scroll', more);
  addEventListener('resize', () => { if (ended) { fitLetter(); for (const c of [me, pal]) { c.y = letter.offsetTop / H + .02; c.top = $('greet').offsetTop + $('greet').offsetHeight + 4; } floor = letter.offsetTop; } });
  async function finish() {
    $('skip').hidden = true; cap.classList.remove('on'); $('lto').textContent = card.to ? card.to + 'へ' : ''; $('lmsg').textContent = card.msg; $('lfrom').textContent = card.from ? card.from + 'より' : ''; $('lps').textContent = card.ps ? '追伸　' + card.ps : '';
    Snd.feel('letter'); fitLetter(); letter.inert = false; letter.classList.add('on'); Snd.scratch(300, .05); const top = letter.offsetTop / H; await wait(30);
    both('sphinx', { hop: .2 }); for (const c of [me, pal]) { move({ y: top + .02, s: Math.min(1, (top - .265) * H / unit() / .64) }, 650, c); c.shadow = .5; } floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); me.top = pal.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_fin'), load('sphinx'), load('sphinx_m'), load('wave')]); $('to').style.opacity = 0; scene = 'fin'; whole = true; fall = 'petal'; Object.assign(pal, { show: 1, mode: '' }); both('wave', { hop: .2, clip: 'wave' }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

  // 手紙のあとも、猫とあそべる
  const PLAY = ['roll', 'love', 'wave', 'scratch', 'lie', 'stretch', 'roll2', 'joy', 'paw', 'swat', 'up', 'calm'];
  function play(c, x, y) { Snd.pop(); let n; if (c.pose === 'sleep') n = 'tilt'; else do n = PLAY[Math.random() * PLAY.length | 0]; while (n === lastPose); lastPose = n; pose(CLIPOF[n] || n, { who: c, clip: n, hop: .2 }); burst('heart', x, y, 7, .5); idle = performance.now(); }
  setInterval(() => { if (ended && performance.now() - idle > 11000) for (const c of [me, pal]) if (c.pose !== 'sleep') pose('sleep', { who: c, hop: .05 }); }, 1000);

  const ui = e => e.target.closest('button,form,a,#vol'), xy = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  stage.addEventListener('pointerdown', e => {
    if (ui(e)) return; const [x, y] = xy(e);
    if (brush) { painting = { last: [x, y] }; stroke(x, y, W * .15); if (tapped && brush === 'stay') tapped(); return; }
    if (ended && y < letter.offsetTop + 30) for (const c of [me, pal]) if (on2(c, () => hitCat(x, y))) { play(c, x, y); break; }
  });
  stage.addEventListener('pointermove', e => { const [x, y] = xy(e); me.aim = (x / W - .5) * .7; pal.aim = -me.aim; if (painting && brush && Math.hypot(x - painting.last[0], y - painting.last[1]) > W * .045) { stroke(x, y, W * rnd(.09, .13)); if (Math.random() < .3) bit('light', x, y, rnd(-30, 30), rnd(-60, 0), W * .02, 1.2); } });
  // 指を離したら、次へ進む。音もここで鳴らせるようになる
  const lift = () => { if (painting) { painting = null; if (tapped) tapped(); } };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('click', () => Snd.wake()); addEventListener('touchend', () => Snd.wake());
  addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && tapped && !e.target.closest('button,form,a,#vol')) { e.preventDefault(); tapped(); } });
  $('skip').onclick = jumpToLetter; $('again').onclick = () => { Snd.rest(); story(); };
/* 音の設定 */
  const vr = $('vr'), box = $('vol'), show = o => { box.hidden = !o; $('snd').setAttribute('aria-expanded', o); };
  vr.value = MUSIC; try { const v = localStorage.getItem('neko-music'); if (v !== null && +v >= 0 && +v <= 100) vr.value = +v; } catch { /* 保存できない環境 */ } Snd.volume(vr.value / 100);
  vr.oninput = () => { Snd.volume(vr.value / 100); try { localStorage.setItem('neko-music', vr.value); } catch { /* 同上 */ } };
  $('snd').onclick = () => show(box.hidden);
  $('mute').onclick = () => { const on = Snd.toggle(); $('snd').setAttribute('aria-pressed', on); $('mute').textContent = on ? '音をすべて消す' : '音を出す'; };
  document.addEventListener('pointerdown', e => { if (!box.hidden && !e.target.closest('#vol,#snd')) show(false); }, true);

  /* 2匹の猫をえらぶ */
  let pick2 = fresh().k, who = 0; const pv = $('pv'), pc = pv.getContext('2d'), tabs = [$('who0'), $('who1')];
  tabs.forEach((b, i) => { b.onclick = () => { who = i; showPick(); }; });
  LOOK.forEach((gr, gi) => { if (!gr.id) return; const f = document.createElement('fieldset'), l = document.createElement('legend'); l.textContent = gr.name; f.append(l); gr.of.forEach((o, i) => { if (!o) return; const b = document.createElement('label'), r = document.createElement('input'); r.type = 'radio'; r.name = 'k-' + gr.id; r.id = r.name + i; r.value = i; b.append(r); if (o[1]) { const s = document.createElement('i'); s.style.background = o[1]; b.append(s); } b.append(o[0]); r.onchange = () => { pick2[who][gi] = i; if (!gi) pick2[who][1] = o[3]; showPick(); }; f.append(b); }); $('picks').append(f); });
  async function showPick() { tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === who)); pick2[who].forEach((v, i) => { if (LOOK[i].id) $('k-' + LOOK[i].id + v).checked = true; }); await Promise.all([load('front'), load('front_m')]); pc.clearRect(0, 0, 800, 460); [0, 1].forEach(n => { const i = stillCat('front', [...pick2[n]]), s = (i.naturalWidth || i.width) / 760; if (!i.width) return; pc.save(); pc.globalAlpha = n === who ? 1 : .45; pc.translate(n ? 800 : 0, 0); if (n) pc.scale(-1, 1); pc.drawImage(i, 165 * s, 55 * s, 432 * s, 625 * s, 48, 8, 310, 448); pc.restore(); }); }

  /* カードを作る */
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'hanbun-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = pick2.map(k => [...k]); return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft && draft.k && draft.k.length === 2) pick2 = draft.k.map(okLook);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('半分だけの絵が、届いています。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, boxes: () => [me, pal].filter(c => c.show).map(c => [c.pose, c.next || c.hop < 0 ? 1 : 0, ...on2(c, () => catBox().edge)]) };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k[0], card.k[1]); Promise.all([load('bg_white'), load('bg_plaza'), load('right'), load('right_m')]).then(() => { requestAnimationFrame(frame); story(); Object.keys(POSE).forEach(n => { load(n); load(n + '_m'); }); ['flower', 'japan', 'night', 'fin'].forEach(n => load('bg_' + n)); Object.keys(CLIPOF).reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
