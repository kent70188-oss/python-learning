/* ===== 今日複習、備份與還原、我的程式 ===== */

/* ---------- 每一題的固定編號（用題目文字算，課程順序調整也不會對錯題） ---------- */
function itemKey(i, item) {
  let h = 5381; for (const c of item.q) h = (h * 33 ^ c.codePointAt(0)) >>> 0;
  return i + "." + h.toString(36);
}
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return today(d); };

/* ---------- 今日複習：答錯的題目隔 1、3、7 天再考一次，連續答對 3 次就畢業 ---------- */
const SRS_DAYS = [1, 3, 7];
const REVIEW_MAX = 10;
const saveSrs = () => store.set("srs", state.srs);
function allItems() {
  const r = {};
  for (const i in EXTRA) for (const kind of ["quiz", "practice"]) (EXTRA[i][kind] || []).forEach((it, k) => { r[itemKey(i, it)] = { i: +i, k, kind }; });
  return r;
}
function dueItems() {
  const all = allItems(), t = today();
  return Object.entries(state.srs).filter(([key, s]) => all[key] && s.due <= t).sort((a, b) => a[1].due < b[1].due ? -1 : 1).map(([key]) => all[key]);
}
function srsWrong(key) { state.srs[key] = { n: 0, due: addDays(SRS_DAYS[0]) }; saveSrs(); }
function srsRight(key) {
  const s = state.srs[key]; if (!s || s.due > today()) return; /* 還沒到複習日，提早答對不算 */
  s.n++;
  if (s.n >= SRS_DAYS.length) delete state.srs[key]; else s.due = addDays(SRS_DAYS[s.n]);
  saveSrs();
}
const elItem = (el, kind) => { const it = EXTRA[el.dataset.i][kind][el.dataset.k]; return itemKey(el.dataset.i, it); };
function quizResult(el, ok) {
  const key = elItem(el, "quiz"); ok ? srsRight(key) : srsWrong(key);
  if ((location.hash || "").startsWith("#lesson-")) {
    const all = $$(".quiz"), done = all.filter(z => z.dataset.ans);
    if (done.length === all.length) { state.quiz[el.dataset.i] = { ok: done.filter(z => z.dataset.ans === "ok").length, n: all.length, d: today() }; store.set("quiz", state.quiz); }
  }
}
function practiceResult(el, ok) {
  if (!ok) return; /* 練習可以一直試，做錯不算；看答案才排複習 */
  const key = elItem(el, "practice");
  if (!el.dataset.peek) srsRight(key);
  if (!state.prac[key]) { state.prac[key] = 1; store.set("prac", state.prac); }
}
function practicePeek(el) { el.dataset.peek = "1"; srsWrong(elItem(el, "practice")); }
function practiceDraft(el, code) {
  if (el.dataset.review) return;
  const key = elItem(el, "practice"), p = EXTRA[el.dataset.i].practice[el.dataset.k];
  if (code === p.starter) delete state.drafts[key]; else state.drafts[key] = code;
  store.set("drafts", state.drafts);
}
function reviewHomeCard() {
  const due = dueItems().length, wait = Object.keys(state.srs).length;
  if (!wait) return "";
  return `<div class="card rv"><div class="eyebrow" style="color:#34c759">今日複習</div>
    ${due ? `<div class="ct">有 ${due} 題該複習了</div><div class="label">答錯或看過答案的題目，隔幾天再做一次才會真的記住。</div>
    <button class="btn green" style="margin-top:12px" onclick="go('review')">開始複習</button>`
    : `<div class="ct">今天沒有要複習的題目</div><div class="label">還有 ${wait} 題排在之後幾天。</div>`}</div>`;
}
function reviewPage() {
  const items = dueItems(), now = items.slice(0, REVIEW_MAX);
  if (!now.length) return `<h1 class="ptitle">今日複習</h1><div class="card"><p style="margin-top:0"><b>今天的複習都做完了！</b></p><p class="label">之後答錯的題目，會自動排在 1、3、7 天後再出現。</p><button class="btn" onclick="go('home')">回首頁</button></div>`;
  return `<h1 class="ptitle">今日複習</h1>
  <p class="label" style="margin:0 4px 14px">共 ${items.length} 題${items.length > REVIEW_MAX ? `，先做 ${REVIEW_MAX} 題` : ""}。答對會隔更久再出現，連續答對 3 次就不再出現。</p>
  <div class="card">${now.map(({ i, k, kind }) => { const lab = `<span class="ptag d">第 ${i} 課</span>`; return kind === "quiz" ? quizHTML(i, k, lab) : pracHTML(i, k, lab); }).join("")}<div class="qscore label"></div></div>
  <button class="btn" onclick="render()">做完了，看看還有沒有</button>`;
}

/* ---------- 清除紀錄 ---------- */
function clearRecords() {
  if (!confirm("確定要清除所有學習紀錄嗎？包含完成的課、複習題目和練習寫到一半的內容。「我的程式」和學習路線的打勾會保留。這個動作不能復原。")) return;
  Object.assign(state, { done: [], log: {}, weak: {}, srs: {}, prac: {}, drafts: {}, quiz: {} });
  ["done", "log", "weak", "srs", "prac", "drafts", "quiz"].forEach(k => store.set(k, state[k]));
  render();
}

