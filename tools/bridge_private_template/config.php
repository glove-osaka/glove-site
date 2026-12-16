<?php
// GLOVE Business Bridge の秘密の設定（公開フォルダの外に置くので、外からは見えません）
// 「ここに」と書いてある4か所だけ書き換えてください。
return [
  'anthropic_key' => 'ここにAIのキー',            // AIのキー（sk-ant- で始まる文字）
  'model'         => 'claude-sonnet-5-5',
  'admin_key'     => 'ここに運営キー',             // 運営画面で使う合言葉（12文字以上、自由に決めてください）
  'cron_key'      => 'ここに自動処理キー',         // 自動処理用の合言葉（12文字以上、自由に決めてください）
  'from'          => 'bridge@glove-japan.com',
  'from_name'     => 'GLOVE Business Bridge',
  'pop_host'      => 'sv17329.xserver.jp',
  'pop_user'      => 'bridge@glove-japan.com',
  'pop_pass'      => 'ここにメールのパスワード',   // bridge@glove-japan.com のパスワード
  'followup_days' => [3, 7, 14],
];
