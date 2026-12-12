/* ===== Python 從零開始：主程式 ===== */
const PYODIDE_URL = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.js";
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
  [/縮排|Tab|indent/i, "縮排錯誤"], [/括號|never closed|unmatched/, "括號沒成對"], [/input\(\)|can only concatenate|unsupported operand/, "文字和數字混用"],
  [/ f|f 字串/, "f 字串忘了 f"], [/乘號|次方/, "運算符號用錯"], [/變數名稱|蓋掉/, "變數命名"], [/無限迴圈/, "無限迴圈"],
  [/NameError|不認識/, "名字打錯"], [/ValueError|invalid literal|convert/, "轉換數字失敗"], [/ZeroDivision/, "除以零"], [/IndexError/, "編號超出範圍"]];
function logWeak(msg) {
  const r = WEAK_RULES.find(([re]) => re.test(msg)); if (!r) return;
  state.weak[r[1]] = (state.weak[r[1]] || 0) + 1; store.set("weak", state.weak);
}

/* ---------- 平台切換 ---------- */
function setPlat(p) {
  state.plat = p; store.set("plat", p);
  document.body.className = "plat-" + p;
  $("#tabM").className = "segbtn" + (p === "m" ? " active-m" : "");
  $("#tabD").className = "segbtn" + (p === "d" ? " active-d" : "");
}
$$(".segbtn").forEach(b => b.onclick = () => setPlat(b.dataset.plat));

/* ---------- 導覽 ---------- */
function go(hash) { location.hash = hash; }
$$(".nav").forEach(b => b.onclick = () => go(b.dataset.nav));
window.addEventListener("hashchange", render);

function setNav(name) { $$(".nav").forEach(b => b.classList.toggle("on", b.dataset.nav === name)); }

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
  else { setNav("home"); v.innerHTML = homePage(); }
  bindRunboxes();
}

