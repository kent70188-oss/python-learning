/* ===== 學習補充（每週排程自動新增，最新的放最前面） =====
   每一篇的格式：
   { id: "2026-12-22", date: "2026-12-22", title: "標題", level: "適合：學完第 X 課",
     tags: ["遊戲", "觀念"], summary: "一兩句摘要",
     body: `HTML 內文（用自己的話寫，不照搬）`,
     sources: [{ n: "來源名稱", u: "https://..." }] }   ← 來源只會顯示在設定頁
*/
const UPDATES = [
{ id: "2026-12-22", date: "2026-12-22", title: "Pygame Zero：比 pygame 更適合第一款有畫面的遊戲", level: "適合：學完第 17 課之後", tags: ["遊戲", "工具"],
  summary: "pygame 要先寫很多「固定格式」的程式才能開視窗；Pygame Zero 幫你把這些都做好了，你只要寫遊戲本身。",
  body: `<p>第 22 課看過的 pygame 範例，光是開視窗、處理關閉按鈕、控制每秒幾格畫面，就要寫十幾行。這些每個遊戲都一樣的部分，新手常常還沒寫到遊戲本身就放棄了。</p>
<p><b>Pygame Zero</b> 是建立在 pygame 上面的簡化版，專門為教學設計。它把「開視窗、遊戲迴圈、每秒畫面數」都自動做好，你只要寫兩個函式：</p>
<ul><li><span class="k">draw()</span>：每一格畫面要畫什麼</li><li><span class="k">update()</span>：每一格畫面要更新什麼（位置、分數）</li></ul>
<p>對照第 22 課學過的「遊戲迴圈三步驟」：看玩家按了什麼 → 更新 → 重畫。Pygame Zero 就是幫你寫好了迴圈本身，你只負責填「更新」和「重畫」的內容。</p>
<div class="note tip"><b class="h">建議學習順序</b>先用 Pygame Zero 做出一兩個小遊戲（例如接住掉下來的東西），對遊戲迴圈有感覺之後，再回頭學完整的 pygame，會輕鬆很多。</div>
<div class="note guess"><b class="h">推論</b>需要在電腦上安裝 Python 和 Pygame Zero 才能執行。安裝方式會變動，學到時再請 Claude 查最新的步驟。</div>`,
  sources: [{ n: "Pygame Zero 官方文件（中文）", u: "https://pygame-zero.readthedocs.io/zh-cn/latest/" }] },
];

/* ---------- 介面 ---------- */
function updatesHomeCard() {
  const u = UPDATES[0]; if (!u) return "";
  const unread = !(state.readUpd || []).includes(u.id);
  return `<div class="card upd" onclick="go('upd-${u.id}')">
    <div class="eyebrow" style="color:#ffb340">學習補充${unread ? `<span class="newdot">NEW</span>` : ""}<span style="float:right;color:var(--muted);font-weight:600">${u.date}</span></div>
    <div class="ct" style="font-size:18px;font-weight:800;line-height:1.45;margin:6px 0">${u.title}</div>
    <div class="label" style="font-size:14.5px;line-height:1.6">${u.summary}</div>
    <div class="row" style="margin-top:12px"><button class="btn" onclick="event.stopPropagation();go('upd-${u.id}')">閱讀</button><button class="btn gray" style="flex:0 0 40%" onclick="event.stopPropagation();go('updates')">全部（${UPDATES.length}）</button></div></div>`;
}
function updatesPage() {
  return `<h1 class="ptitle">學習補充</h1><p class="label" style="margin:0 4px 14px">每週自動上網找你可能需要的新東西，查證後用白話整理成短篇。</p>` +
    UPDATES.map(u => `<button class="litem updrow" onclick="go('upd-${u.id}')" style="--c:#ffb340">
      <div class="lt"><div class="s">${u.date}・${u.level}</div><div class="t">${u.title}</div><div class="s">${u.summary}</div></div><div class="arr">›</div></button>`).join("");
}
function updatePage(id) {
  const u = UPDATES.find(x => x.id === id); if (!u) return "找不到這篇";
  state.readUpd = [...new Set([...(state.readUpd || []), id])]; store.set("readUpd", state.readUpd);
  return `<div class="lesson"><div class="lhero" style="--c:#ffb340"><div class="eyebrow" style="color:#ffb340">學習補充・${u.date}</div><h1>${u.title}</h1>
    <div class="goal"><b>${u.level}</b>${u.tags.join("・")}</div></div>
    <div class="card">${u.body}</div>
    <button class="btn gray" onclick="go('updates')">‹ 回到全部學習補充</button></div>`;
}
state.readUpd = store.get("readUpd", []);
const _renderOld = render;
render = function () {
  const h = (location.hash || "").slice(1);
  if (h === "updates" || h.startsWith("upd-")) {
    window.scrollTo(0, 0); setNav("home");
    $("#view").innerHTML = h === "updates" ? updatesPage() : updatePage(h.slice(4));
    bindRunboxes(); return;
  }
  _renderOld();
};
window.removeEventListener("hashchange", _renderOld);
window.addEventListener("hashchange", () => render());
/* 設定頁「來源與連結」加上學習補充的來源 */
const _settingsOld = settingsPage;
settingsPage = function () {
  const link = (n, u) => `<a class="srclink" href="${u}" target="_blank" rel="noopener"><b>${n}</b><span>${esc(u)}</span></a>`;
  const src = UPDATES.flatMap(u => (u.sources || []).map(x => link(`${u.date}｜${x.n}`, x.u)));
  return _settingsOld().replace(/<\/div>\s*$/, "") + `<details><summary>學習補充的來源（${src.length} 個）</summary>${src.join("")}</details></div>`;
};
render();
