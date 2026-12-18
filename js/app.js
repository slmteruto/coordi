// 옷장 코디 SPA — 해시 라우팅
// #home | #list | #list/<카테고리> | #outfits | #outfits/<계절> | #analysis | #analysis/<날짜>

const $app = document.getElementById("app");
const $title = document.getElementById("pageTitle");
const $back = document.getElementById("backBtn");

const ITEM_BY_ID = Object.fromEntries(WARDROBE_ITEMS.map((i) => [i.id, i]));
const CAT_BY_KEY = Object.fromEntries(WARDROBE_CATEGORIES.map((c) => [c.key, c]));
const SEASON_BY_KEY = Object.fromEntries(WARDROBE_SEASONS.map((s) => [s.key, s]));

// 한국어 색 이름 → 표시용 색상 (칩의 색 점)
const COLOR_MAP = {
  블랙: "#222", 화이트: "#fff", 그레이: "#9a9a9a", 차콜: "#4a4a4a", 연차콜: "#6e6e6e",
  네이비: "#2b3a5c", 다크네이비: "#1e2a44", 연네이비: "#5b6f94",
  브라운: "#7a5c43", 딥브라운: "#5a4330", 연브라운: "#a98d6f",
  베이지: "#d6c5a8", 멜란지베이지: "#cfc2ac", 아이보리: "#f1ead9", 오트밀: "#e3dccb",
  올리브: "#6b6b47", 올리브그레이: "#7a7a63", 연올리브: "#8f8f6b", "진한 올리브": "#55552f",
  카키: "#8a7f58", 세이지그린: "#9aa58a", 그린: "#4f6b4f",
  코요테: "#b08d5f", 머쉬룸: "#bcae9a", 버건디: "#6d2f3c", 리드그레이: "#8c8f94",
  진청: "#2a3a55", 중청: "#4a6285", 연청: "#8aa3c0", 흑청: "#33373f", 블랙워싱: "#3a3d42",
  레드: "#b43a2e", 주황: "#d07030", 타우페: "#9b8676", Panna: "#efe8d8", 체크: null,
};

function colorDot(name) {
  const hex = COLOR_MAP[name.trim()];
  if (!hex) return "";
  return `<span class="dot" style="background:${hex}"></span>`;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// 이미지가 아직 없으면 플레이스홀더(카테고리 약어 텍스트)로 대체
function thumbHTML(item, cls = "thumb") {
  const icon = CAT_BY_KEY[item?.category]?.icon || "ITEM";
  if (!item || !item.img) {
    return `<div class="${cls} placeholder">${icon}</div>`;
  }
  return `<img class="${cls}" src="${esc(withV(item.img))}" alt="${esc(item.name)}" loading="lazy"
    onerror="this.outerHTML='<div class=\\'${cls} placeholder\\'>${icon}</div>'">`;
}

function navigate(hash) { location.hash = hash; }

// 이미지 캐시버스터: 사진을 교체/보정했을 때 숫자를 올리면 모든 기기에서 새로 받아온다
const ASSET_V = 2;
function withV(src) { return `${src}?v=${ASSET_V}`; }

// ---------- 화면들 ----------
function renderHome() {
  setChrome("옷장 코디", null);
  const counts = {
    items: WARDROBE_ITEMS.length,
    outfits: WARDROBE_OUTFITS.length,
    analysis: WARDROBE_ANALYSIS.length,
  };
  $app.innerHTML = `
    <div class="home-hero">
      <div class="hello">오늘 뭐 입지?</div>
      <div class="sub">아메카지 · 헤리티지 미니멀 옷장</div>
    </div>
    <div class="menu-list">
      <button class="menu-card" data-go="list">
        <div class="icon">LIST</div>
        <div>
          <div class="label">리스트 확인</div>
          <div class="desc">카테고리별 아이템 ${counts.items}개</div>
        </div>
        <div class="arrow">›</div>
      </button>
      <button class="menu-card" data-go="outfits">
        <div class="icon">CODI</div>
        <div>
          <div class="label">추천 코디</div>
          <div class="desc">계절별 추천 ${counts.outfits}개</div>
        </div>
        <div class="arrow">›</div>
      </button>
      <button class="menu-card" data-go="analysis">
        <div class="icon">DATA</div>
        <div>
          <div class="label">아이템 분석</div>
          <div class="desc">날짜별 분석 ${counts.analysis}건</div>
        </div>
        <div class="arrow">›</div>
      </button>
    </div>`;
  $app.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => navigate(el.dataset.go))
  );
}