/* ---------- 頁面：總覽 ---------- */
function homePage() {
  const n = LESSONS.length, d = state.done.length;
  const next = LESSONS.findIndex((_, i) => !state.done.includes(i));
  const ni = next === -1 ? n - 1 : next;
  const t = state.log[today()] || {};
  const tasks = [
    [t.l > 0, "完成一課", `上完一課並按「✅ 我學會了」（下一課：第 ${ni} 課）`, `lesson-${ni}`],
    [t.r > 0, "執行一次程式", "在課程或練習區按「▶ 執行」跑任何一段程式", "play"],
    [t.c > 0, "健檢一次程式碼", "在練習區按「🩺 幫我檢查」，看看自己哪裡寫錯", "play"]];
  const okN = tasks.filter(x => x[0]).length;
  // 7 天
  const days = [...Array(7)].map((_, i) => { const dt = new Date(); dt.setDate(dt.getDate() - 6 + i); return dt; });
  const wk = days.map(dt => state.log[today(dt)] || {});
  const sum = k => wk.reduce((a, o) => a + (o[k] || 0), 0);
  const active = wk.filter(o => (o.l || 0) + (o.r || 0) + (o.c || 0) > 0).length;
  const md = dt => `${dt.getMonth() + 1}/${dt.getDate()}`;
  const wd = "日一二三四五六";
  const weak = Object.entries(state.weak).sort((x, y) => y[1] - x[1])[0];
  return `
  <p class="label" style="margin:2px 4px 12px;font-size:17px">課程、練習、符號和錯誤字典都在下方的選單。</p>
  <div class="card focus">
    <div class="hd"><h2>今日任務</h2><span class="label" style="font-size:16px;color:var(--text)">完成 ${okN} / 3 項</span></div>
    ${tasks.map(([ok, tt, ts, h]) => `<button class="task ${ok ? "ok" : ""}" onclick="go('${h}')"><div class="ck">${ok ? "✓" : ""}</div><div><div class="tt">${tt}</div><div class="ts">${ts}</div></div></button>`).join("")}
  </div>
  <div class="card cont">
    <div class="ct">繼續上課：${LESSONS[ni].emoji} 第 ${ni} 課　${LESSONS[ni].title}</div>
    <div class="cs">已完成 ${d} / ${n} 課　·　${state.plat === "m" ? "📱 手機版" : "💻 電腦版"}（最上方可切換）</div>
    <div class="bar"><div style="width:${Math.round(d / n * 100)}%"></div></div>
    <button class="btn" onclick="go('lesson-${ni}')">繼續上課</button>
  </div>
  <div class="card">
    <h2>你的弱點<small>從健檢和執行時最常出現的錯誤算出來</small></h2>
    ${weak ? `<div style="font-weight:800;font-size:22px;margin-top:6px">${weak[0]}</div>
      <div class="label" style="font-size:16px">累計出現 ${weak[1]} 次</div>
      <div class="weak"><button class="btn gray" style="flex:0 0 42%" onclick="go('play')">去練習</button><button class="btn" onclick="go('errors')">看錯誤字典</button></div>`
    : `<div class="label" style="font-size:16px">還沒有資料。在練習區用「🩺 幫我檢查」或執行程式出錯後，這裡會統計你最常犯的錯。</div>`}
  </div>
  <div class="card">
    <h2>這 7 天的學習報告<small>${md(days[0])}～${md(days[6])}・有練習 ${active} 天</small></h2>
    <div class="days">${days.map((dt, i) => `<div class="${(wk[i].l || 0) + (wk[i].r || 0) + (wk[i].c || 0) > 0 ? "on" : ""}"><i></i>${wd[dt.getDay()]}</div>`).join("")}</div>
    <div class="stats">
      <div class="stat"><div class="v">${sum("l")}</div><div class="l">本週完成課數</div></div>
      <div class="stat"><div class="v">${sum("r")}</div><div class="l">執行程式次數</div></div>
      <div class="stat"><div class="v">${sum("c")}</div><div class="l">健檢次數</div></div>
      <div class="stat"><div class="v">${d}</div><div class="l">累計完成課數</div></div>
    </div>
    <p class="label" style="margin-bottom:0">紀錄只存在這台裝置的瀏覽器裡。</p>
  </div>
  <div class="card">
    <h2>📖 怎麼使用這個網站</h2>
    <div class="step"><div class="n">1</div><div>最上方選 <b>📱 手機版</b> 或 <b>💻 電腦版</b>。兩個版本的課程內容一樣，差別在「怎麼打字、按哪裡」的說明。</div></div>
    <div class="step"><div class="n">2</div><div>點下方 <b>📚 課程</b>，從第 0 課開始照順序上。</div></div>
    <div class="step"><div class="n">3</div><div>看到藍色框框的程式碼，按 <b>▶ 執行</b> 就能看到結果。按 <b>✏️ 改改看</b> 會把程式碼搬到練習區讓你自己修改。</div></div>
    <div class="step"><div class="n">4</div><div>看不懂符號就點下方 <b>🔣 符號</b>；程式出現紅字錯誤就點 <b>🚨 錯誤</b> 查中文解釋。</div></div>
    <div class="step"><div class="n">5</div><div>自己寫的程式或從別處複製的程式碼，貼到 <b>✏️ 練習</b> 頁按 <b>🩺 幫我檢查</b>，會逐行告訴你哪裡錯、怎麼改。</div></div>
    <div class="step"><div class="n">6</div><div>每課最後按 <b>✅ 我學會了</b>，進度就會記錄下來。</div></div>
    <div class="note warn"><b class="h">⚠️ 第一次按「▶ 執行」要等一下</b>網站要先下載 Python 執行器（約十幾 MB），右上角會顯示「載入中」，變成綠燈「可以執行」就好了。建議第一次在 Wi-Fi 下使用。之後瀏覽器通常會快取，比較快。</div>
  </div>
  <button class="btn gray" style="margin:0 0 14px" onclick="document.getElementById('res').scrollIntoView({behavior:'smooth'})">📎 看推薦學習資源（Python Tutor、pygame…）</button>
  <div class="card only-m">
    <h2>📲 把這個網站放到 iPhone 主畫面</h2>
    <p>這樣以後點圖示就能打開，像 App 一樣。</p>
    <div class="step"><div class="n">1</div><div>用 <b>Safari</b> 打開這個網頁（其他瀏覽器步驟不同）。</div></div>
    <div class="step"><div class="n">2</div><div>點畫面最下方中間的 <b>分享按鈕</b>（一個方框，上面有向上的箭頭 <span class="key">⬆︎</span>）。如果看不到工具列，先往上滑一下網頁讓它出現。</div></div>
    <div class="step"><div class="n">3</div><div>在跳出來的選單往下滑，點 <b>「加入主畫面」</b>。</div></div>
    <div class="step"><div class="n">4</div><div>右上角點 <b>「新增」</b>。回到主畫面就會看到圖示。</div></div>
    <div class="note guess"><b class="h">💭 推論（未逐一驗證）</b>不同 iOS 版本的分享按鈕位置可能略有不同（例如在網址列右邊的「⋯」裡）。找不到的話截圖給 Claude 看。</div>
  </div>
  <div class="card only-d">
    <h2>🔖 把這個網站加入書籤</h2>
    <div class="step"><div class="n">1</div><div>在這個網頁上，同時按鍵盤 <span class="key">Ctrl</span> + <span class="key">D</span>。</div></div>
    <div class="step"><div class="n">2</div><div>跳出小視窗後按 <b>「完成」</b>。之後在瀏覽器書籤列就找得到。</div></div>
  </div>
  ${resourcesCard()}`;
}

