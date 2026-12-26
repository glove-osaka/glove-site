/* 全カード共通の設定。カードごとの素材・文言は js/cards/ の中、相手別の文章は js/messages.js */
window.CARDS = {};
window.CARD_CONFIG = {
  defaultCard: "arigatou",
  publicUrl: "https://iejimai123.jp/ashiato-neko/",            /* 本番の公開先。空なら、開いているページのアドレスを使う */
  showMaker: true,          /* 「カードを作る」を出すか（裏面と、名前の入っていない表紙） */
  siteFrom: "家じまい123",   /* 名前の入っていないカードを開いた時だけ出す差出人 */
  cardList: "https://iejimai123.jp/cards/",   /* ほかのカードの一覧 */
  limits: { name: 24, front: 60, back: 240 },

  /* さわった時の出やすさ。head＝頭、body＝背中や体、auto＝自然に動く時 */
  reactions: {
    ear:   { head: 55, body: 40, auto: 60 },
    look:  { head: 35, body: 35, auto: 40 },
    stand: { head: 10, body: 25, auto: 0 }
  },
  /* 自動で裏面のメッセージへ移る。afterSec＝空の挨拶が出てからの秒数、quietSec＝猫にさわった後に待つ秒数。1回だけ */
  autoLetter: { on: true, afterSec: 12, quietSec: 12 },
  maxSameInRow: 2,                                   /* 同じ反応は続けて2回まで */
  autoReaction: { on: true, minSec: 20, maxSec: 40, poseWaitMs: 2500 },
  tap: { poseWaitMs: 240, blendMs: 130 },
  meow: { ear: .15, look: .55, stand: .45 },         /* 反応ごとの、鳴く確率 */
  volume: { opening: .6, song: .5, songLetter: .36, wind: .22, note: .42, purr: .42, purrStroke: .95, meow: .6, paper: .55 }
};
