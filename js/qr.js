/* 家じまい123 自作のQRコード作成（バイトモード・誤り訂正M・型番1〜9）。外部の部品は使っていません。
   使い方：iejQR('https://...') → SVGの文字列 */
(function (g) {
  'use strict';
  // 型番ごとの総コード語数・誤り訂正の語数（1ブロックあたり）・ブロック数（誤り訂正レベルM）
  var TOTAL = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292], ECW = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22], BLK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5];
  var ALIGN = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];
  var EXP = new Array(512), LOG = new Array(256);
  (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  function mul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function rsGen(n) { var p = [1]; for (var i = 0; i < n; i++) { var q = new Array(p.length + 1).fill(0); for (var j = 0; j < p.length; j++) { q[j] ^= p[j]; q[j + 1] ^= mul(p[j], EXP[i]); } p = q; } return p; }
  function rsRem(data, n) {
    var gen = rsGen(n), r = data.concat(new Array(n).fill(0));
    for (var i = 0; i < data.length; i++) { var c = r[i]; if (c) for (var j = 0; j < gen.length; j++) r[i + j] ^= mul(gen[j], c); }
    return r.slice(data.length);
  }
  function utf8(s) { var o = []; s = unescape(encodeURIComponent(s)); for (var i = 0; i < s.length; i++) o.push(s.charCodeAt(i)); return o; }
  function make(text) {
    var bytes = utf8(text), ver = 0;
    for (var v = 1; v <= 9; v++) { var cap = TOTAL[v] - ECW[v] * BLK[v]; if (4 + 8 + bytes.length * 8 <= cap * 8) { ver = v; break; } }
    if (!ver) throw new Error('QRにするには文字が長すぎます');
    var dataCap = TOTAL[ver] - ECW[ver] * BLK[ver], bits = [];
    function put(val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, 8); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, dataCap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var cw = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; cw.push(b); }
    for (var p = 0; cw.length < dataCap; p++) cw.push(p % 2 ? 0x11 : 0xEC);
    // ブロックに分けて誤り訂正を付け、交互に並べる
    var nb = BLK[ver], ec = ECW[ver], shortLen = Math.floor(dataCap / nb), longN = dataCap % nb, blocks = [], ecs = [], k = 0;
    for (i = 0; i < nb; i++) { var len = shortLen + (i >= nb - longN ? 1 : 0); var d = cw.slice(k, k + len); k += len; blocks.push(d); ecs.push(rsRem(d, ec)); }
    var all = [];
    for (i = 0; i <= shortLen; i++) blocks.forEach(function (bk) { if (i < bk.length) all.push(bk[i]); });
    for (i = 0; i < ec; i++) ecs.forEach(function (e) { all.push(e[i]); });
    var size = ver * 4 + 17, M = [], F = [];
    for (i = 0; i < size; i++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    function setF(x, y, d) { M[y][x] = d; F[y][x] = true; }
    function finder(cx, cy) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= size || y >= size) continue; var dist = Math.max(Math.abs(dx), Math.abs(dy)); setF(x, y, dist !== 2 && dist !== 4); } }
    for (i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var al = ALIGN[ver];
    for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setF(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    function format(mask) {
      var data = (0 << 3) | mask, rem = data; // 誤り訂正M = 0
      for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      var b = ((data << 10) | rem) ^ 0x5412, gb = function (i) { return ((b >>> i) & 1) !== 0; };
      for (i = 0; i <= 5; i++) setF(8, i, gb(i));
      setF(8, 7, gb(6)); setF(8, 8, gb(7)); setF(7, 8, gb(8));
      for (i = 9; i < 15; i++) setF(14 - i, 8, gb(i));
      for (i = 0; i < 8; i++) setF(size - 1 - i, 8, gb(i));
      for (i = 8; i < 15; i++) setF(8, size - 15 + i, gb(i));
      setF(8, size - 8, true);
    }
    if (ver >= 7) { var rv = ver; for (i = 0; i < 12; i++) rv = (rv << 1) ^ ((rv >>> 11) * 0x1F25); var vb = (ver << 12) | rv;
      for (i = 0; i < 18; i++) { var c = ((vb >>> i) & 1) !== 0, a = size - 11 + i % 3, bb = Math.floor(i / 3); setF(a, bb, c); setF(bb, a, c); } }
    format(0); // 場所を確保
    var n = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!F[y][x] && n < all.length * 8) { M[y][x] = ((all[n >>> 3] >>> (7 - (n & 7))) & 1) !== 0; n++; }
      }
    }
    var MASK = [function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    function apply(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && MASK[m](x, y)) M[y][x] = !M[y][x]; }
    function penalty() {
      var s = 0, x, y, run, dark = 0;
      for (var pass = 0; pass < 2; pass++) for (y = 0; y < size; y++) { run = 1; for (x = 1; x < size; x++) { var a = pass ? M[x][y] : M[y][x], b = pass ? M[x - 1][y] : M[y][x - 1]; if (a === b) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else run = 1; } }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) s += 3; }
      var pat = [true, false, true, true, true, false, true];
      for (y = 0; y < size; y++) for (x = 0; x + 6 < size; x++) {
        var h = true, v = true; for (var t = 0; t < 7; t++) { if (M[y][x + t] !== pat[t]) h = false; if (M[x + t][y] !== pat[t]) v = false; }
        if (h) s += 40; if (v) s += 40;
      }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      s += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return s;
    }
    var best = 0, bestS = Infinity;
    for (var m = 0; m < 8; m++) { apply(m); format(m); var sc = penalty(); if (sc < bestS) { bestS = sc; best = m; } apply(m); }
    apply(best); format(best);
    return M;
  }
  g.iejQRMatrix = make;
  g.iejQR = function (text, color) {
    var M = make(text), n = M.length, q = 4, d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + q * 2) + ' ' + (n + q * 2) + '" shape-rendering="crispEdges" role="img" aria-label="相談フォームのQRコード"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="' + (color || '#1d2b26') + '"/></svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
