/* ===== Python 從零開始：主程式 ===== */
const PYODIDE_URL = "pyodide/pyodide.js";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- 儲存（瀏覽器內，失敗也不影響使用） ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("pyl_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("pyl_" + k, JSON.stringify(v)); } catch (e) {} }
};
let state = {
  plat: store.get("plat", /iPhone|iPad|Android/i.test(navigator.userAgent) ? "m" : "d"),
  done: store.get("done", []),
  last: store.get("last", 0),
  log: store.get("log", {}),
  weak: store.get("weak", {}),
  srs: store.get("srs", {}),        /* 要複習的題目 */
  prac: store.get("prac", {}),      /* 做對過的練習 */
  drafts: store.get("drafts", {}),  /* 練習寫到一半的程式 */
  quiz: store.get("quiz", {}),      /* 每課小測驗最近一次的成績 */
  files: store.get("files", []),    /* 練習區存的程式 */
  play: store.get("play", 'name = input("你叫什麼名字？")\nprint("你好，" + name)')
};

/* ---------- 學習紀錄 ---------- */
const today = (d = new Date()) => d.toLocaleDateString("sv-SE");
function logAct(k) {
  const t = today(); const o = state.log[t] || { l: 0, r: 0, c: 0 };
  o[k] = (o[k] || 0) + 1; state.log[t] = o; store.set("log", state.log);
}
const WEAK_RULES = [
  [/全形|invalid character/, "全形符號"], [/彎引號/, "彎引號"], [/引號沒有|unterminated string/, "引號沒成對"],
  [/大寫|字母大寫/, "大小寫打錯"], [/冒號|expected ':'/, "少了冒號"], [/==/, "= 和 == 搞混"],
  [/縮排|Tab|indent/i, "縮排錯誤"], [/括號|never closed|unmatched/, "括號沒成對"], [/input\(\)|can only concatenate|unsupported operand|not supported between/, "文字和數字混用"],
  [/ f|f 字串/, "f 字串忘了 f"], [/乘號|次方/, "運算符號用錯"], [/變數名稱|蓋掉/, "變數命名"], [/無限迴圈|LoopTimeout/, "無限迴圈"],
  [/NameError|不認識/, "名字打錯"], [/ValueError|invalid literal|convert/, "轉換數字失敗"], [/ZeroDivision/, "除以零"], [/IndexError/, "編號超出範圍"]];
function logWeak(msg) {
  const r = WEAK_RULES.find(([re]) => re.test(msg)); if (!r) return;
  state.weak[r[1]] = (state.weak[r[1]] || 0) + 1; store.set("weak", state.weak);
}

/* ---------- 平台切換 ---------- */
function setPlat(p) {
  state.plat = p; store.set("plat", p);
  document.body.className = "plat-" + p;

}


/* ---------- 導覽 ---------- */
function go(hash) { location.hash = hash; }
$$(".nav").forEach(b => b.onclick = () => go(b.dataset.nav));
window.addEventListener("hashchange", render);

function setNav(name) { $$(".nav").forEach(b => { const on = b.dataset.nav === name; b.classList.toggle("on", on); $("svg", b).outerHTML = NAVPIC(b.dataset.nav, on); }); }

function render() {
  const left = LESSONS.length - state.done.length; const bd = document.getElementById("bdgL"); if (bd) bd.textContent = left || "";
  const h = (location.hash || "#home").slice(1);
  const v = $("#view");
  window.scrollTo(0, 0);
  if (h.startsWith("lesson-")) { const i = +h.split("-")[1]; setNav("lessons"); v.innerHTML = lessonPage(i); state.last = i; store.set("last", i); }
  else if (h === "lessons") { setNav("lessons"); v.innerHTML = lessonList(); }
  else if (h === "symbols") { setNav("symbols"); v.innerHTML = symbolsPage(); bindSymSearch(); }
  else if (h === "play") { setNav("play"); v.innerHTML = playPage(); bindPlay(); }
  else if (h === "errors") { setNav("errors"); v.innerHTML = errorsPage(); }
  else if (h === "review") { setNav("home"); v.innerHTML = reviewPage(); }
  else if (h === "settings") { setNav("settings"); v.innerHTML = settingsPage(); const el = document.getElementById("offInfo"); if (el) el.textContent = offText(); }
  else { setNav("home"); v.innerHTML = homePage(); }
  bindRunboxes();
  bindExtras();
  bindSymbar();
  buildToc();
}
function buildToc() {
  const t = document.getElementById("toc"); if (!t) return;
  const names = { "s-analogy": "生活比喻", "s-body": "課文", "s-pred": "先猜猜看", "s-trace": "逐步看", "s-prac": "練習", "s-pz": "排列程式碼", "s-quiz": "小測驗" };
  const order = ["s-analogy", "s-body", "s-pred", "s-trace", "s-prac", "s-pz", "s-quiz"];
  t.innerHTML = order.filter(id => document.getElementById(id)).map(id => `<button data-to="${id}">${names[id]}</button>`).join("");
  t.querySelectorAll("button").forEach(b => b.onclick = () => document.getElementById(b.dataset.to).scrollIntoView({ behavior: "smooth", block: "start" }));
}

/* ---------- 章節 ---------- */
const CHAPTERS = [
  { n: "入門準備", from: 0, to: 4, c: "var(--ch0)", d: "程式是什麼、鍵盤、print、看懂錯誤" },
  { n: "資料與變數", from: 5, to: 9, c: "var(--ch1)", d: "變數、資料種類、運算、輸入、f 字串" },
  { n: "判斷與迴圈", from: 10, to: 14, c: "var(--ch2)", d: "if、串列、for、while、函式" },
  { n: "做出小遊戲", from: 15, to: 17, c: "var(--ch3)", d: "亂數、剪刀石頭布、打怪 RPG" },
  { n: "寫遊戲前的進階", from: 18, to: 23, c: "var(--ch4)", d: "字典、字串、try、class、pygame、碰撞" },
  { n: "下一步", from: 24, to: 99, c: "var(--ch5)", d: "學習路線、學習方法、社群" },
];
const chapterOf = i => CHAPTERS.findIndex(c => i >= c.from && i <= c.to);
const chDone = c => { let t = 0, d = 0; for (let i = c.from; i <= Math.min(c.to, LESSONS.length - 1); i++) { t++; if (state.done.includes(i)) d++; } return [d, t]; };
const RING = (pct, size = 88, col = "var(--accent)") => { const r = size / 2 - 7, L = 2 * Math.PI * r; return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--line)" stroke-width="8" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${col}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - pct)}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="54%" text-anchor="middle" font-size="${size / 4.4}" font-weight="800" fill="var(--text)">${Math.round(pct * 100)}%</text></svg>`; };

