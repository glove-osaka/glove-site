/* 『失敗だらけの記念写真』設定ファイル  MA-PHOTO-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/kinenshashin/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  MUSIC: 'original',   // 'original'=自作の曲  'song'=ご指定の曲（assets/audio/song.mp3）
  SONG: {},
  HINT_AFTER: 5,
  SHOT: { s2:1.72, s3:2.15, s4:3.5, s6:2.55 },   // シャッターが切れる時刻（秒）
  CLIPS: {
    s1:{dur:3.33}, s1w:{dur:6.67,loop:true}, s2:{dur:4.33}, s2w:{dur:6.67,loop:true}, s3:{dur:5.17}, s3w:{dur:6.67,loop:true},
    s4:{dur:4.83}, s5w:{dur:6.67,loop:true}, s6:{dur:4.17}, s6w:{dur:6.67,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  types: {   // big=写真で作る文字
    wedding:{ label:'ご結婚', big:['ご結婚','おめでとう'], msg:'ご結婚、おめでとうございます。\nうまくいかない日も、ふたりなら、\nきっといい思い出になります。\n末永く、お幸せに。' },
    grad:{ label:'ご卒業', big:['ご卒業','おめでとう'], msg:'ご卒業、おめでとうございます。\n失敗も、遠回りも、ぜんぶ宝物。\n新しい毎日を、応援しています。' },
    adult:{ label:'ご成人', big:['ご成人','おめでとう'], msg:'ご成人、おめでとうございます。\nたくさん失敗して、たくさん笑って、\nあなたらしい道を歩んでください。' },
    enter:{ label:'ご入学', big:['ご入学','おめでとう'], msg:'ご入学、おめでとうございます。\nたくさんの出会いと、\n笑顔いっぱいの毎日になりますように。' },
    free:{ label:'お祝い・自分で書く', big:['おめでとう'], msg:'おめでとうございます。\nうまくいった日も、いかなかった日も、\nぜんぶ、あなたの宝物です。' }
  }
};
