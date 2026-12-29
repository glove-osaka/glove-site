var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const BRUSH = '"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';
const MIN = '"Yuji Syuku","Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';
async function loadFonts(d) {
  const s = [...new Set(KEYS.map((k) => String(d[k] || "")).join("") + "午令和九八年二〇六七様元旦師走正月未うまひつじ明けるとこの手紙は変わりますあなたへ春夏秋冬一間昨ありがう、新しいになまで分時日残")].join("");
  const w = (ms) => new Promise((r) => setTimeout(r, ms));
  try {
    await Promise.race([Promise.all([document.fonts.load('400 40px "Yuji Syuku"', s)]), w(5e3)]);
  } catch (e) {
  }
}
const ROT = "ー〜～…―‐–—-（）「」『』()【】〈〉《》＝=：:；;→←", SMALL = "ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ", PUN = "、。，．";
const NOHEAD = "、。，．」』）)】〉》！？!?ー…" + SMALL;
const isLat = (c) => /[A-Za-z0-9@._\/\-+#&']/.test(c);
function vtok(s) {
  const o = [];
  let run = "";
  const f = () => {
    if (!run) return;
    if (run.length <= 2 && /^\d+$/.test(run) || run.length === 1) o.push({ c: run, h: 1 });
    else o.push({ c: run, lat: 1 });
    run = "";
  };
  for (const c of s) {
    if (isLat(c)) run += c;
    else {
      f();
      o.push({ c, h: c === " " ? 0.5 : 1 });
    }
  }
  f();
  return o;
}
function vlen(x, t, fs) {
  if (t.lat) {
    x.save();
    const w = x.measureText(t.c).width / fs + 0.2;
    x.restore();
    return w;
  }
  return t.h;
}
function vcols(x, s, fs, H, font) {
  x.font = font.replace("$", fs);
  const out = [];
  for (const para of s.split("\n")) {
    let col = [], h = 0;
    for (const t of vtok(para)) {
      const l = vlen(x, t, fs) * fs * 1.06;
      if (h + l > H + 0.5 && col.length && !(NOHEAD.includes(t.c) && h + l <= H + fs * 1.1)) {
        out.push(col);
        col = [];
        h = 0;
      }
      col.push(t);
      h += l;
    }
    out.push(col);
  }
  return out;
}
function vdraw(x, col, cx, y, fs, font) {
  x.font = font.replace("$", fs);
  x.textAlign = "center";
  x.textBaseline = "middle";
  for (const t of col) {
    const l = vlen(x, t, fs) * fs * 1.06, my = y + l / 2;
    if (t.lat || ROT.includes(t.c) && t.c.length === 1) {
      x.save();
      x.translate(cx, my);
      x.rotate(Math.PI / 2);
      if (t.c === "ー") x.scale(1, -1);
      x.fillText(t.c, 0, t.lat ? 0 : 0);
      x.restore();
    } else if (PUN.includes(t.c)) x.fillText(t.c, cx + fs * 0.62, my - fs * 0.6);
    else if (SMALL.includes(t.c)) x.fillText(t.c, cx + fs * 0.1, my - fs * 0.1);
    else x.fillText(t.c, cx, my);
    y += l;
  }
  return y;
}
function vheight(x, col, fs, font) {
  x.font = font.replace("$", fs);
  return col.reduce((a, t) => a + vlen(x, t, fs) * fs * 1.06, 0);
}
function wrapH(x, s, W) {
  const out = [];
  for (const p of s.split("\n")) {
    let l = "";
    for (const c of p) {
      const q = x.measureText(l + c).width;
      if (q > W && l && !(NOHEAD.includes(c) && q < W + x.measureText("あ").width * 1.05)) {
        out.push(l);
        l = "";
      }
      l += c;
    }
    out.push(l);
  }
  return out;
}
const CUT = ["本年も大変|お世話になりました", "良いお年を|お迎えください", "一年間|ありがとうございました", "謹んで新春の|お慶びを申し上げます", "新春の|お慶びを申し上げます", "明けまして|おめでとうございます", "あけまして|おめでとうございます", "あけまして|おめでとう", "明けまして|おめでとう", "笑う門には|福来る"];
const cut = (g, j) => {
  for (const c of CUT) if (g === c.replace("|", "")) return c.replace("|", j);
  return g;
};
function foil(x, x0, y0, x1, y1) {
  const g = x.createLinearGradient(x0, y0, x1, y1);
  [[0, "#8a5a16"], [0.18, "#d9a441"], [0.34, "#fff0b8"], [0.5, "#c98a2b"], [0.68, "#f7d47a"], [0.84, "#a8701f"], [1, "#e8bd5c"]].forEach((a) => g.addColorStop(...a));
  return g;
}
function streak(x, W, H, amt, seed = 11) {
  let s = seed;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  x.save();
  x.globalCompositeOperation = "destination-out";
  x.lineCap = "round";
  const n = Math.round(W * H / 5200 * amt);
  for (let i = 0; i < n; i++) {
    const X = r() * W, Y = r() * H, a = -0.35 + r() * 0.5 + (r() < 0.35 ? 1.35 : 0), L = 18 + r() * 70, m = 2 + r() * 6 | 0;
    for (let k = 0; k < m; k++) {
      const o = k * 2.3 + r() * 1.2, l = L * (0.4 + r() * 0.7), q = r() * 14;
      x.strokeStyle = `rgba(0,0,0,${0.35 + r() * 0.6})`;
      x.lineWidth = 0.5 + r() * 1.1;
      x.beginPath();
      x.moveTo(X - Math.sin(a) * o + Math.cos(a) * q, Y + Math.cos(a) * o + Math.sin(a) * q);
      x.lineTo(X - Math.sin(a) * o + Math.cos(a) * (q + l), Y + Math.cos(a) * o + Math.sin(a) * (q + l));
      x.stroke();
    }
  }
  x.restore();
}
function inked(x, W, H, amt, seed, fn) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const y = c.getContext("2d");
  fn(y);
  streak(y, W, H, amt, seed);
  x.drawImage(c, 0, 0);
}
const DIGIT = { "2": [[[66, 128], [88, 84], [140, 58], [196, 72], [214, 120], [186, 186], [128, 256], [66, 328]], [[58, 330], [104, 304], [158, 322], [206, 342], [256, 316]]], "0": [[[168, 64], [110, 82], [68, 160], [66, 262], [112, 338], [178, 336], [230, 262], [232, 160], [190, 86], [140, 66], [112, 84]]], "6": [[[214, 52], [146, 100], [92, 184], [72, 276], [108, 342], [178, 344], [228, 294], [212, 234], [152, 216], [98, 250], [80, 296]]], "7": [[[54, 118], [62, 84], [120, 86], [186, 80], [246, 66]], [[246, 66], [214, 140], [172, 226], [146, 300], [134, 360]]] };
function brushDigit(s) {
  const W = 300, H = 400, K = 1.5, c = document.createElement("canvas");
  c.width = W * K;
  c.height = H * K;
  const x = c.getContext("2d");
  x.scale(K, K);
  let sd = s.charCodeAt(0) * 7919;
  const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.strokeStyle = "#000";
  for (const P of DIGIT[s]) {
    const g = (i) => P[Math.max(0, Math.min(P.length - 1, i))], pt = [], n = (P.length - 1) * 34;
    for (let j = 0; j <= n; j++) {
      const u = j / n * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), t = u - i, a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2), f = (k) => 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t);
      pt.push([f(0), f(1)]);
    }
    const wd = [], nx = [];
    pt.forEach((p, j) => {
      const a = pt[Math.max(0, j - 2)], b = pt[Math.min(n, j + 2)], an = Math.atan2(b[1] - a[1], b[0] - a[0]), t = j / n;
      nx.push([-Math.sin(an), Math.cos(an)]);
      const nib = 0.58 + 0.55 * Math.abs(Math.sin(an - Math.PI * 0.22 - Math.PI)), pr = Math.min(1, 0.62 + t * 9) * (1 - 0.62 * Math.pow(t, 7)) * (0.93 + 0.12 * Math.sin(t * 7 + s.charCodeAt(0)));
      wd.push(27 * nib * pr);
    });
    const B = 64;
    for (let k = 0; k < B; k++) {
      const u = (k + 0.5) / B * 2 - 1, o2 = u + (r() - 0.5) * 0.05, dry = 0.5 + r() * 0.9 - 0.3 * Math.abs(u), ph = r() * 9, jt = (r() - 0.5) * 1.1, en = 1 - r() * 0.05;
      x.lineWidth = 1.55 + r() * 0.8;
      let on = 0;
      for (let j = 0; j <= n * en; j++) {
        const t = j / n, hole = t > dry && Math.sin(t * (20 + ph * 3) + ph * 5 + u * 9) > 0.1 - (t - dry) * 1.4 || r() < 15e-4;
        const X = pt[j][0] + nx[j][0] * (wd[j] * o2 + jt), Y = pt[j][1] + nx[j][1] * (wd[j] * o2 + jt);
        if (hole) {
          if (on) x.stroke();
          on = 0;
        } else if (!on) {
          x.beginPath();
          x.moveTo(X, Y);
          on = 1;
        } else x.lineTo(X, Y);
      }
      if (on) x.stroke();
    }
    x.beginPath();
    x.ellipse(pt[3][0], pt[3][1], wd[8] * 0.8, wd[8] * 0.6, -0.8, 0, 7);
    x.fill();
  }
  x.globalCompositeOperation = "source-in";
  x.fillStyle = foil(x, 0, 30, 110, 380);
  x.fillRect(0, 0, W, H);
  const o = document.createElement("canvas");
  o.width = c.width;
  o.height = c.height;
  const y = o.getContext("2d");
  y.shadowColor = "rgba(70,22,0,.95)";
  y.shadowBlur = 9;
  y.drawImage(c, 0, 0);
  y.shadowColor = "rgba(40,8,0,.75)";
  y.shadowBlur = 30;
  y.drawImage(c, 0, 0);
  y.shadowColor = "transparent";
  y.drawImage(c, 0, 0);
  return o;
}
let _paper;
function paper() {
  if (_paper) return _paper;
  const c = _paper = document.createElement("canvas"), W = c.width = 1080, H = c.height = 1440, x = c.getContext("2d");
  let g = x.createLinearGradient(0, 0, W * 0.6, H);
  g.addColorStop(0, "#fffdf6");
  g.addColorStop(0.6, "#fbf3e2");
  g.addColorStop(1, "#f6e6cc");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  let s = 7;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  x.lineCap = "round";
  for (let i = 0; i < 1100; i++) {
    const a = r() * 7, l = 10 + r() * 46, X = r() * W, Y = r() * H;
    x.strokeStyle = r() < 0.5 ? `rgba(255,255,255,${0.25 + r() * 0.4})` : `rgba(150,110,60,${0.03 + r() * 0.07})`;
    x.lineWidth = 0.6 + r() * 1.3;
    x.beginPath();
    x.moveTo(X, Y);
    x.quadraticCurveTo(X + Math.cos(a) * l * 0.5 + r() * 12, Y + Math.sin(a) * l * 0.5 + r() * 12, X + Math.cos(a) * l, Y + Math.sin(a) * l);
    x.stroke();
  }
  x.save();
  g = x.createRadialGradient(W * 0.5, H + 40, 60, W * 0.5, H + 40, 560);
  g.addColorStop(0, "rgba(232,96,40,.30)");
  g.addColorStop(1, "rgba(232,150,60,0)");
  x.fillStyle = g;
  x.fillRect(0, H - 560, W, 560);
  const R = 68;
  for (let j = 0; j < 5; j++) for (let i = -1; i < 18; i++) {
    const cx = i * R * 2 / 2 * 2 * 0.5 + (j % 2 ? R * 0.5 : 0) * 1, cy = H - 4 * R * 0.36 + j * R * 0.5;
    for (let k = 0; k < 4; k++) {
      x.beginPath();
      x.arc(cx * 1, cy + R * 0.6, R * (1 - k * 0.24) * 0.5 * 1, Math.PI, 0);
      x.strokeStyle = `rgba(178,120,38,${0.42})`;
      x.lineWidth = 2.4;
      if (k === 0) {
        x.fillStyle = "#faeed8";
        x.fill();
      }
      x.stroke();
    }
  }
  x.restore();
  for (let i = 0; i < 330; i++) {
    const e = r() < 0.5, X = r() * W, Y = e ? r() ** 2 * 250 : H - r() ** 1.6 * 330, q = 1.5 + r() ** 3 * 13;
    x.save();
    x.translate(X, Y);
    x.rotate(r() * 6);
    x.globalAlpha = 0.35 + r() * 0.6;
    x.fillStyle = ["#d9a441", "#f1cf7a", "#b67b22"][r() * 3 | 0];
    x.fillRect(0, 0, q, q * (0.4 + r() * 0.7));
    x.restore();
  }
  x.strokeStyle = foil(x, 0, 0, W, H);
  x.lineWidth = 16;
  x.strokeRect(8, 8, W - 16, H - 16);
  x.lineWidth = 2.5;
  x.strokeRect(34, 34, W - 68, H - 68);
  return c;
}
function drawLetter(d, c) {
  const v = drawSide(d, c);
  c = v.c;
  if (d.v && v.fs < 33) {
    c = drawSide(__spreadProps(__spreadValues({}, d), { v: 0 }), c).c;
    c.auto = 1;
  } else c.auto = 0;
  return c;
}
function drawSide(d, c) {
  let fs = 99;
  c = c || document.createElement("canvas");
  const W = c.width = 1080, H = c.height = 1440, x = c.getContext("2d");
  x.drawImage(paper(), 0, 0);
  const ink = "#2a1c14", B = "400 $px " + BRUSH, M = "400 $px " + MIN;
  const to = (d.to || "").trim(), toS = to ? to + (d.hon && d.hon !== "なし" ? " " + d.hon : "") : "";
  const red = "#b3261a";
  if (d.v) {
    const top = 112, HH = 1130;
    let X = W - 92;
    let gs = 128, gc;
    for (; gs > 54; gs -= 2) {
      gc = vcols(x, d.g || "", gs, HH - 40, B);
      if (gc.length === 1 && gs >= 84) break;
      if (gs < 84) {
        gs = 92;
        gc = vcols(x, cut(d.g || "", "\n"), gs, HH - 40, B);
        while (gc.length > 2 && gs > 54) gc = vcols(x, cut(d.g || "", "\n"), gs -= 2, HH - 40, B);
        break;
      }
    }
    if (d.g) {
      inked(x, W, H, 1.5 * Math.min(1, gs / 105), 31, (y) => {
        y.fillStyle = red;
        for (const col of gc) {
          X -= gs * 0.56;
          vdraw(y, col, X, top, gs, B);
          X -= gs * 0.62;
        }
      });
      X -= 26;
    }
    const left = [];
    if (d.d) left.push({ s: d.d, fs: 40, f: M, top: 70 });
    if (d.ex) left.push({ s: d.ex, fs: 28, f: M, bot: 1 });
    if (d.fco) left.push({ s: d.fco, fs: 36, f: M, bot: 1 });
    if (d.from) left.push({ s: d.from, fs: 68, f: B, bot: 1 });
    if (d.co) left.push({ s: d.co, fs: 38, f: M });
    if (toS) left.push({ s: toS, fs: 62, f: B });
    let lw = 0;
    for (const l of left) {
      l.c = vtok(l.s.replace(/\n/g, " "));
      const mx = HH - (l.top || 0);
      while (vheight(x, l.c, l.fs, l.f) > mx && l.fs > 18) l.fs--;
      lw += l.fs * 1.4;
    }
    const x1 = 78 + lw + 8;
    const np = (d.m || "").split("\n").length, fit = (q) => {
      cols = vcols(x, d.m || "", q, HH - 24, M);
      return cols.length * q * 1.56 <= X - x1;
    };
    let cols;
    fs = 50;
    while (fs > 22 && !fit(fs)) fs--;
    const lone = () => cols.length > np && cols.some((k, i) => i && k.reduce((a, t) => a + [...t.c].length, 0) <= 4);
    if (lone()) {
      let q = fs, ok = 0;
      while (q > 38) {
        fit(--q);
        if (!lone()) {
          ok = 1;
          break;
        }
      }
      if (ok) fs = q;
      fit(fs);
    }
    const pitch = Math.min(fs * 2.1, (X - x1) / Math.max(1, cols.length));
    x.fillStyle = ink;
    cols.forEach((k, i) => vdraw(x, k, X - pitch * (i + 0.5), top + 24, fs, M));
    let L = 78 + lw;
    for (const l of left) {
      L -= l.fs * 0.7;
      const h = vheight(x, l.c, l.fs, l.f);
      vdraw(x, l.c, L, l.bot ? top + HH - h : top + (l.top || 0), l.fs, l.f);
      L -= l.fs * 0.7;
    }
  } else {
    let y = 104;
    x.textBaseline = "top";
    x.textAlign = "center";
    x.fillStyle = red;
    if (d.g) {
      let gs = 122, ls2;
      for (; gs > 50; gs -= 2) {
        x.font = B.replace("$", gs);
        ls2 = wrapH(x, d.g, W - 190);
        if (ls2.length === 1 && gs >= 66) break;
        if (gs < 66) {
          gs = 88;
          do {
            gs -= 2;
            x.font = B.replace("$", gs);
            ls2 = wrapH(x, cut(d.g, "\n"), W - 190);
          } while (ls2.length > 2 && gs > 50);
          break;
        }
      }
      inked(x, W, H, 1.25, 31, (z) => {
        z.font = B.replace("$", gs);
        z.textAlign = "center";
        z.textBaseline = "top";
        z.fillStyle = red;
        for (const l of ls2) {
          z.fillText(l, W / 2, y);
          y += gs * 1.16;
        }
      });
      y += 26;
    }
    x.fillStyle = ink;
    x.textAlign = "left";
    if (d.co) {
      x.font = M.replace("$", 34);
      for (const l of wrapH(x, d.co, W - 220)) {
        x.fillText(l, 104, y);
        y += 48;
      }
    }
    if (toS) {
      let q = 60;
      x.font = B.replace("$", q);
      while (x.measureText(toS).width > W - 210 && q > 26) x.font = B.replace("$", --q);
      x.fillText(toS, 104, y);
      y += q * 1.5;
    }
    let fh = 0;
    if (d.d) fh += 54;
    if (d.fco) fh += 52;
    if (d.from) fh += 88;
    if (d.ex) fh += 44;
    const yb = H - 190 - fh;
    fs = 48;
    let ls;
    for (; fs > 22; fs--) {
      x.font = M.replace("$", fs);
      ls = wrapH(x, d.m || "", W - 212);
      if (ls.length * fs * 1.66 <= yb - y - 16) break;
    }
    const p = Math.min(fs * 1.9, (yb - y - 16) / Math.max(1, ls.length));
    x.font = M.replace("$", fs);
    for (const l of ls) {
      x.fillText(l, 106, y + 10);
      y += p;
    }
    y = yb + 10;
    x.textAlign = "right";
    const R = (s, q, f, h) => {
      if (!s) return;
      x.font = f.replace("$", q);
      while (x.measureText(s).width > W - 210 && q > 18) x.font = f.replace("$", --q);
      x.fillText(s, W - 104, y);
      y += h;
    };
    R(d.d, 34, M, 54);
    R(d.fco, 34, M, 52);
    R(d.from, 64, B, 88);
    R(d.ex, 28, M, 44);
  }
  x.save();
  x.translate(W - 128, H - 178);
  x.rotate(-0.05);
  x.fillStyle = "rgba(186,38,24,.93)";
  x.beginPath();
  x.moveTo(6, 0);
  x.lineTo(72, 3);
  x.lineTo(75, 74);
  x.lineTo(2, 72);
  x.closePath();
  x.fill();
  x.fillStyle = "#fff3de";
  x.font = "400 58px " + BRUSH;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(/八/.test(d.d || "") ? "午" : "未", 38, 38);
  x.restore();
  return { c, fs };
}
function goldText(lines, ar) {
  const H = 620, W = Math.round(H * ar), c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  lines = lines.filter((l) => l.s);
  const split = (s, n) => {
    if (n === 1) return [s];
    const sp = s.split(/[ 　]+/).filter(Boolean), hon = sp.length > 1 && HONS.includes(sp[sp.length - 1]) ? 1 : 0;
    if (hon) sp.push(sp.splice(-2).join(" "));
    if (sp.length > 1 && sp.every((w) => [...w].length <= 10)) {
      if (n > sp.length) return null;
      let b = null;
      const go = (i, k, a2) => {
        if (k === 1) {
          const o2 = [...a2, sp.slice(i).join(" ")], m = Math.max(...o2.map((w) => w.length));
          if (!b || m < b.m) b = { m, o: o2 };
          return;
        }
        for (let j = i + 1; j <= sp.length - k + 1; j++) go(j, k - 1, [...a2, sp.slice(i, j).join(" ")]);
      };
      go(0, n, []);
      return b.o;
    }
    if (n > 1 && [...s].length <= 5) return null;
    s = s.replace(/[ 　]+/g, "");
    const a = [...s], q = Math.ceil(a.length / n), o = [];
    for (let i = 0; i < a.length; i += q) o.push(a.slice(i, i + q).join(""));
    for (let i = 1; i < o.length; i++) while (o[i] && NOHEAD.includes(o[i][0])) {
      o[i - 1] += o[i][0];
      o[i] = o[i].slice(1);
    }
    return o.filter(Boolean);
  };
  let best = null;
  x.font = "400 100px " + BRUSH;
  for (let n = 1; n <= 4; n++) {
    const ls = [];
    let ng = 0;
    for (const l of lines) {
      const q2 = l.k >= 1 ? split(l.s, n) : [...l.s].length > 12 ? split(l.s, Math.min(n, 2)) || [l.s] : [l.s];
      if (!q2) {
        ng = 1;
        break;
      }
      for (const s of q2) ls.push({ s, k: l.k });
    }
    if (ng) continue;
    let q = 1e9;
    for (const l of ls) q = Math.min(q, (W - 70) / (x.measureText(l.s).width / 100 * l.k));
    q = Math.min(q, (H - 60) / ls.reduce((a, l) => a + l.k * 1.16, 0), 250);
    if (!best || q > best.q * 1.16) best = { q, ls };
  }
  let hh = best.ls.reduce((a, l) => a + l.k * 1.16 * best.q, 0), y = (H - hh) / 2;
  x.textAlign = "center";
  x.textBaseline = "middle";
  const ok = new Uint8Array(H);
  for (const l of best.ls) {
    const q = best.q * l.k, m = y + q * 0.58;
    if (l.k >= 1) ok.fill(1, Math.max(0, m - q * 0.6 | 0), Math.min(H, m + q * 0.6 | 0));
    x.font = `400 ${q}px ${BRUSH}`;
    x.lineJoin = "round";
    x.shadowColor = "rgba(60,14,0,.75)";
    x.shadowBlur = q * 0.16;
    x.shadowOffsetY = q * 0.035;
    x.strokeStyle = "#5a2c06";
    x.lineWidth = q * 0.05;
    x.strokeText(l.s, W / 2, m);
    x.shadowColor = "transparent";
    inked(x, W, H, l.k >= 1 ? 1.7 * Math.pow(Math.min(1, q / 190), 1.7) : 0.12, 17, (z) => {
      z.font = x.font;
      z.lineJoin = "round";
      z.lineWidth = q * 0.022;
      z.textAlign = "center";
      z.textBaseline = "middle";
      z.fillStyle = foil(z, 0, m - q * 0.55, q * 0.5, m + q * 0.55);
      z.strokeStyle = z.fillStyle;
      z.strokeText(l.s, W / 2, m);
      z.fillText(l.s, W / 2, m);
    });
    y += q * 1.16;
  }
  const D = x.getImageData(0, 0, W, H).data, pts = [];
  for (let j = 0; j < H; j += 3) if (ok[j]) for (let i = 0; i < W; i += 3) {
    const k = (j * W + i) * 4;
    if (D[k + 3] > 250 && D[k] > 125) pts.push([i / W - 0.5, 0.5 - j / H]);
  }
  return { c, pts, size: best.q / H, ar };
}