function resourcesCard() {
  return `<div class="card" id="res"><h2>📎 推薦學習資源</h2>
  <p class="label" style="margin-top:0">以下網站都在 2026-12-12 上網查證過。點連結會開新分頁。</p>
  ${RESOURCES.map(g => `<h3>${g.cat}</h3>` + g.items.map(r => `
    <div style="background:var(--card2);border-radius:12px;padding:12px;margin:8px 0">
      <div style="font-weight:800">${r.n} ${r.tag ? `<span class="ptag d">${r.tag}</span>` : ""}</div>
      <div class="label">🌐 ${r.lang}</div>
      <div style="font-size:15px;margin:4px 0">${r.d}</div>
      <a href="${r.u}" target="_blank" rel="noopener" style="color:#8fc1ff;word-break:break-all;font-size:14px">${r.u}</a>
    </div>`).join("")).join("")}
  <div class="note guess" style="margin-bottom:0"><b class="h">💭 建議順序（推論）</b>本站 19 課 → 不懂的地方用 Python Tutor 看 → Program Arcade Games 開始做有畫面的遊戲 → 有興趣再上 CS50P / CS50G。</div></div>`;
}

/* ---------- 頁面：課程列表 ---------- */
function lessonList() {
  return `<h2 style="margin:4px 4px 12px">📚 全部課程</h2>` + LESSONS.map((l, i) => `
    <button class="litem ${state.done.includes(i) ? "done" : ""}" onclick="go('lesson-${i}')">
      <div class="num">${state.done.includes(i) ? "✓" : i}</div>
      <div><div class="t">${l.emoji} ${l.title}</div><div class="s">${l.goal}</div></div>
      <div class="arr">›</div>
    </button>`).join("");
}

/* ---------- 頁面：單一課程 ---------- */
function lessonPage(i) {
  const l = LESSONS[i]; if (!l) return "找不到這一課";
  const done = state.done.includes(i);
  return `<div class="lesson">
    <div class="label">第 ${i} 課（共 ${LESSONS.length} 課：第 0～${LESSONS.length - 1} 課）</div>
    <h1>${l.emoji} ${l.title}</h1>
    <div class="goal">🎯 這課目標：${l.goal}</div>
    ${l.body}
    <div class="card" style="margin-top:20px">
      <button class="btn ${done ? "gray" : "green"}" onclick="toggleDone(${i})">${done ? "↩︎ 取消完成標記" : "✅ 我學會了，標記完成"}</button>
      <div class="navrow">
        ${i > 0 ? `<button class="btn gray" onclick="go('lesson-${i - 1}')">‹ 上一課</button>` : ""}
        ${i < LESSONS.length - 1 ? `<button class="btn" onclick="go('lesson-${i + 1}')">下一課 ›</button>` : ""}
      </div>
    </div></div>`;
}
function toggleDone(i) {
  if (!state.done.includes(i)) logAct("l");
  state.done = state.done.includes(i) ? state.done.filter(x => x !== i) : [...state.done, i];
  store.set("done", state.done);
  if (state.done.includes(i) && i < LESSONS.length - 1) go("lesson-" + (i + 1)); else render();
}

