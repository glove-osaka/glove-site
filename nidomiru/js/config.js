/* 『二度、見てください』設定ファイル  MA-TWICE-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/nidomiru/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  HINT_AFTER: 5,
  // 曲1＝1回目（song1.mp3） 曲2＝2回目（song2.mp3）。数字は曲の中の秒数
  SONG1: { gain:.50, loop:[3.738,50.341], beat:.58053, ending:48.2 },
  SONG2: { gain:.55, climax:33.9, tail:[3.692,19.11] },
  CLIPS: {
    s1:{dur:2.5}, s1w:{dur:5,loop:true}, s2:{dur:4.5}, s2w:{dur:5,loop:true}, s3:{dur:5.5}, s3w:{dur:5,loop:true}, s4:{dur:5}, s5:{dur:4.17}, s5w:{dur:5,loop:true},
    rw:{dur:1.92}, x:{dur:3.04}, b1w:{dur:5,loop:true}, b2:{dur:4.5}, b3:{dur:5.5}, b4:{dur:5}, b5:{dur:4.17}, b5w:{dur:5,loop:true},
    z1w:{dur:5,loop:true}, z2:{dur:3.33}, z3w:{dur:5,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  types: {   // big=壁に映る光の文字
    thanks:{ label:'ありがとう', big:['ありがとう'], msg:'いつも、ありがとうございます。\n気づかれないように、\nずっと準備していました。\n受け取ってください。' },
    birthday:{ label:'お誕生日', big:['お誕生日','おめでとう'], msg:'お誕生日、おめでとうございます。\nあなたの知らないところで、\nみんながあなたを想っています。\nすてきな一年になりますように。' },
    celebrate:{ label:'お祝い', big:['おめでとう'], msg:'ほんとうに、おめでとうございます。\nずっと内緒で、\nこの日を楽しみにしていました。' },
    love:{ label:'大切な人へ', big:['だいすき'], msg:'口では、なかなか言えないけれど。\n見えないところで、\nいつもあなたのことを想っています。' },
    cheer:{ label:'応援', big:['おうえん','しています'], msg:'ひとりだと思う日も、\nあなたのうしろには、\n味方がちゃんといます。\nいつも応援しています。' },
    sorry:{ label:'ごめんね', big:['ごめんね'], msg:'あのときは、ごめんなさい。\nほんとうは、\nあなたのことを想っていました。\nまた笑って話せたら、うれしいです。' },
    free:{ label:'自分で書く', big:['あなたへ'], msg:'見えていないところにも、\nあなたを想う気持ちがあります。\n今日は、それを贈ります。' }
  }
};