/* ---------- 備份與還原 ---------- */
const isObj = v => v && typeof v === "object" && !Array.isArray(v);
const each = (o, f) => isObj(o) && Object.values(o).every(f);
const isKey = s => /^\d+\.[0-9a-z]+$/.test(s);
/* 還原時逐項檢查格式，不對的就不收 */
const BACKUP_KEYS = {
  plat: v => v === "m" || v === "d",
  done: v => Array.isArray(v) && v.every(x => Number.isInteger(x) && x >= 0 && x < LESSONS.length),
  last: v => Number.isInteger(v),
  log: v => each(v, isObj),
  weak: v => each(v, Number.isFinite) && Object.keys(v).every(k => WEAK_RULES.some(r => r[1] === k)),
  play: v => typeof v === "string",
  srs: v => each(v, x => isObj(x) && Number.isInteger(x.n) && /^\d{4}-\d\d-\d\d$/.test(x.due)) && Object.keys(v).every(isKey),
  prac: v => isObj(v) && Object.keys(v).every(isKey),
  drafts: v => each(v, x => typeof x === "string") && Object.keys(v).every(isKey),
  quiz: v => each(v, x => isObj(x) && Number.isInteger(x.ok) && Number.isInteger(x.n)),
  files: v => Array.isArray(v) && v.every(f => isObj(f) && typeof f.name === "string" && typeof f.code === "string"),
  rm: isObj,
  readUpd: v => Array.isArray(v) && v.every(x => typeof x === "string"),
};
function backupCard() {
  return `<div class="card" id="backup"><h2>備份與還原</h2>
    <p style="margin-top:0">把學習紀錄、複習題目和「我的程式」存成一個檔案。換手機或清除瀏覽器資料前，記得先備份。</p>
    <div class="row"><button class="btn" onclick="doBackup()">備份</button><button class="btn gray" onclick="document.getElementById('bkFile').click()">還原</button></div>
    <input type="file" id="bkFile" accept=".json,application/json,text/plain" style="display:none" onchange="doRestore(this)">
    <div id="bkMsg" class="label" style="margin-top:8px"></div></div>`;
}
const bkSay = t => { const e = document.getElementById("bkMsg"); if (e) e.textContent = t; };
async function doBackup() {
  const data = {};
  for (const k in BACKUP_KEYS) { const v = store.get(k, null); if (v !== null) data[k] = v; }
  const name = `python-learning-${today()}.json`, text = JSON.stringify({ app: "python-learning", v: 1, date: today(), data });
  const file = new File([text], name, { type: "application/json" });
  /* 手機：用分享選單，可以選「儲存到檔案」；電腦：直接下載 */
  if (state.plat === "m" && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); bkSay("已送出備份檔。"); return; } catch (e) { if (e.name === "AbortError") { bkSay("已取消備份。"); return; } }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  bkSay(`已下載 ${name}`);
}
async function doRestore(input) {
  const f = input.files[0]; input.value = ""; if (!f) return;
  let j; try { j = JSON.parse(await f.text()); } catch (e) { bkSay("這個檔案讀不懂，請選備份時存下來的 .json 檔。"); return; }
  if (!isObj(j) || j.app !== "python-learning" || !isObj(j.data)) { bkSay("這不是本站的備份檔。"); return; }
  const good = Object.keys(BACKUP_KEYS).filter(k => k in j.data && BACKUP_KEYS[k](j.data[k]));
  if (!good.length) { bkSay("備份檔裡沒有可以還原的資料。"); return; }
  if (!confirm(`要用 ${String(j.date || "").slice(0, 10)} 的備份取代這台裝置目前的紀錄嗎？\n完成的課：${(j.data.done || []).length} 課`)) return;
  good.forEach(k => store.set(k, j.data[k]));
  location.reload();
}

/* ---------- 我的程式：練習區可以存很多份 ---------- */
function filesCard() {
  return `<div class="card" style="margin-top:14px"><h2>我的程式<small>存在這台裝置</small></h2>
    <button class="btn" id="svEd">把上面的程式存起來</button><div id="fList"></div></div>`;
}
function bindFiles() {
  const ed = $("#ed"), save = () => store.set("files", state.files);
  const draw = () => {
    $("#fList").innerHTML = state.files.map((f, k) => `<div class="frow"><div class="fn2"><b>${esc(f.name)}</b><span class="label">${esc(f.d || "")}　${f.code.split("\n").length} 行</span></div>
      <button class="btn gray" data-o="${k}">打開</button><button class="btn gray" data-d="${k}">刪除</button></div>`).join("") || `<p class="label" style="margin-bottom:0">還沒有存任何程式。</p>`;
    $$("#fList [data-o]").forEach(b => b.onclick = () => {
      const f = state.files[b.dataset.o];
      if (ed.value.trim() && !state.files.some(x => x.code === ed.value) && !confirm("上面的程式還沒存起來，打開別的會蓋掉它。要繼續嗎？")) return;
      ed.value = f.code; ed.oninput(); $("#outEd").className = "out"; window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $$("#fList [data-d]").forEach(b => b.onclick = () => { const f = state.files[b.dataset.d]; if (confirm(`確定要刪除「${f.name}」嗎？刪掉就找不回來了。`)) { state.files.splice(b.dataset.d, 1); save(); draw(); } });
  };
  $("#svEd").onclick = () => {
    if (!ed.value.trim()) { alert("上面還沒有程式可以存。"); return; }
    const name = (prompt("幫這個程式取個名字：", (state.files.find(f => f.code === ed.value) || {}).name || "我的遊戲") || "").trim().slice(0, 40);
    if (!name) return;
    const old = state.files.findIndex(f => f.name === name);
    if (old >= 0 && !confirm(`已經有「${name}」了，要用現在的內容取代嗎？`)) return;
    if (old >= 0) state.files.splice(old, 1);
    state.files.unshift({ name, code: ed.value, d: today() }); save(); draw();
  };
  draw();
}