/* ---------- 頁面：符號字典 ---------- */
function symbolsPage() {
  return `<h2 style="margin:4px">🔣 符號與英文單字字典</h2>
  <p class="label" style="margin:4px 4px 10px">程式裡每個符號、英文字的意思。可以搜尋，例如輸入「冒號」或「print」。</p>
  <input class="search" id="symq" placeholder="🔍 搜尋符號或中文…" autocapitalize="off" autocorrect="off">
  <div id="symlist">${symItems("")}</div>`;
}
function symItems(q) {
  q = q.trim().toLowerCase();
  return SYMBOLS.filter(s => !q || (s.s + s.name + s.desc + (s.kb || "")).toLowerCase().includes(q)).map(s => `
    <div class="card sym"><div class="s">${esc(s.s)}</div><div class="d">
      <b>${s.name}</b>${s.desc}
      ${s.ex ? `<div class="ex2">例：<span class="k">${esc(s.ex)}</span></div>` : ""}
      ${s.kbm ? `<div class="ex2 only-m">📱 iPhone 怎麼打：${s.kbm}</div>` : ""}
      ${s.kbd ? `<div class="ex2 only-d">💻 電腦怎麼打：${s.kbd}</div>` : ""}
    </div></div>`).join("") || `<p class="label">找不到，換個關鍵字試試。</p>`;
}
function bindSymSearch() { const q = $("#symq"); q.oninput = () => $("#symlist").innerHTML = symItems(q.value); }

