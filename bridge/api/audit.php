<?php
// 運営：操作の記録（新しい順に500件）
require __DIR__.'/_lib.php';
post_only(); need('admin');
$f=pdir().'audit.log'; $L=is_file($f)?array_slice(file($f,FILE_IGNORE_NEW_LINES),-500):[];
out(['list'=>array_reverse(array_values(array_filter(array_map(fn($l)=>json_decode($l,true),$L))))]);
