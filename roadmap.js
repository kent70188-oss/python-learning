/* ===== 我的學習路線（依夢想藍圖 HSCI 整理） ===== */
const ROADMAP = {
  stages: [
    { k: "s1", c: "var(--ch0)", t: "第一階段：把 Python 學穩，做出第一款遊戲", when: "現在～約半年",
      why: "遊戲的核心是「讀取輸入 → 更新狀態 → 輸出畫面」的迴圈。藍圖裡遠端化身的「人類意圖 → AI 控制 → 機器人執行」，本質上是同一個迴圈，只是輸入換成腦波或搖桿、輸出換成機器人動作。做遊戲是用最便宜的方式，練習夢想系統的骨架。",
      ms: ["上完本站第 0～17 課", "上完本站第 18～23 課（字典、class、pygame 觀念）", "在電腦安裝 Python 和 pygame-ce", "做出一款能玩的小遊戲並放上 GitHub"] },
    { k: "s2", c: "var(--ch1)", t: "第二階段：學會「用 AI 做東西」", when: "第一階段之後",
      why: "未來的重點不只是自己寫每一行程式，而是會指揮 AI、設計系統。這對應藍圖近期最值得研究的「AI Agent 與自動化」。",
      ms: ["學會讀寫檔案和 JSON 資料", "用 Python 呼叫一次 AI 模型的 API", "做一個會自己執行小任務的 AI 小工具"] },
    { k: "s3", c: "var(--ch2)", t: "第三階段：機器人與電子（你的優勢）", when: "第二階段之後",
      why: "通訊電子和電氣施工的經驗，正好對應藍圖的「機器人執行層」和通訊中繼。這是很多只會寫程式的人沒有的能力。",
      ms: ["用小型開發板（例如 Arduino、樹莓派類）點亮一顆燈", "用 Python 控制馬達或讀取感測器", "做出一台可以遠端遙控、能回傳畫面的小車（遠端化身的最小版本）"] },
    { k: "s4", c: "var(--ch4)", t: "第四階段：訊號處理與腦機介面入門", when: "前面都順了之後",
      why: "腦機介面的基礎是「把微弱的生理訊號變成指令」，需要濾波、頻率等訊號處理概念。通訊電子背景學這塊會比一般人快。",
      ms: ["學基本的訊號處理（濾波、頻率的概念）", "接觸消費級的腦波感測套件，讀出自己的訊號", "用腦波或肌電訊號控制自己寫的遊戲"] },
  ],
  feas: [
    { lv: "高", c: "var(--ch1)", t: "AI Agent、自動化、機器人", d: "已經在發生，現在就能參與。" },
    { lv: "中", c: "var(--ch2)", t: "腦機介面", d: "技術是真的，但目前主要在醫療試驗階段，美國才剛核准第一個植入式腦機介面的樞紐試驗，還不能上市販售。用在遊戲上還要很久。", src: 1 },
    { lv: "中長期", c: "var(--ch2)", t: "核融合發電", d: "截至 2026 年 11 月，只在實驗室證明可行，還沒有送電到電網；多數業者和美國能源部的目標是 2030 年代初到中期開始商業發電。拿到其他行星使用是更後面的事。", src: 1 },
    { lv: "長期", c: "var(--ch3)", t: "太空資料中心、行星基地、戴森群", d: "物理上不違反定律，但需要的工業規模遠超過現在，屬於幾十年以上的事。當作關注的話題就好。" },
    { lv: "未知", c: "var(--ch5)", t: "意識上傳", d: "複製記憶和人格，不等於主觀意識轉移。連怎麼驗證都還沒有答案，不建議當作人生規劃的前提。" },
  ],
  extra: [
    ["英文", "最新的 AI、機器人、腦機介面研究和教材幾乎都是英文，也跟澳洲計畫重疊，一舉兩得。"],
    ["基礎數學", "不用一次全學。AI 需要機率和線性代數的直覺，機器人和訊號處理需要三角函數和向量。學到需要時再補，效果最好。"],
    ["作品集", "每完成一個東西（遊戲、遙控小車、AI 小工具）都放上 GitHub，寫一段中英文說明。作品比證書更能證明你會什麼。"],
    ["把藍圖和工作接起來", "電工轉半導體，其實就是藍圖裡「晶片、能源、資料中心」那一層的真實產業。不是偏離夢想，而是站在夢想的地基上。"],
    ["安全與倫理", "藍圖後半段（守護型 AI、AI 參與治理）的核心是 AI 安全，可以當作長期的閱讀主題。"],
  ],
  langs: "先 Python → 依方向選第二個語言（做遊戲或網頁選 JavaScript，做機器人選 C++）→ 其他（Rust、SQL 等）等用到再學。不要同時學很多語言。",
};
state.rm = store.get("rm", {});
function rmCount() { let t = 0, d = 0; ROADMAP.stages.forEach(s => s.ms.forEach((_, j) => { t++; if (state.rm[s.k + j]) d++; })); return [d, t]; }
function roadmapHomeCard() {
  const [d, t] = rmCount();
  const cur = ROADMAP.stages.find(s => s.ms.some((_, j) => !state.rm[s.k + j])) || ROADMAP.stages[ROADMAP.stages.length - 1];
  return `<div class="card rmcard" onclick="go('roadmap')" style="--c:${cur.c}">
    <div class="eyebrow" style="color:${cur.c}">我的學習路線<span style="float:right;color:var(--muted);font-weight:600">${d} / ${t} 個里程碑</span></div>
    <div style="font-size:18px;font-weight:800;line-height:1.45;margin:6px 0">${cur.t}</div>
    <div class="bar"><div style="width:${Math.round(d / t * 100)}%;background:${cur.c}"></div></div>
    <button class="btn gray" style="margin-top:12px" onclick="event.stopPropagation();go('roadmap')">看完整路線</button></div>`;
}
function roadmapPage() {
  const [d, t] = rmCount();
  return `${PT("我的學習路線", "walk")}
  <p class="label" style="margin:0 4px 14px">依照你的夢想藍圖（HSCI）整理。完成一個里程碑就點一下打勾，紀錄存在這台裝置。</p>
  <div class="hero"><div class="hero-txt"><div class="eyebrow">里程碑</div><div class="hero-big">${d}<span> / ${t}</span></div><div class="label">一步一步把夢想的地基打好。</div></div>${RING(d / t)}</div>
  <div class="sect-title">四個階段</div>
  ${ROADMAP.stages.map((s, i) => `<div class="card rmstage" style="--c:${s.c}">
    <div class="eyebrow" style="color:${s.c}">${s.when}</div><h2 style="margin:4px 0 8px">${s.t}</h2>
    <p class="label" style="font-size:15px;margin-top:0">${s.why}</p>
    ${s.ms.map((m, j) => `<button class="rmms ${state.rm[s.k + j] ? "on" : ""}" data-k="${s.k + j}"><span class="ck">${state.rm[s.k + j] ? "✓" : ""}</span><span>${m}</span></button>`).join("")}
  </div>`).join("")}
  <div class="sect-title">藍圖各部分的可行性</div>
  <div class="card">
    ${ROADMAP.feas.map(f => `<div class="rmfeas"><span class="lv" style="background:${f.c}">${f.lv}</span><div><b>${f.t}</b><div class="label" style="font-size:14.5px;line-height:1.6">${f.d}</div></div></div>`).join("")}
    <div class="note fact" style="margin-bottom:0"><b class="h">已查證</b>腦機介面和核融合的現況是 2026 年 12 月上網查證的，來源在「設定」→「來源與連結」。</div>
    <div class="note guess" style="margin-bottom:0"><b class="h">推論</b>「高、中、長期、未知」的分級是我的判斷，不是官方分類。</div>
  </div>
  <div class="sect-title">要補充的五件事</div>
  <div class="card">${ROADMAP.extra.map(([a, b], i) => `<div class="step"><div class="n">${i + 1}</div><div><b>${a}</b>：${b}</div></div>`).join("")}</div>
  <div class="card"><h2>程式語言的學習順序</h2><p style="margin:0">${ROADMAP.langs}</p></div>`;
}
function bindRoadmap() {
  $$(".rmms").forEach(b => b.onclick = () => { const k = b.dataset.k; state.rm[k] = !state.rm[k]; store.set("rm", state.rm); const y = window.scrollY; render(); window.scrollTo(0, y); });
}
/* 掛進路由與首頁 */
const _renderRm = render;
render = function () {
  const h = (location.hash || "").slice(1);
  if (h === "roadmap") { setNav("home"); $("#view").innerHTML = roadmapPage(); bindRoadmap(); return; }
  _renderRm();
};
const _homeOld = homePage;
homePage = function () {
  const h = _homeOld();
  const i = h.indexOf('<div class="sect-title">章節</div>');
  return i < 0 ? h + roadmapHomeCard() : h.slice(0, i) + roadmapHomeCard() + h.slice(i);
};
OTHER_SOURCES.push(
  { n: "學習路線：核融合現況（2026-11）", u: "https://www.environmentenergyleader.com/articles/42911-the-facts-about-fusion-energy" },
  { n: "學習路線：Neuralink 樞紐試驗獲 FDA 核准（2026-12）", u: "https://www.mddionline.com/medical-device-markets/elon-musk-s-neuralink-gets-fda-green-light-for-first-ever-pivotal-brain-implant-trial" },
);
render();