/* 像素小人：首頁進度路線（淺色版）、頁面標題旁的小角色 */
function heroTrack(p) {
  const x0 = 24, x1 = 296, x = x0 + (x1 - x0 - 24) * p, y = 96;
  const stops = CHAPTERS.slice(0, -1).map(c => (Math.min(c.to, LESSONS.length - 1) + 1) / LESSONS.length).map(q => `<circle cx="${(x0 + (x1 - x0) * q).toFixed(1)}" cy="${y}" r="4.5" fill="${q <= p + .001 ? "#f6c453" : "#fff"}" stroke="#14303d" stroke-width="1.5"/>`).join("");
  return `<svg class="track" viewBox="0 0 340 116" aria-hidden="true"><path d="M0,88 Q60,80 130,87 T270,85 T340,88 V116 H0Z" fill="var(--b2)"/><path d="M0,90 Q60,82 130,89 T270,87 T340,90" fill="none" stroke="#7fe3cf" stroke-width="3"/>
    <path d="M${x0},${y} H${x1}" stroke="#14303d" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M${x0},${y} H${(x0 + (x1 - x0) * p).toFixed(1)}" stroke="#ff8a7a" stroke-width="4.5" stroke-linecap="round"/>${stops}
    <path d="M302,98 V44" stroke="#14303d" stroke-width="3" stroke-linecap="round"/><path d="M303,45 l24,9 l-24,10Z" fill="#e8594c" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
    ${PIXEL.shade(x + 25, y + 1, 18)}${PIXEL.HERO(x.toFixed(1), y - 62, 2.5, p >= 1 ? { arm: "wide", eye: "happy" } : { arm: "reach", leg: "w2" })}</svg>`;
}
const PIC = { hero: () => PIXEL.HERO(0, 0, 1, { eye: "happy" }), walk: () => PIXEL.HERO(0, 0, 1, { arm: "wide", leg: "jump" }), bot: () => PIXEL.PX(PIXEL.BOT, 2, 7, 1), slime: () => PIXEL.PX(PIXEL.SLM, 1, 11, 1.35) };
/* 底部選單：像素小人拿不同道具，造型跟著主題換（on＝目前這頁，會跳起來） */
const skin = () => PIXEL.SKIN[document.documentElement.dataset.theme] || PIXEL.SKIN.light;
const NAVPIC = (k, on) => {
  const { PX, DRESS } = PIXEL, S = skin(), P = (n, x, y, q = 1) => PX(S.prop[n], x, y, q, { pal: S.pal }), H = (x, o = {}) => DRESS(S, x, 1, { eye: on ? "happy" : "open", leg: on ? "jump" : "stand", ...o });
  const pal = ([r, x, y, q]) => PX(r, x, on ? y - 2 : y, q, { pal: S.pal });
  const g = { home: () => H(0) + P("house", 17.5, 17.5), lessons: () => H(4) + P("book", 9, 17), play: () => H(1, { arm: "reach" }) + P("pencil", 18, 9),
    symbols: () => H(4) + P("sign", 8.5, 17), errors: () => pal(S.err) + P("bang", 21, 0, 1.6), settings: () => pal(S.set) + P("gear", 18.5, 0, 1.35) }[k];
  return `<svg class="pn" viewBox="0 0 28 27" aria-hidden="true">${g()}</svg>`;
};
const drawLogo = () => { $("#logo").innerHTML = `<svg viewBox="0 0 20 15" aria-hidden="true">${PIXEL.DRESS(skin(), 0, 0, { head: 1 })}</svg>`; };
const PT = (t, k = "hero") => `<h1 class="ptitle"><span>${t}</span><svg viewBox="0 0 20 25" aria-hidden="true">${PIC[k]()}</svg></h1>`;

/* ---------- 頁面：總覽 ---------- */
function homePage() {
  const n = LESSONS.length, d = state.done.length;
  const next = LESSONS.findIndex((_, i) => !state.done.includes(i));
  const ni = next === -1 ? n - 1 : next;
  const ci = chapterOf(ni), ch = CHAPTERS[ci];
  const weak = Object.entries(state.weak).sort((x, y) => y[1] - x[1])[0];
  const thumb = artHTML(ni) ? `<div class="thumb">${artHTML(ni)}</div>` : "";
  return `
  <div class="hero">
    <div class="hero-row"><div class="hero-txt"><div class="eyebrow">學習進度</div><div class="hero-big">${d}<span> / ${n} 課</span></div><div class="label">${d === 0 ? "從第 0 課開始吧！" : d === n ? "全部完成了，太強了！" : "繼續保持，一次一小步。"}</div></div>${RING(d / n, 76)}</div>
    ${heroTrack(d / n)}<div class="hline" style="--p:${Math.round(d / n * 100)}%"><i></i>${Math.round(d / n * 100)}%</div>
  </div>
  <div class="card cont">
    <div class="eyebrow" style="color:${ch.c}">第 ${ci + 1} 章・${ch.n}</div>
    <div class="ct">第 ${ni} 課　${LESSONS[ni].title}</div>
    ${thumb}
    <button class="btn" onclick="go('lesson-${ni}')">繼續上課</button>
  </div>
  ${reviewHomeCard()}
  ${typeof updatesHomeCard === "function" ? updatesHomeCard() : ""}
  <div class="sect-title">章節</div>
  <div class="chgrid">${CHAPTERS.map((c, k) => { const [cd, ct] = chDone(c); return ct ? `<button class="chcard" onclick="go('lessons');setTimeout(()=>{const e=document.getElementById('ch-${k}');e&&e.scrollIntoView({behavior:'smooth'})},60)" style="--c:${c.c}">
      <div class="chno">第 ${k + 1} 章</div><div class="chname">${c.n}</div><div class="chdesc">${c.d}</div>
      <div class="bar"><div style="width:${Math.round(cd / ct * 100)}%;background:${c.c}"></div></div><div class="chcount">${cd} / ${ct} 課</div></button>` : ""; }).join("")}</div>
  ${weak ? `<div class="card"><h2>你的弱點<small>最常出現的錯誤</small></h2>
    <div style="font-weight:800;font-size:22px">${weak[0]}</div><div class="label" style="font-size:16px">累計出現 ${weak[1]} 次</div>
    <div class="weak"><button class="btn gray" style="flex:0 0 42%" onclick="go('play')">去練習</button><button class="btn" onclick="go('errors')">看錯誤字典</button></div></div>` : ""}
  <details class="card howto"><summary><b>怎麼使用這個網站</b></summary>
    <div class="step"><div class="n">1</div><div>點下方 <b>課程</b>，從第 0 課開始照順序上。</div></div>
    <div class="step"><div class="n">2</div><div>程式框按 <b>執行</b> 看結果；看不懂就按 <b>逐步看</b>，電腦會一行一行示範；按 <b>改改看</b> 可以自己修改。</div></div>
    <div class="step"><div class="n">3</div><div>每課有 <b>生活比喻</b>、<b>先猜猜看</b>、<b>小步驟練習</b>、<b>排列程式碼</b> 和 <b>小測驗</b>，可以用課程頁上方的標籤直接跳過去。</div></div>
    <div class="step"><div class="n">4</div><div>自己寫的程式貼到 <b>練習</b>，按 <b>幫我檢查</b> 會告訴你哪裡錯。</div></div>
    <div class="step"><div class="n">5</div><div>符號看不懂點 <b>符號</b>；出現紅字點 <b>錯誤</b>。</div></div>
  </details>`;
}