function renderCategoryGrid() {
  setChrome("리스트 확인", "home");
  const tiles = WARDROBE_CATEGORIES.map((c) => {
    const n = WARDROBE_ITEMS.filter((i) => i.category === c.key).length;
    return `
      <button class="tile" data-go="list/${c.key}">
        <div class="t-icon">${c.icon}</div>
        <div class="t-label">${c.label}</div>
        <div class="t-count">${n}개</div>
      </button>`;
  }).join("");
  $app.innerHTML = `<div class="grid-2">${tiles}</div>`;
  $app.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => navigate(el.dataset.go))
  );
}

// 색상 정렬용 그룹 (밝은 색 → 어두운 색 순)
const COLOR_GROUPS = [
  { label: "화이트", match: ["화이트", "Panna"] },
  { label: "아이보리·오트밀", match: ["아이보리", "오트밀"] },
  { label: "베이지", match: ["베이지", "멜란지베이지", "머쉬룸", "타우페"] },
  { label: "브라운", match: ["브라운", "딥브라운", "연브라운", "코요테"] },
  { label: "올리브·카키", match: ["올리브", "올리브그레이", "연올리브", "진한 올리브", "카키"] },
  { label: "그린", match: ["그린", "세이지그린"] },
  { label: "네이비", match: ["네이비", "다크네이비", "연네이비"] },
  { label: "청(데님)", match: ["진청", "중청", "연청", "흑청", "블랙워싱"] },
  { label: "그레이·차콜", match: ["그레이", "리드그레이", "차콜", "연차콜"] },
  { label: "블랙", match: ["블랙"] },
  { label: "레드·버건디", match: ["레드", "버건디", "주황"] },
  { label: "기타", match: [] },
];

function colorGroupLabel(item) {
  const first = (item.color || "").split(/[,/]/)[0].trim();
  const g = COLOR_GROUPS.find((g) => g.match.includes(first));
  return g ? g.label : "기타";
}

const SORT_MODES = [
  { key: "sub", label: "분류" },
  { key: "color", label: "색상" },
  { key: "brand", label: "브랜드" },
];
let listSortMode = "sub";

function renderItemList(catKey) {
  const cat = CAT_BY_KEY[catKey];
  if (!cat) return renderCategoryGrid();
  setChrome(cat.label, "list");

  const items = WARDROBE_ITEMS.filter((i) => i.category === catKey);

  // 정렬 모드에 따라 { 그룹제목: 아이템[] } 목록 생성
  let groups;
  if (listSortMode === "color") {
    groups = COLOR_GROUPS.map((g) => [g.label, items.filter((i) => colorGroupLabel(i) === g.label)]);
  } else if (listSortMode === "brand") {
    const brands = [...new Set(items.map((i) => i.brand))].sort((a, b) => a.localeCompare(b, "ko"));
    groups = brands.map((b) => [b, items.filter((i) => i.brand === b)]);
  } else {
    const subs = [...new Set(items.map((i) => i.sub))];
    groups = subs.map((s) => [s, items.filter((i) => i.sub === s)]);
  }
  groups = groups.filter(([, g]) => g.length);

  const sortBar = `
    <div class="sort-bar">
      ${SORT_MODES.map(
        (m) => `<button class="sort-btn${m.key === listSortMode ? " active" : ""}" data-sort="${m.key}">${m.label}</button>`
      ).join("")}
    </div>`;

  const body = groups
    .map(([title, group]) => {
      const cards = group.map((i) => itemCardHTML(i)).join("");
      const heading =
        groups.length > 1 ? `<div class="sub-heading">${esc(title)} · ${group.length}</div>` : "";
      return heading + cards;
    })
    .join("");

  $app.innerHTML = sortBar + body;
  $app.querySelectorAll("[data-sort]").forEach((el) =>
    el.addEventListener("click", () => {
      listSortMode = el.dataset.sort;
      renderItemList(catKey);
    })
  );
}

