/* 『赤い糸電話』設定ファイル  MA-ITODENWA-001
   映像を差し替えるときは assets/video/ に同じファイル名で上書きするだけです（縦9:16・無音のMP4）。長さが変わったら dur（秒）を直してください。 */
const CONFIG = {
  PAGE_URL: 'https://iejimai123.jp/itodenwa/',   // 共有リンクの土台
  SITE_URL: 'https://iejimai123.jp/',
  DEFAULT_FROM: '家じまい123',
  VIDEO_DIR: 'assets/video/', IMG_DIR: 'assets/img/', AUDIO_DIR: 'assets/audio/',
  MUSIC: 'original',   // 'original'=自作の曲  'song'=ご指定の曲（assets/audio/song.mp3）
  SONG: {},
  HINT_AFTER: 5,       // 触られないまま何秒たったら案内を出すか
  WRITE_SEC: 6.5,      // 糸が言葉を書く秒数
  CLIPS: {             // loop:true は操作を待つ間の繰り返し映像
    s1:{dur:3.67}, s1w:{dur:6.67,loop:true}, s2:{dur:6.17}, s2w:{dur:6.67,loop:true}, s3:{dur:6.33}, s3w:{dur:6.67,loop:true},
    s4:{dur:5.33}, s5w:{dur:6.67,loop:true}, s6:{dur:4.67}, s6w:{dur:6.67,loop:true}, x_nuzzle:{dur:1.67}
  }
};
const ASSET = p => (window.MEDIA && MEDIA.url(p)) || p;
const TEXT = {
  words: { arigato:'ありがとう', daisuki:'だいすき', aitai:'あいたい' },   // 赤い糸が空に書く言葉
  types: {
    family:{ label:'離れた家族へ', word:'aitai', msg:'元気にしていますか。\nなかなか会えないけれど、\nいつも、あなたのことを思っています。' },
    friend:{ label:'友人へ', word:'aitai', msg:'最近どうしていますか。\nあなたの声が聞きたくなって、\nこのカードを送ります。また会おうね。' },
    dear:{ label:'大切な人へ', word:'daisuki', msg:'いつも、うまく言えないけれど、\n本当に伝えたいのは、\nこのひと言だけです。' },
    thanks:{ label:'お礼を伝える', word:'arigato', msg:'いつも気にかけてくれて、ありがとう。\nあなたのやさしさに、\n何度も助けられています。' },
    free:{ label:'自分で書く', word:'arigato', msg:'いつも、ありがとう。\n離れていても、\n心はつながっています。' }
  }
};