/* ---------- 頁面：錯誤字典 ---------- */
function errorsPage() {
  return `<h2 style="margin:4px">🚨 錯誤訊息中文字典</h2>
  <div class="card"><p style="margin:0">程式出錯時，Python 會印出一段紅色英文。<b>先看最後一行</b>，冒號前面是「錯誤種類」，冒號後面是「原因」。下面依種類解釋。</p></div>
  <div class="card"><h2>🔝 新手最常犯的錯（網路整理）</h2>
  ${MISTAKES.map((m, i) => `<details><summary>${i + 1}. ${m.t}</summary><p>${m.d}</p>${m.bad ? `<div class="label">❌ 錯誤寫法</div><div class="runbox"><pre>${esc(m.bad)}</pre></div>` : ""}${m.good ? `<div class="label">✅ 正確寫法</div><div class="runbox"><pre>${esc(m.good)}</pre></div>` : ""}<div class="label">來源：${m.src.map(u => `<a href="${u}" target="_blank" rel="noopener" style="color:#8fc1ff;word-break:break-all">${u.replace(/^https?:\/\//, "").split("/")[0]}</a>`).join("、")}</div></details>`).join("")}
  <p class="label" style="margin-bottom:0">有程式碼想確認？到 ✏️ 練習 頁貼上，按 🩺 幫我檢查。</p></div>
  <h2 style="margin:16px 4px 8px">📖 錯誤訊息逐一解釋</h2>
  ${ERRORS.map(e => `<div class="card"><h2 class="mono" style="color:#ff8fa3;font-size:18px;word-break:break-all">${e.name}</h2>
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
  return `<h2 style="margin:4px">✏️ 練習 ＆ 🩺 程式健檢</h2>
  <p class="label" style="margin:4px">在下面寫程式或<b>貼上別處的程式碼</b>，按「🩺 幫我檢查」會逐行找出錯誤並教你怎麼改；按「▶ 執行」實際跑跑看。內容會自動暫存在這台裝置。</p>
  <div class="note tip only-m"><b class="h">📱 怎麼把程式碼貼進來</b>
    ① 在別的地方（例如備忘錄、LINE、Claude 的回覆）長按程式碼 →「全選」或拖曳選取範圍 →「拷貝」。<br>
    ② 回到這頁，點一下下面的黑色輸入框，再點一次（或長按）→ 出現選單後點「貼上」。<br>
    也可以直接按下方「📋 貼上」按鈕，iPhone 會跳出「貼上」小按鈕，點它就好。<br><br>
    輸入框上方那排符號按鈕可以直接打出半形符號（可左右滑），<b>⇥縮排</b> 會輸入 4 個空格。</div>
  <div class="note tip only-d"><b class="h">💻 怎麼把程式碼貼進來</b>
    ① 在別的地方用滑鼠選取程式碼，按 <span class="key">Ctrl</span> + <span class="key">C</span> 複製。<br>
    ② 點一下下面的黑色輸入框，按 <span class="key">Ctrl</span> + <span class="key">A</span>（全選舊內容）再按 <span class="key">Ctrl</span> + <span class="key">V</span> 貼上。<br><br>
    快捷鍵：<span class="key">Tab</span> 輸入 4 個空格、<span class="key">Ctrl</span> + <span class="key">Enter</span> 執行、<span class="key">Ctrl</span> + <span class="key">Shift</span> + <span class="key">Enter</span> 檢查。</div>
  ${symbar("ed")}
  <textarea id="ed" class="editor" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="在這裡輸入或貼上程式碼…">${esc(state.play)}</textarea>
  <div class="row" style="margin-top:10px">
    <button class="btn green" id="chkEd">🩺 幫我檢查</button>
    <button class="btn" id="runEd">▶ 執行</button>
  </div>
  <div class="row" style="margin-top:10px">
    <button class="btn gray" id="pasteEd">📋 貼上</button>
    <button class="btn gray" id="clrEd">🗑 清空</button>
  </div>
  <div class="out" id="outEd" style="border-radius:14px;margin-top:10px;border:1px solid var(--line)"></div>
  <div class="card" style="margin-top:14px"><h2>🩺 健檢會檢查哪些東西</h2>
  <ul style="padding-left:20px;margin:0">
   <li>全形符號、彎引號</li><li>括號、引號沒成對</li><li>if / for / while / def 少了冒號</li>
   <li>縮排沒對齊、Tab 和空格混用、冒號下一行沒縮排</li><li>Print、If、true 等大小寫錯誤</li>
   <li>if 裡把 == 寫成 =</li><li>input() 的文字沒轉成數字就拿去算</li><li>f 字串忘了加 f</li>
   <li>用 x 當乘號、^ 當次方</li><li>變數名稱違規、蓋掉內建函式（例如 print = 5）</li>
   <li>while True 沒有 break（無限迴圈）</li><li>最後再用真正的 Python 做一次語法檢查</li></ul>
  <div class="note guess" style="margin-bottom:0"><b class="h">💭 限制</b>這是規則式的檢查，不是 AI。它抓得到「寫法」錯誤，抓不到「邏輯」錯誤（例如公式寫錯、算出來的數字不對）。偶爾也可能誤報，看不懂的話把程式碼和結果貼給 Claude 問。</div></div>`;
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
  $("#pasteEd").onclick = async () => {
    try { const t = await navigator.clipboard.readText(); if (t) { ed.value = t; ed.oninput(); runCheck(t, $("#outEd")); } }
    catch (e) { const o = $("#outEd"); o.className = "out show"; o.innerHTML = `<span class="dim">瀏覽器不允許直接讀取剪貼簿。請改用：點一下輸入框 → 長按（電腦按 Ctrl+V）→ 貼上。</span>`; }
  };
  $("#clrEd").onclick = () => { ed.value = ""; ed.oninput(); $("#outEd").className = "out"; ed.focus(); };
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
    if (e) e.onclick = () => { state.play = code; store.set("play", code); go("play"); };
  });
}

