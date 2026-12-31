/* 『ふくらみすぎたお餅』設定ファイル  MA-MOCHI-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/omochi/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  HINT_AFTER: 5,
  // 曲1＝年越しの夜（くり返し） 曲2＝空へ（hold の間をくり返し、climax で初日の出）。数字は曲の中の秒数
  SONG1: { gain:.55, loop:[1.0,35.2857143] },
  SONG2: { gain:.62, hold:[2.5,10], climax:10, tail:[60.0,70.0] },
  CLIPS: {
    s1:{dur:2.33}, s1w:{dur:5,loop:true}, s2:{dur:2.33}, s2w:{dur:5,loop:true}, s3:{dur:2.33}, s3w:{dur:5,loop:true}, s4:{dur:4},
    s5:{dur:2.5}, s5w:{dur:5,loop:true}, s6:{dur:4.5}, s6w:{dur:5,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  types: {   // big=空に出る光の文字
    newyear:{ label:'あけましておめでとう', big:['あけまして','おめでとう'], msg:'昨年は、お世話になりました。\n幸せがぷっくりふくらむ、\nすてきな一年になりますように。\n今年も、よろしくお願いします。' },
    yoroshiku:{ label:'今年もよろしく', big:['今年も','よろしく'], msg:'あけまして、おめでとう。\n今年もいっぱい笑って、\nおいしいものを食べましょう。' },
    formal:{ label:'お仕事の相手へ', big:['謹賀新年'], msg:'謹んで新年のお慶びを申し上げます。\n旧年中は大変お世話になり、\n誠にありがとうございました。\n本年もよろしくお願いいたします。' },
    family:{ label:'家族へ', big:['元気でね'], msg:'あけまして、おめでとう。\n離れていても、\nいつも家族のことを想っています。\n近いうちに、会いに行くね。' },
    love:{ label:'大切な人へ', big:['今年も','だいすき'], msg:'あけまして、おめでとう。\n今年の初日の出も、来年の初日の出も、\nいっしょに見られますように。' },
    free:{ label:'自分で書く', big:['あなたへ'], msg:'新しい一年が、\nあなたにとって、\nいい年になりますように。' }
  }
};
