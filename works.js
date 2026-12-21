/* =============================================================
   作品データ（ここを編集します）
   -------------------------------------------------------------
   title … タイトル。いまは絵を見て付けた仮の名前です
   category … 分類（oil / watercolor / design / drawing / print）
   tech  … 技法（例: 油彩）。空なら出ません
   size  … サイズ（例: F30）。空なら出ません
   steps … 描き進めた途中の画像。古い順に並べます。最後は完成画像にします
   fitSteps … プロセス画像の幅を完成画像に合わせます

   画像を増やしたら img/works/ に WebP を置き、sizes.js に寸法を追加してください。
   ============================================================= */

window.SITE = {
  form: "https://docs.google.com/forms/d/e/1FAIpQLScLKrOlOwVtysWmeEJaTwexQGllFhhjqt93CY9obmPW05zYfw/viewform",  // Google フォームの回答用 URL
  instagram: "",  // Instagram のユーザー名（@ は付けない）
};

window.CHAPTERS = [
  {
    year: "2026",
    wall: "sky",
    works: [
      { id: "oil-2026-09-13", title: "キリンとショベル", category: "oil", size: "", steps: ["oil-2026-09-13-01", "oil-2026-09-13-02", "oil-2026-09-13-03", "oil-2026-09-13-04", "oil-2026-09-13"] },
      { id: "tropical", title: "ものものサーカス", category: "oil", tech: "", size: "", fitSteps: true, steps: ["tropical-1", "tropical-2", "tropical-3", "tropical-4", "tropical-5", "tropical"] },
      { id: "fern", title: "光と甲殻", category: "oil", tech: "", size: "", steps: ["fern-1", "fern-2", "fern-3", "fern"] },
      { id: "river", title: "田舎の川辺", category: "watercolor", tech: "", size: "" },
      { id: "tray", title: "お昼のトレー", category: "watercolor", tech: "", size: "" },
    ],
  },
  {
    year: "2025",
    wall: "mustard",
    works: [
      { id: "apple", title: "かじったりんご", category: "watercolor", tech: "", size: "" },
      { id: "horse", title: "未知", category: "oil", tech: "", size: "" },
      { id: "lamp", title: "風船ランプ", category: "print", tech: "", size: "" },
      { id: "ski", title: "スキー", category: "design", tech: "", size: "" },
    ],
  },
  {
    year: "2024",
    wall: "vermilion",
    works: [
      { id: "koi", title: "憩い", category: "oil", tech: "", size: "" },
      { id: "penguin", title: "ジェットを眺めるペンギン", category: "oil", tech: "", size: "", steps: ["penguin-1", "penguin-2", "penguin-3", "penguin"] },
      { id: "field", title: "有象うぞうぞ", category: "oil", tech: "", size: "" },
      { id: "two", title: "人物画（ふたり）", category: "oil", tech: "", size: "" },
      { id: "basket", title: "かごとほおずき", category: "oil", tech: "", size: "" },
      { id: "bottles", title: "コントロール", category: "oil", tech: "", size: "" },
      { id: "brush", title: "描くという魔法にかけられて", category: "oil", tech: "", size: "" },
      { id: "curtain", title: "滝にホオヅキ", category: "oil", tech: "", size: "" },
      { id: "shelf", title: "回想", category: "oil", tech: "", size: "" },
      { id: "cube", title: "核", category: "design", tech: "", size: "" },
      { id: "sketch", title: "ふたりの素描", category: "drawing", tech: "", size: "" },
      { id: "branch", title: "枯れ枝と柿", category: "watercolor", tech: "", size: "" },
    ],
  },
  {
    year: "2023",
    wall: "night",
    works: [
      { id: "lotus", title: "蓮", category: "oil", tech: "", size: "" },
      { id: "flowers", title: "咲く", category: "oil", tech: "", size: "" },
      { id: "bench", title: "赤いベンチ", category: "oil", tech: "", size: "" },
      { id: "butterfly", title: "蝶の群れ", category: "design", tech: "", size: "" },
      { id: "rabbit", title: "うさぎ", category: "drawing", tech: "", size: "" },
      { id: "star", title: "紙の星", category: "print", tech: "", size: "" },
      { id: "chair", title: "折りたたみ椅子", category: "drawing", tech: "", size: "" },
      { id: "tongs", title: "トング", category: "drawing", tech: "", size: "" },
      { id: "bust", title: "胸像", category: "drawing", tech: "", size: "" },
      { id: "paper", title: "紙と花", category: "drawing", tech: "", size: "" },
      { id: "bird", title: "小鳥", category: "oil", tech: "", size: "" },
      { id: "animals", title: "動物たちと", category: "oil", tech: "", size: "" },
    ],
  },
];
