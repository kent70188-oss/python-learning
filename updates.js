/* ===== 學習補充（每週排程自動新增，最新的放最前面） =====
   每一篇的格式：
   { id: "2026-12-22", date: "2026-12-22", title: "標題", level: "適合：學完第 X 課",
     tags: ["遊戲", "觀念"], summary: "一兩句摘要",
     body: `HTML 內文（用自己的話寫，不照搬）`,
     sources: [{ n: "來源名稱", u: "https://..." }] }   ← 來源只會顯示在設定頁
*/
const UPDATES = [
{ id: "2026-12-23", date: "2026-12-23", title: "存檔：讓最高分關掉遊戲也不會消失", level: "適合：學完第 20 課之後", tags: ["遊戲", "存檔", "檔案"],
  summary: "變數只活在程式執行的時候，一關掉就全忘了。想記住最高分，就要把它寫進電腦裡的一個檔案，下次打開再讀回來。",
  body: `<p>到目前為止你寫的遊戲都有一個問題：分數、血量都放在變數裡，程式一結束，<b>變數就全部消失</b>。就像在白板上記分，散場時有人把白板擦掉，下次來就什麼都沒了。</p>
<p>要讓遊戲「記得」東西，就要把資料寫在一張不會被擦掉的紙上，這張紙就是電腦硬碟裡的<b>檔案</b>。流程只有兩步：</p>
<ul><li><b>打開遊戲時</b>：去讀那個檔案，拿出上次的最高分</li><li><b>破紀錄或關掉前</b>：把新的最高分寫回檔案</li></ul>
<p><b>存成什麼格式？</b>最常用的是 <b>JSON</b>。你可以把它想成「把字典寫成文字」：第 18 課的字典 <span class="k">{"best": 86}</span>，存進檔案後打開來看，幾乎長得一模一樣。Python 內建的 <span class="k">json</span> 模組負責轉換：<span class="k">json.dump()</span> 把字典寫進檔案，<span class="k">json.load()</span> 把檔案讀回字典。</p>
<p><b>第一次玩怎麼辦？</b>第一次根本還沒有存檔，硬去讀就會出現 <span class="k">FileNotFoundError</span>（找不到檔案）。這時候第 20 課的 <span class="k">try / except</span> 就派上用場：讀不到，就當作是新玩家，從 0 分開始。</p>
<p>下面的程式模擬玩三場，每一場都假裝「打開遊戲、玩、關掉」。按執行看看最高分有沒有被記住：</p>
${R(`import json
import random

FILE = "save.json"

def load_save():
    try:
        with open(FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        print("（找不到存檔，這是第一次玩）")
        return {"best": 0, "plays": 0}

def write_save(data):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(data, f)

# 模擬玩三場：每一場都當作「打開遊戲 → 玩 → 關掉」
for game in range(1, 4):
    data = load_save()            # 打開遊戲：先讀存檔
    score = random.randint(10, 100)
    data["plays"] += 1
    print(f"第 {game} 場得到 {score} 分，之前最高 {data['best']} 分")
    if score > data["best"]:
        data["best"] = score
        print("  破紀錄！")
    write_save(data)              # 關掉之前：寫回存檔

with open(FILE, encoding="utf-8") as f:
    print("存檔檔案的內容：", f.read())`)}
<div class="note tip"><b class="h">看懂三個重點</b><span class="k">with open(...) as f</span> 是「打開檔案，用完自動關好」的固定寫法；<span class="k">"r"</span> 是讀、<span class="k">"w"</span> 是寫（會整個蓋掉舊內容）；<span class="k">encoding="utf-8"</span> 讓中文不會變亂碼，養成習慣都加上。</div>
<div class="note guess"><b class="h">推論：在網頁裡多按幾次</b>這個網站是在瀏覽器裡模擬一台小電腦，所以再按一次執行，「玩過幾次」可能會接著累加；但重新整理頁面後，這個模擬的檔案應該就會不見。在你自己的電腦上跑，檔案才會真的留在資料夾裡。</div>
<p><b>Pygame Zero 更簡單</b>：上一篇介紹的 Pygame Zero 內建一個叫 <span class="k">storage</span> 的東西，用法跟字典一樣，但裡面的資料下次打開遊戲還會在。你不用自己開檔案、處理找不到檔案的問題。下面是一個「點一下滑鼠加一分」的小遊戲，最高分會一直留著：</p>
${CODE(`WIDTH = 400
HEIGHT = 300

storage.setdefault("best", 0)   # 第一次玩還沒有存檔，就先放 0
score = 0

def draw():
    screen.clear()
    screen.draw.text(f"Score: {score}", (20, 20), fontsize=40)
    screen.draw.text(f"Best: {storage['best']}", (20, 70), fontsize=40)

def on_mouse_down():
    global score
    score += 1
    if score > storage["best"]:
        storage["best"] = score   # 破紀錄就寫進 storage`, "clicker.py")}
<div class="note fact"><b class="h">已查證（Pygame Zero 官方文件）</b><span class="k">storage</span> 的用法跟字典一樣，內容會保留到下一次開遊戲；官方建議在程式最上面用 <span class="k">setdefault</span> 先放預設值。它底層也是存成 JSON，所以只能存文字、數字、True/False、None、串列和字典，不能直接存你用 class 做出來的角色物件。</div>
<div class="note warn"><b class="h">常見的坑</b>改了遊戲之後，舊的存檔可能跟新程式對不上（例如舊存檔沒有你新加的「金幣」欄位），程式就會出錯。官方文件也提醒要檢查「存檔是空的」時遊戲還能不能跑；真的卡住，可以用 <span class="k">storage.clear()</span> 清空重來。</div>
<div class="note guess"><b class="h">推論：跟之後的路線怎麼連起來</b>這篇學的「把字典存成 JSON 檔」，正好是學習路線第二階段「檔案、JSON」的入門。之後呼叫 AI 服務時，送出去和收回來的資料，大多也是 JSON 格式，現在先熟悉會很有幫助。</div>`,
  sources: [{ n: "Pygame Zero 官方文件：內建物件（storage、clock）", u: "https://pygame-zero.readthedocs.io/en/latest/builtins.html" }, { n: "Python 官方文件：json 模組", u: "https://docs.python.org/3/library/json.html" }] },
{ id: "2026-12-22", date: "2026-12-22", title: "Pygame Zero：比 pygame 更適合第一款有畫面的遊戲", level: "適合：學完第 17 課之後", tags: ["遊戲", "工具"],
  summary: "pygame 要先寫很多「固定格式」的程式才能開視窗；Pygame Zero 幫你把這些都做好了，你只要寫遊戲本身。",
  body: `<p>第 22 課看過的 pygame 範例，光是開視窗、處理關閉按鈕、控制每秒幾格畫面，就要寫十幾行。這些每個遊戲都一樣的部分，新手常常還沒寫到遊戲本身就放棄了。</p>
<p><b>Pygame Zero</b> 是建立在 pygame 上面的簡化版，專門為教學設計。它把「開視窗、遊戲迴圈、每秒畫面數」都自動做好，你只要寫兩個函式：</p>
<ul><li><span class="k">draw()</span>：每一格畫面要畫什麼</li><li><span class="k">update()</span>：每一格畫面要更新什麼（位置、分數）</li></ul>
<p>對照第 22 課學過的「遊戲迴圈三步驟」：看玩家按了什麼 → 更新 → 重畫。Pygame Zero 就是幫你寫好了迴圈本身，你只負責填「更新」和「重畫」的內容。</p>
<div class="note tip"><b class="h">建議學習順序</b>先用 Pygame Zero 做出一兩個小遊戲（例如接住掉下來的東西），對遊戲迴圈有感覺之後，再回頭學完整的 pygame，會輕鬆很多。</div>
<div class="note guess"><b class="h">推論</b>需要在電腦上安裝 Python 和 Pygame Zero 才能執行。2026-12-23 查證：Pygame Zero 還是依賴舊版 pygame，舊版在 Windows 只支援到 Python 3.13，所以要用它的話建議裝 Python 3.13。不想煩惱版本，可以直接用 pygame-ce（第 23 課有能在網頁玩的範例）。</div>`,
  sources: [{ n: "Pygame Zero 官方文件（中文）", u: "https://pygame-zero.readthedocs.io/zh-cn/latest/" }] },
];

/* ---------- 介面 ---------- */
function updatesHomeCard() {
  const u = UPDATES[0]; if (!u) return "";
  const unread = !(state.readUpd || []).includes(u.id);
  return `<div class="card upd" onclick="go('upd-${u.id}')">
    <div class="eyebrow" style="color:var(--ch2)">學習補充${unread ? `<span class="newdot">NEW</span>` : ""}<span style="float:right;color:var(--muted);font-weight:600">${u.date}</span></div>
    <div class="ct" style="font-size:18px;font-weight:800;line-height:1.45;margin:6px 0">${u.title}</div>
    <div class="label" style="font-size:14.5px;line-height:1.6">${u.summary}</div>
    <div class="row" style="margin-top:12px"><button class="btn" onclick="event.stopPropagation();go('upd-${u.id}')">閱讀</button><button class="btn gray" style="flex:0 0 40%" onclick="event.stopPropagation();go('updates')">全部（${UPDATES.length}）</button></div></div>`;
}
function updatesPage() {
  return `${PT("學習補充", "bot")}<p class="label" style="margin:0 4px 14px">每週自動上網找你可能需要的新東西，查證後用白話整理成短篇。</p>` +
    UPDATES.map(u => `<button class="litem updrow" onclick="go('upd-${u.id}')" style="--c:var(--ch2)">
      <div class="lt"><div class="s">${u.date}・${u.level}</div><div class="t">${u.title}</div><div class="s">${u.summary}</div></div><div class="arr">›</div></button>`).join("");
}
function updatePage(id) {
  const u = UPDATES.find(x => x.id === id); if (!u) return "找不到這篇";
  state.readUpd = [...new Set([...(state.readUpd || []), id])]; store.set("readUpd", state.readUpd);
  return `<div class="lesson"><div class="lhero" style="--c:var(--ch2)"><div class="eyebrow" style="color:var(--ch2)">學習補充・${u.date}</div><h1>${u.title}</h1>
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
