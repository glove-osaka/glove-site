/* 『大きすぎる贈り物』設定ファイル  MA-GIFT-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/okurimono/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  MUSIC: 'original',   // 'original'=自作の曲  'song'=ご指定の曲（assets/audio/song.mp3）
  SONG: {},
  HINT_AFTER: 5,
  CLIPS: {
    s1:{dur:3.33}, s1w:{dur:6.67,loop:true}, s2:{dur:4.17}, s2w:{dur:6.67,loop:true}, s3:{dur:5.33}, s3w:{dur:6.67,loop:true},
    s4:{dur:4.33}, s5w:{dur:6.67,loop:true}, s6:{dur:4.33}, s6w:{dur:6.67,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  types: {   // big=花で作る文字
    celebrate:{ label:'お祝い', big:['おめでとう'], msg:'ほんとうに、おめでとうございます。\n箱には入りきらないほどの\nお祝いの気持ちを、贈ります。' },
    birthday:{ label:'お誕生日', big:['お誕生日','おめでとう'], msg:'お誕生日、おめでとうございます。\nうれしいことが次々と飛び出す、\n楽しい一年になりますように。' },
    baby:{ label:'出産のお祝い', big:['ご出産','おめでとう'], msg:'ご出産、おめでとうございます。\n小さな小さな贈り物が、\n毎日を花でいっぱいにしてくれますね。' },
    open:{ label:'開店・開業', big:['ご開店','おめでとう'], msg:'ご開店、おめでとうございます。\nたくさんの笑顔と、ご縁が、\n次々と舞いこみますように。' },
    house:{ label:'新築・引っ越し', big:['ご新居','おめでとう'], msg:'ご新居、おめでとうございます。\n新しいお部屋が、\n笑い声でいっぱいになりますように。' },
    free:{ label:'自分で書く', big:['おめでとう'], msg:'おめでとうございます。\n小さな箱に、\n大きな気持ちをこめました。' }
  }
};