function resourcesCard() {
  return `<div class="card" id="res"><h2>推薦學習資源</h2>
  <p class="label" style="margin-top:0">都是上網查證過的資源，介紹皆為繁體中文。標「遊戲」的是跟寫遊戲有關的。點分類可以展開。</p>
  ${RESOURCES.map(g => `<details><summary>${g.cat}（${g.items.length} 個）</summary>` + g.items.map(r => `
    <div class="res">
      <div style="font-weight:800;line-height:1.4">${r.n} ${r.tag ? `<span class="ptag ${r.tag === "遊戲" ? "g" : "d"}">${r.tag}</span>` : ""}</div>
      <div class="label">${r.lang}</div>
      <div style="font-size:15px;margin:4px 0">${r.d}</div>
      <a class="btn gray go" href="${r.u}" target="_blank" rel="noopener">前往網站</a>
    </div>`).join("") + `</details>`).join("")}
  <div class="note guess" style="margin-bottom:0"><b class="h">建議順序（推論）</b>本站課程 → 想看影片就搭配「彭彭的課程」→ 不懂的地方用 Python Tutor 看 → 讀《用 Python 發明你自己的遊戲》或 Program Arcade Games 開始做遊戲 → 學會 class 後挑戰中文的小恐龍遊戲教學。</div></div>`;
}

/* ---------- 頁面：設定 ---------- */
const OTHER_SOURCES = [
  { n: "Programiz 線上編譯器（第 1 課的備用練習網站）", u: "https://www.programiz.com/python-programming/online-compiler/" },
  { n: "iPhone「智慧型標點符號」設定位置（第 1 課）", u: "https://www.koc.com.tw/archives/274821" },
  { n: "Python 官方 Windows 下載頁（第 24 課）", u: "https://www.python.org/downloads/windows/" },
  { n: "pygame 座標說明（第 22 課）", u: "https://dev.to/code_egg/the-practical-guide-to-game-development-with-pygame-introduction-to-pygame-2b3k" },
  { n: "Pyodide：讓網頁執行 Python 的工具（已內建在本站，可離線使用）", u: "https://pyodide.org/" },
];
function settingsPage() {
  const link = (n, u) => `<a class="srclink" href="${u}" target="_blank" rel="noopener"><b>${n}</b><span>${esc(u)}</span></a>`;
  const mis = [...new Set(MISTAKES.flatMap(m => m.src))];
  return `${PT("設定", "bot")}
  <div class="card"><h2>主題</h2><p class="label" style="margin-top:0">點一下就換，插畫和配色會一起變。選好的主題會記在這台裝置。</p>
    <div class="themes">${[["light", "水彩漫畫"], ["dark", "黑紅海報"], ["cyber", "賽博科技"]].map(([k, t]) => `<button class="t-${k} ${themePref() === k ? "on" : ""}" onclick="setTheme('${k}');render()"><i></i>${t}</button>`).join("")}</div></div>
  <div class="card"><h2>顯示模式</h2><p class="label" style="margin-top:0">課程裡「怎麼打字、按哪裡」的說明會依照這裡的選擇顯示手機版或電腦版。</p>
    <div class="row"><button class="btn ${state.plat === "m" ? "" : "gray"}" onclick="setPlat('m');render()">手機版</button><button class="btn ${state.plat === "d" ? "" : "gray"}" onclick="setPlat('d');render()">電腦版</button></div></div>
  <div class="card"><h2>版本與離線使用</h2><p style="margin-top:0">目前版本 v${window.APP_VER}。有網路時打開會自動檢查並更新到最新版。</p>
    <div id="offInfo" class="label" style="font-size:16px"></div>
    <button class="btn gray" onclick="downloadAll()">重新下載離線資料</button></div>
  <div class="card"><h2>學習紀錄</h2><p style="margin-top:0">已完成 ${state.done.length} / ${LESSONS.length} 課。紀錄只存在這台裝置，換手機前請先備份。</p>
    <button class="btn gray" onclick="clearRecords()">清除學習紀錄</button></div>
  ${backupCard()}
  ${resourcesCard()}
  <div class="card"><h2>來源與連結</h2>
    <p class="label" style="margin-top:0">課程內容參考的資料來源都在這裡，點一下會開新分頁。推薦學習資源的網站，在上面每個資源的「前往網站」。</p>
    <details><summary>課程內容參考的來源（${OTHER_SOURCES.length} 個）</summary>${OTHER_SOURCES.map(r => link(r.n, r.u)).join("")}</details>
    <details><summary>新手常見錯誤的參考來源（${mis.length} 個）</summary>${mis.map(u => link(u.replace(/^https?:\/\//, "").split("/")[0], u)).join("")}</details>
  </div>`;
}

/* ---------- 頁面：課程列表 ---------- */
function lessonList() {
  return `${PT("課程", "walk")}` + CHAPTERS.map((c, k) => {
    const [cd, ct] = chDone(c); if (!ct) return "";
    let rows = "";
    for (let i = c.from; i <= Math.min(c.to, LESSONS.length - 1); i++) {
      const l = LESSONS[i], dn = state.done.includes(i), isNext = !dn && LESSONS.findIndex((_, j) => !state.done.includes(j)) === i;
      rows += `<button class="litem ${dn ? "done" : ""} ${isNext ? "next" : ""}" onclick="go('lesson-${i}')" style="--c:${c.c}">
        <div class="num">${dn ? "✓" : i}</div><div class="lt"><div class="t">${l.title}</div><div class="s">${l.goal}</div></div>${isNext ? `<span class="nexttag">下一課</span>` : `<div class="arr">›</div>`}</button>`;
    }
    return `<div class="chhead" id="ch-${k}" style="--c:${c.c}"><div><div class="chno">第 ${k + 1} 章</div><div class="chname">${c.n}</div></div>${RING(cd / ct, 52, c.c)}</div><div class="chlist">${rows}</div>`;
  }).join("");
}

