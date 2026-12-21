/* =============================================================
   ページの動き
   1. 開いた瞬間の演出（灯り → 線 → 色 → 絵が浮かぶ）
   2. 最初の画面のスクロール（絵が速さを変えて流れ、1 枚に集まる）
   3. 作品の章を組み立てる
   4. 作品を大きく見る
   ============================================================= */

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = matchMedia("(max-width: 720px)").matches;
const flat = window.CHAPTERS.flatMap((c) => c.works.map((w) => ({ ...w, year: c.year })));

const src = (id, big) => `img/works/${id}${big ? "" : "-m"}.webp`;
const processStages = [
  ...[
    "色と筆の試し描き",
    "空と地面の色を置く",
    "背景の色面を広げる",
    "空と草地の形を描く",
    "山の位置と色を加える",
    "色を重ねて景色をつくる",
    "背景の色を調整する",
    "山肌と草地を描き込む",
    "色の層を重ねる",
    "背景の細部を加える",
    "鹿の位置を決める",
    "鹿の形を描き起こす",
    "地面の流れを描き加える",
    "川辺の線を描き込む",
    "川辺の色と形を整える",
    "鹿と背景の色を調整する",
    "植物と手前の形を加える",
    "モチーフを描き込む",
    "植物の葉を描き加える",
    "角と葉の形を加える",
    "画面の細部を整える",
    "最後の色と線を加える",
    "完成直前の様子",
  ].map((caption, i) => [`step-${String(i + 1).padStart(2, "0")}`, caption, `プロセス ${i + 1}: ${caption}`]),
  ["finished", "完成", "「まだねむらない」"],
];