/* ---------- Python 執行器（Pyodide） ---------- */
let pyReady = null;
function setStatus(cls, txt) { $(".dot").className = "dot " + cls; $("#pyText").textContent = txt; }
function loadPy() {
  if (pyReady) return pyReady;
  setStatus("load", "執行器載入中…");
  pyReady = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = PYODIDE_URL;
    s.onload = async () => {
      try {
        const py = await loadPyodide();
        py.runPython(`
import builtins, js
def _zh_input(msg=""):
    msg = str(msg)
    print(msg, end="")
    r = js.prompt(msg if msg else "請輸入：")
    if r is None:
        r = ""
    print(r)
    return r
builtins.input = _zh_input
`);
        setStatus("ok", "可以執行"); res(py);
      } catch (err) { setStatus("err", "載入失敗"); pyReady = null; rej(err); }
    };
    s.onerror = () => { setStatus("err", "載入失敗（請檢查網路）"); pyReady = null; rej(new Error("network")); };
    document.head.appendChild(s);
  });
  return pyReady;
}

async function runInto(code, out) {
  out.className = "out show";
  logAct("r");
  let note = "";
  if (/[“”‘’]/.test(code)) {
    code = code.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    note = `<span class="dim">（提醒：你的程式裡有「彎引號」“ ”，已自動換成直引號 " 再執行。請到 iPhone「設定」→「一般」→「鍵盤」關掉「智慧型標點符號」。）</span>\n`;
  }
  out.innerHTML = `<span class="dim">⏳ ${pyReady ? "執行中…" : "第一次使用，正在下載 Python 執行器，請稍候（可能要 10～30 秒）…"}</span>`;
  let py;
  try { py = await loadPy(); }
  catch (e) { out.innerHTML = `<span class="e">執行器載入失敗。請確認有網路，然後重新整理網頁再試一次。</span>`; return; }
  let buf = "";
  py.setStdout({ batched: s => { buf += s + "\n"; } });
  py.setStderr({ batched: s => { buf += s + "\n"; } });
  try {
    const ns = py.globals.get("dict")();
    py.runPython(code, { globals: ns });
    ns.destroy && ns.destroy();
    out.innerHTML = note + (buf ? esc(buf) : `<span class="dim">（程式跑完了，但沒有任何 print 輸出）</span>`);
  } catch (err) {
    out.innerHTML = note + esc(buf) + explainError(String(err.message || err));
    logWeak(String(err.message || err).trim().split("\n").pop());
  }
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
  return `<span class="e">${esc(shown)}</span><span class="zh">🈶 中文解釋${ln ? `（問題在第 ${ln} 行附近）` : ""}：<br>${zh}</span>`;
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
  if (m(/ZeroDivisionError/)) return "除以 0 了。數學上不能除以 0，請檢查分母。";
  if (m(/IndexError/)) return "你要拿串列的第幾個，但它沒有那麼多個。記得編號從 0 開始，3 個東西的編號是 0、1、2。";
  if (m(/KeyError/)) return "字典裡找不到這個鍵（名稱）。檢查拼字是否完全一樣。";
  if (m(/TypeError: .*takes .* positional argument/)) return "呼叫函式時給的參數數量不對。看一下 def 那行定義了幾個參數。";
  if (m(/TypeError: 'str' object is not callable|'int' object is not callable/)) return "你把變數取了和函式一樣的名字（例如 print = 5 或 input = ...），把原本的功能蓋掉了。換個變數名稱，再重新執行。";
  if (m(/SyntaxError/)) return "語法錯誤：寫法不符合 Python 規則。常見原因：少了引號或括號、用了全形符號、少了冒號、= 和 == 搞混。看箭頭 ^ 指的位置附近。";
  if (m(/IndentationError/)) return "縮排錯誤：每行開頭的空格不對。";
  if (m(/TypeError/)) return "資料種類用錯了，例如把文字當數字算。查看 🚨 錯誤 頁的 TypeError。";
  if (m(/ValueError/)) return "值不合理，例如 int(\"abc\")。查看 🚨 錯誤 頁的 ValueError。";
  return "這個錯誤沒有內建中文解釋。把整段紅字複製給 Claude，請它幫你看。";
}

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

setPlat(state.plat);
render();
