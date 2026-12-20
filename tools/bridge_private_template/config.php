<?php
// GLOVE Business Bridge の秘密の設定（公開フォルダの外に置くので、外からは見えません）
// 「ここに」と書いてある3か所だけ書き換えてください。
return [
  'anthropic_key' => 'ここにAIのキー',            // AIのキー（sk-ant- で始まる文字）
  'model'         => 'claude-sonnet-5-5',
  'gemini_key'    => '',   // 無料で自動にするとき：Google AI Studio で作ったキー（AIza…）をここに
  'gemini_model'  => 'gemini-flash-latest',
  'admin_key'     => 'ここに運営キー',             // 運営画面で使う合言葉（8文字以上、自由に決めてください）
  'from'          => 'bridge@glove-japan.com',
  'from_name'     => 'GLOVE Business Bridge',
  'pop_host'      => 'sv17329.xserver.jp',
  'pop_user'      => 'bridge@glove-japan.com',
  'pop_pass'      => 'ここにメールのパスワード',   // bridge@glove-japan.com のパスワード
  'followup_days' => [3, 7, 14],
  'daily_limit'   => 20,    // 打診メールの1日の上限（迷惑メール扱いを防ぐため、少しずつ増やす）
  'partner_2fa'   => true,  // 創業パートナーのログインに、メールで届く確認コードも使う
  'ai_daily'      => 100,   // AIを使える回数（1人1日）
];