/* ---------- 頁面：單一課程 ---------- */
function lessonPage(i) {
  const l = LESSONS[i]; if (!l) return "找不到這一課";
  const done = state.done.includes(i);
  const ci = chapterOf(i), ch = CHAPTERS[ci];
  return `<div class="lesson">
    <div class="lhero" style="--c:${ch.c}">
      <div class="eyebrow" style="color:${ch.c}">第 ${ci + 1} 章・${ch.n}　｜　第 ${i} 課</div>
      <h1>${l.title}</h1>
      <div class="goal"><b>這課目標</b>${l.goal}</div>
      <div class="lprog"><div style="width:${Math.round((i + 1) / LESSONS.length * 100)}%;background:${ch.c}"></div></div>
    </div>
    <div class="toc" id="toc"></div>
    ${extraTop(i)}
    <div class="sec" id="s-body"></div>
    ${l.body}
    ${extraBottom(i)}
    <div class="card" style="margin-top:20px">
      <button class="btn ${done ? "gray" : "green"}" onclick="toggleDone(${i})">${done ? "取消完成標記" : "我學會了，標記完成"}</button>
      <div class="navrow">
        ${i > 0 ? `<button class="btn gray" onclick="go('lesson-${i - 1}')">‹ 上一課</button>` : ""}
        ${i < LESSONS.length - 1 ? `<button class="btn" onclick="go('lesson-${i + 1}')">下一課 ›</button>` : ""}
      </div>
    </div></div>`;
}
/* ---------- 每課補充 ---------- */
function extraTop(i) {
  const x = EXTRA[i]; if (!x || !x.analogy) return "";
  const fig = artHTML(i, true);
  return `<div class="card analogy sec" id="s-analogy"><div class="tagline">生活比喻</div>${fig}${x.analogy}</div>`;
}
function extraBottom(i) {
  const x = EXTRA[i]; if (!x) return "";
  let h = "";
  if (x.trace) h += `<div class="card sec" id="s-trace"><h2>一步一步看電腦怎麼執行</h2>
    <p class="label" style="margin-top:0">${x.traceNote || "按「開始逐步執行」，再一直按「下一步」，看電腦一行一行做了什麼。"}</p>
    <div class="runbox" data-code="${encodeURIComponent(x.trace)}">${RBHEAD("trace.py")}${PRE(x.trace)}
    <div class="acts"><button class="b-trace">開始逐步執行</button><button class="b-run">直接執行</button><button class="b-edit">改改看</button></div><div class="out"></div></div>
    <p class="label" style="margin-bottom:0">小提醒：上面每個程式框都有「逐步看」按鈕，看不懂的範例都可以這樣一步一步看。</p></div>`;
  if (x.practice && x.practice.length) h += `<div class="card sec" id="s-prac"><h2>小步驟練習<small>寫好按「執行並檢查」，會自動判斷對不對</small></h2>
    ${x.practice.map((p, k) => pracHTML(i, k)).join("")}</div>`;
  if (x.quiz && x.quiz.length) h += `<div class="card sec" id="s-quiz"><h2>小測驗<small>${state.quiz[i] ? `上次答對 ${+state.quiz[i].ok} / ${+state.quiz[i].n} 題` : "點選你覺得對的答案"}</small></h2>
    ${x.quiz.map((q, k) => quizHTML(i, k)).join("")}
    <div class="qscore label"></div></div>`;
  return h;
}
/* 一題練習、一題測驗的畫面（課程頁和複習頁共用） */
function pracHTML(i, k, label) {
  const p = EXTRA[i].practice[k], fresh = !!label;
  return `<div class="prac ${!fresh && state.prac[itemKey(i, p)] ? "done" : ""}" data-i="${i}" data-k="${k}" ${fresh ? 'data-review="1"' : ""}>
      <div class="q"><b>${label || `第 ${k + 1} 題`}</b>　${p.q}${p.tests ? `<div class="label">檢查時會自動幫你輸入，不會跳出視窗。</div>` : ""}</div>
      ${symbar("pr" + i + "_" + k)}
      <textarea id="pr${i}_${k}" class="editor small" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false">${esc(fresh ? p.starter : state.drafts[itemKey(i, p)] ?? p.starter)}</textarea>
      <div class="row" style="margin-top:8px"><button class="btn green p-chk">執行並檢查</button><button class="btn gray p-trace" style="flex:0 0 30%">逐步看</button></div>
      <div class="row" style="margin-top:8px"><button class="btn gray p-hint">提示</button><button class="btn gray p-ans">看答案</button><button class="btn gray p-reset">重來</button></div>
      <div class="out p-out"></div><div class="trace-host"></div></div>`;
}
function quizHTML(i, k, label) {
  const q = EXTRA[i].quiz[k], ord = q.o.map((_, j) => j);
  for (let a = ord.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [ord[a], ord[b]] = [ord[b], ord[a]]; } /* 選項每次打亂 */
  return `<div class="quiz" data-i="${i}" data-k="${k}"><div class="q"><b>${label || k + 1 + "."}</b> ${q.q}</div>
      ${ord.map(j => `<button class="opt" data-j="${j}">${esc(q.o[j])}</button>`).join("")}<div class="why"></div></div>`;
}
function normOut(s) { return s.replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").trim(); }
async function runCapture(code, opt) { return runPy(code, opt); }

/* 自動批改：p.expect（固定輸出）、p.tests（多組輸入）、p.check（自訂檢查）、p.must（一定要用到的寫法） */
async function judge(p, code) {
  const tests = p.tests || [{ expect: p.expect }];
  let r;
  for (const t of tests) {
    r = await runCapture(code, { inputs: t.in });
    if (r.err) return { ok: false, r, t };
    const got = normOut(r.out);
    if (p.check) { const m = p.check(got); if (m !== true) return { ok: false, r, t, msg: m }; }
    else if (got !== normOut(t.expect)) return { ok: false, r, t };
  }
  const plain = maskLines(code.split("\n")).map(m => m.code).join("\n");
  const miss = (p.must || []).find(([re]) => !re.test(plain));
  if (miss) return { ok: false, r, msg: miss[1] };
  return { ok: true, r };
}
function bindExtras() {
  $$(".prac").forEach(el => {
    const p = EXTRA[el.dataset.i].practice[el.dataset.k];
    const ta = $("textarea", el), out = $(".p-out", el);
    ta.onkeydown = e => { if (e.key === "Tab") { e.preventDefault(); insertAt(ta, "    "); } };
    const show = h => { out.className = "out p-out show"; out.innerHTML = h; };
    $(".p-chk", el).onclick = async () => {
      show(`<span class="dim">${pyReady ? "檢查中…" : "第一次使用，正在下載 Python 執行器（10～30 秒）…"}</span>`);
      logAct("r");
      const issues = checkCode(ta.value).filter(x => x.lvl === "err");
      let j; try { j = await judge(p, ta.value); } catch (e) { show(`<span class="e">執行器載入失敗，請確認網路後重新整理。</span>`); return; }
      const r = j.r, got = normOut(r.out);
      if (j.ok) { show(`<div class="chk ok"><b>答對了！</b><br>${p.tests && p.tests.length > 1 ? `${p.tests.length} 組不同的輸入都正確。` : `畫面輸出：<span class="mono">${esc(got).replace(/\n/g, "<br>")}</span>`}</div>`); el.classList.add("done"); practiceResult(el, true); return; }
      practiceResult(el, false);
      let h = `<div class="chk err"><b>還不對，再試試看</b>`;
      if (j.t && j.t.in) h += `<div style="margin-top:4px">自動輸入的內容：<span class="mono">${j.t.in.map(esc).join("、")}</span></div>`;
      if (r.err) { logWeak(r.err.trim().split("\n").pop()); h += `<div style="margin-top:4px">程式出錯了：</div>${explainError(r.err)}`; }
      else if (j.msg) h += `<div style="margin-top:6px">你的輸出：</div><div class="mono src">${esc(got) || "（沒有輸出）"}</div><div>${j.msg}</div>`;
      else h += `<div style="margin-top:6px">你的輸出：</div><div class="mono src" style="white-space:pre-wrap">${esc(got) || "（沒有輸出）"}</div><div>應該要是：</div><div class="mono src" style="white-space:pre-wrap">${esc(normOut(j.t.expect))}</div>`;
      if (issues.length) h += `<div style="margin-top:6px"><b>健檢發現：</b>第 ${issues[0].ln} 行　${issues[0].msg}<div class="fix">${issues[0].fix}</div></div>`;
      show(h + `</div>`);
    };
    $(".p-trace", el).onclick = () => traceUI($(".trace-host", el), ta.value);
    $(".p-hint", el).onclick = () => show(`<div class="chk sum"><b>提示：</b>${esc(p.hint)}</div>`);
    $(".p-ans", el).onclick = () => show(`<div class="chk sum"><b>參考答案：</b><div class="mono src" style="white-space:pre">${esc(p.ans)}</div>可以按「重來」自己再打一次，記得比較快。這題會在明天的「今日複習」再出現一次。</div>`, practicePeek(el));
    $(".p-reset", el).onclick = () => { ta.value = p.starter; out.className = "out p-out"; if (ta.oninput) ta.oninput(); };
    ta.oninput = () => practiceDraft(el, ta.value);
  });
  const quizzes = $$(".quiz");
  quizzes.forEach(el => {
    const q = EXTRA[el.dataset.i].quiz[el.dataset.k];
    $$(".opt", el).forEach(b => b.onclick = () => {
      if (el.dataset.ans) return;
      const j = +b.dataset.j; el.dataset.ans = j === q.a ? "ok" : "no";
      $$(".opt", el).forEach(x => { if (+x.dataset.j === q.a) x.classList.add("right"); });
      if (j !== q.a) b.classList.add("wrong");
      quizResult(el, j === q.a);
      $(".why", el).innerHTML = `<b>${j === q.a ? "答對了！" : "不對喔。"}</b>${q.why}`;
      const done = quizzes.filter(z => z.dataset.ans), ok = done.filter(z => z.dataset.ans === "ok").length;
      const sc = $(".qscore"); if (sc) sc.textContent = `已作答 ${done.length} / ${quizzes.length} 題，答對 ${ok} 題` + (done.length === quizzes.length ? (ok === quizzes.length ? "。全對，可以按下面的「我學會了」！" : "。答錯的題目明天會出現在首頁的「今日複習」。") : "");
    });
  });
}

function toggleDone(i) {
  if (!state.done.includes(i)) logAct("l");
  state.done = state.done.includes(i) ? state.done.filter(x => x !== i) : [...state.done, i];
  store.set("done", state.done);
  if (state.done.includes(i) && i < LESSONS.length - 1) go("lesson-" + (i + 1)); else render();
}

/* ---------- 頁面：符號字典 ---------- */
function symbolsPage() {
  return `${PT("符號與英文單字字典", "hero")}
  <p class="label" style="margin:4px 4px 10px">程式裡每個符號、英文字的意思。可以搜尋，例如輸入「冒號」或「print」。</p>
  <input class="search" id="symq" placeholder="搜尋符號或中文…" autocapitalize="off" autocorrect="off">
  <div id="symlist">${symItems("")}</div>`;
}
function symItems(q) {
  q = q.trim().toLowerCase();
  return SYMBOLS.filter(s => !q || (s.s + s.name + s.desc + (s.kb || "")).toLowerCase().includes(q)).map(s => `
    <div class="card sym"><div class="s">${esc(s.s)}</div><div class="d">
      <b>${s.name}</b>${s.desc}
      ${s.ex ? `<div class="ex2">例：<span class="k">${esc(s.ex)}</span></div>` : ""}
      ${s.kbm ? `<div class="ex2 only-m">iPhone 怎麼打：${s.kbm}</div>` : ""}
      ${s.kbd ? `<div class="ex2 only-d">電腦怎麼打：${s.kbd}</div>` : ""}
    </div></div>`).join("") || `<p class="label">找不到，換個關鍵字試試。</p>`;
}
function bindSymSearch() { const q = $("#symq"); q.oninput = () => $("#symlist").innerHTML = symItems(q.value); }

/* ---------- 頁面：錯誤字典 ---------- */
function errorsPage() {
  return `${PT("錯誤訊息中文字典", "slime")}
  <div class="card"><p style="margin:0">程式出錯時，Python 會印出一段紅色英文。<b>先看最後一行</b>，冒號前面是「錯誤種類」，冒號後面是「原因」。下面依種類解釋。</p></div>
  <div class="card"><h2>新手最常犯的錯（網路整理）</h2>
  ${MISTAKES.map((m, i) => `<details><summary>${i + 1}. ${m.t}</summary><p>${m.d}</p>${m.bad ? `<div class="label">錯誤寫法</div><div class="runbox"><pre>${esc(m.bad)}</pre></div>` : ""}${m.good ? `<div class="label">正確寫法</div><div class="runbox"><pre>${esc(m.good)}</pre></div>` : ""}</details>`).join("")}
  <p class="label" style="margin-bottom:0">有程式碼想確認？到 練習 頁貼上，按 幫我檢查。</p></div>
  <h2 style="margin:16px 4px 8px">錯誤訊息逐一解釋</h2>
  ${ERRORS.map(e => `<div class="card"><h2 class="mono" style="font-size:18px;word-break:break-all">${e.name}</h2>
    <div class="label">${e.zh}</div><p>${e.desc}</p>
    ${e.ex ? `<div class="runbox"><pre>${esc(e.ex)}</pre></div>` : ""}
    <p><b>怎麼修：</b>${e.fix}</p></div>`).join("")}`;
}

/* ---------- 頁面：練習區 ---------- */
const SYMS = ["(", ")", '"', ":", "=", "+", "-", "*", "/", ",", ".", "[", "]", "#", "_", "<", ">", "'", "{", "}", "⇥縮排", "⏎換行"];
function symbar(target) {
  return `<div class="symbar">${SYMS.map(s => `<button data-t="${target}" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
}
function playPage() {
  return `${PT("練習 ＆ 程式健檢", "bot")}
  <p class="label" style="margin:4px">在下面寫程式或<b>貼上別處的程式碼</b>，按「幫我檢查」會逐行找出錯誤並教你怎麼改；按「執行」實際跑跑看。內容會自動暫存在這台裝置；想留下來的程式可以用下面的「我的程式」存起來。</p>
  <div class="note tip only-m"><b class="h">怎麼把程式碼貼進來</b>
    ① 在別的地方（例如備忘錄、LINE、Claude 的回覆）長按程式碼 →「全選」或拖曳選取範圍 →「拷貝」。<br>
    ② 回到這頁，點一下下面的黑色輸入框，再點一次（或長按）→ 出現選單後點「貼上」。<br>
    也可以直接按下方「貼上」按鈕，iPhone 會跳出「貼上」小按鈕，點它就好。<br><br>
    輸入框上方那排符號按鈕可以直接打出半形符號（可左右滑），<b>⇥縮排</b> 會輸入 4 個空格。</div>
  <div class="note tip only-d"><b class="h">怎麼把程式碼貼進來</b>
    ① 在別的地方用滑鼠選取程式碼，按 <span class="key">Ctrl</span> + <span class="key">C</span> 複製。<br>
    ② 點一下下面的黑色輸入框，按 <span class="key">Ctrl</span> + <span class="key">A</span>（全選舊內容）再按 <span class="key">Ctrl</span> + <span class="key">V</span> 貼上。<br><br>
    快捷鍵：<span class="key">Tab</span> 輸入 4 個空格、<span class="key">Ctrl</span> + <span class="key">Enter</span> 執行、<span class="key">Ctrl</span> + <span class="key">Shift</span> + <span class="key">Enter</span> 檢查。</div>
  ${symbar("ed")}
  <textarea id="ed" class="editor" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="在這裡輸入或貼上程式碼…">${esc(state.play)}</textarea>
  <div class="row" style="margin-top:10px">
    <button class="btn green" id="chkEd">幫我檢查</button>
    <button class="btn" id="runEd">執行</button>
  </div>
  <button class="btn gray" id="trEd" style="margin-top:10px">逐步看（一行一行看電腦怎麼執行）</button>
  <div class="row" style="margin-top:10px">
    <button class="btn gray" id="pasteEd">貼上</button>
    <button class="btn gray" id="clrEd">清空</button>
  </div>
  <div class="out" id="outEd" style="border-radius:14px;margin-top:10px;border:1px solid var(--line)"></div>
  <div id="trHost"></div>
  ${filesCard()}
  <div class="card" style="margin-top:14px"><h2>健檢會檢查哪些東西</h2>
  <ul style="padding-left:20px;margin:0">
   <li>全形符號、彎引號</li><li>括號、引號沒成對</li><li>if / for / while / def 少了冒號</li>
   <li>縮排沒對齊、Tab 和空格混用、冒號下一行沒縮排</li><li>Print、If、true 等大小寫錯誤</li>
   <li>if 裡把 == 寫成 =</li><li>input() 的文字沒轉成數字就拿去算</li><li>f 字串忘了加 f</li>
   <li>用 x 當乘號、^ 當次方</li><li>變數名稱違規、蓋掉內建函式（例如 print = 5）</li>
   <li>while True 沒有 break（無限迴圈）</li><li>最後再用真正的 Python 做一次語法檢查</li></ul>
  <div class="note guess" style="margin-bottom:0"><b class="h">限制</b>這是規則式的檢查，不是 AI。它抓得到「寫法」錯誤，抓不到「邏輯」錯誤（例如公式寫錯、算出來的數字不對）。偶爾也可能誤報，看不懂的話把程式碼和結果貼給 Claude 問。</div></div>`;
}
function bindPlay() {
  const ed = $("#ed");
  ed.oninput = () => { state.play = ed.value; store.set("play", ed.value); };
  ed.onkeydown = e => {
    if (e.key === "Tab") { e.preventDefault(); insertAt(ed, "    "); }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.shiftKey) { e.preventDefault(); runCheck(ed.value, $("#outEd")); }
    else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runInto(ed.value, $("#outEd")); }
  };
  $("#runEd").onclick = () => runInto(ed.value, $("#outEd"));
  $("#chkEd").onclick = () => runCheck(ed.value, $("#outEd"));
  $("#trEd").onclick = () => traceUI($("#trHost"), ed.value);
  $("#pasteEd").onclick = async () => {
    try { const t = await navigator.clipboard.readText(); if (t) { ed.value = t; ed.oninput(); runCheck(t, $("#outEd")); } }
    catch (e) { const o = $("#outEd"); o.className = "out show"; o.innerHTML = `<span class="dim">瀏覽器不允許直接讀取剪貼簿。請改用：點一下輸入框 → 長按（電腦按 Ctrl+V）→ 貼上。</span>`; }
  };
  $("#clrEd").onclick = () => { ed.value = ""; ed.oninput(); $("#outEd").className = "out"; ed.focus(); };
  bindSymbar();
  bindFiles();
}
function bindSymbar() {
  $$(".symbar button").forEach(b => b.onclick = () => {
    const t = $("#" + b.dataset.t); let s = b.dataset.s;
    if (s === "⇥縮排") s = "    "; if (s === "⏎換行") s = "\n";
    insertAt(t, s); t.oninput && t.oninput();
  });
}
function insertAt(t, s) {
  const a = t.selectionStart, b = t.selectionEnd;
  t.value = t.value.slice(0, a) + s + t.value.slice(b);
  t.selectionStart = t.selectionEnd = a + s.length; t.focus();
}