function itemCardHTML(i) {
  const colors = i.color
    ? i.color.split(/[,/]/).map((c) => c.trim()).filter(Boolean)
    : [];
  const colorChips = colors
    .map((c) => `<span class="chip">${colorDot(c)}${esc(c)}</span>`)
    .join("");
  const fitChip = i.fit ? `<span class="chip">${esc(i.fit)}</span>` : "";
  const note = i.note ? `<div class="note">${esc(i.note)}</div>` : "";
  return `
    <div class="item-card">
      ${thumbHTML(i)}
      <div class="item-info">
        <div class="brand">${esc(i.brand)}</div>
        <div class="name">${esc(i.name)}</div>
        <div class="meta">${colorChips}${fitChip}</div>
        ${note}
      </div>
    </div>`;
}

function renderSeasonGrid() {
  setChrome("추천 코디", "home");
  const rows = WARDROBE_SEASONS.map((s) => {
    const n = WARDROBE_OUTFITS.filter((o) => o.season === s.key).length;
    return `
      <button class="menu-card" data-go="outfits/${s.key}">
        <div class="icon">${s.icon}</div>
        <div>
          <div class="label">${s.label}</div>
          <div class="desc">코디 ${n}개 · ${s.desc}</div>
        </div>
        <div class="arrow">›</div>
      </button>`;
  }).join("");
  $app.innerHTML = `<div class="menu-list">${rows}</div>`;
  $app.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => navigate(el.dataset.go))
  );
}

function outfitRowHTML(slotLabel, itemId) {
  const item = ITEM_BY_ID[itemId];
  if (!item) return "";
  return `
    <div class="outfit-row">
      <div class="slot">${slotLabel}</div>
      ${thumbHTML(item, "mini-thumb")}
      <div class="o-item">
        <div class="n">${esc(item.brand)} ${esc(item.name)}</div>
        <div class="c">${esc(item.color)}${item.fit ? " · " + esc(item.fit) : ""}</div>
      </div>
    </div>`;
}

// 코디 요약 한 줄: 아우터 + 상의 + 하의 + 신발 + 악세사리 순
function outfitSummary(o) {
  const names = [o.outer, o.top, o.bottom, o.shoes, ...(o.acc || [])]
    .map((id) => ITEM_BY_ID[id]?.name)
    .filter(Boolean);
  return names.join(" + ");
}

// 코디의 상한 온도 (temp 문자열의 마지막 숫자, 예: "-10~0도" → 0)
// "이 온도 이하로 떨어지면 입는 코디" 기준으로 구간을 나눈다
function maxTempOf(o) {
  const m = (o.temp || "").match(/-?\d+/g);
  return m ? parseInt(m[m.length - 1], 10) : 99;
}

function renderOutfits(seasonKey) {
  const season = SEASON_BY_KEY[seasonKey];
  if (!season) return renderSeasonGrid();
  setChrome(`${season.label} 코디`, "outfits");

  let outfits = WARDROBE_OUTFITS.filter((o) => o.season === seasonKey);
  if (!outfits.length) {
    $app.innerHTML = `<div class="empty">아직 ${season.label} 코디가 없어요</div>`;
    return;
  }

  // 겨울: 상한 온도 기준 따뜻한 코디부터 정렬하고 5도 단위 구분선을 넣는다
  const useTempBands = seasonKey === "winter";
  if (useTempBands) {
    outfits = [...outfits].sort((a, b) => maxTempOf(b) - maxTempOf(a));
  }

  let lastBand = null;
  const rows = outfits
    .map((o) => {
      let divider = "";
      if (useTempBands) {
        const band = Math.ceil(maxTempOf(o) / 5) * 5; // 2~5도 → 5도 이하, 0도 → 0도 이하
        if (band !== lastBand) {
          lastBand = band;
          divider = `<div class="temp-divider">${band}도 이하</div>`;
        }
      }
      return `${divider}
      <button class="outfit-summary" data-go="outfits/${seasonKey}/${o.id}">
        <div class="outfit-head">
          <div class="o-title">${esc(o.title)}</div>
          <div class="o-temp">${esc(o.temp)}</div>
        </div>
        <div class="o-items">${esc(outfitSummary(o))}</div>
      </button>`;
    })
    .join("");
  $app.innerHTML = `<div class="season-desc">${season.desc} 추천</div>${rows}`;
  $app.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => navigate(el.dataset.go))
  );
}

