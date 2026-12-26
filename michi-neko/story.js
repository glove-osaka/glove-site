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
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = 0; fall = null; ring = null; coming = null; ended = false; floor = 9e9; metOn = false; Object.assign(sign, { k: 1, shake: 0, name: card.to && card.to.length < 9 ? card.to : 'あなた' }); Object.assign(env, { k: 1, side: 1, x: null, h: 0, v: 0, a: 0 }); Object.assign(map, { k: 0, open: 0, p: 0, glow: 0, al: 1 });
    setLook(card.k); scene = 'lane'; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: 'front', next: null, clip: null, nextClip: null, box: '', top: 0, x: .27, y: .86, s: .72, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, flip: 1, hop: 0, hv: 0, show: 1, shadow: 1 });
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = ms => wait(Math.max(1100, beat0 + ms - performance.now()));
  const ease = () => { fall = null; for (const b of bits) b.l = Math.min(b.l, .7); };
  const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose(CLIPOF[n], { ...o, clip: n }) : pose(still, o);
  // 道をまちがえる：横から、次の景色が広がる
  const turn = (n, dir) => { ease(); return paintTo(n, 1250, [dir < 0 ? -W * .05 : W * 1.05, H * .6]); };
  const post = () => { const [x, y] = signAt(); return [x, y + W * .06]; };
  async function story() {
    clear(); const T = 'お手紙を\nとどけに 行きます。';
    try {
      if (!card.to) say(T, true); else wait(1800).then(() => { $('to').style.opacity = 0; return say(T, true); }).catch(() => {});
      await touch('道を おしえてあげる', post, 0);
      // 一回目：教わったのに、反対へ
      Snd.start(); Snd.play(); Snd.pop(); sign.shake = 1; $('skip').hidden = false; $('to').style.opacity = 0; pose('wave', { hop: .25 }); await say('うん、わかった！', true); await wait(1300);
      cat.flip = -1; env.side = -1; pose('leap', { hop: .4, clip: 'leap' }); Snd.pop(); await say('こっちだね。', true); await wait(700);
      const d = turn('river', -1); await wait(350); move({ k: 0 }, 300, sign); await wait(250); cat.flip = 1; env.side = 1; move({ x: .46, s: .8 }, 500); act('look', 'right', { hop: .2 }); say(''); await d; await say('……あれ？', true); await wait(1000); await say('川に、出ちゃった。', true); await wait(1700);
      move({ x: .27, s: .72 }, 500); pose('side', { hop: .2 }); Snd.pop(); await move({ k: 1 }, 420, sign); await say('もう一回、おしえて？', true);
      await touch('もう一度、おしえてあげる', post, 5000);
      // 二回目：今度こそ、と言うけれど
      Snd.pop(); sign.shake = 1; act('up', 'up', { hop: .3 }); await say('こんどは、だいじょうぶ。', true); await wait(900); let rem = Snd.till(16.4); if (rem > 2300) { await wait(200); pose('front', { hop: .15 }); await say('この道は、とくいなの。', true); rem = Snd.till(16.4); } if (rem > 0) await wait(rem); await say('……たぶん。', true); pose('tilt', { hop: .08 });
      await Promise.all(['forest', 'japan', 'hill', 'star', 'house'].map(n => load('bg_' + n)));
      await wait(Snd.till(19.26) || Snd.toBar()); beat0 = performance.now(); sign.shake = .6;
      // 曲に合わせて、つぎつぎと道をまちがえる
      const lost = async (k, n, dir, p, c, fl, a, b, x) => { turn(n, dir); fall = fl; metOn = n === 'star'; move({ k: 0 }, 260, sign); await wait(330); cat.flip = dir < 0 ? -1 : 1; env.side = -cat.flip; move({ x, s: .8 }, 520); act(c, p, { hop: .3 }); Snd.pop(); say(a, true); await until(4800 * k + 2700); say(b, true); await until(4800 * k + 4800); };
      await lost(0, 'forest', 1, 'leap', 'leap', 'light', '森に、\nはいっちゃった。', 'わあ、まぶしい。', .55);
      await lost(1, 'japan', -1, 'right', 'look', 'petal', 'ここは……\nどこだろう。', 'お花の いいにおい。', .45);
      await lost(2, 'hill', 1, 'lie', '-', 'petal', 'のぼりすぎちゃった。', 'でも、いいながめ。', .5);
      await lost(3, 'star', -1, 'up2', '-', null, '夜に なっちゃった。', 'ほら、見て。\nながれ星。', .5);
      // 着いてから、打ち明ける
      Snd.feel('plea'); metOn = false; turn('house', 1); await wait(420); cat.flip = 1; env.side = 1; move({ x: .5, s: .78 }, 500); act('front', 'front', { hop: .15 }); say('やっと、つきました。', true); await wait(2700);
      pose('tilt', { hop: .05 }); await say('……じつはね、', true); await wait(1300);
      pose('side', { hop: .1 }); Snd.pop(); move({ x: .64 }, 450); move({ k: 1 }, 400, map); await say('道、ぜんぶ しってたの。', true); await wait(900);
      await touch('地図を、ひらいてみて', () => [W * .215, H * .845], Math.max(2800, Snd.till(50.9)));
      // 三回目：地図がひらき、まちがえた道がつながる
      const ms = Snd.chorus(); Snd.scratch(260, .06); say(''); cat.top = H * .5 + mapSize() * .53; move({ x: .5, s: .6, y: .93 }, 600); move({ k: 0 }, 300, env); pose('up', { hop: .1, clip: 'up' }); await move({ k: 2 }, Math.max(450, Math.min(800, ms)), map); if (ms > 800) await wait(ms - 800);
      Snd.feel('joy'); Snd.wash(600); move({ open: 1 }, 700, map); await wait(500); say('まちがえた道を、\nつないでみると……', true); await wait(300);
      const draw = move({ p: 1 }, 4300, map, t => t); Snd.scratch(4200, .04); for (const st of STOPS) setTimeout(((r, f) => () => { if (r === run) { Snd.pop(); burst('light', ...mapPt(f), 7, .4); } })(run, st[1]), st[1] * 4300); await draw;
      Snd.pop(); move({ glow: 1 }, 500, map); burst('heart', W / 2, H * .47, 26, 1.1); pose('front', { hop: .25, clip: 'love' }); await say('きれいな所、ぜんぶ\n見せたかったから。', true); await wait(2900);
      // 朝の庭で、手紙をわたす
      say(''); paintTo('fin', 1500); fall = 'petal'; await move({ al: 0 }, 500, map); map.k = 0; cat.top = 0; move({ x: .5, y: .86, s: .85 }, 450); pose('joy', { hop: .3, bend: 3, clip: 'joy' }); Snd.pop(); burst('flower', W / 2, H * .7, 40, 1.2); await wait(500); say('はい、お手紙です。', true); move({ k: 1 }, 300, env); await wait(2300);
      say(''); Snd.pop(); pose('wave', { hop: .3, clip: 'wave' }); burst('flower', W / 2, H * .76, 40, 1.2);
      await wait(450); greet(); await wait(4000); await finish();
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
    Snd.feel('letter'); fitLetter(); letter.inert = false; letter.classList.add('on'); move({ k: 0 }, 350, env); Snd.scratch(300, .05); const top = letter.offsetTop / H; await wait(30);
    pose('sphinx', { hop: .3 }); move({ y: top + .022, s: Math.min(1, (top - .265) * H / unit() / .64) }, 650); cat.shadow = .5; floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_fin'), load('wave'), load('sphinx'), load('sphinx_m')]); $('to').style.opacity = 0; scene = 'fin'; sign.k = 0; Object.assign(cat, { x: .5, s: .85 }); fall = 'petal'; pose('wave', { hop: .3, clip: 'wave' }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

  // 手紙のあとも、猫とあそべる
  const PLAY = ['roll', 'love', 'wave', 'scratch', 'lie', 'stretch', 'roll2', 'joy', 'paw', 'swat', 'up', 'calm'];
  function play(x, y) { Snd.pop(); let n; if (cat.pose === 'sleep') n = 'tilt'; else do n = PLAY[Math.random() * PLAY.length | 0]; while (n === lastPose); lastPose = n; pose(CLIPOF[n] || n, { clip: n, hop: n === 'joy' ? .5 : .22 }); burst('heart', x, y, 7, .5); idle = performance.now(); }
  setInterval(() => { if (ended && cat.pose !== 'sleep' && performance.now() - idle > 11000) pose('sleep', { hop: .05 }); }, 1000);

  const ui = e => e.target.closest('button,form,a,#vol');
  stage.addEventListener('pointerdown', e => { if (ui(e) || !ended) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < letter.offsetTop + 30 && hitCat(x, y)) play(x, y); });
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
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'michi-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = [...pickK]; return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft) pickK = okLook(draft.k);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('子猫が、お手紙をとどけに行きました。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, cat, box: () => catBox().edge, env, sign, map, mapSize, moving: () => tweens.size };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k); Promise.all([load('bg_lane'), load('front'), load('front_m')]).then(() => { requestAnimationFrame(frame); story(); Object.keys(POSE).forEach(n => { load(n); load(n + '_m'); }); ['river', 'forest', 'japan', 'hill', 'star', 'house', 'fin'].forEach(n => load('bg_' + n)); Object.keys(CLIPOF).reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