/* ---------- 課程內的可執行程式框 ---------- */
function bindRunboxes() {
  $$(".runbox[data-code]").forEach(box => {
    const code = decodeURIComponent(box.dataset.code);
    const out = $(".out", box);
    const r = $(".b-run", box), e = $(".b-edit", box);
    if (r) r.onclick = () => runInto(code, out);
    const tb = $(".b-trace", box); if (tb) tb.onclick = () => traceUI(box, code);
    if (e) e.onclick = () => { state.play = code; store.set("play", code); go("play"); };
  });
}

/* ---------- Python 執行器（Pyodide） ---------- */
let pyReady = null;
function setStatus(cls, txt) { $(".dot").className = "dot " + cls; $("#pyText").textContent = txt; }
function loadPy() {
  if (pyReady) return pyReady;
  setStatus("load", "執行器啟動中…");
  pyReady = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = PYODIDE_URL;
    s.onload = async () => {
      try {
        const py = await loadPyodide({ indexURL: new URL("pyodide/", location.href).href });
        py.runPython(PY_BOOT, { filename: "<site>" });
        setStatus("ok", "可以執行"); res(py);
      } catch (err) { setStatus("err", "載入失敗"); pyReady = null; rej(err); }
    };
    s.onerror = () => { setStatus("err", "載入失敗"); pyReady = null; rej(new Error("network")); };
    document.head.appendChild(s);
  });
  return pyReady;
}

