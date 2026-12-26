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

  let clapping = false;
  function clear() {
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = 0; fall = null; ring = null; coming = null; ended = false; floor = 9e9; claps.length = 0; clapping = false; Object.assign(cur, { o: 0, sign: 'れんしゅう中\nのぞかないでね', sk: 1 }); sun.k = 0; fly.k = 0;
    setLook(card.k); scene = 'stage'; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: 'front', next: null, clip: null, nextClip: null, box: '', top: 0, x: .5, y: .86, s: .62, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, flip: 1, hop: 0, hv: 0, show: 1, shadow: 1 });
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = (ms, min = 300) => wait(Math.max(min, beat0 + ms - performance.now()));
  const ease = () => { fall = null; for (const b of bits) b.l = Math.min(b.l, .7); };
  const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose(CLIPOF[n], { ...o, clip: n }) : pose(still, o);
  // 幕を閉めて、うらで景色を替え、また開ける
  const shut = async (ms = 300) => { Snd.wash(260); await move({ o: 0 }, ms, cur); };
  const open = async (o = 1, ms = 420) => { Snd.wash(320); await move({ o }, ms, cur); };
  const set = (n, p, o = {}) => { coming = null; scene = n; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: p, next: null, clip: null, nextClip: null, box: '', hop: 0, hv: 0, x: .5, s: .82, ...o }); for (const b of bits) b.l = Math.min(b.l, .3); };
  const mid = () => [W / 2, H * .66];
  const cheer = (x, y) => { clapAt(x, y); Snd.clap(6); };
  async function story() {
    clear(); const T = '幕のむこうから、\n声が します。', w = GREET[card.g][3];
    try {
      if (!card.to) say(T, true); else wait(1800).then(() => { $('to').style.opacity = 0; return say(T, true); }).catch(() => {});
      await touch('そっと、のぞいてみる', mid, 0);
      // 一回目：練習をのぞいていたら、目があう
      Snd.start(); Snd.play(); Snd.pop(); $('skip').hidden = false; $('to').style.opacity = 0; pose('side', { hop: 0 }); say(''); move({ sk: 0 }, 260, cur); await wait(200); await open(.55, 500); await say('えー、ほんじつは、\nおひがらも よく……', true); act('calm', 'right', { hop: .06 }); await wait(2100); await say('まことに その、\n' + w + '……', true); await wait(1700);
      pose('front', { hop: .4 }); Snd.pop(); await say('……！', true); await wait(700); await shut(240); await say('……見てた？', true); await wait(1200);
      await touch('もう一度、のぞいてみる', mid, 4200);
      // 二回目：また見つかる
      Snd.pop(); act('scratch', 'tilt', { hop: 0 }); say(''); await open(.55, 500); await say(w + '……\nかゆい、かゆい。', true); await wait(2300); pose('front', { hop: .35 }); Snd.pop(); await say('また、見てる！', true); await wait(1100); await Promise.all(['field', 'flower', 'lake', 'night'].map(n => load('bg_' + n)));
      if (Snd.till(18.6) > 4200) { pose('tilt', { hop: .08 }); await say('のぞいちゃ、だめ。', true); await wait(1500); pose('side', { hop: .12 }); } await say('もう、外で\nれんしゅうする。', true); await wait(Snd.till(18.6)); await shut(280); set('field', 'front'); await wait(Snd.till(19.1) || Snd.toBar()); beat0 = performance.now();
      // 曲に合わせて、幕が開くたびに失敗する
      const take = async (k, n, p, o, a, b, f, first) => { if (k) set(n, p, o); say(a, true); await open(1, 380); first && first(); await until(4800 * k + 1900); f(); say(b, true); await until(4800 * k + 4420); await shut(300); await until(4800 * k + 4800, 10); };
      await take(0, 'field', 'front', {}, '10回目の れんしゅう。', '……ころんだ。', () => { pose('roll', { hop: .3 }); Snd.pop(0); burst('petal', W / 2, H * .8, 16, .6); }, () => act('front', 'front', { hop: .05 }));
      await take(1, 'flower', 'front', { s: .76 }, '25回目の れんしゅう。', 'ちょうちょが 来た。', () => { act('swat', 'up', { hop: .2 }); Snd.pop(); move({ k: 1 }, 400, fly); });
      fly.k = 0; await take(2, 'lake', 'right', {}, '48回目の れんしゅう。', 'ことばを わすれた。', () => pose('tilt', { hop: .08 }), () => act('look', 'right', { hop: .05 }));
      await take(3, 'night', 'lie', {}, '99回目の れんしゅう。', '……ねちゃった。', () => pose('sleep', { hop: .06 }));
      // 本番の前
      Snd.feel('plea'); set('stage', 'front', { s: .74 }); say('いよいよ、本番。', true); await open(.8, 700); await wait(1700); act('front', 'front', { hop: .05 }); await say('99回も、\nれんしゅうしたのに、', true); await wait(1900);
      pose('tilt', { hop: .05 }); await say('……きんちょう、する。', true); await wait(1500); await shut(420); cur.sign = '本番'; move({ sk: 1 }, 350, cur); say('');
      await Promise.all([load('bg_fin'), load('wave'), load('wave_m')]); clapping = true;
      await touch('拍手を、してあげて', mid, Math.max(2800, Snd.till(50.9)));
      // 三回目：拍手で、幕が開く
      const ms = Snd.chorus(); cheer(W * .5, H * .62); for (let i = 0, n = Math.floor(ms / 230); i < n; i++) { cheer(rnd(.2, .8) * W, rnd(.45, .85) * H); await wait(230); } await wait(ms % 230); move({ sk: 0 }, 220, cur); set('fin', 'front', { s: .85 }); sun.k = 1; Snd.feel('joy');
      for (let i = 0; i < 6; i++) setTimeout((r => () => r === run && cheer(rnd(.18, .82) * W, rnd(.4, .9) * H))(run), i * 170); await open(1, 900); await say('えっと……', true); await wait(1500);
      // ことばは、ひとつだけ
      say(''); clapping = false; Snd.pop(); pose('wave', { hop: .3, clip: 'wave' }); fall = 'petal'; burst('flower', W / 2, H * .46, 60, 1.4); burst('heart', W / 2, H * .46, 12); await wait(250); greet(); Snd.clap(10, .22); await wait(3300);
      cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; pose('leap', { hop: .15, clip: 'leap' }); Snd.pop(); burst('flower', W / 2, H * .46, 40, 1.3); Snd.clap(10, .2); await wait(3000); cat.top = 0; await finish();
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
    Snd.feel('letter'); fitLetter(); letter.inert = false; letter.classList.add('on'); move({ k: 0 }, 500, sun); Snd.scratch(300, .05); const top = letter.offsetTop / H; await wait(30);
    pose('sphinx', { hop: .3 }); move({ y: top + .022, s: Math.min(1, (top - .265) * H / unit() / .64) }, 650); cat.shadow = .5; floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_fin'), load('wave'), load('sphinx'), load('sphinx_m')]); $('to').style.opacity = 0; scene = 'fin'; cur.o = 1; cur.sk = 0; sun.k = 1; Object.assign(cat, { x: .5, s: .85 }); fall = 'petal'; pose('wave', { hop: .3, clip: 'wave' }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

  // 手紙のあとも、猫とあそべる
  const PLAY = ['roll', 'love', 'wave', 'scratch', 'lie', 'stretch', 'roll2', 'joy', 'paw', 'swat', 'up', 'calm'];
  function play(x, y) { Snd.pop(); let n; if (cat.pose === 'sleep') n = 'tilt'; else do n = PLAY[Math.random() * PLAY.length | 0]; while (n === lastPose); lastPose = n; pose(CLIPOF[n] || n, { clip: n, hop: n === 'joy' ? .5 : .22 }); burst('heart', x, y, 7, .5); idle = performance.now(); }
  setInterval(() => { if (ended && cat.pose !== 'sleep' && performance.now() - idle > 11000) pose('sleep', { hop: .05 }); }, 1000);

  const ui = e => e.target.closest('button,form,a,#vol');
  stage.addEventListener('pointerdown', e => { if (ui(e)) return; if (clapping) { const r = stage.getBoundingClientRect(); cheer(e.clientX - r.left, e.clientY - r.top); return; } if (!ended) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < letter.offsetTop + 30 && hitCat(x, y)) play(x, y); });
  // 指を離した時に進む。音もここで鳴らせるようになる
  stage.addEventListener('pointerup', e => { if (!ui(e) && tapped) tapped(); }); addEventListener('click', () => Snd.wake()); addEventListener('touchend', () => Snd.wake());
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
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'renshu-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = [...pickK]; return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft) pickK = okLook(draft.k);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('れんしゅう中です。のぞかないでね。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, cat, cur, box: () => catBox().edge, moving: () => tweens.size };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k); Promise.all([load('bg_stage'), load('curtain'), load('valance'), load('front'), load('front_m')]).then(() => { requestAnimationFrame(frame); story(); Object.keys(POSE).forEach(n => { load(n); load(n + '_m'); }); ['field', 'flower', 'lake', 'night', 'fin'].forEach(n => load('bg_' + n)); ['calm', 'scratch', ...Object.keys(CLIPOF)].reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