function setupProcessNote() {
  const range = document.querySelector("[data-process-range]");
  if (!range) return;

  const image = document.querySelector("[data-process-image]");
  const caption = document.querySelector("[data-process-caption]");
  const count = document.querySelector("[data-process-count]");
  const loaderStages = [...document.querySelectorAll("[data-loader-stage]")];
  range.max = String(processStages.length - 1);

  const update = () => {
    const index = Number(range.value);
    const [id, label, alt] = processStages[index];
    image.classList.add("is-changing");
    image.addEventListener("load", () => image.classList.remove("is-changing"), { once: true });
    image.src = `img/process/2026-11-06/${id}.webp`;
    image.alt = alt;
    caption.textContent = label;
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${processStages.length}`;
    range.setAttribute("aria-valuetext", label);
    if (loaderStages.length) {
      const activeStage = Math.min(loaderStages.length - 1, Math.floor(index * loaderStages.length / processStages.length));
      loaderStages.forEach((stage, i) => stage.classList.toggle("is-active", i === activeStage));
    }
  };

  range.addEventListener("input", update);
  image.addEventListener("load", () => image.classList.remove("is-changing"), { once: true });
}

const CLOUD =
  '<svg class="cloud" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M0 60V34C28.6 4 101.4 4 130 34C160.8 4 239.2 4 270 34C298.6 4 371.4 4 400 34C433 4 517 4 550 34C576.4 4 643.6 4 670 34C700.8 4 779.2 4 810 34C837.72 4 908.28 4 936 34C963.28 4 1032.72 4 1060 34C1090.8 4 1169.2 4 1200 34V60z"/>' +
  "</svg>";
const COLLECTIONS = [
  { id: "oil", title: "油絵", pattern: "sky" },
  { id: "watercolor", title: "水彩・アクリル", pattern: "mustard" },
  { id: "design", title: "デザイン", pattern: "vermilion" },
  { id: "drawing", title: "デッサン", pattern: "night" },
  { id: "print", title: "立体・版画", pattern: "night" },
];

/* ---- 1. 開いた瞬間の演出 ---- */
function opening() {
  const body = document.body;
  const finish = () => body.classList.add("is-lit", "is-done");
  if (reduced) return finish();

  const timers = [
    setTimeout(() => body.classList.add("is-lit"), 350),
    setTimeout(() => body.classList.add("is-done"), 3000),
  ];
  // 待ちたくない人のために、どこかを押せばすぐ終わる
  const skip = () => {
    timers.forEach(clearTimeout);
    finish();
  };
  addEventListener("pointerdown", skip, { once: true });
  addEventListener("keydown", skip, { once: true });
  addEventListener("wheel", skip, { once: true, passive: true });
  addEventListener("touchmove", skip, { once: true, passive: true });
}

/* ---- 線がふるえる（手描きのアニメーションのような動き） ---- */
function boil() {
  if (reduced) return;
  const noise = document.getElementById("boilNoise");
  const hero = document.querySelector(".hero");
  let seed = 1;
  setInterval(() => {
    if (scrollY > hero.offsetHeight) return;
    seed = (seed % 4) + 1;
    noise.setAttribute("seed", seed);
  }, 170);
}

/* ---- 降ってくる星 ---- */
const STAR_COLORS = ["#f8edd6", "#f8edd6", "#e9ad2d", "#74d4e4"];

function stars() {
  const wrap = document.getElementById("stars");
  const count = narrow ? 16 : 30;
  const rand = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.textContent = Math.random() < 0.5 ? "★" : "☆";
    const dur = rand(9, 20);
    s.style.left = `${rand(0, 98)}%`;
    s.style.fontSize = `${rand(12, narrow ? 26 : 34)}px`;
    s.style.color = STAR_COLORS[i % STAR_COLORS.length];
    s.style.opacity = rand(0.45, 0.95).toFixed(2);
    s.style.setProperty("--dur", `${dur}s`);
    // 開いたときから画面中に散らばっているように、途中から始める
    s.style.setProperty("--delay", `${-rand(0, dur)}s`);
    s.style.setProperty("--drift", `${rand(-12, 12)}vw`);
    s.style.setProperty("--spin", `${rand(-200, 200)}deg`);
    if (reduced) s.style.top = `${rand(2, 95)}%`;
    wrap.append(s);
  }
}

/* ---- 2. 最初の画面のスクロール ---- */
const FLOATS = [
  // id, left, top, 幅, 流れる速さ
  { id: "cube", x: 2, y: 22, w: 18, speed: 1.1 },
  { id: "lotus", x: 2, y: 72, w: 25, speed: 1.15 },
  { id: "tropical", x: 70, y: 74, w: 27, speed: 1.5 },
  { id: "apple", x: 5, y: 120, w: 17, speed: 1.9 },
  { id: "horse", x: 76, y: 136, w: 17, speed: 1.75 },
  { id: "two", x: 18, y: 158, w: 23, speed: 1.05 },
  { id: "butterfly", x: 56, y: 170, w: 24, speed: 1.6 },
];

function setupHero() {
  const wrap = document.getElementById("floats");
  const finale = document.getElementById("finale");
  const hero = document.querySelector(".hero");
  const center = document.querySelector(".hero__center");
  const moon = document.querySelector(".hero__moon");
  const glow = document.querySelector(".hero__glow");
  const wipe = hero.querySelector(".hero__wipe");
  if (reduced) return;

  const items = FLOATS.map((f, i) => {
    const [w, h] = window.SIZES[f.id];
    const el = document.createElement("div");
    el.className = "float";
    const width = narrow ? f.w * 1.7 : f.w;
    el.style.left = `${narrow ? Math.min(f.x, 100 - width - 3) : f.x}vw`;
    el.style.top = `${narrow ? f.y + 16 : f.y}svh`;
    el.style.width = `${width}vw`;
    el.innerHTML = `<img src="${src(f.id)}" alt="" width="${w}" height="${h}" style="transition-delay:${i * 0.12}s">`;
    wrap.append(el);
    return { el, speed: f.speed };
  });

  finale.src = src("koi", true);

  const ease = (t) => t * t * (3 - 2 * t);
  const clamp = (t) => Math.min(1, Math.max(0, t));
  let ticking = false;

  const draw = () => {
    ticking = false;
    const range = hero.offsetHeight - innerHeight;
    const p = clamp(scrollY / range);
    const vh = innerHeight;

    items.forEach(({ el, speed }) => {
      el.style.transform = `translate3d(0, ${-p * vh * 2.1 * speed}px, 0)`;
    });

    center.style.transform = `translateY(${-p * vh * 0.5}px) scale(${1 - p * 0.18})`;
    center.style.opacity = clamp(1 - (p - 0.3) / 0.22);
    moon.style.transform = `translateY(${p * vh * 0.32}px)`;
    glow.style.transform = `translateY(${p * vh * 0.32}px)`;
    const wipeProgress = ease(clamp((p - 0.70) / 0.30));
    wipe.style.transform = `translateY(${(1 - wipeProgress) * 100}%)`;

    // 見せたい 1 枚に、視線を集める
    const f = ease(clamp((p - 0.58) / 0.36));
    finale.style.opacity = clamp((p - 0.56) / 0.1);
    finale.style.transform = `translate(-50%, -50%) scale(${0.3 + f * 0.7})`;
  };

  const request = () => {
    if (!ticking) requestAnimationFrame(draw);
    ticking = true;
  };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  draw();
}

/* ---- 3. 作品の章を組み立てる ---- */
function plaqueHTML(w) {
  const meta = [w.tech, w.size].filter(Boolean).join(" / ");
  const title = w.title.replace(/([\u3040-\u30ff]+)/g, '<span class="plaque__kana">$1</span>');
  const metaHTML = meta ? `<span class="plaque__meta">${meta}</span>` : "";
  const yearHTML = w.year ? `<span class="plaque__year">${w.year}</span>` : "";
  return `<figcaption class="plaque"><b>${title}</b>${metaHTML}${yearHTML}</figcaption>`;
}

function workHTML(w) {
  const [iw, ih] = window.SIZES[w.id];
  const steps = w.steps
    ? `<label class="steps">
         <span class="steps__label">プロセス</span>
         <input class="steps__range" type="range" min="0" max="${w.steps.length - 1}"
                value="${w.steps.length - 1}" data-step-ids="${w.steps.join("|")}"
                aria-label="${w.title}のプロセス" aria-valuetext="${w.steps.length} / ${w.steps.length}">
         <span class="steps__count" data-step-count>${String(w.steps.length).padStart(2, "0")} / ${String(w.steps.length).padStart(2, "0")}</span>
       </label>`
    : "";
  const midWidth = Math.round((iw * 1200) / Math.max(iw, ih, 1200));
  return `<figure class="work reveal${w.fitSteps ? " work--fit-process" : ""}" data-id="${w.id}" style="--ratio:${iw / ih};--max:${Math.round(iw * 1.7)}px">
    <button class="work__open" type="button" aria-label="${w.title}を大きく見る">
      <img src="${src(w.id)}" srcset="${src(w.id)} ${midWidth}w, ${src(w.id, true)} ${iw}w"
           sizes="(max-width: 720px) 100vw, 90vw" width="${iw}" height="${ih}" alt="${w.title}" loading="lazy">
    </button>
    ${plaqueHTML(w)}
    ${steps}
  </figure>`;
}

function buildChapters() {
  const root = document.getElementById("chapters");
  root.innerHTML = COLLECTIONS.map((collection) => {
    const works = galleryOrder(flat.filter((work) => work.category === collection.id));
    const artworkList = works.length
      ? galleryRowsHTML(works)
      : '<p class="chapter__empty">このカテゴリには作品がまだ登録されていません</p>';
    return `<section class="chapter chapter--${collection.pattern}" id="${collection.id}" aria-label="${collection.title}の作品">
      <header class="chapter__heading">
        ${CLOUD}
        <h2 class="chapter__year">${collection.title}</h2>
      </header>
      <div class="chapter__works">${CLOUD}${artworkList}</div>
    </section>`;
  }).join("");

  document.querySelector(".process-note").insertAdjacentHTML("afterbegin", CLOUD);
  document.querySelector(".me").insertAdjacentHTML("afterbegin", CLOUD);

  root.addEventListener("click", (e) => {
    const open = e.target.closest(".work__open");
    if (open) showLightbox(flat.findIndex((w) => w.id === open.closest(".work").dataset.id), open);
  });
  root.addEventListener("input", (e) => {
    const range = e.target.closest("[data-step-ids]");
    if (range) changeStep(range);
  });

  const seen = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        seen.unobserve(e.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  root.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
}

function galleryRowsHTML(works) {
  const rows = [];
  for (let index = 0; index < works.length;) {
    rows.push(`<div class="works-row works-row--single">${workHTML(works[index])}</div>`);
    index += 1;
    const pair = works.slice(index, index + 2);
    if (pair.length) rows.push(`<div class="works-row works-row--pair">${pair.map(workHTML).join("")}</div>`);
    index += pair.length;
  }
  return rows.join("");
}

/* 指定した作品同士の表示位置を入れ替える */
function galleryOrder(works) {
  const horizontal = works.filter((work) => window.SIZES[work.id][0] / window.SIZES[work.id][1] >= 1.08);
  const vertical = works.filter((work) => window.SIZES[work.id][0] / window.SIZES[work.id][1] < 1.08);
  const ordered = [];
  while (horizontal.length && vertical.length) ordered.push(horizontal.shift(), vertical.shift());
  ordered.push(...horizontal, ...vertical);

  for (const [firstId, secondId] of [["koi", "fern"], ["horse", "two"], ["basket", "curtain"]]) {
    const first = ordered.findIndex((work) => work.id === firstId);
    const second = ordered.findIndex((work) => work.id === secondId);
    if (first !== -1 && second !== -1) [ordered[first], ordered[second]] = [ordered[second], ordered[first]];
  }
  return ordered;
}

function changeStep(range) {
  const figure = range.closest(".work");
  const img = figure.querySelector(".work__open img");
  const ids = range.dataset.stepIds.split("|");
  const index = Number(range.value);
  const id = ids[index];
  const [w, h] = window.SIZES[id];
  img.removeAttribute("srcset");
  img.src = src(id, true);
  img.width = w;
  img.height = h;
  figure.dataset.shown = id;
  figure.querySelector("[data-step-count]").textContent = `${String(index + 1).padStart(2, "0")} / ${String(ids.length).padStart(2, "0")}`;
  range.setAttribute("aria-valuetext", `${index + 1} / ${ids.length}`);
}

/* ---- 4. 作品を大きく見る ---- */
const lb = document.getElementById("lb");
const stage = document.getElementById("lbStage");
const lbImg = document.getElementById("lbImg");
let current = 0;
let returnTo = null;

function setZoom(on, e) {
  stage.classList.toggle("is-zoom", on);
  if (on) moveZoom(e);
  else lbImg.style.transform = "";
}
function moveZoom(e) {
  const box = stage.getBoundingClientRect();
  const x = ((e.clientX - box.left) / box.width - 0.5) * -100;
  const y = ((e.clientY - box.top) / box.height - 0.5) * -100;
  lbImg.style.transform = `scale(2.4) translate(${x * 0.6}%, ${y * 0.6}%)`;
}

function render() {
  const w = flat[current];
  const shown = document.querySelector(`.work[data-id="${w.id}"]`)?.dataset.shown || w.id;
  setZoom(false);
  lbImg.src = src(shown, true);
  lbImg.alt = w.title;
  document.getElementById("lbCap").textContent = [w.title, w.tech, w.size, w.year].filter(Boolean).join(" / ");
}
function showLightbox(i, from) {
  current = i;
  returnTo = from;
  render();
  lb.showModal();
}
function step(d) {
  current = (current + d + flat.length) % flat.length;
  render();
}

document.getElementById("lbClose").addEventListener("click", () => lb.close());
document.getElementById("lbPrev").addEventListener("click", () => step(-1));
document.getElementById("lbNext").addEventListener("click", () => step(1));
stage.addEventListener("click", (e) => setZoom(!stage.classList.contains("is-zoom"), e));
stage.addEventListener("pointermove", (e) => {
  if (stage.classList.contains("is-zoom")) moveZoom(e);
});
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
lb.addEventListener("close", () => returnTo?.focus());

/* ---- 連絡先 ---- */
function contact() {
  const { form, instagram } = window.SITE;
  const links = [];
  if (form) links.push(`<a href="${form}" target="_blank" rel="noopener">フォームから連絡する</a>`);
  if (instagram) links.push(`<a href="https://www.instagram.com/${instagram}/" target="_blank" rel="noopener">Instagram</a>`);
  document.getElementById("contactLinks").innerHTML = links.join("") || "<p>連絡先は準備中です</p>";
}

buildChapters();
setupProcessNote();
stars();
setupHero();
contact();
boil();
opening();