async function runInto(code, out) {
  out.className = "out show";
  logAct("r");
  let note = "";
  if (fixQuotes(code) !== code) {
    code = fixQuotes(code);
    note = `<span class="dim">（提醒：你的程式裡有「彎引號」“ ”，已自動換成直引號 " 再執行。請到 iPhone「設定」→「一般」→「鍵盤」關掉「智慧型標點符號」。）</span>\n`;
  }
  if (typeof usesPygame === "function" && usesPygame(code)) return pgRun(code, out, note);
  out.innerHTML = `<span class="dim">${pyReady ? "執行中…" : "執行器啟動中，請稍候（第一次可能要 10～30 秒）…"}</span>`;
  let r;
  try { r = await runPy(code); }
  catch (e) { out.innerHTML = `<span class="e">執行器載入失敗。請確認有網路，然後重新整理網頁再試一次。</span>`; return; }
  showResult(out, note, r);
}
function showResult(out, note, r) {
  const cut = r.cut ? `\n<span class="dim">（輸出太多，後面省略）</span>\n` : "";
  if (!r.err) { out.innerHTML = note + (r.out ? esc(r.out) + cut : `<span class="dim">（程式跑完了，但沒有任何 print 輸出）</span>`); return; }
  /* 出錯時輸出太長的話只留開頭，錯誤說明才不會被推到很下面 */
  const body = r.err.includes("LoopTimeout") && r.out.length > 400 ? esc(r.out.slice(0, 400)) + `\n<span class="dim">…（後面還有很多，省略）</span>\n` : esc(r.out) + cut;
  if (/InputCancelled/.test(r.err)) { out.innerHTML = note + body + `<span class="dim">（你按了取消，程式已停止）</span>`; return; }
  out.innerHTML = note + body + explainError(r.err);
  logWeak(r.err.trim().split("\n").pop());
}

