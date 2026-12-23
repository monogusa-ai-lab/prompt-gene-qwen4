/* ==========================================================================
   キャラクリ風プロンプトジェネレーター - data.js
   パーツ辞書データ ＋ Negative 自動プリセット
   外部ライブラリなし・ES Modules なし。window.PROMPT_DATA で app.js と連携。

   パーツ形式: { id, label, tag, nl, color?, iconId? }
     color あり => カラー丸チップ / iconId あり => SVGアイコン描画
   ========================================================================== */

window.PROMPT_DATA = {
  version: "1.0.0",

  /* カテゴリ（左ペインのタブ）。iconId は window.SVG_PARTS を指す。 */
  categories: [
    { id: "style",       label: "スタイル",   iconId: "cat-style" },
    { id: "basic",       label: "基本・肌",   iconId: "cat-basic" },
    { id: "face",        label: "顔・髪",     iconId: "cat-face" },
    { id: "clothes",     label: "服装",       iconId: "cat-clothes" },
    { id: "pose",        label: "ポーズ",     iconId: "cat-pose" },
    { id: "composition", label: "構図",       iconId: "cat-composition" },
    { id: "background",  label: "背景・光",   iconId: "cat-background" }
  ],

  /* パーツ辞書（カテゴリ別グループ）。
     グループ: { id, label, multi, parts:[...] } — multi=true のみ複数選択。 */
  groups: {

    /* ===== スタイル ===== */
    style: [
      {
        id: "styleMode", label: "スタイル", multi: false,
        parts: [
          { id: "photo", label: "実写", tag: "photorealistic, raw photo", nl: "a photorealistic, realistic photograph", iconId: "style-photo" },
          { id: "illustration", label: "イラスト", tag: "anime illustration, stylized", nl: "an anime-style illustration", iconId: "style-illustration" }
        ]
      },
      {
        id: "artStyle", label: "画風", multi: false,
        parts: [
          { id: "cinematic", label: "シネマティック", tag: "cinematic lighting, dramatic", nl: "cinematic, dramatic lighting", iconId: "art-cinematic" },
          { id: "watercolor", label: "水彩", tag: "watercolor", nl: "a watercolor painting", iconId: "art-watercolor" },
          { id: "oil", label: "油絵", tag: "oil painting", nl: "an oil painting", iconId: "art-oil" },
          { id: "anime", label: "アニメ塗", tag: "anime, cel shading", nl: "an anime style with cel shading", iconId: "art-anime" },
          { id: "flat", label: "フラット絵", tag: "flat color, minimal shading", nl: "a flat-color illustration", iconId: "art-flat" },
          { id: "sketch", label: "スケッチ", tag: "pencil sketch, line art", nl: "a pencil sketch with line art", iconId: "art-sketch" },
          { id: "pixel", label: "ピクセルアート", tag: "pixel art", nl: "pixel art", iconId: "art-pixel" },
          { id: "render3d", label: "3Dレンダリング", tag: "3d render, cgi", nl: "a 3D render", iconId: "art-3d" }
        ]
      }
    ],

    /* ===== 基本・肌 ===== */
    basic: [
      {
        id: "gender", label: "性別", multi: false,
        parts: [
          { id: "male", label: "男性", tag: "male", nl: "a man", iconId: "gender-male" },
          { id: "female", label: "女性", tag: "female", nl: "a woman", iconId: "gender-female" },
          { id: "androgynous", label: "その他", tag: "androgynous", nl: "an androgynous person", iconId: "gender-other" }
        ]
      },
      {
        id: "age", label: "年齢感", multi: false,
        parts: [
          { id: "child", label: "子供", tag: "child", nl: "a child", iconId: "age-child" },
          { id: "teen", label: "ティーン", tag: "teenager", nl: "a teenager", iconId: "age-teen" },
          { id: "adult", label: "大人", tag: "adult", nl: "an adult", iconId: "age-adult" },
          { id: "senior", label: "高齢", tag: "elderly", nl: "an elderly person", iconId: "age-senior" }
        ]
      },
      {
        id: "skin", label: "肌色", multi: false,
        parts: [
          { id: "skin-porcelain", label: "陶器", tag: "porcelain skin", nl: "porcelain skin", color: "#F8E3D3" },
          { id: "skin-fair", label: "白皙", tag: "fair skin", nl: "fair skin", color: "#F5D5C0" },
          { id: "skin-medium", label: "中間", tag: "medium skin", nl: "medium skin", color: "#E3B084" },
          { id: "skin-tan", label: "日焼け", tag: "tan skin", nl: "tan skin", color: "#C98A5E" },
          { id: "skin-brown", label: "茶", tag: "brown skin", nl: "brown skin", color: "#96613A" },
          { id: "skin-deep", label: "深", tag: "deep skin", nl: "deep skin", color: "#5F3B25" }
        ]
      }
    ],

    /* ===== 顔・髪 ===== */
    face: [
      {
        id: "bangs", label: "前髪", multi: false,
        parts: [
          { id: "bang-blunt", label: "ぱっつん", tag: "blunt bangs", nl: "blunt straight bangs", iconId: "bang-blunt" },
          { id: "bang-side", label: "斜め流し", tag: "side-swept bangs", nl: "side-swept bangs", iconId: "bang-side" },
          { id: "bang-center", label: "センターパート", tag: "center parted bangs, curtain bangs", nl: "center-parted curtain bangs", iconId: "bang-center" },
          { id: "bang-up", label: "デコ出し", tag: "forehead exposed, bangs swept up", nl: "with the forehead exposed and bangs swept up", iconId: "bang-up" },
          { id: "bang-m", label: "M字バング", tag: "M-shaped bangs, split bangs", nl: "M-shaped split bangs framing the face", iconId: "bang-m" },
          { id: "bang-cover", label: "目隠れ", tag: "long bangs covering eyes", nl: "long messy bangs covering the eyes", iconId: "bang-cover" },
          { id: "bang-messy", label: "乱れ前髪", tag: "messy bangs", nl: "messy disheveled bangs", iconId: "bang-messy" }
        ]
      },
      {
        id: "hairSide", label: "サイド中央", multi: false,
        parts: [
          { id: "side-straight", label: "ストレート", tag: "straight side hair", nl: "straight side hair framing the face", iconId: "side-straight" },
          { id: "side-hime", label: "姫カット", tag: "hime cut, blunt sidelocks", nl: "a hime cut with blunt-cut sidelocks", iconId: "side-hime" },
          { id: "side-flip", label: "外ハネ", tag: "flipped out side hair", nl: "side hair flipped outward", iconId: "side-flip" },
          { id: "side-tuck", label: "耳掛け", tag: "hair tucked behind ears", nl: "hair tucked behind the ears", iconId: "side-tuck" },
          { id: "side-momoe", label: "もみあげ長め", tag: "long sideburns", nl: "long sideburn strands", iconId: "side-momoe" },
          { id: "side-none", label: "なし", tag: "no side hair", nl: "with no side hair strands", iconId: "side-none" }
        ]
      },
      {
        id: "hairBack", label: "後ろ髪", multi: false,
        parts: [
          { id: "back-short", label: "ショート", tag: "short hair", nl: "short hair", iconId: "hair-short" },
          { id: "back-bob", label: "ボブ", tag: "bob cut", nl: "a bob haircut", iconId: "hair-bob" },
          { id: "back-medium", label: "ミディアム", tag: "medium hair", nl: "medium-length hair", iconId: "hair-medium" },
          { id: "back-long", label: "ロング", tag: "long hair", nl: "long hair", iconId: "hair-long" },
          { id: "back-ponytail", label: "ポニーテール", tag: "ponytail", nl: "a ponytail", iconId: "hair-ponytail" },
          { id: "back-twin", label: "ツインテール", tag: "twin tails", nl: "twin tails", iconId: "hair-twin" },
          { id: "back-bun", label: "お団子", tag: "hair bun, odango", nl: "hair styled in a bun", iconId: "hair-bun" },
          { id: "back-braid", label: "三つ編み", tag: "braid", nl: "a braided hairstyle", iconId: "hair-braid" },
          { id: "back-bald", label: "坊主・スキンヘッド", tag: "bald, shaved head", nl: "a bald shaved head", iconId: "hair-bald" }
        ]
      },
      {
        id: "hairColor", label: "髪色", multi: false,
        parts: [
          { id: "hair-black", label: "黒", tag: "black hair", nl: "black hair", color: "#2B2B2B" },
          { id: "hair-brown", label: "茶", tag: "brown hair", nl: "brown hair", color: "#6B4A2F" },
          { id: "hair-blonde", label: "金", tag: "blonde hair", nl: "blonde hair", color: "#E8C56A" },
          { id: "hair-red", label: "赤", tag: "red hair", nl: "red hair", color: "#B33A2E" },
          { id: "hair-blue", label: "青", tag: "blue hair", nl: "blue hair", color: "#3A6FD8" },
          { id: "hair-green", label: "緑", tag: "green hair", nl: "green hair", color: "#3FA06A" },
          { id: "hair-pink", label: "ピンク", tag: "pink hair", nl: "pink hair", color: "#E88BB0" },
          { id: "hair-white", label: "白/銀", tag: "white hair", nl: "white hair", color: "#E8E8E8" }
        ]
      },
      {
        id: "eyeColor", label: "目の色", multi: false,
        parts: [
          { id: "eye-brown", label: "茶", tag: "brown eyes", nl: "brown eyes", color: "#6B4A2F" },
          { id: "eye-blue", label: "青", tag: "blue eyes", nl: "blue eyes", color: "#3A6FD8" },
          { id: "eye-green", label: "緑", tag: "green eyes", nl: "green eyes", color: "#3FA06A" },
          { id: "eye-red", label: "赤", tag: "red eyes", nl: "red eyes", color: "#C0392B" },
          { id: "eye-amber", label: "琥珀", tag: "amber eyes", nl: "amber eyes", color: "#D9A441" },
          { id: "eye-violet", label: "紫", tag: "violet eyes", nl: "violet eyes", color: "#8E5FD3" },
          { id: "eye-gray", label: "灰", tag: "gray eyes", nl: "gray eyes", color: "#8A8F98" },
          { id: "eye-black", label: "黒", tag: "black eyes", nl: "black eyes", color: "#1E1E1E" }
        ]
      },
      {
        id: "expression", label: "表情", multi: false,
        parts: [
          { id: "expr-neutral", label: "無表情", tag: "neutral expression", nl: "a neutral expression", iconId: "expr-neutral" },
          { id: "expr-smile", label: "笑顔", tag: "gentle smile", nl: "a gentle smile", iconId: "expr-smile" },
          { id: "expr-laugh", label: "笑い", tag: "laughing", nl: "laughing", iconId: "expr-laugh" },
          { id: "expr-angry", label: "怒り", tag: "angry", nl: "an angry expression", iconId: "expr-angry" },
          { id: "expr-sad", label: "悲しみ", tag: "sad", nl: "a sad expression", iconId: "expr-sad" },
          { id: "expr-surprised", label: "驚き", tag: "surprised", nl: "a surprised expression", iconId: "expr-surprised" }
        ]
      },
      {
        id: "features", label: "特徴・アクセ", multi: true,
        parts: [
          { id: "feat-glasses", label: "メガネ", tag: "glasses", nl: "wearing glasses", iconId: "feat-glasses" },
          { id: "feat-hairpin", label: "カチューシャ", tag: "hairpin", nl: "a hairpin", iconId: "feat-hairpin" },
          { id: "feat-earring", label: "イヤリング", tag: "earrings", nl: "wearing earrings", iconId: "feat-earring" },
          { id: "feat-freckles", label: "そばかす", tag: "freckles", nl: "freckles", iconId: "feat-freckles" },
          { id: "feat-scar", label: "傷", tag: "scar", nl: "a scar", iconId: "feat-scar" },
          { id: "feat-mole", label: "泣きぼくろ", tag: "beauty mark", nl: "a beauty mark", iconId: "feat-mole" },
          { id: "feat-hat", label: "帽子", tag: "hat", nl: "wearing a hat", iconId: "feat-hat" },
          { id: "feat-mask", label: "マスク", tag: "mask", nl: "wearing a mask", iconId: "feat-mask" }
        ]
      }
    ],

    /* ===== 服装 ===== */
    clothes: [
      {
        id: "outfit", label: "衣装ジャンル", multi: false,
        parts: [
          { id: "casual", label: "カジュアル", tag: "casual clothes", nl: "casual clothes", iconId: "outfit-casual" },
          { id: "school", label: "制服", tag: "school uniform", nl: "a school uniform", iconId: "outfit-school" },
          { id: "suit", label: "スーツ", tag: "suit, formal", nl: "a suit", iconId: "outfit-suit" },
          { id: "dress", label: "ワンピース", tag: "dress", nl: "a dress", iconId: "outfit-dress" },
          { id: "uniform", label: "ユニフォーム", tag: "uniform", nl: "a uniform", iconId: "outfit-uniform" },
          { id: "armor", label: "鎧", tag: "armor", nl: "armor", iconId: "outfit-armor" },
          { id: "gym", label: "スポーツウェア", tag: "sportswear", nl: "sportswear", iconId: "outfit-gym" },
          { id: "winter", label: "冬服", tag: "winter clothes, coat", nl: "winter clothes", iconId: "outfit-winter" },
          { id: "kimono", label: "和服・着物", tag: "kimono, traditional japanese clothes", nl: "a traditional japanese kimono", iconId: "outfit-kimono" },
          { id: "maid", label: "メイド服", tag: "maid outfit", nl: "a maid outfit", iconId: "outfit-maid" },
          { id: "parka", label: "パーカー", tag: "hoodie, parka", nl: "a hoodie", iconId: "outfit-parka" },
          { id: "gown", label: "ドレス", tag: "elegant gown, formal dress", nl: "an elegant formal gown", iconId: "outfit-gown" },
          { id: "labcoat", label: "白衣", tag: "lab coat, white coat", nl: "a lab coat", iconId: "outfit-labcoat" },
          { id: "techwear", label: "テックウェア", tag: "techwear, futuristic clothing", nl: "futuristic techwear", iconId: "outfit-techwear" },
          { id: "swim", label: "水着・リゾート", tag: "swimsuit, resort wear", nl: "a swimsuit", iconId: "outfit-swim" },
          { id: "gothic", label: "ゴシック・ロリータ", tag: "gothic lolita", nl: "a gothic lolita outfit", iconId: "outfit-gothic" }
        ]
      },
      {
        id: "clothesColor", label: "服のメイン色", multi: false,
        parts: [
          { id: "cloth-black", label: "黒", tag: "black clothes", nl: "black clothes", color: "#2B2B2B" },
          { id: "cloth-white", label: "白", tag: "white clothes", nl: "white clothes", color: "#F2F2F2" },
          { id: "cloth-red", label: "赤", tag: "red clothes", nl: "red clothes", color: "#C0392B" },
          { id: "cloth-blue", label: "青", tag: "blue clothes", nl: "blue clothes", color: "#2E5FD8" },
          { id: "cloth-green", label: "緑", tag: "green clothes", nl: "green clothes", color: "#2E8B57" },
          { id: "cloth-yellow", label: "黄", tag: "yellow clothes", nl: "yellow clothes", color: "#E8C547" },
          { id: "cloth-purple", label: "紫", tag: "purple clothes", nl: "purple clothes", color: "#7E57C2" },
          { id: "cloth-pink", label: "ピンク", tag: "pink clothes", nl: "pink clothes", color: "#E88BB0" }
        ]
      }
    ],

    /* ===== ポーズ（後から増量しやすい配列設計） ===== */
    pose: [
      {
        id: "pose", label: "ポーズ", multi: false,
        parts: [
          { id: "pose-stand", label: "直立", tag: "standing straight", nl: "standing straight", iconId: "pose-stand" },
          { id: "pose-wave", label: "手を振る", tag: "waving", nl: "waving a hand", iconId: "pose-wave" },
          { id: "pose-peace", label: "ピース", tag: "peace sign, v sign", nl: "making a peace sign", iconId: "pose-peace" },
          { id: "pose-cross", label: "腕組み", tag: "arms crossed", nl: "with arms crossed", iconId: "pose-cross" },
          { id: "pose-hip", label: "腰に手", tag: "hand on hip", nl: "with a hand on the hip", iconId: "pose-hip" },
          { id: "pose-sit", label: "座る", tag: "sitting", nl: "sitting", iconId: "pose-sit" },
          { id: "pose-turn", label: "振り向き", tag: "looking back, turning", nl: "looking back over the shoulder", iconId: "pose-turn" },
          { id: "pose-walk", label: "歩く", tag: "walking", nl: "walking", iconId: "pose-walk" },
          { id: "pose-run", label: "走る", tag: "running", nl: "running", iconId: "pose-run" },
          { id: "pose-jump", label: "ジャンプ", tag: "jumping", nl: "jumping in the air", iconId: "pose-jump" },
          { id: "pose-chin", label: "頬杖", tag: "hand on cheek, chin rest", nl: "resting the chin on a hand", iconId: "pose-chin" },
          { id: "pose-pray", label: "祈る", tag: "praying, hands together", nl: "with hands pressed together praying", iconId: "pose-pray" },
          { id: "pose-point", label: "指差し", tag: "pointing", nl: "pointing forward with a finger", iconId: "pose-point" },
          { id: "pose-guts", label: "ガッツポーズ", tag: "fist pump, fighting pose", nl: "pumping a fist in a fighting pose", iconId: "pose-guts" },
          { id: "pose-crouch", label: "しゃがむ", tag: "crouching, squatting", nl: "crouching down", iconId: "pose-crouch" },
          { id: "pose-spread", label: "両手を広げる", tag: "arms spread wide", nl: "with arms spread wide open", iconId: "pose-spread" },
          { id: "pose-salute", label: "敬礼", tag: "saluting", nl: "saluting with a hand to the forehead", iconId: "pose-salute" },
          { id: "pose-behind", label: "腕を後ろで組む", tag: "hands behind back", nl: "with hands clasped behind the back", iconId: "pose-behind" }
        ]
      }
    ],

    /* ===== 構図（後から増量しやすい配列設計） ===== */
    composition: [
      {
        id: "composition", label: "構図", multi: false,
        parts: [
          { id: "comp-fullbody", label: "全身", tag: "full body", nl: "a full body shot", iconId: "comp-fullbody" },
          { id: "comp-knees", label: "膝上", tag: "knees up", nl: "a knees-up shot", iconId: "comp-knees" },
          { id: "comp-bust", label: "バストアップ", tag: "bust", nl: "a bust shot", iconId: "comp-bust" },
          { id: "comp-face", label: "顔アップ", tag: "face focus, portrait", nl: "a face-focused portrait", iconId: "comp-face" },
          { id: "comp-highangle", label: "俯瞰", tag: "high angle, from above", nl: "a high-angle shot from above", iconId: "comp-highangle" },
          { id: "comp-lowangle", label: "アオリ", tag: "low angle, from below", nl: "a low-angle shot from below", iconId: "comp-lowangle" },
          { id: "comp-profile", label: "横顔", tag: "profile, side view", nl: "a profile side view", iconId: "comp-profile" },
          { id: "comp-back", label: "後ろ姿", tag: "back view, from behind", nl: "a back view from behind", iconId: "comp-back" }
        ]
      }
    ],

    /* ===== 背景・光 ===== */
    background: [
      {
        id: "background", label: "背景", multi: false,
        parts: [
          { id: "bg-studio", label: "スタジオ", tag: "studio background, plain", nl: "a plain studio background", iconId: "bg-studio" },
          { id: "bg-city", label: "都市", tag: "city, urban", nl: "a city background", iconId: "bg-city" },
          { id: "bg-nature", label: "自然", tag: "nature, outdoors", nl: "a nature background", iconId: "bg-nature" },
          { id: "bg-room", label: "室内", tag: "indoor, room", nl: "an indoor room background", iconId: "bg-room" },
          { id: "bg-school", label: "学校", tag: "school", nl: "a school background", iconId: "bg-school" },
          { id: "bg-gradient", label: "グラデーション", tag: "gradient background", nl: "a gradient background", iconId: "bg-gradient" },
          { id: "bg-space", label: "宇宙", tag: "space, stars", nl: "a space background", iconId: "bg-space" },
          { id: "bg-cafe", label: "カフェ", tag: "cafe", nl: "a cafe background", iconId: "bg-cafe" }
        ]
      },
      {
        id: "lighting", label: "ライティング", multi: false,
        parts: [
          { id: "light-soft", label: "柔光", tag: "soft lighting", nl: "soft lighting", iconId: "light-soft" },
          { id: "light-sun", label: "太陽光", tag: "sunlight, natural light", nl: "bright sunlight", iconId: "light-sun" },
          { id: "light-neon", label: "ネオン", tag: "neon lighting", nl: "neon lighting", iconId: "light-neon" },
          { id: "light-candle", label: "キャンドル", tag: "candlelight, warm", nl: "warm candlelight", iconId: "light-candle" },
          { id: "light-studio", label: "スタジオ光", tag: "studio lighting", nl: "studio lighting", iconId: "light-studio" },
          { id: "light-back", label: "逆光", tag: "backlighting", nl: "backlighting", iconId: "light-back" },
          { id: "light-moon", label: "月光", tag: "moonlight", nl: "moonlight", iconId: "light-moon" },
          { id: "light-window", label: "窓光", tag: "window light", nl: "soft window light", iconId: "light-window" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
   * Negative 自動プリセット
   *   generic      : 常に含める（低画質・崩れ回避の汎用ネガティブ）
   *   photo        : 実写モード時に追加（イラスト/アニメ/3D 回避）
   *   illustration : イラストモード時に追加（実写/写真/リアル 回避）
   * 出力はタグ系・自然言語系それぞれに適した書式で app.js が組み立てる。
   * ------------------------------------------------------------------ */
  negative: {
    generic: [
      "low quality", "worst quality", "lowres", "blurry", "jpeg artifacts",
      "bad anatomy", "bad proportions", "bad hands", "missing fingers",
      "extra fingers", "fused fingers", "deformed", "disfigured",
      "mutated hands", "poorly drawn face", "poorly drawn hands",
      "ugly", "duplicate", "watermark", "signature", "text", "logo",
      "cropped", "out of frame"
    ],

    photo: [
      "anime", "cartoon", "3d", "cgi", "3d render", "illustration",
      "painting", "drawing", "cel shading", "digital art", "sketch",
      "watercolor", "oil painting", "flat color", "pixel art"
    ],

    illustration: [
      "photorealistic", "raw photo", "realistic", "photograph", "photo",
      "dslr", "real life", "hyperrealistic", "cinematic photo"
    ]
  }
};
