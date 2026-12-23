/* ==========================================================================
   キャラクリ風プロンプトジェネレーター - app.js
   本体ロジック：UI描画・パーツ選択・マネキンプレビュー・プロンプト生成
   外部ライブラリなし・ES Modules なし。
   window.PROMPT_DATA（data.js）と window.SVG_PARTS（svg_parts.js）を参照する。
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.PROMPT_DATA;
  var PARTS = window.SVG_PARTS;

  /* ------------------------------------------------------------------
   * 状態
   *   state[groupId] = 選択中パーツidの配列
   *     （単一選択グループは最大1要素、複数選択グループは複数可）
   *   format : "tag" | "nl"  … Positive/Negative の出力形式
   *   dark   : true | false … ダークテーマ
   * ------------------------------------------------------------------ */
  var state = {};
  var activeCategory = DATA.categories[0].id;
  var format = "tag";
  var dark = false;

  function initState() {
    Object.keys(DATA.groups).forEach(function (catId) {
      DATA.groups[catId].forEach(function (g) { state[g.id] = []; });
    });
  }

  /* ------------------------------------------------------------------
   * 汎用ヘルパー
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function findGroup(gid) {
    var cats = DATA.groups;
    for (var catId in cats) {
      var gs = cats[catId];
      for (var i = 0; i < gs.length; i++) {
        if (gs[i].id === gid) return gs[i];
      }
    }
    return null;
  }

  function selected(gid) { return state[gid] || []; }

  function isSelected(gid, pid) { return selected(gid).indexOf(pid) >= 0; }

  function firstSelectedId(gid) {
    var sel = selected(gid);
    return sel.length ? sel[0] : null;
  }

  function colorOf(gid) {
    var sel = selected(gid);
    if (!sel.length) return null;
    var g = findGroup(gid);
    if (!g) return null;
    for (var i = 0; i < g.parts.length; i++) {
      if (g.parts[i].id === sel[0]) return g.parts[i].color || null;
    }
    return null;
  }

  function togglePart(gid, pid, multi) {
    var cur = (state[gid] || []).slice();
    var idx = cur.indexOf(pid);
    if (multi) {
      if (idx >= 0) cur.splice(idx, 1);
      else cur.push(pid);
      state[gid] = cur;
    } else {
      /* 単一選択：同idならOFF、別idなら切替 */
      state[gid] = (idx >= 0) ? [] : [pid];
    }
  }

  /* ------------------------------------------------------------------
   * DOM 参照
   * ------------------------------------------------------------------ */
  var categoryTabs   = document.getElementById("categoryTabs");
  var partsPanel     = document.getElementById("partsPanel");
  var selectedParts  = document.getElementById("selectedParts");
  var btnStyleMode   = document.getElementById("btnStyleMode");
  var styleModeIcon  = document.getElementById("styleModeIcon");
  var styleModeLabel = document.getElementById("styleModeLabel");
  var btnRandom      = document.getElementById("btnRandom");
  var btnReset       = document.getElementById("btnReset");
  var btnTheme       = document.getElementById("btnTheme");
  var themeIcon      = document.getElementById("themeIcon");
  var themeLabel     = document.getElementById("themeLabel");
  var btnFormatTag   = document.getElementById("btnFormatTag");
  var btnFormatNl    = document.getElementById("btnFormatNl");
  var btnCopyPositive = document.getElementById("btnCopyPositive");
  var positivePrompt = document.getElementById("positivePrompt");
  var feedbackPositive = document.getElementById("feedbackPositive");
  var btnCopyNegative = document.getElementById("btnCopyNegative");
  var negativePrompt = document.getElementById("negativePrompt");
  var feedbackNegative = document.getElementById("feedbackNegative");

  /* ------------------------------------------------------------------
   * 描画：カテゴリタブ
   * ------------------------------------------------------------------ */
  function renderTabs() {
    var html = "";
    DATA.categories.forEach(function (cat) {
      var active = cat.id === activeCategory;
      var icon = PARTS.icons[cat.iconId] || "";
      html += '<button type="button" class="cat-tab' + (active ? " active" : "") +
        '" data-cat="' + cat.id + '" aria-selected="' + active + '">' +
        '<span class="cat-icon">' + icon + '</span>' +
        '<span>' + esc(cat.label) + '</span>' +
        '</button>';
    });
    categoryTabs.innerHTML = html;
  }

  /* ------------------------------------------------------------------
   * 描画：パーツパネル（選択中カテゴリのグループ＆タイル）
   * ------------------------------------------------------------------ */
  function renderPartsPanel() {
    var groups = DATA.groups[activeCategory] || [];
    var html = "";
    groups.forEach(function (group) {
      html += '<div class="part-group">';
      html += '<h3 class="group-title"><span class="group-dot"></span>' +
        '<span>' + esc(group.label) + '</span>';
      if (group.multi) html += '<span class="group-note">複数選択可</span>';
      html += '</h3>';
      html += '<div class="tile-grid">';
      group.parts.forEach(function (part) {
        var sel = isSelected(group.id, part.id);
        html += '<button type="button" class="tile' + (sel ? " selected" : "") +
          '" data-group="' + group.id + '" data-part="' + part.id +
          '" aria-pressed="' + sel + '">';
        html += '<span class="tile-check">✓</span>';
        if (part.color) {
          html += '<span class="tile-swatch" style="background:' + part.color + '"></span>';
        } else if (part.iconId && PARTS.icons[part.iconId]) {
          html += '<span class="tile-icon">' + PARTS.icons[part.iconId] + '</span>';
        }
        html += '<span class="tile-label">' + esc(part.label) + '</span>';
        html += '</button>';
      });
      html += '</div></div>';
    });
    partsPanel.innerHTML = html;
  }

  /* ------------------------------------------------------------------
   * 描画：選択中パーツ一覧（チップ表示・×クリックでそのパーツを解除）
   * ------------------------------------------------------------------ */
  /* グループid → カテゴリラベル の対応表（チップの「カテゴリ：」表示用） */
  var GROUP_CAT_LABEL = {};
  DATA.categories.forEach(function (cat) {
    var gs = DATA.groups[cat.id] || [];
    gs.forEach(function (g) { GROUP_CAT_LABEL[g.id] = cat.label; });
  });

  function renderSelectedParts() {
    var html = "";
    var count = 0;
    GROUP_ORDER.forEach(function (gid) {
      var g = findGroup(gid);
      if (!g) return;
      var sel = selected(gid);
      if (!sel.length) return;
      var catLabel = GROUP_CAT_LABEL[gid] || g.label;
      sel.forEach(function (pid) {
        var part = null;
        for (var i = 0; i < g.parts.length; i++) {
          if (g.parts[i].id === pid) { part = g.parts[i]; break; }
        }
        if (!part) return;
        count++;
        html += '<button type="button" class="chip" data-group="' + gid +
          '" data-part="' + pid + '" title="クリックで解除">' +
          '<span class="chip-cat">' + esc(catLabel) + '：</span>' +
          '<span class="chip-name">' + esc(part.label) + '</span>' +
          '<span class="chip-x" aria-hidden="true">×</span>' +
          '</button>';
      });
    });
    if (!count) html = '<span class="chip-empty">未選択</span>';
    selectedParts.innerHTML = html;
  }

  /* ------------------------------------------------------------------
   * プレビュー：マネキン描画（10レイヤー）
   * ------------------------------------------------------------------ */
  var DEFAULT_SKIN = "#F0C8A0";
  var DEFAULT_HAIR = "#4A3524";
  var DEFAULT_EYE  = "#6B4A2F";
  var DEFAULT_CLOTHES = "#7A8290";

  function setLayer(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html || "";
  }

  function renderPreview() {
    var m = PARTS.mannequin;
    var bgId        = firstSelectedId("background");
    var lightId     = firstSelectedId("lighting");
    var bangsId     = firstSelectedId("bangs");
    var sideId      = firstSelectedId("hairSide");
    var backHairId  = firstSelectedId("hairBack");
    var hairColor   = colorOf("hairColor") || DEFAULT_HAIR;
    var skin        = colorOf("skin") || DEFAULT_SKIN;
    var poseId      = firstSelectedId("pose");
    var outfitId    = firstSelectedId("outfit");
    var clothesColor= colorOf("clothesColor") || DEFAULT_CLOTHES;
    var eyeColor    = colorOf("eyeColor") || DEFAULT_EYE;
    var exprId      = firstSelectedId("expression");
    var feats       = selected("features");
    var compId      = firstSelectedId("composition");

    setLayer("layer-bg",          m.background(bgId, lightId));
    setLayer("layer-backhair",    m.backHair(backHairId, hairColor));
    setLayer("layer-body",        m.body(poseId, skin));
    setLayer("layer-clothes",     m.clothes(outfitId, clothesColor));
    setLayer("layer-arms",        m.arms(poseId, skin, outfitId, clothesColor));
    setLayer("layer-head",        m.head(skin));
    setLayer("layer-face",        m.face(eyeColor, exprId));
    setLayer("layer-sides",       m.sideHair(sideId, hairColor));
    setLayer("layer-bangs",       m.bangs(bangsId, hairColor));
    setLayer("layer-accessories", m.accessories(feats));
    setLayer("layer-composition", m.composition(compId));
  }

  /* ------------------------------------------------------------------
   * プロンプト生成
   * ------------------------------------------------------------------ */
  /* 出力順（カテゴリの論理順） */
  var GROUP_ORDER = [
    "styleMode", "artStyle", "gender", "age", "skin",
    "bangs", "hairSide", "hairBack", "hairColor", "eyeColor", "expression", "features",
    "outfit", "clothesColor", "pose", "composition", "background", "lighting"
  ];

  function getSelectedOrdered() {
    var out = [];
    GROUP_ORDER.forEach(function (gid) {
      var g = findGroup(gid);
      if (!g) return;
      selected(gid).forEach(function (pid) {
        for (var i = 0; i < g.parts.length; i++) {
          if (g.parts[i].id === pid) {
            out.push({ group: g, part: g.parts[i] });
            break;
          }
        }
      });
    });
    return out;
  }

  /* タグ系：選択中パーツの tag をカンマ区切りで連結 */
  function buildTagPrompt() {
    return getSelectedOrdered().map(function (s) { return s.part.tag; }).join(", ");
  }

  function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  var AGE_ADJ = { child: "young", teen: "teenage", adult: "adult", senior: "elderly" };
  var GENDER_NOUN = { male: "man", female: "woman", androgynous: "person" };

  function combineGenderAge(genderPart, agePart) {
    var adj = AGE_ADJ[agePart.id];
    var noun = GENDER_NOUN[genderPart.id];
    if (adj && noun) {
      return (/^[aeiou]/.test(adj) ? "an " : "a ") + adj + " " + noun;
    }
    return genderPart.nl;
  }

  /* 自然言語系：キャラ文＋シーン文の最大2文。未選択時は空文字。 */
  function buildNaturalPrompt() {
    var sel = getSelectedOrdered();
    if (!sel.length) return "";
    var byGroup = {};
    sel.forEach(function (s) { byGroup[s.group.id] = s.part; });

    var sentences = [];

    /* --- 文1：スタイル＋キャラクター --- */
    var stylePhrases = [];
    if (byGroup.styleMode) stylePhrases.push(byGroup.styleMode.nl);
    if (byGroup.artStyle) stylePhrases.push(byGroup.artStyle.nl);

    var head = null;
    if (byGroup.gender && byGroup.age) head = combineGenderAge(byGroup.gender, byGroup.age);
    else if (byGroup.gender) head = byGroup.gender.nl;
    else if (byGroup.age) head = byGroup.age.nl;

    var charDesc = [];
    if (byGroup.hairBack) charDesc.push(byGroup.hairBack.nl);
    if (byGroup.hairSide) charDesc.push(byGroup.hairSide.nl);
    if (byGroup.bangs) charDesc.push(byGroup.bangs.nl);
    if (byGroup.hairColor) charDesc.push(byGroup.hairColor.nl);
    if (byGroup.eyeColor) charDesc.push(byGroup.eyeColor.nl);
    if (byGroup.expression) charDesc.push(byGroup.expression.nl);
    var featGroup = findGroup("features");
    if (featGroup) {
      selected("features").forEach(function (pid) {
        for (var i = 0; i < featGroup.parts.length; i++) {
          if (featGroup.parts[i].id === pid) charDesc.push(featGroup.parts[i].nl);
        }
      });
    }

    var personPhrase = "";
    if (head) {
      personPhrase = head + (charDesc.length ? " with " + charDesc.join(", ") : "");
    } else {
      personPhrase = charDesc.join(", ");
    }

    var s1 = "";
    if (stylePhrases.length && personPhrase) s1 = stylePhrases.join(", ") + " of " + personPhrase;
    else if (stylePhrases.length) s1 = stylePhrases.join(", ");
    else if (personPhrase) s1 = personPhrase;
    if (s1) sentences.push(s1);

    /* --- 文2：シーン（服装・ポーズ・構図・背景・光） --- */
    var scene = [];
    if (byGroup.outfit) scene.push(byGroup.outfit.nl);
    if (byGroup.clothesColor) scene.push(byGroup.clothesColor.nl);
    if (byGroup.pose) scene.push(byGroup.pose.nl);
    if (byGroup.composition) scene.push(byGroup.composition.nl);
    if (byGroup.background) scene.push(byGroup.background.nl);
    if (byGroup.lighting) scene.push(byGroup.lighting.nl);
    if (scene.length) sentences.push(scene.join(", "));

    return sentences.map(capitalize).join(". ") + ".";
  }

  /* 実写／イラストモードの判定（styleMode 選択に追従・既定は実写） */
  function currentStyleMode() {
    var sel = selected("styleMode");
    return sel[0] === "illustration" ? "illustration" : "photo";
  }

  /* ネガティブ：generic 常時＋モード別プリセット。形式は format に従う。 */
  function buildNegative() {
    var neg = DATA.negative;
    var mode = currentStyleMode();
    var extra = (mode === "illustration") ? neg.illustration : neg.photo;
    var all = neg.generic.slice().concat(extra.slice());
    if (format === "tag") return all.join(", ");
    return "Avoid " + all.join(", ") + ".";
  }

  /* ------------------------------------------------------------------
   * 出力描画・スタイルモードボタン
   * ------------------------------------------------------------------ */
  function renderPrompts() {
    positivePrompt.value = (format === "tag") ? buildTagPrompt() : buildNaturalPrompt();
    negativePrompt.value = buildNegative();
  }

  function updateStyleModeButton() {
    var mode = currentStyleMode();
    if (mode === "illustration") {
      styleModeIcon.textContent = "🎨";
      styleModeLabel.textContent = "イラスト";
    } else {
      styleModeIcon.textContent = "📷";
      styleModeLabel.textContent = "実写";
    }
  }

  function renderAll() {
    renderTabs();
    renderPartsPanel();
    renderSelectedParts();
    renderPreview();
    renderPrompts();
    updateStyleModeButton();
  }

  /* ------------------------------------------------------------------
   * イベント接続
   * ------------------------------------------------------------------ */

  /* カテゴリタブの切替 */
  categoryTabs.addEventListener("click", function (e) {
    var tab = e.target.closest(".cat-tab");
    if (!tab) return;
    activeCategory = tab.getAttribute("data-cat");
    renderTabs();
    renderPartsPanel();
  });

  /* パーツタイルのクリック（委譲）：単一選択は切替／再クリックでOFF、複数選択は独立トグル */
  partsPanel.addEventListener("click", function (e) {
    var tile = e.target.closest(".tile");
    if (!tile) return;
    var gid = tile.getAttribute("data-group");
    var pid = tile.getAttribute("data-part");
    var g = findGroup(gid);
    if (!g) return;
    togglePart(gid, pid, g.multi);
    renderAll();
  });

  /* 選択中パーツチップのクリック（委譲）：×でそのパーツを解除 */
  selectedParts.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    var gid = chip.getAttribute("data-group");
    var pid = chip.getAttribute("data-part");
    var g = findGroup(gid);
    if (!g) return;
    togglePart(gid, pid, g.multi);
    renderAll();
  });

  /* 実写／イラスト切替ボタン（styleMode 選択と同期） */
  btnStyleMode.addEventListener("click", function () {
    var cur = currentStyleMode();
    state.styleMode = [cur === "photo" ? "illustration" : "photo"];
    renderAll();
  });

  /* 出力形式トグル */
  function setFormat(f) {
    format = f;
    btnFormatTag.classList.toggle("active", f === "tag");
    btnFormatNl.classList.toggle("active", f === "nl");
    btnFormatTag.setAttribute("aria-selected", String(f === "tag"));
    btnFormatNl.setAttribute("aria-selected", String(f === "nl"));
    renderPrompts();
  }
  btnFormatTag.addEventListener("click", function () { setFormat("tag"); });
  btnFormatNl.addEventListener("click", function () { setFormat("nl"); });

  /* コピー（clipboard API → execCommand フォールバック） */
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (err) {}
    document.body.removeChild(ta);
    done();
  }
  function copyText(text, feedbackEl, btn) {
    var done = function () {
      feedbackEl.classList.add("show");
      btn.classList.add("copied");
      setTimeout(function () {
        feedbackEl.classList.remove("show");
        btn.classList.remove("copied");
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  btnCopyPositive.addEventListener("click", function () {
    copyText(positivePrompt.value, feedbackPositive, btnCopyPositive);
  });
  btnCopyNegative.addEventListener("click", function () {
    copyText(negativePrompt.value, feedbackNegative, btnCopyNegative);
  });

  /* テーマ切替 */
  function updateThemeButton() {
    if (dark) {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "ライト";
    } else {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "ダーク";
    }
  }
  btnTheme.addEventListener("click", function () {
    dark = !dark;
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    updateThemeButton();
  });

  /* ランダム：主要カテゴリをランダム選択 */
  function pickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var RANDOM_GROUPS = [
    "styleMode", "artStyle", "gender", "age",
    "bangs", "hairSide", "hairBack", "hairColor",
    "eyeColor", "expression", "outfit", "pose", "composition",
    "background", "lighting"
  ];
  btnRandom.addEventListener("click", function () {
    Object.keys(state).forEach(function (k) { state[k] = []; });
    RANDOM_GROUPS.forEach(function (gid) {
      var g = findGroup(gid);
      if (!g) return;
      state[gid] = [pickOne(g.parts).id];
    });
    var fg = findGroup("features");
    if (fg && Math.random() < 0.5) {
      var count = 1 + Math.floor(Math.random() * 2); /* 1〜2個 */
      state["features"] = shuffle(fg.parts).slice(0, count).map(function (p) { return p.id; });
    }
    renderAll();
  });

  /* リセット：選択を初期化 */
  btnReset.addEventListener("click", function () {
    Object.keys(state).forEach(function (k) { state[k] = []; });
    renderAll();
  });

  /* ------------------------------------------------------------------
   * 初期化
   * ------------------------------------------------------------------ */
  initState();
  updateThemeButton();
  renderAll();

})();