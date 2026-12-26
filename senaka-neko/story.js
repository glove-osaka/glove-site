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

  const steps = [];
  function clear() {
    run++; const t = tapped; tapped = null; t && t(); tweens.clear(); bits.length = 0; fall = null; ring = null; coming = null; ended = false; floor = 9e9; rain.k = 0; call = null; Object.assign(door, { k: 0, o: 0, z: 0 }); for (const t of steps) clearInterval(t); steps.length = 0;
    setLook(card.k); scene = 'home'; zoom = 0; cat.clip && cat.clip.pause(); Object.assign(cat, { pose: 'back', next: null, clip: null, nextClip: null, box: '', top: 0, x: .5, y: .86, s: .72, road: 'home', q: 0, walk: '', wt: 0, step: -1, bob: 0, al: 1, rot: 0, sq: 1, sv: 0, b: 0, bv: 0, aim: 0, flip: 1, hop: 0, hv: 0, show: 1, shadow: 1 });
    cap.className = ''; cap.textContent = ''; $('greet').textContent = ''; hint.classList.remove('on', 'up'); letter.classList.remove('on'); letter.inert = true; $('lps').classList.remove('on'); Snd.purr(0); Snd.feel('story'); $('skip').hidden = true;
    $('to').textContent = card.to ? card.to + 'へ' : ''; $('to').style.opacity = 1;
  }
  // 景色は1小節半（4.8秒）ごと、曲の拍に合わせて切り替える
  let beat0 = 0; const until = ms => wait(Math.max(1100, beat0 + ms - performance.now()));
  const ease = () => { fall = null; for (const b of bits) b.l = Math.min(b.l, .7); };
  const act = (n, still, o) => CLIP[n] && CLIP[n].readyState > 1 ? pose(CLIPOF[n], { ...o, clip: n }) : pose(still, o);
  // 道の上を歩く。q が大きいほど遠く、小さく見える
  const walk = async (q, ms, kind = 'go') => { cat.pose = kind; cat.next = null; cat.walk = kind; cat.wt = 0; cat.step = -1; const v = CLIP[kind]; if (v && v.readyState > 1) { if (cat.clip && cat.clip !== v) cat.clip.pause(); cat.clip = v; cat.box = kind; if (kind === 'come' || v.currentTime > 2.6) v.currentTime = 0; v.playbackRate = kind === 'go' ? 1.3 : 1.12; v.play().catch(() => { cat.clip = null; }); } else { cat.clip = null; cat.box = ''; } await move({ q }, ms, cat, t => t); };
  const stop = () => { cat.walk = ''; if (cat.clip) { cat.clip.pause(); cat.clip = null; cat.box = ''; } };
  const ready = async (n, ms) => { const t = performance.now(); while (!(CLIP[n] && CLIP[n].readyState > 1) && performance.now() - t < ms) await wait(100); };
  const look = () => { stop(); pose('glance', { hop: .14, bend: -2 }); Snd.pop(); };
  const back = () => { const b = catBox().edge; return [(b[0] + b[2]) / 2, b[1] + (b[3] - b[1]) * .5]; };
  // 猫を次の景色の手前へうつす
  const to = async (n, ms = 1200) => { ease(); const done = paintTo(n, ms); await wait(160); await move({ al: 0 }, 200); stop(); cat.road = n; cat.q = 0; cat.pose = 'go'; onRoad(); move({ al: 1 }, 300); return { done }; };
  async function story() {
    clear(); const T = '子猫が、\n出かけるところです。';
    try {
      if (!card.to) say(T, true); else wait(1800).then(() => { $('to').style.opacity = 0; return say(T, true); }).catch(() => {});
      await touch('よびとめてみる', back, 0);
      // 一回目：ふり返って、また歩きだす
      Snd.start(); Snd.play(); Snd.pop(); shout('おーい！'); $('skip').hidden = false; $('to').style.opacity = 0; await say(''); await wait(800); look(); await say('……いってきます。', true); await wait(1700); await ready('go', 3500);
      const w1 = walk(.55, 3000); await say('とことこ、\nとことこ。', true); await w1; const w2 = walk(.8, 5200); await say(''); await wait(300);
      await touch('もう一度、よんでみる', back, 4600);
      // 二回目：約束
      tweens.clear(); Snd.pop(); shout('おーい！'); await wait(850); look(); await say('だいじょうぶ。', true); await wait(1300); await say('なんども、\nふり返るから。', true); await wait(1500); if (Snd.till(17.2) > 3000) { const q = cat.q + .1; await say(''); await walk(q, 1000); look(); await say('……ほらね。', true); } await wait(Math.max(900, Snd.till(17.2)));
      walk(1, 2200); await Promise.all(['hill', 'slope', 'rain', 'snow', 'dusk'].map(n => load('bg_' + n)));
      await wait(Snd.till(19.26) || Snd.toBar()); beat0 = performance.now();
      // 曲に合わせて、景色を越えていく。そのたびに、ちらっとふり返る
      const cross = async (k, n, fl, a, b) => { await to(n); fall = fl; move({ k: n === 'rain' ? 1 : 0 }, 700, rain); walk(.5, 1950); say(a, true); await until(4800 * k + 2650); look(); say(b, true); await until(4800 * k + 3750); walk(1, 1200); await until(4800 * k + 4800); };
      await cross(0, 'hill', 'petal', '丘を こえて、', '……ちらっ。');
      await cross(1, 'slope', 'maple', '夕やけの町を ぬけて、', '……ちらっ。');
      await cross(2, 'rain', null, '雨の日も、', '……へいき、へいき。');
      await cross(3, 'snow', 'snow', '雪の夜も、', '……ちらっ。');
      // 背中が、とうとう見えなくなる
      Snd.feel('plea'); await to('dusk', 1300); walk(.62, 3300); await say('背中は、だんだん\n小さくなって——', true); await wait(2500);
      const w3 = walk(1, 2000); move({ al: 0 }, 2000); await say('とうとう、\n見えなくなりました。', true); await w3; stop(); cat.show = 0; await wait(900);
      // こちらは、あなたの家
      await Promise.all([load('wall'), load('door'), load('bg_fin'), load('come'), load('come_m')]); Snd.wash(600); say(''); await move({ k: 1 }, 600, door); scene = 'fin'; zoom = 0; ease();
      let v = .12; steps.push(setInterval(() => { Snd.step(v = Math.min(1, v + .05)); }, 210)); await say('……とことこ、\nとことこ。', true); await wait(500);
      hint.classList.add('up'); await touch('ドアを、あけてみて', doorAt, Math.max(2800, Snd.till(50.9)));
      // 三回目：ドアの外から、走ってくる。今度は、だんだん大きくなる
      const ms = Snd.chorus(); say(''); setTimeout(() => hint.classList.remove('up'), 600); await wait(Math.max(0, ms - 150)); clearInterval(steps.pop()); Snd.feel('joy'); Snd.wash(700); Object.assign(cat, { show: 1, al: 1, road: 'fin', q: 1, flip: 1 }); onRoad(); const [dx, dy] = [W / 2, H * .6];
      move({ o: 1 }, 900, door); setTimeout((r => () => r === run && burst('light', dx, dy, 26, 1))(run), 420); const r = walk(0, 2850, 'come'); await wait(650); say('ただいま！', true); move({ z: 1 }, 1900, door); fall = 'petal'; await r; door.k = 0; stop(); cat.road = '';
      Object.assign(cat, { x: .5 }); pose('front', { hop: .2, clip: 'love' }); Snd.pop(); burst('heart', W / 2, H * .5, 14); burst('flower', W / 2, H * .55, 40, 1.2); await wait(1500);
      await say('小さくなったのは、\nあなたに 近づいていたから。', true); await wait(3600);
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
    Snd.feel('letter'); fitLetter(); letter.inert = false; letter.classList.add('on');  Snd.scratch(300, .05); const top = letter.offsetTop / H; await wait(30);
    pose('sphinx', { hop: .3 }); move({ y: top + .022, s: Math.min(1, (top - .265) * H / unit() / .64) }, 650); cat.shadow = .5; floor = letter.offsetTop; await wait(2600); $('lps').classList.add('on'); Snd.purr(.16); cat.top = $('greet').offsetTop + $('greet').offsetHeight + 4; ended = true; idle = performance.now();
  }
  async function jumpToLetter() { clear(); Snd.start(); Snd.chorus(); try { await Promise.all([load('bg_fin'), load('wave'), load('sphinx'), load('sphinx_m')]); $('to').style.opacity = 0; scene = 'fin'; Object.assign(cat, { road: '', x: .5, y: .86, s: .85 }); fall = 'petal'; pose('wave', { hop: .3, clip: 'wave' }); greet(); await wait(2600); await finish(); } catch (e) { if (e !== GONE) throw e; } }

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
  const F = { g: $('f-g'), to: $('f-to'), from: $('f-from'), msg: $('f-msg'), ps: $('f-ps') }, KEY = 'senaka-draft';
  for (const k in GREET) F.g.add(new Option(GREET[k][0], k));
  const fill = c => { for (const k in F) F[k].value = c[k]; }, take = () => { const c = {}; for (const k in F) c[k] = F[k].value.trim(); c.k = [...pickK]; return c; };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(KEY)); } catch { /* 保存できない環境 */ } fill(draft && GREET[draft.g] ? { ...fresh(), ...draft } : fresh()); if (draft) pickK = okLook(draft.k);
  let g0 = F.g.value; F.g.onchange = () => { if (!F.msg.value.trim() || F.msg.value.trim() === GREET[g0][2]) F.msg.value = GREET[F.g.value][2]; g0 = F.g.value; };
  form.addEventListener('input', () => { $('done').hidden = true; try { localStorage.setItem(KEY, JSON.stringify(take())); } catch { /* 同上 */ } });
  $('make').onclick = () => { form.hidden = false; form.scrollTop = 0; showPick(); }; $('f-close').onclick = () => { form.hidden = true; idle = performance.now(); };
  $('f-try').onclick = () => { card = take(); form.hidden = true; Snd.rest(); story(); };
  form.onsubmit = e => { e.preventDefault(); const u = (PAGE_URL || location.href.split('#')[0]) + '#' + pack(take()); $('url').value = u; $('msg').textContent = 'リンクができました。'; $('line').href = 'https://line.me/R/share?text=' + encodeURIComponent('子猫が、そちらへ向かいました。\n' + u); $('done').hidden = false; $('done').scrollIntoView({ block: 'end' }); window.open($('line').href, '_blank', 'noopener'); };
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText($('url').value); $('msg').textContent = 'コピーしました。貼り付けて送れます。'; } catch { $('url').focus(); $('url').select(); $('msg').textContent = '下の文字を長押しして、コピーしてください。'; } };
  window.__card = { ended: () => ended, cat, door, box: () => catBox().edge, moving: () => tweens.size };
  addEventListener('hashchange', () => { const c = read(); if (c) { card = c; form.hidden = true; story(); } });

  setLook(card.k); Promise.all([load('bg_home'), load('back'), load('back_m')]).then(() => { requestAnimationFrame(frame); story(); for (const n of ['glance', 'go', 'come', ...Object.keys(POSE)]) { load(n); load(n + '_m'); } ['bg_hill', 'bg_slope', 'bg_rain', 'bg_snow', 'bg_dusk', 'bg_fin', 'wall', 'door'].forEach(load); Object.keys(CLIPOF).reduce((p, n) => p.then(() => loadClip(n)), Promise.resolve()); });
}