// 코디 완성 이미지 한 장: img/outfits/<코디id>.jpg
// 코디 추천 시 아이템 사진을 합성해 만든 이미지를 이 경로에 넣으면 표시됨
function outfitImageHTML(o) {
  const src = o.img || `img/outfits/${o.id}.jpg`;
  return `
    <div class="outfit-hero">
      <img src="${esc(withV(src))}" alt="${esc(o.title)}" loading="lazy"
        onerror="this.outerHTML='<div class=\\'ph\\'>코디 이미지 준비중</div>'">
    </div>`;
}

function renderOutfitDetail(seasonKey, outfitId) {
  const season = SEASON_BY_KEY[seasonKey];
  const o = WARDROBE_OUTFITS.find((x) => x.id === outfitId && x.season === seasonKey);
  if (!season || !o) return renderOutfits(seasonKey);
  setChrome(esc(o.title), `outfits/${seasonKey}`);

  // 표기 순서: 아우터 + 상의 + 하의 + 양말 + 신발 + 악세사리(가방/머플러)
  const accRows = (o.acc || [])
    .map((id) => {
      const slot = ITEM_BY_ID[id]?.category === "bag" ? "가방" : "머플러";
      return outfitRowHTML(slot, id);
    })
    .join("");
  const socksRow = o.socks
    ? `<div class="outfit-row">
         <div class="slot">양말</div>
         <div class="mini-thumb placeholder">SOCK</div>
         <div class="o-item"><div class="n">${esc(o.socks)}</div></div>
       </div>`
    : "";
  $app.innerHTML = `
    ${outfitImageHTML(o)}
    <div class="outfit-card">
      <div class="outfit-head">
        <div class="o-title">${esc(o.title)}</div>
        <div class="o-temp">${esc(o.temp)}</div>
      </div>
      ${o.outer ? outfitRowHTML("아우터", o.outer) : ""}
      ${o.top ? outfitRowHTML("상의", o.top) : ""}
      ${o.bottom ? outfitRowHTML("하의", o.bottom) : ""}
      ${socksRow}
      ${o.shoes ? outfitRowHTML("신발", o.shoes) : ""}
      ${accRows}
      ${o.note ? `<div class="outfit-note">${esc(o.note)}</div>` : ""}
    </div>`;
}

function sortedAnalysis() {
  return [...WARDROBE_ANALYSIS].sort((a, b) => b.date.localeCompare(a.date));
}

function renderAnalysisList() {
  setChrome("아이템 분석", "home");
  const entries = sortedAnalysis();
  if (!entries.length) {
    $app.innerHTML = `<div class="empty">아직 분석이 없어요<br>data/analysis.js에 추가하면 여기 떠요</div>`;
    return;
  }
  $app.innerHTML = entries
    .map(
      (a) => `
      <button class="analysis-item" data-go="analysis/${a.date}">
        <div class="a-date">${a.date}</div>
        <div class="a-title">${esc(a.title)}</div>
        <div class="a-summary">${esc(a.summary)}</div>
      </button>`
    )
    .join("");
  $app.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => navigate(el.dataset.go))
  );
}

function renderAnalysisDetail(date) {
  const entry = WARDROBE_ANALYSIS.find((a) => a.date === date);
  if (!entry) return renderAnalysisList();
  setChrome("분석 상세", "analysis");
  const sections = (entry.sections || [])
    .map(
      (s) => `
      <div class="analysis-section">
        <h3>${esc(s.heading)}</h3>
        <ul>${s.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      </div>`
    )
    .join("");
  $app.innerHTML = `
    <div class="analysis-detail">
      <div class="a-date">${entry.date}</div>
      <h2>${esc(entry.title)}</h2>
      <div class="a-summary">${esc(entry.summary)}</div>
      ${sections}
    </div>`;
}

// ---------- 라우터 ----------
let backTarget = null;

function setChrome(title, back) {
  $title.textContent = title;
  backTarget = back;
  $back.classList.toggle("hidden", back === null);
  window.scrollTo(0, 0);
}

$back.addEventListener("click", () => {
  if (backTarget !== null) navigate(backTarget);
});

function route() {
  const [page, param, param2] = location.hash.replace(/^#/, "").split("/");
  switch (page) {
    case "list":
      param ? renderItemList(param) : renderCategoryGrid();
      break;
    case "outfits":
      param2 ? renderOutfitDetail(param, param2) : param ? renderOutfits(param) : renderSeasonGrid();
      break;
    case "analysis":
      param ? renderAnalysisDetail(param) : renderAnalysisList();
      break;
    default:
      renderHome();
  }
}

window.addEventListener("hashchange", route);
route();
