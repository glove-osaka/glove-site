/* 『消えないろうそく』設定ファイル  MA-CANDLE-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/candle/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  // ご指定の曲「One Candle Glows」の割り当て（秒）。1分85拍・1小節2.8235秒の区切りに合わせてある。at:始まり a〜b:くり返す範囲 g:音量
  SONG: { start:{at:0,a:11.33,b:124.27,g:.55}, on:{g:.55}, hush:{g:.13}, town:{at:135.57,g:.70}, chorus:{at:146.10,g:.78}, up:{g:.80}, soft:{g:.50}, tail:[0.04,169.45] },
  HINT_AFTER: 5,       // 触られないまま何秒たったら案内を出すか
  CLIPS: {             // loop:true は操作を待つ間の繰り返し映像
    s1:{dur:3.67}, s1w:{dur:6.67,loop:true}, s2:{dur:4.5}, s2w:{dur:6.67,loop:true}, s3:{dur:5}, s3w:{dur:6.67,loop:true},
    s4:{dur:5.17}, s5:{dur:8.2}, s6w:{dur:6.67,loop:true}, s7:{dur:5}, s7w:{dur:6.67,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  big: ['お誕生日','おめでとう'],
  types: {
    family:{ label:'家族へ', msg:'お誕生日、おめでとう。\nいつも、ありがとう。\nこの一年も、元気で笑っていてね。' },
    friend:{ label:'友人へ', msg:'お誕生日、おめでとう。\n出会えて、本当によかった。\n楽しい一年になりますように。' },
    work:{ label:'お仕事の方へ', msg:'お誕生日おめでとうございます。\n日ごろのお力添えに、心より感謝申し上げます。\n実り多い一年となりますように。' },
    dear:{ label:'大切な人へ', msg:'お誕生日、おめでとう。\n生まれてきてくれて、ありがとう。\n来年も、となりでお祝いさせてね。' },
    free:{ label:'自分で書く', msg:'お誕生日、おめでとうございます。\nあなたの毎日が、\nあたたかい灯りで照らされますように。' }
  }
};
