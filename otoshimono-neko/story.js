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
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = 0; fall = null; ring = null; coming = null; ended = false; floor = 9e9; metOn = false; Object.assign(hako, { k: 0, lid: 1, shake: 0 }); bin.forEach(b => Object.assign(b, { h: 0, x: 0, s: 1, g: 0 })); Object.assign(env, { k: 0, side: 1, x: null, h: 0, v: 0, a: 0 }); Object.assign(map, { k: 0, open: 0, p: 0, glow: 0, al: 1, to: card.to, from: card.from });
    setLook(card.k); scene = 'machi'; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: 'suwaru', next: null, clip: null, nextClip: null, box: '', top: 0, x: .5, y: .87, s: .8, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, flip: 1, hop: 0, hv: 0, show: 1, shadow: 1, mix: 1, al: 1, walk: '', low: 1 }); cam.k = 0; front = 1;
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = ms => wait(Math.max(1100, beat0 + ms - performance.now()));
  const ease = () => { fall = null; for (const b of bits) b.l = Math.min(b.l, .7); };
  const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose(CLIPOF[n], { ...o, clip: n }) : pose(still, o);
  const turn = (n, from) => { ease(); return paintTo(n, 1150, from); };
  const go = (n, o = {}) => act(n, CLIPOF[n], { hop: .1, ...o });
  // 四本足で歩く。足が地面をすべらないよう、進む速さに足の速さを合わせる
  const walk = async (kind, o, ms) => { const v = CLIP[kind]; if (cat.pose !== kind || !cat.clip) { pose(kind, { hop: .05, clip: kind }); await wait(cat.pose === kind ? 30 : 190); } cat.walk = kind; cat.wt = 0; cat.step = -1; if (v) { const px = Math.abs((o.x ?? cat.x) - cat.x) * W, u = unit() * cat.s * POSE[kind][4] / 760; v.playbackRate = kind === 'yoko' ? Math.max(1, Math.min(2, px / (ms / 1000) / (185 * u))) : 1.3; } await move(o, ms, cat, t => t); cat.walk = ''; };
  const arrive = async q => { while (coming && coming.t < coming.ms * q) await wait(30); };
  const enter = async (o, kind) => { await move({ al: 0 }, 220); await arrive(.45); cat.next = null; cat.clip && cat.clip.pause(); Object.assign(cat, { clip: null, box: '', pose: kind, mix: 1, hop: 0, hv: 0, low: 1, ...o }); old.last = null; env.x = null; move({ al: 1 }, 320); };
  const lidAt = () => { const [x, y] = boxAt(); return [x, y - boxW() * .5]; }, mouth = () => { const [x, y] = boxAt(), w = boxW(); return [x, y - w * .95]; };
  // びんが箱から出てくる
  const rise = (n, h = 1, ms = 620) => { Snd.pop(); hako.shake = Math.max(hako.shake, .35); return move({ h }, ms, bin[n], t => { const e = t - 1; return 1 + e * e * (2.4 * e + 1.4); }); };
  async function story() {
    clear(); const T = 'さいきん、なにか\nなくして いませんか？';
    try {
      go('scalm', { hop: .02 }); if (!card.to) say(T, true); else wait(1900).then(() => { $('to').style.opacity = 0; return say(T, true); }).catch(() => {});
      await touch('そういえば……', () => [cat.x * W, H * .74], 0);
      // 店まで案内する
      Snd.start(); Snd.play(); Snd.pop(); $('skip').hidden = false; $('to').style.opacity = 0; go('kubi', { hop: .3, to: { x: .36, s: .62 } }); await say('それなら、\nこっちです。', true); await wait(1500);
      walk('yoko', { x: .68 }, 1900).catch(() => {}); await wait(1250); say(''); const d = turn('mise', [W * 1.05, H * .55]); hako.k = 0; wait(420).then(() => move({ k: 1 }, 420, hako)).catch(() => {});
      await enter({ x: .2, y: .87, s: .54 }, 'yoko'); await walk('yoko', { x: .285 }, 900); go('calm', { hop: .12, to: { x: .29, s: .6 } }); await d; await say('ねこの 落とし物屋です。', true); await wait(1750);
      go('niko'); await say('あなたの 落とし物、\nあずかって います。', true); await wait(1500); hako.shake = .8;
      await touch('箱を、あけてみる', lidAt, Math.max(2200, Snd.till(15.2)));
      Snd.pop(); Snd.scratch(200, .05); hako.shake = 1; move({ lid: 0 }, 620, hako); burst('light', ...lidAt(), 24, .8); go('shita', { hop: .12 }); await say('ええと……', true);
      await Promise.all(['hana', 'ki', 'oka', 'yuu'].map(n => load('bg_' + n)));
      let rem = Snd.till(19.26); if (rem > 3400) { await wait(1500); await say('たしか、この へんに。', true); hako.shake = .7; rem = Snd.till(19.26); if (rem > 3600) { await wait(1700); go('shita'); hako.shake = .6; } } await wait(Snd.till(19.26) || Snd.toBar()); beat0 = performance.now();
      // 曲に合わせて、三つの落とし物を返す（2小節＝6.4秒ずつ）
      const give = async (k, n, a, b, c, fl, bit1, act1, act2) => {
        const B = bin[k]; rise(k); move({ g: 1 }, 700, B); say(a, true); await until(6400 * k + 1150);
        Snd.pop(); turn(n, mouth()); fall = null; burst(bit1, ...mouth(), 26, 1); wait(500).then(() => { fall = fl; }).catch(() => {}); act1(); await until(6400 * k + 1700); say(b, true); await until(6400 * k + 3800); act2 && act2(); say(c, true); await until(6400 * k + 5750); move({ h: 0, g: 0 }, 500, B); await until(6400 * k + 6400); };
      await give(0, 'hana', 'ひとつめ。', '『わらい声』です。', 'さいきん、\nきこえなかったので。', 'awa', 'awa', () => go('warau', { hop: .3 }), () => go('niko'));
      await give(1, 'ki', 'ふたつめ。', '『ひるね』です。', 'ひだまりに、\nおちて いました。', 'light', 'light', () => { go('nemui', { hop: .3, to: { x: .31 } }); }, () => go('neru', { hop: .06, to: { x: .3 } }));
      await give(2, 'oka', 'みっつめ。', '『ひと休み』です。', 'ずいぶん まえから、\nありましたよ。', 'petal', 'heart', () => go('fcalm', { hop: .3 }), null);
      // 店にもどって、打ち明ける
      Snd.feel('plea'); fall = null; turn('yuu', [W * .75, H * .6]); go('calm', { hop: .3, to: { x: .3 } }); say(''); await wait(500);
      [[0, -.29], [1, 0], [2, .29]].forEach(([k, x]) => { Object.assign(bin[k], { x, s: .62 }); wait(k * 260).then(() => rise(k, .95)).catch(() => {}); });
      await say('ぜんぶ、お返しします。', true); await wait(1500); go('niko'); await say('お代は、いりません。', true); await wait(1700); go('kubi'); await say('だって……', true); await wait(1000);
      Snd.pop(); move({ k: 1 }, 400, map); await say('とどけてくれた人が、\nいるんです。', true); await wait(900);
      await touch('あずかり証を、見てみる', tagAt, Math.max(2300, Snd.till(50.9)));
      // あずかり証に、名前が書かれる
      const ms = Snd.chorus(); Snd.scratch(260, .06); say(''); cat.top = H * .5 + mapSize() * .5 + 4; move({ k: 0 }, 350, hako); bin.forEach(b => move({ h: 0 }, 300, b)); go('ue', { hop: .3, to: { x: .5, s: .6, y: .94 } }); await move({ k: 2 }, Math.max(450, Math.min(800, ms)), map); if (ms > 800) await wait(ms - 800);
      Snd.feel('joy'); await move({ open: 1 }, 600, map); say('とどけて くれた人は……', true); await wait(1500); Snd.scratch(1700, .05); await move({ p: 1 }, 1800, map, t => t); await wait(250);
      Snd.pop(); await move({ glow: 1 }, 260, map); burst('heart', W / 2, H * .55, 30, 1.1); go('te', { hop: .2 }); await say('あなたに、わらって\nほしいんだって。', true); await wait(3000);
      // 朝の町で、手紙をわたす
      say(''); paintTo('asa', 1400); fall = 'petal'; await move({ al: 0 }, 450, map); map.k = 0; cat.top = 0; await enter({ x: .24, y: .87, s: .7 }, 'mae'); move({ k: 1 }, 300, env); await walk('mae', { x: .44, s: .82 }, 1700); go('calm', { hop: .12 }); say('もうひとつ、\nあずかって います。', true); await wait(2500);
      say(''); Snd.pop(); go('te', { hop: .3 }); burst('flower', W / 2, H * .76, 40, 1.2);
      await wait(450); greet(); await wait(3900); await finish();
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
    pose('fuse', { clip: 'fcalm', air: .55, to: { x: .5, y: top + .022, s: Math.min(.9, (top - .265) * H / unit() / ((POSE.fuse[3] - POSE.fuse[1]) * POSE.fuse[4] / 760)) } }); setTimeout((r => () => { if (r === run) cat.shadow = .5; })(run), 600); for (let k = 0; k < 6; k++) setTimeout((r => () => { if (r === run) front = 1 - (k + 1) / 6; })(run), k * 20); floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_asa'), load('suwaru'), load('fuse'), load('fuse_m')]); $('to').style.opacity = 0; scene = 'asa'; Object.assign(cat, { x: .5, s: .82 }); fall = 'petal'; go('te', { hop: .3 }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

  // 手紙のあとも、猫とあそべる
  const PLAY = ['te', 'niko', 'miru', 'warau', 'kubi', 'ue', 'nemui', 'shita'];
  function play(x, y) { Snd.pop(); let n; if (cat.pose === 'neru') n = 'fcalm'; else do n = PLAY[Math.random() * PLAY.length | 0]; while (n === lastPose); lastPose = n; go(n, { hop: CLIPOF[n] === cat.pose ? .08 : .3 }); burst('heart', x, y, 7, .5); idle = performance.now(); }
  setInterval(() => { if (ended && cat.pose !== 'neru' && performance.now() - idle > 11000) go('neru', { hop: .06 }); }, 1000);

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
  async function showPick() { pickK.forEach((v, i) => { if (LOOK[i].id) $('k-' + LOOK[i].id + v).checked = true; }); await Promise.all([load('tatsu'), load('tatsu_m')]); const i = stillCat('tatsu', [...pickK]), s = (i.naturalWidth || i.width) / 760; pc.clearRect(0, 0, 520, 520); if (i.width) pc.drawImage(i, 20 * s, 50 * s, 650 * s, 650 * s, 0, 0, 520, 520); }

  /* カードを作る */
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'otoshi-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = [...pickK]; return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft) pickK = okLook(draft.k);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('あなたの落とし物、あずかっています。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, cat, hako, bin, boxAt, boxW, binTop, box: () => { const e = catBox().edge, q = ground(); return [e[0] + q, e[1], e[2] + q, e[3]]; }, env, map, mapSize, moving: () => tweens.size };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k); Promise.all([load('bg_machi'), load('suwaru'), load('suwaru_m')]).then(() => { requestAnimationFrame(frame); story(); ['bg_mise', 'hako_b', 'hako_f', 'futa', 'bin1', 'bin2', 'bin3', 'fuda', 'fg_grass'].forEach(load); Object.keys(POSE).forEach(n => { load(n); load(n + '_m'); }); ['hana', 'ki', 'oka', 'yuu', 'asa'].forEach(n => load('bg_' + n)); ['scalm', 'kubi', 'yoko', 'calm', 'niko', 'shita', 'warau', ...Object.keys(CLIPOF)].reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
