/* ==========================================================================
   キャラクリ風プロンプトジェネレーター - svg_parts.js
   アイコン用SVG ＋ 中央マネキンプレビュー用レイヤーSVG
   外部ライブラリなし・ES Modules なし。window.SVG_PARTS で app.js と連携。

   構成:
     window.SVG_PARTS.icons      : { iconId: "<svg>...</svg>" } … 120件のUIアイコン
     window.SVG_PARTS.mannequin  : レイヤー生成関数群
       .background(bgId, lightId)  … 1. 背景色・ライティング
       .backHair(hairId, color)    … 2. 後ろ髪
       .body(poseId, skin)         … 3. 胴体・脚（服装の下）
       .clothes(outfitId, color)   … 4. 服装シルエット＆色
       .arms(poseId, skin, outfitId, clothesColor)
                                   … 5. 腕・手（服装の上・ポーズ可視化）
       .head(skin)                 … 6. 頭部（肌色反映）
       .face(eyeColor, exprId)     … 7. 目（色）・口（表情）
       .bangs(hairId, color)       … 8. 前髪（髪色反映）
       .accessories(featIds)       … 9. アクセサリ（複数ON対応）
       .composition(compId)        … 10. 構図オーバーレイ
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * アイコン生成ヘルパー
   * 24x24 グリッド・currentColor 線画。タイルの選択色を継承する。
   * ------------------------------------------------------------------ */
  function svgIcon(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + inner + '</svg>';
  }

  /* 塗り色を明暗して陰影を出す（amt 負=暗く / 正=明るく） */
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (n >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + amt));
    var b = Math.max(0, Math.min(255, (n & 0xff) + amt));
    return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
  }

  /* ==================================================================
   * マンキン レイヤー生成関数
   * viewBox = 0 0 300 400 / 正面・デフォルメ等身
   * ================================================================== */
  var mannequin = {};

  /* --- 1. 背景色・ライティングのグラデーション --- */
  var BG_COLORS = {
    "bg-studio":   "#dfe3ea",
    "bg-city":     "#8fa3bd",
    "bg-nature":   "#9fc98f",
    "bg-room":     "#d8c9b8",
    "bg-school":   "#b9c6d6",
    "bg-gradient": "#7f9cf5",
    "bg-space":    "#1b2140",
    "bg-cafe":     "#c9a889"
  };
  var LIGHT_OVERLAY = {
    "light-soft":   "rgba(255,255,255,0.30)",
    "light-sun":    "rgba(255,214,130,0.40)",
    "light-neon":   "rgba(120,90,255,0.35)",
    "light-candle": "rgba(255,170,80,0.38)",
    "light-studio": "rgba(255,255,255,0.22)",
    "light-back":   "rgba(40,40,70,0.40)",
    "light-moon":   "rgba(150,170,255,0.32)",
    "light-window": "rgba(255,240,200,0.30)"
  };

  /* 背景シーン剪影（グラデーション之上・マネキンより後ろに描画） */
  var BG_SCENES = {
    "bg-studio": function () {
      var s = '<g opacity="0.6">';
      s += '<rect x="0" y="332" width="300" height="68" fill="#c6ccd8"/>';
      s += '<line x1="0" y1="332" x2="300" y2="332" stroke="#a9b1c0" stroke-width="2"/>';
      s += '<rect x="34" y="186" width="6" height="146" fill="#9aa2b2"/>';
      s += '<rect x="20" y="150" width="34" height="42" rx="5" fill="#b8bec9"/>';
      s += '<rect x="24" y="154" width="26" height="34" rx="3" fill="#e8ebf0"/>';
      s += '<rect x="262" y="196" width="6" height="136" fill="#9aa2b2"/>';
      s += '<circle cx="265" cy="180" r="26" fill="#dfe3ea" stroke="#aab2c0" stroke-width="3"/>';
      s += '</g>';
      return s;
    },
    "bg-city": function () {
      var s = '<g opacity="0.85">';
      s += '<rect x="0" y="300" width="300" height="34" fill="#71839c" opacity="0.6"/>';
      s += '<rect x="0" y="252" width="36" height="148" fill="#5d6f88"/>';
      s += '<rect x="32" y="222" width="42" height="178" fill="#67799a"/>';
      s += '<rect x="70" y="276" width="30" height="124" fill="#54657c"/>';
      s += '<rect x="200" y="244" width="40" height="156" fill="#5d6f88"/>';
      s += '<rect x="236" y="214" width="44" height="186" fill="#67799a"/>';
      s += '<rect x="276" y="266" width="24" height="134" fill="#54657c"/>';
      var win = [[40,240],[54,262],[40,284],[54,306],[244,232],[258,254],[244,276],[258,298],[246,320]];
      for (var i = 0; i < win.length; i++) s += '<rect x="' + win[i][0] + '" y="' + win[i][1] + '" width="6" height="8" fill="#ffd97a" opacity="0.9"/>';
      s += '</g>';
      return s;
    },
    "bg-nature": function () {
      var s = '<g opacity="0.8">';
      s += '<path d="M0,338 L62,246 L124,338 Z" fill="#5f7d5a"/>';
      s += '<path d="M176,338 L242,238 L300,338 Z" fill="#5f7d5a"/>';
      s += '<path d="M49,266 L62,246 L75,266 L67,259 L57,266 Z" fill="#e9f1e7"/>';
      s += '<path d="M228,258 L242,238 L256,258 L247,251 L237,258 Z" fill="#e9f1e7"/>';
      s += '<rect x="0" y="334" width="300" height="66" fill="#6d8f63"/>';
      s += '<rect x="36" y="298" width="8" height="40" fill="#5a4632"/>';
      s += '<path d="M40,248 L16,306 L64,306 Z" fill="#3f6b45"/>';
      s += '<path d="M40,268 L22,312 L58,312 Z" fill="#477a4e"/>';
      s += '<rect x="256" y="298" width="8" height="40" fill="#5a4632"/>';
      s += '<path d="M260,248 L236,306 L284,306 Z" fill="#3f6b45"/>';
      s += '<path d="M260,268 L242,312 L278,312 Z" fill="#477a4e"/>';
      s += '</g>';
      return s;
    },
    "bg-room": function () {
      var s = '<g opacity="0.75">';
      s += '<rect x="18" y="88" width="72" height="92" rx="4" fill="#a9c5df" stroke="#8a7a66" stroke-width="4"/>';
      s += '<line x1="54" y1="90" x2="54" y2="178" stroke="#8a7a66" stroke-width="3"/>';
      s += '<line x1="20" y1="134" x2="88" y2="134" stroke="#8a7a66" stroke-width="3"/>';
      s += '<rect x="216" y="100" width="56" height="44" rx="3" fill="#c9b8a0" stroke="#8a7a66" stroke-width="3"/>';
      s += '<path d="M222,138 L238,118 L250,130 L262,112 L268,138 Z" fill="#9db4c9"/>';
      s += '<rect x="0" y="320" width="300" height="10" fill="#c2b096"/>';
      s += '<rect x="0" y="330" width="300" height="70" fill="#b59a7d"/>';
      s += '<line x1="0" y1="330" x2="300" y2="330" stroke="#96805f" stroke-width="2"/>';
      s += '</g>';
      return s;
    },
    "bg-school": function () {
      var s = '<g opacity="0.8">';
      s += '<rect x="22" y="98" width="112" height="82" rx="4" fill="#2f4a3e" stroke="#8a6f4d" stroke-width="5"/>';
      s += '<line x1="38" y1="122" x2="118" y2="122" stroke="#7fa892" stroke-width="2"/>';
      s += '<line x1="38" y1="138" x2="100" y2="138" stroke="#7fa892" stroke-width="2"/>';
      s += '<line x1="38" y1="154" x2="110" y2="154" stroke="#7fa892" stroke-width="2"/>';
      s += '<rect x="208" y="88" width="72" height="92" rx="4" fill="#cfe0ee" stroke="#7d8ba0" stroke-width="4"/>';
      s += '<line x1="244" y1="90" x2="244" y2="178" stroke="#7d8ba0" stroke-width="3"/>';
      s += '<line x1="210" y1="134" x2="278" y2="134" stroke="#7d8ba0" stroke-width="3"/>';
      s += '<rect x="0" y="330" width="300" height="70" fill="#a9b4c2"/>';
      s += '<line x1="0" y1="330" x2="300" y2="330" stroke="#8d99a8" stroke-width="2"/>';
      s += '</g>';
      return s;
    },
    "bg-gradient": function () {
      var s = '<g opacity="0.3">';
      s += '<path d="M-30,140 L150,-30 L210,-30 L-30,230 Z" fill="#ffffff"/>';
      s += '<path d="M70,430 L330,150 L330,230 L150,430 Z" fill="#ffffff" opacity="0.6"/>';
      s += '</g>';
      return s;
    },
    "bg-space": function () {
      var s = '<g>';
      var big = [[22,42],[64,96],[38,206],[84,306],[28,362],[252,52],[282,124],[232,184],[272,262],[242,344],[152,28],[118,372],[192,382]];
      for (var i = 0; i < big.length; i++) s += '<circle cx="' + big[i][0] + '" cy="' + big[i][1] + '" r="1.7" fill="#ffffff" opacity="0.9"/>';
      var small = [[102,62],[212,92],[262,204],[72,252],[162,352],[48,140],[288,320]];
      for (var j = 0; j < small.length; j++) s += '<circle cx="' + small[j][0] + '" cy="' + small[j][1] + '" r="1" fill="#cdd6ff" opacity="0.7"/>';
      s += '<circle cx="252" cy="330" r="26" fill="#6b5ca8"/>';
      s += '<circle cx="244" cy="322" r="6" fill="#5a4d92"/>';
      s += '<circle cx="261" cy="341" r="4" fill="#5a4d92"/>';
      s += '<ellipse cx="252" cy="332" rx="42" ry="10" fill="none" stroke="#9db4ff" stroke-width="3" opacity="0.8" transform="rotate(-18 252 332)"/>';
      s += '</g>';
      return s;
    },
    "bg-cafe": function () {
      var s = '<g opacity="0.85">';
      s += '<line x1="58" y1="0" x2="58" y2="66" stroke="#5a4632" stroke-width="2"/>';
      s += '<path d="M42,66 L74,66 L66,90 L50,90 Z" fill="#8a6f4d"/>';
      s += '<circle cx="58" cy="95" r="6" fill="#ffd97a" opacity="0.9"/>';
      s += '<rect x="150" y="312" width="150" height="12" rx="6" fill="#7a5c3e"/>';
      s += '<rect x="216" y="324" width="10" height="76" fill="#6b4f34"/>';
      s += '<rect x="222" y="290" width="32" height="22" rx="4" fill="#e8e2d8"/>';
      s += '<path d="M254,294 q11,7 0,15" fill="none" stroke="#e8e2d8" stroke-width="3"/>';
      s += '<path d="M231,284 q4,-6 0,-13" fill="none" stroke="#c9c2b8" stroke-width="2" opacity="0.8"/>';
      s += '<path d="M242,284 q4,-6 0,-13" fill="none" stroke="#c9c2b8" stroke-width="2" opacity="0.8"/>';
      s += '</g>';
      return s;
    }
  };

  /* ライティング効果（シーン剪影の上に描画） */
  var LIGHT_FX = {
    "light-soft": function () {
      return '<ellipse cx="150" cy="140" rx="175" ry="155" fill="#ffffff" opacity="0.16"/>';
    },
    "light-sun": function () {
      var s = '<g>';
      s += '<circle cx="262" cy="42" r="22" fill="#ffd97a" opacity="0.95"/>';
      s += '<g stroke="#ffdf9a" stroke-width="4" stroke-linecap="round" opacity="0.75">';
      s += '<line x1="252" y1="58" x2="196" y2="128"/>';
      s += '<line x1="262" y1="66" x2="228" y2="156"/>';
      s += '<line x1="240" y1="52" x2="164" y2="96"/>';
      s += '</g></g>';
      return s;
    },
    "light-neon": function () {
      var s = '<g>';
      s += '<rect x="0" y="0" width="14" height="400" fill="#31d4e6" opacity="0.55"/>';
      s += '<rect x="14" y="0" width="10" height="400" fill="#31d4e6" opacity="0.25"/>';
      s += '<rect x="286" y="0" width="14" height="400" fill="#e64fd0" opacity="0.55"/>';
      s += '<rect x="276" y="0" width="10" height="400" fill="#e64fd0" opacity="0.25"/>';
      s += '</g>';
      return s;
    },
    "light-candle": function () {
      var s = '<g>';
      s += '<ellipse cx="150" cy="404" rx="165" ry="95" fill="#ff9a3c" opacity="0.32"/>';
      s += '<ellipse cx="150" cy="404" rx="95" ry="55" fill="#ffc46a" opacity="0.32"/>';
      s += '<path d="M150,370 q-7,-12 0,-21 q7,9 0,21 Z" fill="#ffb648"/>';
      s += '<path d="M150,365 q-3.5,-7 0,-12 q3.5,4 0,12 Z" fill="#ffe08a"/>';
      s += '</g>';
      return s;
    },
    "light-studio": function () {
      var s = '<g>';
      s += '<rect x="16" y="14" width="54" height="36" rx="6" fill="#ffffff" opacity="0.85"/>';
      s += '<rect x="230" y="14" width="54" height="36" rx="6" fill="#ffffff" opacity="0.85"/>';
      s += '<ellipse cx="150" cy="120" rx="155" ry="115" fill="#ffffff" opacity="0.14"/>';
      s += '</g>';
      return s;
    },
    "light-back": function () {
      var s = '<g>';
      s += '<ellipse cx="150" cy="150" rx="92" ry="122" fill="#fff3c8" opacity="0.5"/>';
      s += '<ellipse cx="150" cy="150" rx="56" ry="82" fill="#ffffff" opacity="0.55"/>';
      s += '</g>';
      return s;
    },
    "light-moon": function () {
      var s = '<g>';
      s += '<circle cx="46" cy="48" r="36" fill="#cdd6ff" opacity="0.22"/>';
      s += '<path d="M46,22 A26,26 0 1 0 46,74 A34,34 0 0 1 46,22 Z" fill="#e8ecff"/>';
      s += '</g>';
      return s;
    },
    "light-window": function () {
      var s = '<g>';
      s += '<path d="M-10,-10 L90,-10 L210,400 L110,400 Z" fill="#fff2cc" opacity="0.26"/>';
      s += '<path d="M100,-10 L150,-10 L270,400 L220,400 Z" fill="#fff2cc" opacity="0.2"/>';
      s += '</g>';
      return s;
    }
  };

  mannequin.background = function (bgId, lightId) {
    var base = BG_COLORS[bgId] || "#dfe3ea";
    var overlay = LIGHT_OVERLAY[lightId] || "rgba(255,255,255,0.25)";
    var gid = "bgGrad";
    var s = '<defs><radialGradient id="' + gid + '" cx="50%" cy="35%" r="80%">';
    s += '<stop offset="0%" stop-color="' + overlay + '"/>';
    s += '<stop offset="100%" stop-color="' + base + '"/>';
    s += '</radialGradient></defs>';
    s += '<rect x="0" y="0" width="300" height="400" fill="url(#' + gid + ')"/>';
    if (BG_SCENES[bgId]) s += BG_SCENES[bgId]();
    if (LIGHT_FX[lightId]) s += LIGHT_FX[lightId]();
    return s;
  };

  /* --- 5. 頭部（肌色反映） --- */
  mannequin.head = function (skin) {
    var s = '<g>';
    s += '<rect x="141" y="112" width="18" height="30" rx="8" fill="' + skin + '"/>';
    s += '<circle cx="150" cy="90" r="33" fill="' + skin + '"/>';
    s += '<circle cx="118" cy="93" r="6" fill="' + skin + '"/>';
    s += '<circle cx="182" cy="93" r="6" fill="' + skin + '"/>';
    s += '</g>';
    return s;
  };

  /* --- 6. 目（色反映）・口（表情反映） --- */
  mannequin.face = function (eyeColor, exprId) {
    var s = '<g>';
    /* 目（左右） */
    var eyes = [138, 162];
    for (var i = 0; i < eyes.length; i++) {
      var cx = eyes[i];
      s += '<ellipse cx="' + cx + '" cy="88" rx="7" ry="9" fill="#ffffff"/>';
      s += '<circle cx="' + cx + '" cy="89" r="5" fill="' + eyeColor + '"/>';
      s += '<circle cx="' + cx + '" cy="89" r="2.4" fill="#20242c"/>';
      s += '<circle cx="' + (cx - 2) + '" cy="86" r="1.6" fill="#ffffff"/>';
    }
    /* 口（表情） */
    switch (exprId) {
      case "expr-smile":
        s += '<path d="M140,104 Q150,113 160,104" fill="none" stroke="#7a4a4a" stroke-width="2.5" stroke-linecap="round"/>';
        break;
      case "expr-laugh":
        s += '<path d="M139,103 Q150,117 161,103 Z" fill="#5c2e2e"/>';
        s += '<path d="M143,110 Q150,114 157,110 Z" fill="#e07a7a"/>';
        break;
      case "expr-angry":
        s += '<path d="M129,78 L145,84" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round"/>';
        s += '<path d="M171,78 L155,84" stroke="#3a3f4a" stroke-width="2.5" stroke-linecap="round"/>';
        s += '<path d="M141,108 Q150,103 159,108" fill="none" stroke="#7a4a4a" stroke-width="2.5" stroke-linecap="round"/>';
        break;
      case "expr-sad":
        s += '<path d="M129,80 Q137,77 145,80" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round"/>';
        s += '<path d="M155,80 Q163,77 171,80" fill="none" stroke="#3a3f4a" stroke-width="2" stroke-linecap="round"/>';
        s += '<path d="M141,109 Q150,103 159,109" fill="none" stroke="#7a4a4a" stroke-width="2.5" stroke-linecap="round"/>';
        break;
      case "expr-surprised":
        s += '<ellipse cx="150" cy="107" rx="6" ry="8" fill="#5c2e2e"/>';
        break;
      default: /* expr-neutral */
        s += '<path d="M142,106 L158,106" fill="none" stroke="#7a4a4a" stroke-width="2.5" stroke-linecap="round"/>';
        break;
    }
    s += '</g>';
    return s;
  };

  /* --- 7. 前髪（髪色反映） --- */
  mannequin.bangs = function (bangsId, color) {
    if (!bangsId || bangsId === "bang-none") return "";
    var dark = shade(color, -30);
    var s = '<g>';
    /* 前髪のベース（額を覆う弧） */
    s += '<path d="M117,88 C115,60 130,50 150,50 C170,50 185,60 183,88 ' +
         'C178,74 168,66 150,66 C132,66 122,74 117,88 Z" fill="' + color + '"/>';
    switch (bangsId) {
      case "bang-side":
        /* 流し前髪：右に流す束 */
        s += '<path d="M136,62 C150,66 162,74 170,86 C160,78 148,72 136,72 Z" fill="' + dark + '"/>';
        break;
      case "bang-center":
        /* 真ん前髪：左右対称の分け目 */
        s += '<path d="M150,52 C140,58 134,68 132,80 C138,70 144,64 150,62 Z" fill="' + dark + '"/>';
        s += '<path d="M150,52 C160,58 166,68 168,80 C162,70 156,64 150,62 Z" fill="' + dark + '"/>';
        break;
      case "bang-up":
        /* はね上げ前髪：上向きにめくった束 */
        s += '<path d="M132,78 C136,64 146,56 150,54 C146,62 142,70 140,80 Z" fill="' + dark + '"/>';
        s += '<path d="M168,78 C164,64 154,56 150,54 C154,62 158,70 160,80 Z" fill="' + dark + '"/>';
        break;
      case "bang-m":
        /* M字前髪：中央が尖るM字分け */
        s += '<path d="M132,80 C136,66 142,60 150,72 C158,60 164,66 168,80 ' +
             'C162,70 156,66 150,76 C144,66 138,70 132,80 Z" fill="' + dark + '"/>';
        break;
      case "bang-cover":
        /* 覆い前髪：目を隠すheavy bangs */
        s += '<path d="M120,86 C122,74 132,66 150,66 C168,66 178,74 180,86 ' +
             'C176,80 164,76 150,76 C136,76 124,80 120,86 Z" fill="' + dark + '"/>';
        break;
      case "bang-messy":
        /* くずれ前髪：不規則なとがった束 */
        s += '<path d="M120,70 L128,58 L136,70 L144,56 L152,70 L160,58 L168,70 L176,60 L180,72" fill="' + dark + '" stroke="' + dark + '" stroke-width="2" stroke-linejoin="round"/>';
        break;
      default: /* bang-blunt */
        /* ぱっつら前髪：まっすぐ切り揃えた前髪 */
        s += '<path d="M122,86 C124,74 134,68 150,68 C166,68 176,74 178,86 ' +
             'L176,92 C172,82 162,78 150,78 C138,78 128,82 124,92 Z" fill="' + dark + '"/>';
        break;
    }
    s += '</g>';
    return s;
  };

  /* --- 7b. 横髪（hairSideグループ用・髪色反映） --- */
  mannequin.sideHair = function (sideId, color) {
    if (!sideId || sideId === "side-none") return "";
    var dark = shade(color, -25);
    var s = '<g>';
    switch (sideId) {
      case "side-hime":
        /* 姫切り：切り揃えた前髪房＋耳隠し */
        s += '<path d="M116,80 C112,100 112,124 118,142 C122,150 130,152 134,146 C130,132 128,110 130,92 Z" fill="' + color + '"/>';
        s += '<path d="M184,80 C188,100 188,124 182,142 C178,150 170,152 166,146 C170,132 172,110 170,92 Z" fill="' + color + '"/>';
        s += '<path d="M120,96 C124,110 124,126 120,138" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        s += '<path d="M180,96 C176,110 176,126 180,138" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        break;
      case "side-flip":
        /* ハネ付き：先が外にハネた房 */
        s += '<path d="M116,82 C110,104 110,130 118,150 C124,160 134,162 138,154 C130,148 124,132 124,110 C124,98 126,90 130,84 Z" fill="' + color + '"/>';
        s += '<path d="M184,82 C190,104 190,130 182,150 C176,160 166,162 162,154 C170,148 176,132 176,110 C176,98 174,90 170,84 Z" fill="' + color + '"/>';
        s += '<path d="M126,140 C132,150 140,154 146,150" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        s += '<path d="M174,140 C168,150 160,154 154,150" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        break;
      case "side-tuck":
        /* 耳掛け：耳にかけた房 */
        s += '<path d="M118,84 C114,100 116,118 122,132 C126,140 132,142 136,136 C130,126 128,108 130,92 Z" fill="' + color + '"/>';
        s += '<path d="M182,84 C186,100 184,118 178,132 C174,140 168,142 164,136 C170,126 172,108 170,92 Z" fill="' + color + '"/>';
        s += '<circle cx="126" cy="128" r="5" fill="' + dark + '"/>';
        s += '<circle cx="174" cy="128" r="5" fill="' + dark + '"/>';
        break;
      case "side-momoe":
        /* もみあげ房：頬のそば房 */
        s += '<path d="M120,86 C114,104 116,128 124,146 C128,154 136,154 138,146 C132,132 130,110 132,94 Z" fill="' + color + '"/>';
        s += '<path d="M180,86 C186,104 184,128 176,146 C172,154 164,154 162,146 C168,132 170,110 168,94 Z" fill="' + color + '"/>';
        s += '<path d="M128,138 C132,146 138,148 142,144" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        s += '<path d="M172,138 C168,146 162,148 158,144" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        break;
      default: /* side-straight */
        /* 縦すわり：まっすぐ落ちる房 */
        s += '<path d="M116,82 C112,104 112,132 118,156 C122,164 130,164 134,156 C128,134 128,106 132,86 Z" fill="' + color + '"/>';
        s += '<path d="M184,82 C188,104 188,132 182,156 C178,164 170,164 166,156 C172,134 172,106 168,86 Z" fill="' + color + '"/>';
        break;
    }
    s += '</g>';
    return s;
  };

  /* --- 4. 服装シルエット＆色 --- */
  mannequin.clothes = function (outfitId, color) {
    var dark = shade(color, -35);
    var light = shade(color, 30);
    var s = '<g>';
    switch (outfitId) {
      case "school":
        /* セーラー服：胸当て＋襟＋スカート */
        s += '<path d="M120,152 L150,196 L180,152 L188,160 L182,240 Q150,252 118,240 L112,160 Z" fill="' + color + '"/>';
        s += '<path d="M126,152 L150,190 L174,152 L168,148 L150,176 L132,148 Z" fill="#ffffff"/>';
        s += '<path d="M150,196 L142,214 L150,222 L158,214 Z" fill="' + dark + '"/>';
        s += '<path d="M118,240 Q150,252 182,240 L188,286 Q150,300 112,286 Z" fill="' + dark + '"/>';
        break;
      case "suit":
        /* スーツ：ジャケット＋ラペル＋シャツ */
        s += '<path d="M120,152 L180,152 L188,164 L182,244 Q150,254 118,244 L112,164 Z" fill="' + color + '"/>';
        s += '<path d="M138,152 L150,196 L162,152 L156,148 L150,168 L144,148 Z" fill="#ffffff"/>';
        s += '<path d="M138,152 L150,196 L144,200 L132,160 Z" fill="' + dark + '"/>';
        s += '<path d="M162,152 L150,196 L156,200 L168,160 Z" fill="' + dark + '"/>';
        s += '<path d="M148,168 L152,168 L154,196 L150,204 L146,196 Z" fill="#3a4a6a"/>';
        break;
      case "dress":
        /* ワンピース：上身＋フレアスカート */
        s += '<path d="M122,152 Q150,146 178,152 L182,210 Q150,222 118,210 Z" fill="' + color + '"/>';
        s += '<path d="M118,210 Q150,222 182,210 L196,300 Q150,318 104,300 Z" fill="' + color + '"/>';
        s += '<path d="M118,210 Q150,222 182,210 L184,226 Q150,238 116,226 Z" fill="' + dark + '"/>';
        break;
      case "uniform":
        /* ユニフォーム：ジャケット＋シャツ＋ボタン */
        s += '<path d="M120,152 L180,152 L188,164 L182,244 Q150,254 118,244 L112,164 Z" fill="' + color + '"/>';
        s += '<path d="M140,152 L150,180 L160,152 Z" fill="#ffffff"/>';
        s += '<path d="M150,180 L150,244" stroke="' + dark + '" stroke-width="2"/>';
        s += '<circle cx="158" cy="196" r="3" fill="' + light + '"/>';
        break;
      case "armor":
        /* 鎧：胸当て＋肩当て＋帯 */
        s += '<path d="M120,152 L180,152 L186,166 L180,244 Q150,254 120,244 L114,166 Z" fill="' + color + '"/>';
        s += '<path d="M126,160 L174,160 L170,206 Q150,216 130,206 Z" fill="' + light + '"/>';
        s += '<path d="M108,150 Q120,142 132,150 L130,170 Q118,176 108,168 Z" fill="' + dark + '"/>';
        s += '<path d="M192,150 Q180,142 168,150 L170,170 Q182,176 192,168 Z" fill="' + dark + '"/>';
        s += '<path d="M118,224 L182,224 L180,240 L120,240 Z" fill="' + dark + '"/>';
        break;
      case "gym":
        /* スポーツウェア：タンクトップ＋ショーツ */
        s += '<path d="M126,152 Q150,148 174,152 L178,214 Q150,224 122,214 Z" fill="' + color + '"/>';
        s += '<path d="M126,152 Q150,164 174,152 L172,166 Q150,178 128,166 Z" fill="' + dark + '"/>';
        s += '<path d="M122,214 Q150,224 178,214 L180,250 Q150,260 120,250 Z" fill="' + dark + '"/>';
        break;
      case "winter":
        /* 冬服：コート＋襟＋ボタン */
        s += '<path d="M116,152 L184,152 L192,168 L186,258 Q150,270 114,258 L108,168 Z" fill="' + color + '"/>';
        s += '<path d="M136,152 L150,186 L164,152 L158,146 L150,164 L142,146 Z" fill="' + light + '"/>';
        s += '<path d="M150,186 L150,258" stroke="' + dark + '" stroke-width="2"/>';
        s += '<circle cx="144" cy="204" r="3" fill="' + dark + '"/>';
        s += '<circle cx="144" cy="226" r="3" fill="' + dark + '"/>';
        break;
      case "kimono":
        /* 着物：重ね衿＋帯＋広袖 */
        s += '<path d="M118,152 L182,152 L190,168 L186,252 Q150,262 114,252 L110,168 Z" fill="' + color + '"/>';
        s += '<path d="M110,168 L84,198 L96,234 L118,222 Z" fill="' + color + '"/>';
        s += '<path d="M190,168 L216,198 L204,234 L182,222 Z" fill="' + color + '"/>';
        s += '<path d="M134,152 L150,192 L166,152 L160,148 L150,170 L140,148 Z" fill="#ffffff"/>';
        s += '<path d="M116,222 L184,222 L182,248 L118,248 Z" fill="' + dark + '"/>';
        break;
      case "maid":
        /* メイド服：ドレス＋エプロン＋襟 */
        s += '<path d="M122,152 Q150,146 178,152 L182,210 Q150,222 118,210 Z" fill="' + color + '"/>';
        s += '<path d="M118,210 Q150,222 182,210 L194,296 Q150,312 106,296 Z" fill="' + color + '"/>';
        s += '<path d="M132,196 L168,196 L176,290 Q150,300 124,290 Z" fill="#ffffff"/>';
        s += '<path d="M138,152 L150,170 L162,152 Z" fill="#ffffff"/>';
        break;
      case "parka":
        /* パーカー：フード＋ポケット＋紐 */
        s += '<path d="M118,152 L182,152 L190,166 L184,250 Q150,260 116,250 L110,166 Z" fill="' + color + '"/>';
        s += '<path d="M132,152 Q150,140 168,152 Q176,158 178,168 Q150,182 122,168 Q124,158 132,152 Z" fill="' + dark + '"/>';
        s += '<path d="M130,214 L170,214 L166,244 L134,244 Z" fill="' + dark + '"/>';
        s += '<path d="M144,170 L142,192" stroke="' + light + '" stroke-width="2"/>';
        s += '<path d="M156,170 L158,192" stroke="' + light + '" stroke-width="2"/>';
        break;
      case "gown":
        /* ドレス：上身＋ロングフレアスカート */
        s += '<path d="M124,152 Q150,146 176,152 L180,206 Q150,218 120,206 Z" fill="' + color + '"/>';
        s += '<path d="M120,206 Q150,218 180,206 L200,306 Q150,326 100,306 Z" fill="' + color + '"/>';
        s += '<path d="M120,206 Q150,218 180,206 L184,224 Q150,236 116,224 Z" fill="' + dark + '"/>';
        s += '<path d="M140,152 L150,168 L160,152 Z" fill="' + light + '"/>';
        break;
      case "labcoat":
        /* 白衣：オープンコート＋シャツ＋ポケット */
        s += '<path d="M122,152 Q150,146 178,152 L184,166 L178,250 Q150,258 122,250 L116,166 Z" fill="' + color + '"/>';
        s += '<path d="M140,152 L150,182 L160,152 Z" fill="' + light + '"/>';
        s += '<path d="M138,152 L150,190 L144,196 L132,160 Z" fill="' + dark + '"/>';
        s += '<path d="M162,152 L150,190 L156,196 L168,160 Z" fill="' + dark + '"/>';
        s += '<path d="M130,216 L146,216 L146,232 L130,232 Z" fill="none" stroke="' + dark + '" stroke-width="2"/>';
        break;
      case "techwear":
        /* テックウェア：ハイカラー＋ストラップ＋バックル */
        s += '<path d="M120,152 L180,152 L188,164 L182,246 Q150,256 118,246 L112,164 Z" fill="' + color + '"/>';
        s += '<path d="M136,140 L164,140 L168,156 L132,156 Z" fill="' + dark + '"/>';
        s += '<path d="M118,186 L182,186" stroke="' + dark + '" stroke-width="5"/>';
        s += '<path d="M118,214 L182,214" stroke="' + dark + '" stroke-width="5"/>';
        s += '<rect x="144" y="180" width="12" height="12" rx="2" fill="' + light + '"/>';
        s += '<rect x="144" y="208" width="12" height="12" rx="2" fill="' + light + '"/>';
        break;
      case "swim":
        /* 水着：ワンピース水着 */
        s += '<path d="M128,152 Q150,148 172,152 L176,200 Q150,212 124,200 Z" fill="' + color + '"/>';
        s += '<path d="M124,200 Q150,212 176,200 L172,244 Q150,254 128,244 Z" fill="' + color + '"/>';
        s += '<path d="M136,152 Q150,166 164,152" fill="none" stroke="' + dark + '" stroke-width="2.5"/>';
        break;
      case "gothic":
        /* ゴシックロリータ：ドレス＋レース裾＋リボン */
        s += '<path d="M122,152 Q150,146 178,152 L182,208 Q150,220 118,208 Z" fill="' + color + '"/>';
        s += '<path d="M118,208 Q150,220 182,208 L196,296 Q150,314 104,296 Z" fill="' + color + '"/>';
        s += '<path d="M104,296 Q150,314 196,296 L192,282 Q150,298 108,282 Z" fill="' + light + '"/>';
        s += '<path d="M138,158 L150,168 L162,158 L158,150 L150,158 L142,150 Z" fill="' + light + '"/>';
        break;
      default: /* casual Tシャツ */
        s += '<path d="M122,152 Q150,146 178,152 L184,166 L178,238 Q150,248 122,238 L116,166 Z" fill="' + color + '"/>';
        s += '<path d="M138,152 Q150,162 162,152 L158,146 Q150,152 142,146 Z" fill="' + dark + '"/>';
        break;
    }
    s += '</g>';
    return s;
  };

  /* --- 2. 後ろ髪（髪色反映） --- */
  mannequin.backHair = function (backHairId, color) {
    if (!backHairId || backHairId === "back-bald") return "";
    var dark = shade(color, -25);
    var s = '<g>';
    switch (backHairId) {
      case "back-long":
        s += '<path d="M114,80 C110,140 116,200 128,240 C138,250 162,250 172,240 C184,200 190,140 186,80 C182,58 166,46 150,46 C134,46 118,58 114,80 Z" fill="' + color + '"/>';
        s += '<path d="M128,240 C138,250 162,250 172,240 L170,252 C160,260 140,260 130,252 Z" fill="' + dark + '"/>';
        break;
      case "back-medium":
        s += '<path d="M114,82 C110,130 116,176 128,206 C138,216 162,216 172,206 C184,176 190,130 186,82 C182,60 166,48 150,48 C134,48 118,60 114,82 Z" fill="' + color + '"/>';
        s += '<path d="M128,206 C138,216 162,216 172,206 L170,216 C160,224 140,224 130,216 Z" fill="' + dark + '"/>';
        break;
      case "back-ponytail":
        s += '<path d="M116,82 C114,60 130,48 150,48 C170,48 186,60 184,82 C180,66 166,58 150,58 C134,58 120,66 116,82 Z" fill="' + color + '"/>';
        s += '<path d="M176,70 C196,78 204,110 196,150 C192,172 180,186 172,180 C166,174 172,160 176,140 C182,112 180,88 170,76 Z" fill="' + color + '"/>';
        s += '<circle cx="178" cy="74" r="7" fill="' + dark + '"/>';
        break;
      case "back-twin":
        s += '<path d="M116,82 C114,60 130,48 150,48 C170,48 186,60 184,82 C180,66 166,58 150,58 C134,58 120,66 116,82 Z" fill="' + color + '"/>';
        s += '<path d="M118,74 C100,84 94,120 102,156 C106,174 116,182 122,176 C126,170 120,156 118,136 C114,110 116,90 124,80 Z" fill="' + color + '"/>';
        s += '<path d="M182,74 C200,84 206,120 198,156 C194,174 184,182 178,176 C174,170 180,156 182,136 C186,110 184,90 176,80 Z" fill="' + color + '"/>';
        s += '<circle cx="120" cy="78" r="6" fill="' + dark + '"/>';
        s += '<circle cx="180" cy="78" r="6" fill="' + dark + '"/>';
        break;
      case "back-bun":
        s += '<path d="M116,84 C112,60 130,48 150,48 C170,48 188,60 184,84 C180,68 166,60 150,60 C134,60 120,68 116,84 Z" fill="' + color + '"/>';
        s += '<circle cx="150" cy="42" r="15" fill="' + color + '"/>';
        s += '<circle cx="150" cy="42" r="7" fill="' + dark + '"/>';
        break;
      case "back-braid":
        s += '<path d="M116,84 C112,60 130,48 150,48 C170,48 188,60 184,84 C180,68 166,60 150,60 C134,60 120,68 116,84 Z" fill="' + color + '"/>';
        s += '<path d="M170,80 C184,96 188,124 182,152 C178,172 168,184 160,178 C154,172 160,158 164,138 C170,112 170,92 162,82 Z" fill="' + color + '"/>';
        s += '<circle cx="176" cy="100" r="6" fill="' + dark + '"/>';
        s += '<circle cx="178" cy="124" r="6" fill="' + dark + '"/>';
        s += '<circle cx="176" cy="148" r="6" fill="' + dark + '"/>';
        s += '<path d="M160,178 L166,192 L156,190 Z" fill="' + dark + '"/>';
        break;
      case "back-bob":
        s += '<path d="M112,84 C110,58 128,46 150,46 C172,46 190,58 188,84 C188,104 182,116 174,120 C180,100 178,78 168,68 C158,60 142,60 132,68 C122,78 120,100 126,120 C118,116 112,104 112,84 Z" fill="' + color + '"/>';
        break;
      default: /* back-short */
        s += '<path d="M116,84 C112,60 130,48 150,48 C170,48 188,60 184,84 C180,68 166,60 150,60 C134,60 120,68 116,84 Z" fill="' + color + '"/>';
        break;
    }
    s += '</g>';
    return s;
  };

  /* --- 8. アクセサリ（複数ON対応） --- */
  mannequin.accessories = function (featIds) {
    var s = '<g>';
    for (var i = 0; i < featIds.length; i++) {
      switch (featIds[i]) {
        case "feat-glasses":
          s += '<g stroke="#2a2f3a" stroke-width="2.5" fill="none">' +
               '<circle cx="138" cy="88" r="11"/>' +
               '<circle cx="162" cy="88" r="11"/>' +
               '<path d="M149,88 L151,88"/>' +
               '<path d="M127,86 L120,82"/>' +
               '<path d="M173,86 L180,82"/></g>';
          break;
        case "feat-hat":
          s += '<g><path d="M112,64 C112,44 128,34 150,34 C172,34 188,44 188,64 Z" fill="#3a4a6a"/>' +
               '<path d="M104,64 L196,64 L196,72 L104,72 Z" fill="#2a3a5a"/>' +
               '<path d="M150,34 L150,64" stroke="#2a3a5a" stroke-width="2"/></g>';
          break;
        case "feat-mask":
          s += '<g><path d="M120,96 C120,90 132,86 150,86 C168,86 180,90 180,96 L180,108 C180,120 168,126 150,126 C132,126 120,120 120,108 Z" fill="#eef2f7"/>' +
               '<path d="M120,98 L108,102" stroke="#cdd5e0" stroke-width="2"/>' +
               '<path d="M180,98 L192,102" stroke="#cdd5e0" stroke-width="2"/>' +
               '<path d="M124,104 L176,104" stroke="#cdd5e0" stroke-width="1.5"/>' +
               '<path d="M124,112 L176,112" stroke="#cdd5e0" stroke-width="1.5"/></g>';
          break;
        case "feat-earring":
          s += '<g><circle cx="118" cy="100" r="3" fill="#e8b84a"/><path d="M118,103 L118,110" stroke="#e8b84a" stroke-width="2"/><circle cx="118" cy="114" r="4" fill="#e8b84a"/>' +
               '<circle cx="182" cy="100" r="3" fill="#e8b84a"/><path d="M182,103 L182,110" stroke="#e8b84a" stroke-width="2"/><circle cx="182" cy="114" r="4" fill="#e8b84a"/></g>';
          break;
        case "feat-hairpin":
          s += '<g><rect x="160" y="60" width="16" height="5" rx="2.5" fill="#e86a8a" transform="rotate(-20 168 62)"/>' +
               '<circle cx="176" cy="56" r="4" fill="#f0a0b8"/></g>';
          break;
        case "feat-freckles":
          s += '<g fill="#b07a4a">' +
               '<circle cx="130" cy="100" r="1.6"/><circle cx="136" cy="104" r="1.6"/><circle cx="128" cy="106" r="1.6"/>' +
               '<circle cx="170" cy="100" r="1.6"/><circle cx="164" cy="104" r="1.6"/><circle cx="172" cy="106" r="1.6"/></g>';
          break;
        case "feat-mole":
          s += '<circle cx="160" cy="102" r="2.2" fill="#4a3a2a"/>';
          break;
        case "feat-scar":
          s += '<g stroke="#b06a5a" stroke-width="2" stroke-linecap="round">' +
               '<path d="M150,110 L158,122" fill="none"/>' +
               '<path d="M148,114 L156,114" fill="none"/>' +
               '<path d="M150,118 L158,118" fill="none"/></g>';
          break;
      }
    }
    s += '</g>';
    return s;
  };

  /* --- 9. 構図オーバーレイ（点線カメラフレーム＋アングル矢印） --- */
  var COMP_FRAME = {
    "comp-fullbody":  { x: 20,  y: 12,  w: 260, h: 376, arrow: null },
    "comp-knees":     { x: 40,  y: 40,  w: 220, h: 340, arrow: null },
    "comp-bust":      { x: 60,  y: 30,  w: 180, h: 250, arrow: null },
    "comp-face":      { x: 80,  y: 30,  w: 140, h: 150, arrow: null },
    "comp-highangle": { x: 40,  y: 20,  w: 220, h: 360, arrow: "down" },
    "comp-lowangle":  { x: 40,  y: 20,  w: 220, h: 360, arrow: "up" },
    "comp-profile":   { x: 50,  y: 30,  w: 200, h: 340, arrow: "left" },
    "comp-back":      { x: 40,  y: 20,  w: 220, h: 360, arrow: "back" }
  };

  function arrowPath(kind) {
    /* 点線矢印を返す（アングル方角の示唆） */
    if (kind === "down")  return '<path d="M150,4 L150,26 M142,18 L150,26 L158,18" stroke="#3a4664" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kind === "up")    return '<path d="M150,26 L150,4 M142,12 L150,4 L158,12" stroke="#3a4664" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kind === "left")  return '<path d="M20,200 L44,200 M36,192 L44,200 L36,208" stroke="#3a4664" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kind === "back")  return '<circle cx="150" cy="16" r="9" fill="none" stroke="#3a4664" stroke-width="3"/><path d="M144,16 L156,16 M150,10 L150,22" stroke="#3a4664" stroke-width="2"/>';
    return "";
  }

  function composition(compId) {
    var f = COMP_FRAME[compId];
    if (!f) return "";
    var s = '<g>';
    /* 点線カメラフレーム */
    s += '<rect x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" ' +
         'rx="10" fill="none" stroke="#3a4664" stroke-width="2.5" stroke-dasharray="8 6" opacity="0.85"/>';
    /* 隅のカメラマーク */
    s += '<g stroke="#3a4664" stroke-width="2" fill="none" opacity="0.85">' +
         '<rect x="' + (f.x + 6) + '" y="' + (f.y + 6) + '" width="16" height="12" rx="2"/>' +
         '<circle cx="' + (f.x + 14) + '" cy="' + (f.y + 12) + '" r="3"/></g>';
    /* アングル矢印 */
    if (f.arrow) s += arrowPath(f.arrow);
    s += '</g>';
    return s;
  }
  mannequin.composition = composition;

  /* --- 3. 体・ポーズ（マネキン型：胴体・腕・脚） --- */
  var TORSO = "M150,138 C138,138 126,144 120,150 C115,154 115,161 121,165 " +
              "L129,171 C127,196 127,216 131,236 C133,246 141,252 150,252 " +
              "C159,252 167,246 169,236 C173,216 173,196 171,171 L179,165 " +
              "C185,161 185,154 180,150 C174,144 162,138 150,138 Z";

  var POSES = {
    stand: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C184,164 188,176 188,190 L190,236",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    wave: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C188,150 198,136 202,120 L206,104",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    peace: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C186,152 194,142 198,130 L202,116",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    cross: {
      la: "M124,158 C118,168 122,182 136,192 L162,204",
      ra: "M176,158 C182,168 178,182 164,192 L138,204",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    hip: {
      la: "M124,158 C116,166 114,180 120,194 L134,214",
      ra: "M176,158 C186,168 190,184 184,200 L170,222",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    sit: {
      la: "M124,158 C116,166 114,180 120,194 L136,210",
      ra: "M176,158 C184,166 186,180 180,194 L164,210",
      ll: "M138,250 C130,262 118,272 108,280 L104,330",
      lr: "M162,250 C154,262 142,272 132,280 L128,330"
    },
    turn: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C184,164 188,176 188,190 L190,236",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C166,284 172,318 176,352"
    },
    walk: {
      la: "M124,158 C116,164 112,176 112,190 L108,234",
      ra: "M176,158 C184,164 188,176 188,190 L192,234",
      ll: "M138,250 C128,284 120,320 116,360",
      lr: "M162,250 C170,282 176,318 180,356"
    },
    run: {
      la: "M124,158 C112,166 108,180 118,192 L134,202",
      ra: "M176,158 C188,164 196,176 194,190 L186,206",
      ll: "M138,250 C126,276 118,304 124,332 L132,358",
      lr: "M162,250 C172,274 180,300 172,328 L162,352"
    },
    jump: {
      la: "M124,158 C112,150 104,136 102,120 L104,102",
      ra: "M176,158 C188,150 196,136 198,120 L196,102",
      ll: "M138,250 C130,272 122,292 126,312 L134,330",
      lr: "M162,250 C170,272 178,292 174,312 L166,330"
    },
    chin: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C186,150 190,138 184,126 L170,112",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    pray: {
      la: "M124,158 C120,172 126,186 138,196 L148,204",
      ra: "M176,158 C180,172 174,186 162,196 L152,204",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    point: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C188,158 200,164 210,172 L226,182",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    guts: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C186,150 192,138 190,124 L186,108",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    crouch: {
      la: "M124,158 C116,166 112,178 116,192 L128,206",
      ra: "M176,158 C184,166 188,178 184,192 L172,206",
      ll: "M138,250 C124,266 116,284 128,300 L140,318",
      lr: "M162,250 C176,266 184,284 172,300 L160,318"
    },
    spread: {
      la: "M124,158 C110,158 96,162 84,170 L66,182",
      ra: "M176,158 C190,158 204,162 216,170 L234,182",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    salute: {
      la: "M124,158 C116,164 112,176 112,190 L110,236",
      ra: "M176,158 C186,148 190,134 184,120 L172,106",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    },
    behind: {
      la: "M124,158 C116,168 116,184 124,198 L138,212",
      ra: "M176,158 C184,168 184,184 176,198 L162,212",
      ll: "M138,250 C136,286 134,326 133,368",
      lr: "M162,250 C164,286 166,326 167,368"
    }
  };

  function limb(d, color, width) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' +
      width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ポーズIDの正規化：data.js は "pose-xxx" 形式、POSES は "xxx" 形式。
     接頭辞を剥がして POSES キーに一致させる（未指定は stand）。 */
  function normalizePose(poseId) {
    if (!poseId) return "stand";
    return String(poseId).replace(/^pose-/, "");
  }

  /* 四肢パスの終点（L x,y）を取り出す … 手の描画位置に使う */
  function endPoint(d) {
    var m = d.match(/L\s*([\d.]+)[,\s]+([\d.]+)\s*$/);
    if (m) return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
    return null;
  }

  /* --- 3a. 胴体＋脚（服装レイヤー「下」に描画） --- */
  mannequin.body = function (poseId, skin) {
    var p = POSES[normalizePose(poseId)] || POSES.stand;
    var s = '<g>';
    /* 脚（胴体の後ろ） */
    s += limb(p.ll, skin, 16);
    s += limb(p.lr, skin, 16);
    /* 胴体 */
    s += '<path d="' + TORSO + '" fill="' + skin + '"/>';
    s += '</g>';
    return s;
  };

  /* --- 3b. 腕（服装レイヤー「上」layer-arms に描画） ---
     服装のシルエットの上からでもポーズ変化が分かるよう、
     腕は輪郭線＋塗り＋手を描画する。
     長袖衣装（winter/suit/uniform/school）は袖を服色で、
     半袖・無袖は素腕を肌色で描く。手は常に肌色の丸。 */
  var LONG_SLEEVE_OUTFITS = { winter: true, suit: true, uniform: true, school: true, kimono: true, maid: true, parka: true, gown: true, labcoat: true, techwear: true, gothic: true };

  mannequin.arms = function (poseId, skin, outfitId, clothesColor) {
    var p = POSES[normalizePose(poseId)] || POSES.stand;
    var longSleeve = LONG_SLEEVE_OUTFITS[outfitId] === true;
    var armColor = longSleeve ? clothesColor : skin;
    var armOutline = longSleeve ? shade(clothesColor, -50) : shade(skin, -45);
    var s = '<g>';
    /* 左腕（輪郭＋塗り） */
    s += limb(p.la, armOutline, 15);
    s += limb(p.la, armColor, 11);
    /* 右腕（輪郭＋塗り） */
    s += limb(p.ra, armOutline, 15);
    s += limb(p.ra, armColor, 11);
    /* 手（肌色の丸。袖の上にも描かれて手が見える） */
    var handOutline = shade(skin, -45);
    var le = endPoint(p.la);
    var re = endPoint(p.ra);
    if (le) s += '<circle cx="' + le.x + '" cy="' + le.y + '" r="7" fill="' + skin + '" stroke="' + handOutline + '" stroke-width="2"/>';
    if (re) s += '<circle cx="' + re.x + '" cy="' + re.y + '" r="7" fill="' + skin + '" stroke="' + handOutline + '" stroke-width="2"/>';
    s += '</g>';
    return s;
  };

  /* ------------------------------------------------------------------
   * UIアイコン（86件）— 24x24 線画・currentColor 継承
   * ------------------------------------------------------------------ */
  var icons = {
    /* --- カテゴリ --- */
    "cat-style": svgIcon('<path d="M12,3 C7,3 3,7 3,12 C3,17 7,21 12,21 C13.2,21 14,20.2 14,19 C14,17.8 13.2,17 13,16 C12.8,15 13.6,14 14.6,14 L17,14 C19.2,14 21,12.2 21,10 C21,6.2 17,3 12,3 Z"/><circle cx="8" cy="9" r="1.2"/><circle cx="12" cy="7" r="1.2"/><circle cx="16" cy="9" r="1.2"/>'),
    "cat-basic": svgIcon('<circle cx="12" cy="8" r="4"/><path d="M4,21 C4,15 8,13 12,13 C16,13 20,15 20,21"/>'),
    "cat-face": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M8,15 Q12,18 16,15"/>'),
    "cat-clothes": svgIcon('<path d="M8,4 L4,8 L7,11 L8,10 L8,20 L16,20 L16,10 L17,11 L20,8 L16,4 C15,6 13.5,7 12,7 C10.5,7 9,6 8,4 Z"/>'),
    "cat-pose": svgIcon('<circle cx="12" cy="6" r="3"/><path d="M12,9 L12,15"/><path d="M6,12 L18,12"/><path d="M12,15 L8,21"/><path d="M12,15 L16,21"/>'),
    "cat-composition": svgIcon('<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8,6 L9.5,3.5 L14.5,3.5 L16,6"/>'),
    "cat-background": svgIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M3,17 L9,12 L13,16 L16,13 L21,18"/>'),

    /* --- スタイルモード --- */
    "style-photo": svgIcon('<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8,7 L9.5,4.5 L14.5,4.5 L16,7"/><circle cx="12" cy="13" r="1.5"/>'),
    "style-illustration": svgIcon('<path d="M4,20 L6,14 L16,4 C17,3 19,3 20,4 C21,5 21,7 20,8 L10,18 Z"/><path d="M6,14 L10,18"/><path d="M14,6 L18,10"/>'),

    /* --- 画風 --- */
    "art-cinematic": svgIcon('<rect x="3" y="9" width="18" height="11" rx="1"/><path d="M3,9 L5,4 L21,6 L19,11"/><path d="M7.5,4.8 L6.5,8.8"/><path d="M12,5.6 L11,9.6"/><path d="M16.5,6.4 L15.5,10.4"/>'),
    "art-watercolor": svgIcon('<path d="M12,3 C8,9 6,12 6,15 A6,6 0 0 0 18,15 C18,12 16,9 12,3 Z"/><path d="M9,15 A3,3 0 0 0 12,18"/>'),
    "art-oil": svgIcon('<path d="M18,3 L21,6 L12,15"/><path d="M12,15 C10,13 7,14 6,16 C5,18 7,20 9,19 C11,18 12,16 12,15 Z"/>'),
    "art-anime": svgIcon('<path d="M3,12 C6,7 18,7 21,12 C18,17 6,17 3,12 Z"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.5"/><path d="M14,9 L15,7"/>'),
    "art-flat": svgIcon('<rect x="3" y="7" width="12" height="12" rx="2"/><rect x="9" y="3" width="12" height="12" rx="2"/>'),
    "art-sketch": svgIcon('<path d="M4,20 L6,14 L16,4 C17,3 19,3 20,4 C21,5 21,7 20,8 L10,18 Z"/><path d="M6,14 L10,18"/><path d="M13,7 L17,11"/><path d="M3,21 L6,20"/>'),
    "art-pixel": svgIcon('<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>'),
    "art-3d": svgIcon('<path d="M12,3 L21,8 L21,16 L12,21 L3,16 L3,8 Z"/><path d="M3,8 L12,13 L21,8"/><path d="M12,13 L12,21"/>'),

    /* --- 性別 --- */
    "gender-male": svgIcon('<circle cx="10" cy="14" r="6"/><path d="M14,10 L20,4"/><path d="M15,4 L20,4 L20,9"/>'),
    "gender-female": svgIcon('<circle cx="12" cy="9" r="6"/><path d="M12,15 L12,21"/><path d="M9,18 L15,18"/>'),
    "gender-other": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M12,6 L12,18"/><path d="M6,12 L18,12"/>'),

    /* --- 年齢感 --- */
    "age-child": svgIcon('<circle cx="12" cy="9" r="5"/><path d="M8,21 C8,16 10,14 12,14 C14,14 16,16 16,21"/>'),
    "age-teen": svgIcon('<circle cx="12" cy="7" r="4"/><path d="M5,21 C5,14 8,12 12,12 C16,12 19,14 19,21"/>'),
    "age-adult": svgIcon('<circle cx="10" cy="6" r="3.5"/><path d="M5,21 C5,13 7,11 10,11 C13,11 15,13 15,21"/><rect x="15" y="13" width="6" height="6" rx="1"/><path d="M17,13 L17,11 L20,11 L20,13"/>'),
    "age-senior": svgIcon('<circle cx="10" cy="6" r="3.5"/><path d="M5,21 C5,13 7,11 10,11 C13,11 14,13 14,18"/><path d="M17,12 L17,21"/><path d="M17,12 C17,10 19,10 19,12"/>'),

    /* --- 髪型 --- */
    "hair-short": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,12 C5,7 8,4 12,4 C16,4 19,7 19,12 C19,9.5 16,7.5 12,7.5 C8,7.5 5,9.5 5,12 Z"/>'),
    "hair-long": svgIcon('<circle cx="12" cy="11" r="6"/><path d="M6,10 C6,5 9,3 12,3 C15,3 18,5 18,10 L18,20 C16,18 15,15 15,12 C13,14.5 11,14.5 9,12 C9,15 8,18 6,20 Z"/>'),
    "hair-ponytail": svgIcon('<circle cx="11" cy="12" r="6"/><path d="M5,11 C5,6 8,4 11,4 C14,4 17,6 17,11"/><path d="M17,8 C20,9 21,13 19,17 C18,19 16,20 15,18 C14.5,16 16,14 17,12"/>'),
    "hair-twin": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,11 C6,6 9,4 12,4 C15,4 18,6 18,11"/><path d="M6,10 C3,11 3,16 5,18"/><path d="M18,10 C21,11 21,16 19,18"/>'),
    "hair-bob": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M5,13 C5,6 8,4 12,4 C16,4 19,6 19,13 C19,15 17,16 16,14 C16,10 14,8 12,8 C10,8 8,10 8,14 C7,16 5,15 5,13 Z"/>'),
    "hair-messy": svgIcon('<circle cx="12" cy="13" r="6"/><path d="M6,11 L7,6 L9,9 L11,5 L13,9 L15,6 L16,9 L18,7 L18,12"/>'),
    "hair-curly": svgIcon('<circle cx="12" cy="13" r="6"/><path d="M6,12 C4,10 5,7 7,7 C6,5 8,3 10,4 C11,2 14,2 15,4 C17,3 19,5 18,7 C20,8 20,11 18,12"/>'),
    "hair-bald": svgIcon('<circle cx="12" cy="13" r="8"/><path d="M9,7 C10,5 12,4 14,5"/>'),
    "hair-medium": svgIcon('<circle cx="12" cy="11" r="6"/><path d="M6,10 C6,5 9,3 12,3 C15,3 18,5 18,10 L18,16 C16,14 15,13 15,11 C13,13 11,13 9,11 C9,13 8,14 6,16 Z"/>'),
    "hair-bun": svgIcon('<circle cx="12" cy="13" r="6"/><circle cx="12" cy="5" r="3"/><path d="M6,11 C6,7 9,5 12,5 C15,5 18,7 18,11"/>'),
    "hair-braid": svgIcon('<circle cx="12" cy="11" r="6"/><path d="M6,10 C6,5 9,3 12,3 C15,3 18,5 18,10"/><path d="M15,12 C17,14 17,17 15,19 C16,17 16,15 15,14 Z"/><circle cx="15.5" cy="13" r="1"/><circle cx="15.5" cy="16" r="1"/><circle cx="15.5" cy="19" r="1"/>'),

    /* --- 前髪（bangs） --- */
    "bang-blunt": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,10 C5,6 8,4 12,4 C16,4 19,6 19,10 Z"/>'),
    "bang-side": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,10 C5,6 8,4 12,4 C16,4 19,6 19,10 L18,12 C14,9 9,10 5,12 Z"/>'),
    "bang-center": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,10 C5,6 8,4 12,4 C16,4 19,6 19,10 L18,11 C16,8 13,8 12,10 C11,8 8,8 6,11 Z"/>'),
    "bang-up": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M7,8 C8,5 10,4 12,4 C14,4 16,5 17,8 C15,6 13,6 12,6 C11,6 9,6 7,8 Z"/>'),
    "bang-m": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,10 C5,6 8,4 12,4 C16,4 19,6 19,10 L18,11 C16,9 14,9 13,11 C12.5,9.5 11.5,9.5 11,11 C10,9 8,9 6,11 Z"/>'),
    "bang-cover": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,10 C5,6 8,4 12,4 C16,4 19,6 19,10 L19,14 C17,12 14.5,11 12,11 C9.5,11 7,12 5,14 Z"/>'),
    "bang-messy": svgIcon('<circle cx="12" cy="13" r="7"/><path d="M5,11 L7,7 L9,10 L11,6 L13,10 L15,7 L17,10 L19,8 L19,11 C17,9 14,9 12,9 C10,9 7,9 5,11 Z"/>'),

    /* --- サイド中央（hairSide） --- */
    "side-straight": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,10 C5,13 5,17 7,20"/><path d="M18,10 C19,13 19,17 17,20"/>'),
    "side-hime": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,9 L6,17 L8,17 L8,10 Z"/><path d="M18,9 L18,17 L16,17 L16,10 Z"/>'),
    "side-flip": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,10 C5,14 6,17 8,18 C7,16 7,13 8,11 Z"/><path d="M18,10 C19,14 18,17 16,18 C17,16 17,13 16,11 Z"/>'),
    "side-tuck": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,10 C6,13 7,15 9,16"/><path d="M18,10 C18,13 17,15 15,16"/>'),
    "side-momoe": svgIcon('<circle cx="12" cy="12" r="6"/><path d="M6,10 C5,14 6,18 8,21 C7,17 7,13 8,10 Z"/><path d="M18,10 C19,14 18,18 16,21 C17,17 17,13 16,10 Z"/>'),
    "side-none": svgIcon('<circle cx="12" cy="12" r="7"/>'),

    /* --- 表情 --- */
    "expr-neutral": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M9,15 L15,15"/>'),
    "expr-smile": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M8,14 Q12,18 16,14"/>'),
    "expr-laugh": svgIcon('<circle cx="12" cy="12" r="9"/><path d="M7,10 Q9,8 11,10"/><path d="M13,10 Q15,8 17,10"/><path d="M8,14 Q12,19 16,14 Z"/>'),
    "expr-angry": svgIcon('<circle cx="12" cy="12" r="9"/><path d="M7,8 L11,10"/><path d="M17,8 L13,10"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M9,16 Q12,14 15,16"/>'),
    "expr-sad": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/><path d="M7,9 Q9,8 11,9"/><path d="M13,9 Q15,8 17,9"/><path d="M9,16 Q12,13 15,16"/>'),
    "expr-surprised": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.5"/><circle cx="15" cy="10" r="1.5"/><circle cx="12" cy="15" r="2.5"/>'),

    /* --- 特徴・アクセサリ --- */
    "feat-glasses": svgIcon('<circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="4"/><path d="M11,12 L13,12"/><path d="M3,12 L4,10"/><path d="M21,12 L20,10"/>'),
    "feat-hairpin": svgIcon('<path d="M8,3 L8,21"/><path d="M8,3 C13,3 16,6 16,10"/><circle cx="16" cy="5" r="2.5"/>'),
    "feat-earring": svgIcon('<circle cx="12" cy="6" r="2"/><path d="M12,8 L12,12"/><circle cx="12" cy="15" r="3"/>'),
    "feat-freckles": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="13" r="0.8"/><circle cx="10" cy="15" r="0.8"/><circle cx="14" cy="15" r="0.8"/><circle cx="16" cy="13" r="0.8"/><circle cx="9" cy="11" r="0.8"/><circle cx="15" cy="11" r="0.8"/>'),
    "feat-scar": svgIcon('<path d="M5,19 L19,5"/><path d="M8,13 L12,17"/><path d="M11,10 L15,14"/><path d="M14,7 L18,11"/>'),
    "feat-mole": svgIcon('<circle cx="12" cy="12" r="9"/><circle cx="15" cy="15" r="1.5"/>'),
    "feat-hat": svgIcon('<path d="M5,14 C5,8 8,5 12,5 C16,5 19,8 19,14 Z"/><path d="M19,14 L22,14"/><path d="M4,14 L20,14"/>'),
    "feat-mask": svgIcon('<path d="M5,8 C5,7 7,6 12,6 C17,6 19,7 19,8 L19,13 C19,17 16,19 12,19 C8,19 5,17 5,13 Z"/><path d="M5,10 L2,11"/><path d="M19,10 L22,11"/>'),

    /* --- 衣装 --- */
    "outfit-casual": svgIcon('<path d="M8,4 L4,8 L7,11 L8,10 L8,20 L16,20 L16,10 L17,11 L20,8 L16,4 C15,6 13.5,7 12,7 C10.5,7 9,6 8,4 Z"/>'),
    "outfit-school": svgIcon('<path d="M8,4 L4,8 L7,11 L8,10 L8,20 L16,20 L16,10 L17,11 L20,8 L16,4 L12,9 Z"/><path d="M9,12 L15,12"/><path d="M9,15 L15,15"/>'),
    "outfit-suit": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,7 Z"/><path d="M12,7 L9,13 L12,11 L15,13 Z"/>'),
    "outfit-dress": svgIcon('<path d="M9,4 L7,8 L9,10 L8,14 L6,20 L18,20 L16,14 L15,10 L17,8 L15,4 C14,6 10,6 9,4 Z"/>'),
    "outfit-uniform": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,6 L8,4 Z"/><path d="M12,6 L12,20"/><circle cx="14" cy="12" r="1"/>'),
    "outfit-armor": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,6 L8,4 Z"/><path d="M9,11 L15,11 L14,17 L10,17 Z"/><path d="M5,8 L3,10 L5,12"/><path d="M19,8 L21,10 L19,12"/>'),
    "outfit-gym": svgIcon('<path d="M8,4 L6,7 L7,10 L7,20 L17,20 L17,10 L18,7 L16,4 C15,7 13,8 12,8 C11,8 9,7 8,4 Z"/><path d="M7,14 L17,14"/>'),
    "outfit-winter": svgIcon('<path d="M8,4 L4,8 L6,12 L7,11 L7,20 L17,20 L17,11 L18,12 L20,8 L16,4 L12,6 L8,4 Z"/><path d="M12,6 L12,20"/><path d="M9,9 L12,12 L15,9"/>'),
    "outfit-kimono": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,7 L8,4 Z"/><path d="M12,7 L9,12 L12,11 L15,12 Z"/><path d="M7,14 L17,14 L17,17 L7,17 Z"/>'),
    "outfit-maid": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,6 L8,4 Z"/><path d="M9,12 L15,12 L16,20 L8,20 Z"/><path d="M10,4 L12,7 L14,4"/>'),
    "outfit-parka": svgIcon('<path d="M8,4 L4,8 L6,12 L7,11 L7,20 L17,20 L17,11 L18,12 L20,8 L16,4 L12,6 L8,4 Z"/><path d="M9,5 C10,7 14,7 15,5"/><path d="M9,14 L15,14 L14,18 L10,18 Z"/>'),
    "outfit-gown": svgIcon('<path d="M9,4 L7,8 L9,10 L8,14 L5,20 L19,20 L16,14 L15,10 L17,8 L15,4 C14,6 10,6 9,4 Z"/><path d="M8,14 L16,14"/>'),
    "outfit-labcoat": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,6 L8,4 Z"/><path d="M12,6 L12,20"/><path d="M9,13 L11,13 L11,16 L9,16 Z"/>'),
    "outfit-techwear": svgIcon('<path d="M8,4 L5,8 L7,11 L7,20 L17,20 L17,11 L19,8 L16,4 L12,6 L8,4 Z"/><path d="M10,4 L14,4 L15,7 L9,7 Z"/><path d="M7,13 L17,13"/><path d="M7,16 L17,16"/><rect x="11" y="12" width="2" height="2"/><rect x="11" y="15" width="2" height="2"/>'),
    "outfit-swim": svgIcon('<path d="M8,4 L7,8 L8,11 L7,16 L9,20 L15,20 L17,16 L16,11 L17,8 L16,4 C15,6 13,7 12,7 C11,7 9,6 8,4 Z"/><path d="M9,4 C10,6 14,6 15,4"/>'),
    "outfit-gothic": svgIcon('<path d="M9,4 L7,8 L9,10 L8,14 L6,20 L18,20 L16,14 L15,10 L17,8 L15,4 C14,6 10,6 9,4 Z"/><path d="M6,20 C8,18 16,18 18,20"/><path d="M10,6 L12,8 L14,6"/>'),

    /* --- ポーズ --- */
    "pose-stand": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L16,11"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-wave": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L17,6"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-peace": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L16,8 L18,4"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-cross": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,12 L16,10"/><path d="M16,12 L8,10"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-hip": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L11,13"/><path d="M12,13 L16,11 L15,14"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-sit": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,14"/><path d="M8,11 L12,12"/><path d="M12,12 L16,11"/><path d="M12,14 L8,16 L8,21"/><path d="M12,14 L16,16 L16,21"/>'),
    "pose-turn": svgIcon('<circle cx="14" cy="5" r="3"/><path d="M14,8 L13,15"/><path d="M9,11 L14,11"/><path d="M13,15 L10,21"/><path d="M13,15 L16,20"/><path d="M17,3 L20,5"/>'),
    "pose-walk": svgIcon('<circle cx="13" cy="5" r="3"/><path d="M13,8 L12,14"/><path d="M9,11 L13,10"/><path d="M13,10 L16,12"/><path d="M12,14 L8,20"/><path d="M12,14 L16,21"/>'),
    "pose-run": svgIcon('<circle cx="14" cy="5" r="3"/><path d="M14,8 L12,14"/><path d="M9,10 L13,11"/><path d="M13,11 L17,9"/><path d="M12,14 L7,17"/><path d="M12,14 L16,19 L14,21"/>'),
    "pose-jump": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,13"/><path d="M7,8 L12,10"/><path d="M17,8 L12,10"/><path d="M12,13 L8,17"/><path d="M12,13 L16,17"/>'),
    "pose-chin": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L11,8"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-pray": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,13"/><path d="M16,11 L12,13"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-point": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L19,11"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-guts": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L16,6"/><path d="M16,6 L16,3"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-crouch": svgIcon('<circle cx="12" cy="7" r="3"/><path d="M12,10 L12,14"/><path d="M8,12 L12,12"/><path d="M12,14 L8,16 L9,20"/><path d="M12,14 L16,16 L15,20"/>'),
    "pose-spread": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M12,11 L5,8"/><path d="M12,11 L19,8"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-salute": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L12,11"/><path d="M12,11 L15,7 L18,6"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),
    "pose-behind": svgIcon('<circle cx="12" cy="5" r="3"/><path d="M12,8 L12,15"/><path d="M8,11 L10,14"/><path d="M16,11 L14,14"/><path d="M10,14 L14,14"/><path d="M12,15 L9,21"/><path d="M12,15 L15,21"/>'),

    /* --- 構図 --- */
    "comp-fullbody": svgIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="8" r="2"/><path d="M12,10 L12,14"/><path d="M12,14 L9,19"/><path d="M12,14 L15,19"/>'),
    "comp-knees": svgIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="8" r="2"/><path d="M12,10 L12,13"/><path d="M12,13 L9,17"/><path d="M12,13 L15,17"/>'),
    "comp-bust": svgIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="9" r="3"/><path d="M8,19 Q12,14 16,19"/>'),
    "comp-face": svgIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="12" r="5"/><circle cx="10" cy="11" r="0.8"/><circle cx="14" cy="11" r="0.8"/><path d="M10,14 Q12,16 14,14"/>'),
    "comp-highangle": svgIcon('<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12,2 L12,5 M9,3.5 L12,5 L15,3.5"/>'),
    "comp-lowangle": svgIcon('<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12,22 L12,19 M9,20.5 L12,19 L15,20.5"/>'),
    "comp-profile": svgIcon('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M14,8 Q10,9 10,12 Q10,15 14,16"/><path d="M10,12 L8,12"/>'),
    "comp-back": svgIcon('<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8,18 Q12,13 16,18"/><path d="M12,7 L12,5"/>'),

    /* --- 背景 --- */
    "bg-studio": svgIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3,15 L21,15"/><path d="M8,15 L8,19"/><path d="M16,15 L16,19"/>'),
    "bg-city": svgIcon('<path d="M3,20 L3,10 L7,10 L7,20"/><path d="M7,20 L7,6 L11,6 L11,20"/><path d="M11,20 L11,9 L15,9 L15,20"/><path d="M15,20 L15,12 L20,12 L20,20"/><path d="M2,20 L22,20"/>'),
    "bg-nature": svgIcon('<path d="M3,19 L9,11 L13,15 L17,10 L21,19 Z"/><circle cx="17" cy="6" r="2.5"/><path d="M3,19 L21,19"/>'),
    "bg-room": svgIcon('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3,10 L21,10"/><rect x="6" y="13" width="5" height="4"/><path d="M14,13 L18,13"/>'),
    "bg-school": svgIcon('<path d="M4,20 L4,10 L12,5 L20,10 L20,20 Z"/><path d="M4,20 L20,20"/><rect x="10" y="13" width="4" height="7"/><path d="M12,5 L12,2"/>'),
    "bg-gradient": svgIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3,9 L21,9"/><path d="M3,13 L21,13"/><path d="M3,16 L21,16"/>'),
    "bg-space": svgIcon('<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="8" r="0.8"/><circle cx="14" cy="15" r="1"/><path d="M18,4 L19,5"/><path d="M5,18 L6,19"/>'),
    "bg-cafe": svgIcon('<path d="M5,8 L17,8 L16,17 C16,19 8,19 8,17 Z"/><path d="M17,9 L20,9 C22,9 22,13 20,13 L17,13"/><path d="M8,4 Q9,6 8,7"/><path d="M12,4 Q13,6 12,7"/>'),

    /* --- ライティング --- */
    "light-soft": svgIcon('<circle cx="12" cy="12" r="5"/><path d="M12,3 L12,5"/><path d="M12,19 L12,21"/><path d="M3,12 L5,12"/><path d="M19,12 L21,12"/><path d="M5.6,5.6 L7,7"/><path d="M17,17 L18.4,18.4"/><path d="M18.4,5.6 L17,7"/><path d="M7,17 L5.6,18.4"/>'),
    "light-sun": svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12,2 L12,4"/><path d="M12,20 L12,22"/><path d="M2,12 L4,12"/><path d="M20,12 L22,12"/><path d="M4.9,4.9 L6.3,6.3"/><path d="M17.7,17.7 L19.1,19.1"/><path d="M19.1,4.9 L17.7,6.3"/><path d="M6.3,17.7 L4.9,19.1"/>'),
    "light-neon": svgIcon('<path d="M4,18 L8,6 L12,18 L16,6 L20,18"/><path d="M4,18 L20,18"/>'),
    "light-candle": svgIcon('<rect x="9" y="12" width="6" height="8" rx="1"/><path d="M12,12 L12,9"/><path d="M12,4 C10,6 10,8 12,9 C14,8 14,6 12,4 Z"/>'),
    "light-studio": svgIcon('<rect x="4" y="6" width="16" height="10" rx="1"/><path d="M8,20 L12,16 L16,20"/><path d="M12,16 L12,13"/>'),
    "light-back": svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12,4 L12,2"/><path d="M5,12 L3,12"/><path d="M19,12 L21,12"/><path d="M7,7 L5.5,5.5"/><path d="M17,7 L18.5,5.5"/>'),
    "light-moon": svgIcon('<path d="M19,14 A8,8 0 1 1 10,4 A6,6 0 0 0 19,14 Z"/>'),
    "light-window": svgIcon('<rect x="5" y="4" width="14" height="16" rx="1"/><path d="M12,4 L12,20"/><path d="M5,12 L19,12"/>'),
  };

  window.SVG_PARTS = {
    version: "1.0.0",
    icons: icons,
    mannequin: mannequin
  };
})();

