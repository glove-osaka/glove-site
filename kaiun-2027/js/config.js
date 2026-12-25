/* ============================================================
   開運 ― 2027　設定ファイル
   素材を差し替えるときは、このファイルだけを書き換えます。
   ・画像／動画は「候補の並び」です。先頭から順に試し、無ければ次を使います。
   ・音は null の間、プログラムで合成した音が鳴ります。
     ファイル名（例 "assets/audio/bgm.mp3"）を書くと、その音に替わります。
   ============================================================ */
window.NENGA = {
  /* 公開後の正式URL。空のままなら、実際に開いているURLを共有に使います */
  publicUrl: "https://iejimai123.jp/kaiun-2027/",
  shareText: "新年のご挨拶をお届けします。光に、ふれてください。",

  /* カード作成。誰でも名前と一言を入れて送れる。入力した内容は、送るリンクの中にだけ入る */
  card: {
    from: "家じまい123",                       /* 名前を入れずに開いた時の差出人 */
    list: "https://iejimai123.jp/cards/",      /* ほかのカードの一覧 */
    max: 90, lines: 8,                          /* 一言の文字数と列の数の上限 */
    types: {                                    /* 一言の見本。\n で列が変わる */
      std:    ["", "未来は、自ら切り開く。\n新しい一年。\n新しい出会い。\n新しい挑戦。\n皆様にとって、\n大きな飛躍と実りの\n一年となりますように。\n本年もどうぞよろしく\nお願い申し上げます。"],
      family: ["家族へ", "いつもありがとう。\n今年も元気に、\n笑って過ごせますように。\n体に気をつけてね。\n今年もよろしくね。"],
      friend: ["友人へ", "昨年はありがとう。\n今年もたくさん会って、\nたくさん笑おうね。\n良い一年になりますように。"],
      work:   ["仕事関係の方へ", "旧年中は大変お世話になり\n誠にありがとうございました。\n皆様のご健康とご多幸を\n心よりお祈り申し上げます。\n本年もどうぞよろしく\nお願い申し上げます。"],
      free:   ["自由に書く", ""]
    }
  },

  scenes: {
    /* 初日の出：real の素材がそろっていれば本物の映像で進む。無い時や通信が遅い時は、下の sunrise の画像で進む */
    real: {
      gaze:   ["assets/video/gaze.mp4"],            /* 猫が富士山を眺める（くり返し） */
      frames: { path: "assets/sun/", count: 30 },   /* 指で朝日を昇らせる連続画像 */
      sheep:  ["assets/video/sheep.mp4"],           /* 雲が羊になる */
      turn:   ["assets/video/turn.mp4"],            /* 金の光の中で猫が振り向く */
      sunAt:  [561, 519],                           /* 朝日の位置（鶴が飛び立つ所） */
      catArea: [270, 700, 230, 530]
    },
    awake:  { video: ["assets/video/awake.mp4"], still: ["assets/img/awake_still.webp"], seconds: 6.6 },
    walk:   { video: ["assets/video/walk.mp4"],  still: ["assets/img/walk_still.webp"],  seconds: 9.4 },
    door:   {
      arch:     ["assets/img/door_arch.webp", "assets/img/door_full.webp"],
      left:     ["assets/img/door_l.webp"],
      right:    ["assets/img/door_r.webp"],
      whole:    ["assets/img/door_whole.webp", "assets/img/door_full.webp"],  /* 閉じた扉と猫（切り抜きなし） */
      crop:     ["assets/img/door_crop.webp"],
      cat:      ["assets/img/door_cat.webp"],
      catLit:   ["assets/img/door_cat_lit.webp"],
      view:     ["assets/img/door_view.webp", "assets/img/fuji_full.webp"],
      /* 指の動きに合わせて進む、扉が開く連続画像（00.webp から count 枚）。無ければ上の分割画像で開く */
      frames:   { path: "assets/door/", count: 36 },
      /* 扉が開いた後、猫が歩き出す動画 */
      exit:     ["assets/video/door_exit.mp4"]
    },
    sunrise: {
      skyNight: ["assets/img/fuji_sky_night.webp"],
      skyMid:   ["assets/img/fuji_sky_mid.webp"],
      skyDawn:  ["assets/img/fuji_sky_dawn.webp"],
      fgNight:  ["assets/img/fuji_fg_night.webp", "assets/img/fuji_full.webp"],
      fgDawn:   ["assets/img/fuji_fg_dawn.webp"],
      cloud:    ["assets/img/cloud_plain.webp"],
      sheep:    ["assets/img/cloud_sheep.webp"]
    },
    /* video：挨拶文が出そろった後、猫が寝そべる動画。loop：寝そべった後にくり返す動画。空なら座ったまま */
    finale:  { video: ["assets/video/lie.mp4"], catArea: [60, 640, 660, 460], bg: ["assets/img/final.webp"], crop: ["assets/img/final_crop.webp"],
      /* 寝そべった猫をさわった時の反応。姿勢ごとに idle：待っている間の動画、acts：さわるたびに順番に流す動画（next：流した後の姿勢） */
      start: "loaf", auto: 15 /* さわらなくても、この秒数ごとに自分で動く。0で止める */, autoMax: 6,
      poses: {
        loaf:   { idle: "assets/video/rest.mp4",   acts: [{ video: "assets/video/roll.mp4", next: "asleep" }, { video: "assets/video/sit.mp4", next: "loaf" }] },
        asleep: { idle: "assets/video/sleep.mp4",  acts: [{ video: "assets/video/wake.mp4", next: "side" }] },
        side:   { idle: "assets/video/side.mp4",   acts: [{ video: "assets/video/ear.mp4", next: "side" }, { video: "assets/video/doze.mp4", next: "dream" }, { video: "assets/video/back.mp4", next: "loaf" }] },
        dream:  { idle: "assets/video/sleep2.mp4", acts: [{ video: "assets/video/wake2.mp4", next: "side" }] }
      } },
    omikuji: { box: ["assets/img/omikuji_box.webp"], stick: ["assets/img/omikuji_stick.webp"] }
  },

  audio: { bgm: null, open: null, sunrise: null, meow: null, bell: null, rattle: null },

  /* 猫をさわれる範囲（元画像 756×1344 の座標：左, 上, 幅, 高さ） */
  catArea: {
    awake: [120, 250, 520, 1000], walk: [170, 380, 480, 640],
    door: [250, 835, 215, 340], sunrise: [330, 755, 330, 470], finale: [240, 680, 445, 575]
  },

  /* 見せ場の入り切り（false にすると、その演出だけ止まります） */
  show: { realSunrise: true, crane: true, fireworks: true, catMotion: true,
          /* 猫は耳としっぽだけを動かす。首や呼吸も動かすなら true にする */
          catParts: { head: false, breath: false } },

  /* weight は出やすさ。合計は 100 でなくても構いません。special は黄金の特別演出 */
  fortunes: [
    { name: "大吉", weight: 40, special: true, message: "扉は、もう開いています。思い描いた一歩を、そのまま前へ。",
      work: "温めてきた計画が動き出す年。最初の一声はあなたから。",
      money: "価値を見抜く目が冴えます。良い品、良い話に縁あり。",
      people: "懐かしい人との再会が、新しい扉を開きます。",
      health: "朝の光を浴びるほど、調子が整います。" },
    { name: "中吉", weight: 30, message: "雲の上には、いつも晴れた空。歩みを止めなければ景色が変わります。",
      work: "丁寧な仕事が、思わぬ人の目に留まります。",
      money: "小さな見直しが、秋に大きな実りへ。",
      people: "聞き上手が幸運を呼びます。",
      health: "よく眠ることが、いちばんの開運。" },
    { name: "猫吉", weight: 30, message: "今年は焦らず、猫のように自分のペースで。気付けば大きな幸運がそばにいるでしょう。",
      work: "ここぞという時だけ、素早く跳ぶ。",
      money: "日なたのような、あたたかな巡り。",
      people: "近づきすぎず、離れすぎず。それが心地よい縁に。",
      health: "伸びをひとつ。それだけで良い一日に。" }
  ]
};
