/* 『最後のみかん』設定ファイル  MA-MIKAN-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/mikan/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  MUSIC: 'original',   // 'original'=自作の曲  'song'=ご指定の曲（assets/audio/song.mp3）
  SONG: {},
  HINT_AFTER: 5,
  CORD: [.945,.300],   // 明かりのひもの位置（映像の中の割合）
  CLIPS: {
    s1:{dur:3.33}, s1w:{dur:6.67,loop:true}, s2:{dur:5.00}, s2w:{dur:6.67,loop:true}, s3:{dur:5.33}, s3w:{dur:6.67,loop:true},
    s4:{dur:5.33}, s5:{dur:5.67}, s5w:{dur:6.67,loop:true}, s6:{dur:4.33}, s6w:{dur:6.67,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  types: {   // big=みかんで作る文字
    thanks:{ label:'お礼', big:['ありがとう'], msg:'ほんとうに、ありがとうございます。\nいただいた優しさを、\nこんどは私が、分ける番です。' },
    always:{ label:'夫婦・家族へ', big:['いつも','ありがとう'], msg:'うれしいことは、いつも半分こ。\n大変なことも、いつも半分こ。\nこれからも、よろしくね。' },
    work:{ label:'おつかれさま', big:['おつかれさま'], msg:'今日まで、おつかれさまでした。\nどうぞ、ゆっくり休んでください。\nおいしいものを、食べてくださいね。' },
    winter:{ label:'冬のごあいさつ', big:['あたたかい','冬を'], msg:'寒い日が続きますね。\nどうぞ体に気をつけて、\nあたたかくお過ごしください。' },
    free:{ label:'自分で書く', big:['ありがとう'], msg:'いつも、ありがとうございます。\n分けあった時間が、\n何よりの宝物です。' }
  }
};