function explainError(msg) {
  const lines = msg.trim().split("\n");
  // 只留下跟使用者程式有關的部分
  let start = lines.findIndex(l => l.includes('File "<exec>"'));
  const shown = start >= 0 ? lines.slice(start).join("\n") : lines.slice(-4).join("\n");
  const last = lines[lines.length - 1];
  const lineNo = (msg.match(/File "<exec>", line (\d+)/g) || []).pop();
  const ln = lineNo ? lineNo.match(/\d+/)[0] : null;
  const zh = translateError(last);
  return `<span class="e">${esc(shown)}</span><span class="zh">中文解釋${ln ? `（問題在第 ${ln} 行附近）` : ""}：<br>${zh}</span>`;
}

function translateError(last) {
  const m = (re) => last.match(re);
  let r;
  if (r = m(/invalid character '(.)'/)) return `你打了一個 Python 看不懂的字元「${esc(r[1])}」。通常是在中文輸入法下打的<b>全形符號</b>（例如 （ ） ： ， ＂）。請切換成英文鍵盤，重新打這個符號。注意：只有放在引號 " " 裡面的文字可以用中文和全形符號。`;
  if (m(/unterminated string literal|EOL while scanning|unterminated triple/)) return "引號沒有成對。文字開頭有 \" 就一定要在結尾也有一個 \"。檢查是不是少打了右邊的引號。";
  if (m(/expected ':'/)) return "這一行結尾少了冒號 <b>:</b>。if、else、elif、for、while、def 這些開頭的行，最後都要加半形冒號。";
  if (m(/unexpected indent/)) return "這一行前面多了空格（縮排）。只有在 if、for、def 等冒號下面的行才需要縮排，其他行請從最左邊開始寫。";
  if (m(/expected an indented block/)) return "冒號 : 的下一行必須縮排（前面空 4 格）。";
  if (m(/unindent does not match/)) return "縮排的空格數不一致。同一層的程式，前面的空格數要完全一樣（建議都用 4 個）。";
  if (m(/was never closed|unmatched|does not match opening parenthesis/)) return "括號沒有成對。有幾個左括號 ( 就要有幾個右括號 )，[ ] 和 { } 也一樣。";
  if (r = m(/NameError: name '(.+?)' is not defined/)) return `Python 不認識「${esc(r[1])}」這個名字。可能原因：① 拼錯字（大小寫也算不同，Print 和 print 不一樣）② 這是文字但你忘了加引號 ③ 這個變數還沒建立就先使用了。`;
  if (m(/can only concatenate str \(not "int"\)|can only concatenate str \(not "float"\)/)) return "你用 + 把「文字」和「數字」接在一起，Python 不允許。請用 str(數字) 把數字轉成文字，或改用 f 字串：f\"…{數字}…\"。";
  if (m(/unsupported operand type/)) return "這兩種資料不能做這個運算。最常見是：input() 拿到的是文字，忘了用 int() 或 float() 轉成數字就拿去計算。";
  if (r = m(/invalid literal for int\(\) with base 10: (.+)/)) return `int() 只能把「整數樣子的文字」轉成數字，但收到的是 ${esc(r[1])}。如果輸入有小數點請改用 float()；也可能是輸入了空白或中文字。`;
  if (m(/could not convert string to float/)) return "float() 收到的文字不是數字（可能是空白、中文字或多了符號）。";
  if (m(/time\.sleep 加起來/)) return "time.sleep() 暫停的時間加起來超過 20 秒，網站幫你停下來了。把秒數改小一點再試。";
  if (m(/LoopTimeout/)) return `程式跑了 ${RUN_LIMIT} 秒還沒結束，網站自動幫你停下來了。多半是<b>無限迴圈</b>：檢查 while 的條件會不會有不成立的時候，迴圈裡有沒有改變那個變數（例如 n = n - 1），或有沒有 break。`;
  if (m(/InputCancelled/)) return "你按了取消，程式已停止。";
  if (m(/EOFError/)) return "程式問的次數比題目預期的多。檢查是不是多寫了 input()，或迴圈沒有在正確的時候停下來。";
  if (m(/not supported between instances of/)) return "拿「文字」和「數字」比大小了。最常見是 input() 拿到的是文字，要先用 int() 或 float() 轉成數字再比較。";
  if (r = m(/AttributeError: '(.+?)' object has no attribute '(.+?)'/)) return `${esc(r[1])} 這種資料沒有「.${esc(r[2])}」這個功能。檢查拼字；或這個變數裝的東西跟你想的不一樣，可以用 print(type(變數)) 看看。`;
  if (r = m(/AttributeError: module '(.+?)' has no attribute '(.+?)'/)) return `工具箱 ${esc(r[1])} 裡沒有「${esc(r[2])}」。檢查拼字；在電腦上也要確認你的檔名沒有取成 ${esc(r[1])}.py。`;
  if (r = m(/(?:ModuleNotFoundError|No module named).*?'(.+?)'/)) return `找不到「${esc(r[1])}」這個工具箱。檢查拼字；如果是要另外安裝的套件，這個網頁裡可能不能用，要在電腦上安裝。`;
  if (r = m(/UnboundLocalError: .*?variable '(.+?)'/)) return `在函式裡面改了 ${esc(r[1])}，Python 就把它當成函式自己的新變數，但它還沒有值。建議把它當參數傳進來，再用 return 交回去。`;
  if (m(/FileNotFoundError/)) return "找不到這個檔案。檢查檔名；如果是第一次執行、還沒有存檔，可以用 try / except FileNotFoundError 處理。";
  if (m(/RecursionError/)) return "函式一直呼叫自己，停不下來。檢查有沒有「到某個條件就 return」的那一行。";
  if (m(/missing \d+ required positional argument/)) return "呼叫函式時少給了資料。看一下 def 那行有幾個參數，呼叫時就要給幾個。";
  if (m(/object is not subscriptable/)) return "你對不能用編號的資料用了方括號 [ ]。只有串列、字典、文字這類資料才能用 [ ] 拿內容。";
  if (m(/Maybe you meant '=='/)) return "判斷相等要用兩個等號 == ，一個 = 是「放進變數」。";
  if (m(/Perhaps you forgot a comma/)) return "兩個東西之間可能少了逗號 , ，或是少了 + 。";
  if (m(/'(break|continue)' .*loop|'break' outside loop/)) return "break 和 continue 只能寫在 for 或 while 迴圈裡面，檢查縮排有沒有對。";
  if (m(/ZeroDivisionError/)) return "除以 0 了。數學上不能除以 0，請檢查分母。";
  if (m(/IndexError/)) return "你要拿串列的第幾個，但它沒有那麼多個。記得編號從 0 開始，3 個東西的編號是 0、1、2。";
  if (m(/KeyError/)) return "字典裡找不到這個鍵（名稱）。檢查拼字是否完全一樣。";
  if (m(/TypeError: .*takes .* positional argument/)) return "呼叫函式時給的參數數量不對。看一下 def 那行定義了幾個參數。";
  if (m(/TypeError: 'str' object is not callable|'int' object is not callable/)) return "你把變數取了和函式一樣的名字（例如 print = 5 或 input = ...），把原本的功能蓋掉了。換個變數名稱，再重新執行。";
  if (m(/SyntaxError/)) return "語法錯誤：寫法不符合 Python 規則。常見原因：少了引號或括號、用了全形符號、少了冒號、= 和 == 搞混。看箭頭 ^ 指的位置附近。";
  if (m(/IndentationError/)) return "縮排錯誤：每行開頭的空格不對。";
  if (m(/TypeError/)) return "資料種類用錯了，例如把文字當數字算。查看 錯誤 頁的 TypeError。";
  if (m(/ValueError/)) return "值不合理，例如 int(\"abc\")。查看 錯誤 頁的 ValueError。";
  return "這個錯誤沒有內建中文解釋。把整段紅字複製給 Claude，請它幫你看。";
}

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function offText() {
  const o = window.offlineState || {};
  if (!("caches" in window)) return "這個瀏覽器不支援離線使用。";
  if (o.ok) return "離線資料已全部下載，沒有網路也能使用（包含執行程式）。";
  if (o.total && o.done < o.total) return `離線資料下載中：${o.done} / ${o.total}（請保持網路連線）`;
  if (o.err) return "離線資料有部分下載失敗，有網路時會再試一次，也可以按下面按鈕重新下載。";
  return "準備下載離線資料…";
}
window.addEventListener("offlineprogress", () => {
  const el = document.getElementById("offInfo"); if (el) el.textContent = offText();
  const o = window.offlineState;
  if (!pyReady && o.total) { if (o.ok) setStatus("ok", "可離線使用"); else if (o.done < o.total) setStatus("load", `下載中 ${o.done}/${o.total}`); }
});
drawLogo(); window.addEventListener("themechange", drawLogo);
setPlat(state.plat);
render();
/* 剛自動更新完，顯示一下提示 */
try {
  if (sessionStorage.getItem("pyl_upd") === window.APP_VER && !sessionStorage.getItem("pyl_upd_shown")) {
    sessionStorage.setItem("pyl_upd_shown", "1");
    const t = document.createElement("div"); t.className = "toast"; t.textContent = "已自動更新到 v" + window.APP_VER;
    document.body.appendChild(t); setTimeout(() => t.remove(), 3000);
  }
} catch (e) {}
