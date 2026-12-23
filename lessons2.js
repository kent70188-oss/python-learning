/* ===== 進階課程：寫遊戲之前要會的（第 18～23 課） ===== */
/* 不能在網頁執行的程式碼（例如 pygame）用這個顯示 */
const CODE = (code, cap) => `<div class="runbox static">${RBHEAD(cap || "game.py")}${PRE(code)}<div class="static-note">這段要在電腦安裝 Python 和 pygame 後才能執行，網頁裡不能跑。先看懂就好。</div></div>`;

/* 新插圖 */
Object.assign(BODY_FIG, {
dict: SVGB(`${T(170, 24, "hero = {\"名字\": \"Seb\", \"血量\": 30, \"攻擊\": 6}", { mono: true, size: 12 })}
${[["\"名字\"", "\"Seb\"", C.fp], ["\"血量\"", "30", C.fg], ["\"攻擊\"", "6", C.fo]].map(([k, v, c], i) => `${RR(22 + i * 102, 46, 92, 104, C.lb, { r: 12, s: C.b })}${RR(34 + i * 102, 56, 68, 26, c, { r: 8 })}${T(68 + i * 102, 74, k, { mono: true, size: 13, bold: true })}${T(68 + i * 102, 122, v, { mono: true, size: 18, bold: true, fill: C.y })}`).join("")}
${T(170, 176, "用「名字」（鍵）找東西，不用記編號", { size: 12, fill: C.dim })}${CHIP(170, 202, 'hero["血量"] → 30', C.g)}`, 220),
string: SVGB(`${T(20, 28, 'word = "Python"', { anchor: "start", mono: true, size: 14 })}
${"Python".split("").map((ch, i) => `${RR(28 + i * 48, 44, 42, 46, C.ly, { r: 8, s: C.y })}${T(49 + i * 48, 74, ch, { mono: true, size: 20, bold: true })}${T(49 + i * 48, 108, i, { mono: true, size: 13, fill: C.r, bold: true })}`).join("")}
${T(170, 136, "word[0] → \"P\"　　word[0:2] → \"Py\"", { mono: true, size: 13, fill: C.b, bold: true })}${T(170, 162, "字串就像一排字，每個字都有編號（從 0 開始）", { size: 12, fill: C.dim })}`, 178),
tryx: SVGB(`${PERSON(70, 40, C.fb)}${T(70, 112, "try：先試試看", { size: 12, bold: true, fill: C.b })}
<path d="M20,150 Q170,190 320,150" stroke="${C.g}" stroke-width="3" fill="none"/>${[40, 80, 120, 160, 200, 240, 280].map(x => LN(x, 150 + Math.sin(x / 50) * 6, x, 165 + Math.sin(x / 50) * 6, C.g, 1.5)).join("")}
${T(170, 196, "except：出錯就被安全網接住，不會摔下去（程式不會當掉）", { size: 11, fill: C.g, bold: true })}
${AR(110, 70, 200, 130, C.r)}${T(220, 95, "輸入了 \"abc\"", { size: 12, fill: C.r, anchor: "start" })}${T(220, 113, "int() 失敗！", { size: 12, fill: C.r, anchor: "start", bold: true })}`, 210),
klass: SVGB(`${RR(14, 30, 118, 140, "#e8f0ff", { r: 10, s: C.b })}${T(73, 52, "class Player", { mono: true, size: 13, bold: true, fill: C.b })}${LN(24, 62, 122, 62, C.b, 1.5, "4 3")}
${T(26, 84, "資料：", { anchor: "start", size: 12, bold: true })}${T(26, 102, "name, hp", { anchor: "start", mono: true, size: 12 })}${T(26, 128, "動作：", { anchor: "start", size: 12, bold: true })}${T(26, 146, "attack()", { anchor: "start", mono: true, size: 12 })}
${T(73, 190, "設計圖（只有一張）", { size: 11, fill: C.dim })}
${AR(138, 80, 176, 60, C.y)}${AR(138, 120, 176, 140, C.y)}
${PERSON(212, 44, C.fg)}${T(272, 46, "a 物件", { size: 12, bold: true, anchor: "start" })}${T(272, 64, "Seb hp=30", { size: 11, mono: true, anchor: "start" })}
${PERSON(212, 124, C.fp)}${T(272, 126, "b 物件", { size: 12, bold: true, anchor: "start" })}${T(272, 144, "小美 hp=25", { size: 11, mono: true, anchor: "start" })}
${T(250, 196, "照設計圖做出很多個角色", { size: 11, fill: C.dim })}`, 208),
coord: SVGB(`${RR(40, 30, 260, 150, "#ffffff", { r: 4, s: "#8e8e93", sw: 1.5, flat: 1 })}
${[1, 2, 3, 4].map(i => LN(40 + i * 52, 30, 40 + i * 52, 180, "#e5e5ea", 1)).join("")}${[1, 2].map(i => LN(40, 30 + i * 50, 300, 30 + i * 50, "#e5e5ea", 1)).join("")}
${CI(40, 30, 6, C.r)}${T(40, 22, "(0, 0) 左上角", { size: 11, fill: C.r, bold: true, anchor: "start" })}
${AR(40, 30, 120, 30, C.b)}${T(124, 26, "x 往右變大", { size: 11, fill: C.b, bold: true, anchor: "start" })}
${AR(40, 30, 40, 110, C.g)}${T(26, 120, "y", { size: 12, fill: C.g, bold: true })}${T(14, 136, "往下", { size: 10, fill: C.g })}${T(14, 150, "變大", { size: 10, fill: C.g })}
${CI(196, 130, 10, C.fo, { sh: 1 })}${T(196, 160, "(156, 100)", { mono: true, size: 11 })}
${T(170, 198, "注意：跟數學課不一樣，y 越大越「下面」", { size: 12, fill: C.dim })}`, 210),
frames: SVGB(`${[0, 1, 2, 3].map(i => `${RR(14 + i * 80, 30, 72, 70, "#ffffff", { r: 6, s: "#c7c7cc", sw: 1.5 })}${CI(30 + i * 80 + i * 10, 74, 8, C.fo)}${T(50 + i * 80, 118, `第 ${i + 1} 格`, { size: 11, fill: C.dim })}`).join("")}
${T(170, 22, "遊戲迴圈每跑一圈，就畫出一格新畫面", { size: 12, bold: true })}
${[["① 看玩家按了什麼", C.b], ["② 更新位置、分數", C.y], ["③ 把畫面重畫一次", C.g]].map(([t, c], i) => T(20 + i * 108, 152, t, { size: 11, fill: c, bold: true, anchor: "start" })).join("")}
${CHIP(170, 184, "每秒跑 60 圈 → 看起來就像在動", C.r)}`, 204),
collide: SVGB(`${T(90, 24, "沒撞到", { size: 13, fill: C.g, bold: true })}${RR(24, 40, 50, 50, C.fb, { r: 4 })}${RR(110, 70, 50, 50, C.fr, { r: 4 })}${T(49, 70, "A", { bold: true })}${T(135, 100, "B", { bold: true })}
${LN(170, 30, 170, 180, "#e5e5ea", 2, "5 4")}
${T(255, 24, "撞到了！", { size: 13, fill: C.r, bold: true })}${RR(200, 40, 60, 60, C.fb, { r: 4 })}${RR(236, 72, 60, 60, C.fr, { r: 4 })}<rect x="236" y="72" width="24" height="28" fill="${C.p}" opacity=".55"/>${T(220, 62, "A", { bold: true })}${T(280, 120, "B", { bold: true })}
${T(248, 150, "紫色＝重疊的部分", { size: 11, fill: C.p, bold: true })}
${T(170, 196, "把角色當成「看不見的方框」，框有重疊就是撞到", { size: 12, fill: C.dim })}`, 210),
});

const NEW_LESSONS = [
/* ---------- 18 字典 ---------- */
{ emoji: "", title: "字典 dict：用名字找資料", goal: "會用 { } 建立字典、用鍵拿資料、新增和修改，並用來存角色數值",
body: `
<div class="card"><h2>為什麼需要字典</h2>
<p>用串列存角色資料：<span class="k">hero = ["Seb", 30, 6]</span>。問題是，hero[1] 是血量還是攻擊？時間一久你一定會忘。</p>
<p>字典可以讓每一筆資料<b>自己帶名字</b>：</p>
${FIG(BODY_FIG.dict, "圖解：字典的每一格都有名字（鍵）")}
${A([["hero", 1], [" = ", 0], ["{", 2], ['"血量"', 3], [": ", 4], ["30", 5], [", ...", 0], ["}", 2]], [
  [1, "hero", "變數名稱"], [2, "{ }　大括號", "代表這是一個<b>字典</b>（串列用的是方括號 [ ]）"],
  [3, '"血量"', "<b>鍵（key）</b>：這筆資料的名字，通常是文字"], [4, ":　冒號", "左邊是名字，右邊是內容"], [5, "30", "<b>值（value）</b>：這筆資料的內容"]])}
${R(`hero = {"名字": "Seb", "血量": 30, "攻擊": 6}
print(hero["名字"])
print(hero["血量"])`)}
</div>
<div class="card"><h2>修改、新增、檢查</h2>
${R(`hero = {"名字": "Seb", "血量": 30}
hero["血量"] = hero["血量"] - 8   # 被打了 8 點
hero["金幣"] = 100                # 沒有這個鍵 → 自動新增
print(hero)
if "金幣" in hero:
    print("有金幣：", hero["金幣"])`)}
<table class="t"><tr><th>寫法</th><th>意思</th></tr>
<tr><td class="mono">d["鍵"]</td><td>拿出這個鍵的值</td></tr>
<tr><td class="mono">d["鍵"] = 值</td><td>有這個鍵就修改，沒有就新增</td></tr>
<tr><td class="mono">"鍵" in d</td><td>檢查有沒有這個鍵（True / False）</td></tr>
<tr><td class="mono">d.get("鍵", 0)</td><td>拿值，如果沒有這個鍵就給 0，不會出錯</td></tr></table>
${N("warn", "常見錯誤", "拿一個不存在的鍵會出現 <span class='k'>KeyError</span>。鍵的拼字要完全一樣，\"血量\" 和 \"血量 \"（多一個空格）是不同的鍵。")}
</div>
<div class="card"><h2>用 for 走過字典</h2>
${R(`bag = {"藥水": 3, "炸彈": 1, "鑰匙": 2}
for item in bag:
    print(item, "有", bag[item], "個")`)}
<p>for 走過字典時，每一圈拿到的是<b>鍵</b>，再用 bag[item] 拿值。</p>
</div>`},
/* ---------- 19 字串 ---------- */
{ emoji: "", title: "字串操作：處理文字", goal: "會用編號拿字、切片、大小寫轉換、去掉空白、檢查包含",
body: `
<div class="card"><h2>字串也有編號</h2>
${FIG(BODY_FIG.string, "圖解：字串的每個字都有編號")}
${R(`word = "Python"
print(word[0])      # 第一個字
print(word[-1])     # 最後一個字
print(word[0:2])    # 從編號 0 到 2「之前」
print(len(word))    # 有幾個字`)}
${A([["word", 1], ["[", 2], ["0", 3], [":", 4], ["2", 3], ["]", 2]], [
  [1, "word", "字串變數"], [2, "[ ]", "要拿裡面的一部分"], [3, "0 和 2", "開始編號和結束編號（<b>不包含結束那個</b>，跟 range 一樣）"], [4, ":", "「從…到…」"]])}
</div>
<div class="card"><h2>遊戲最常用的字串功能</h2>
<p>玩家輸入的東西常常很亂：大小寫不一、前後多空格。這些功能可以先整理乾淨再判斷：</p>
${R(`ans = "  YES  "
clean = ans.strip().lower()
print("[" + clean + "]")
if clean == "yes":
    print("玩家同意了")`)}
<table class="t"><tr><th>寫法</th><th>做什麼</th><th>例子 → 結果</th></tr>
<tr><td class="mono">.strip()</td><td>去掉前後空白</td><td class="mono">" hi ".strip() → "hi"</td></tr>
<tr><td class="mono">.lower()</td><td>全部變小寫</td><td class="mono">"YES".lower() → "yes"</td></tr>
<tr><td class="mono">.upper()</td><td>全部變大寫</td><td class="mono">"hp".upper() → "HP"</td></tr>
<tr><td class="mono">.replace(a, b)</td><td>把 a 換成 b</td><td class="mono">"貓貓".replace("貓","狗") → "狗狗"</td></tr>
<tr><td class="mono">.split()</td><td>用空白切成串列</td><td class="mono">"攻擊 史萊姆".split() → ["攻擊","史萊姆"]</td></tr>
<tr><td class="mono">"a" in s</td><td>s 裡有沒有 a</td><td class="mono">"龍" in "巨龍來了" → True</td></tr></table>
${N("tip", "串接寫法", "<span class='k'>.strip().lower()</span> 是連續做兩件事：先去空白，再變小寫。由左往右依序做。")}
</div>
<div class="card"><h2>小應用：文字指令</h2>
${R(`cmd = "攻擊 史萊姆"
parts = cmd.split()
action = parts[0]
target = parts[1]
print("動作：", action)
print("目標：", target)`)}
<p>文字冒險遊戲就是這樣讀懂玩家指令的。</p>
</div>`},
/* ---------- 20 try ---------- */
{ emoji: "", title: "錯誤處理 try / except：不讓遊戲當掉", goal: "會用 try / except 接住錯誤，並寫出「輸入錯了就重問」的程式",
body: `
<div class="card"><h2>問題：玩家亂輸入，程式就當掉</h2>
${R(`n = int("abc")
print("這行永遠不會執行")`, "試試看：會出現 ValueError")}
<p>玩遊戲時如果打錯字整個遊戲就關掉，玩家會很生氣。<span class="k">try / except</span> 可以「接住」錯誤。</p>
${FIG(BODY_FIG.tryx, "圖解：try 先試，出錯就由 except 接住")}
</div>
<div class="card"><h2>寫法拆解</h2>
${A([["try", 1], [":", 0]], [[1, "try", "英文「試試看」。下面縮排的程式先照常執行"]])}
${A([["except", 1], [" ", 0], ["ValueError", 2], [":", 0]], [[1, "except", "英文「除了…之外」。上面一出錯，就跳來這裡"], [2, "ValueError", "要接住哪一種錯誤。可以省略，但寫出來比較清楚"]])}
${R(`text = "abc"
try:
    n = int(text)
    print("你輸入的數字是", n)
except ValueError:
    print("這不是數字喔！")
print("程式繼續跑，沒有當掉")`)}
<p>用「逐步看」可以看到：int(text) 出錯後，<b>try 裡面剩下的程式會被跳過</b>，直接跳到 except。</p>
</div>
<div class="card"><h2>最實用的組合：輸入錯了就重問</h2>
${R(`while True:
    try:
        n = int(input("請輸入 1～3："))
        if 1 <= n <= 3:
            break
        print("範圍要 1～3")
    except ValueError:
        print("請輸入數字")
print("你選了", n)`)}
<p>while True 一直問 → 輸入成功又在範圍內就 break 離開 → 否則印提示再問一次。幾乎每個要玩家輸入的遊戲都會用到。</p>
${N("warn", "不要什麼都包起來", "try 只包「可能出錯」的那幾行。整個程式都包起來，真的寫錯時你會不知道錯在哪裡。")}
</div>
<div class="card"><h2>加碼挑戰：幫第 17 課的 RPG 加上存檔</h2>
<p>第 17 課的打怪遊戲每次重開都從頭來過。學會 try / except 之後，就可以讓它<b>記住你打倒過幾隻怪、還剩幾瓶藥水</b>。做法是把資料寫進一個檔案，下次開遊戲再讀回來。</p>
<ul><li><b>開始時讀存檔</b>：第一次玩還沒有檔案，會出現 <span class="k">FileNotFoundError</span>，用 except 接住，改用新手的預設值。</li>
<li><b>結束時寫存檔</b>：把最新的藥水數量和勝場數寫回檔案。</li></ul>
<p>下面先用亂數「假裝」打完一場。<b>多按幾次執行</b>，看勝場和藥水有沒有接著上一次的數字：</p>
${R(`import json
import random

FILE = "rpg_save.json"

def load_save():
    try:
        with open(FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        print("（沒有存檔，從新手開始）")
        return {"potions": 3, "wins": 0}

def write_save(data):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(data, f)

# ---- 1. 遊戲開始：讀存檔 ----
save = load_save()
potions = save["potions"]
print(f"你打倒過 {save['wins']} 隻怪，身上有 {potions} 瓶藥水")

# ---- 2. 這裡放第 17 課的戰鬥（先用亂數假裝打完一場）----
if potions > 0:
    potions = potions - 1
    print("戰鬥中喝了 1 瓶藥水")
won = random.random() < 0.7

# ---- 3. 遊戲結束：寫存檔 ----
if won:
    print("你贏了！")
    save["wins"] = save["wins"] + 1
else:
    print("你輸了…不過紀錄還在")
save["potions"] = potions
write_save(save)
print("已存檔：", save)`, "rpg_save.py")}
<p><span class="k">json</span> 負責把字典存成文字檔、再讀回字典；<span class="k">with open(...) as f</span> 是「打開檔案，用完自動關好」的固定寫法，<span class="k">"r"</span> 是讀、<span class="k">"w"</span> 是寫。</p>
${N("tip", "怎麼接到你的 RPG 上", "把第 1 段放在第 17 課程式的最上面（把原本的 potions = 3 換掉），第 3 段放在最下面判斷勝負的地方，中間第 2 段換成真正的戰鬥迴圈。")}
${N("warn", "網頁裡的存檔是暫時的", "這個網站是在瀏覽器裡模擬電腦，重新整理頁面後存檔就會不見。在自己電腦上跑，檔案才會真的留在資料夾裡。")}
<button class="btn gray" onclick="go('upd-2026-12-23')">想看更詳細的說明：學習補充「存檔」篇 ›</button>
</div>`},
/* ---------- 21 class ---------- */
{ emoji: "", title: "類別 class：做角色的設計圖", goal: "會寫 class、__init__、self 和方法，並用同一個 class 做出多個角色",
body: `
<div class="card"><h2>為什麼遊戲一定會用到 class</h2>
<p>遊戲裡有很多同類的東西：很多隻怪物、很多顆子彈。每一個都有自己的位置、血量，也都會移動、攻擊。</p>
<p>class 就是<b>設計圖</b>：寫一次「怪物應該有什麼資料、會做什麼動作」，就能照著做出很多隻。</p>
${FIG(BODY_FIG.klass, "圖解：一張設計圖（class），做出很多個物件")}
</div>
<div class="card"><h2>第一個 class</h2>
${R(`class Player:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp

    def hurt(self, dmg):
        self.hp = self.hp - dmg
        print(self.name, "受到", dmg, "點傷害，剩", self.hp)

a = Player("Seb", 30)
b = Player("小美", 25)
a.hurt(7)
b.hurt(3)`)}
<h3>逐字拆解</h3>
${A([["class", 1], [" ", 0], ["Player", 2], [":", 0]], [[1, "class", "「我要畫一張設計圖」"], [2, "Player", "設計圖的名字。習慣第一個字母<b>大寫</b>"]])}
${A([["def ", 0], ["__init__", 1], ["(", 0], ["self", 2], [", name, hp):", 3]], [
  [1, "__init__", "前後各<b>兩個底線</b>。做出新角色時<b>自動執行</b>，用來設定初始資料"],
  [2, "self", "「這個角色自己」。每個方法第一個參數都要寫 self"],
  [3, "name, hp", "做角色時要給的資料"]])}
${A([["self", 1], [".", 2], ["hp", 3], [" = hp", 0]], [[1, "self", "這個角色自己"], [2, ".", "「的」"], [3, "hp", "把血量存在角色<b>自己身上</b>，之後每個方法都拿得到"]])}
${A([["a", 1], [" = ", 0], ["Player", 2], ['("Seb", 30)', 3]], [[1, "a", "做出來的角色（物件）"], [2, "Player", "照著 Player 設計圖做"], [3, "(...)", "這些資料會交給 __init__（self 不用給，Python 自動帶）"]])}
${N("tip", "看不懂 self？", "按上面程式的「逐步看」。注意 a.hurt(7) 跳進 hurt 時，self 就是 a；b.hurt(3) 時，self 就是 b。同一份程式，作用在不同角色身上。")}
</div>
<div class="card"><h2>很多個物件放進串列</h2>
${R(`class Monster:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp

monsters = [Monster("史萊姆", 10), Monster("哥布林", 18), Monster("骷髏", 25)]
for m in monsters:
    print(m.name, "HP", m.hp)`)}
<p>之後做 pygame 遊戲，畫面上每一隻敵人、每一顆子彈，都是這樣一個物件，放在串列裡用 for 一個一個更新。</p>
</div>`},
/* ---------- 22 pygame 觀念 ---------- */
{ emoji: "", title: "pygame 的基本觀念：畫面怎麼動起來", goal: "看懂座標、遊戲迴圈、每秒幾格畫面、事件，看到 pygame 程式不會害怕",
body: `
<div class="card"><h2>重要觀念 1：畫面座標</h2>
<p>pygame 的視窗就像一張方格紙，每一點用 (x, y) 表示位置：</p>
${FIG(BODY_FIG.coord, "圖解：pygame 的座標，原點在左上角")}
<ul><li>x 越大越右邊</li><li>y 越大越<b>下面</b>（跟數學課相反！）</li></ul>
<p>所以「角色往上跳」在程式裡是 <span class="k">y = y - 5</span>（減少）。</p>
</div>
<div class="card"><h2>重要觀念 2：遊戲迴圈與畫面格數</h2>
<p>卡通是一張張圖快速翻過去，看起來就會動。遊戲也一樣：</p>
${FIG(BODY_FIG.frames, "圖解：遊戲迴圈每一圈畫一格畫面")}
<p>下面用文字模擬：每跑一圈，角色往右移 2 格，然後「重畫」畫面：</p>
${R(`x = 0
speed = 2
for frame in range(6):
    x = x + speed                 # ② 更新位置
    print("." * x + "O")          # ③ 重畫畫面`)}
<p>真的 pygame 就是把這段 print 換成「把圖片畫在視窗的 (x, y) 位置」，並且每秒跑 60 圈。</p>
</div>
<div class="card"><h2>重要觀念 3：事件（玩家做了什麼）</h2>
<p>玩家按鍵盤、點滑鼠、按視窗的叉叉，pygame 都會記成一個個「事件」。每一圈遊戲迴圈都要去看一下有沒有新事件。</p>
</div>
<div class="card"><h2>一個最小的 pygame 程式（先看懂）</h2>
${CODE(`import pygame
pygame.init()
screen = pygame.display.set_mode((400, 300))   # 開一個 400×300 的視窗
clock = pygame.time.Clock()
x = 50
running = True

while running:                                 # 遊戲迴圈
    for event in pygame.event.get():           # ① 看事件
        if event.type == pygame.QUIT:          #    按了視窗叉叉
            running = False

    keys = pygame.key.get_pressed()
    if keys[pygame.K_RIGHT]:                   # ② 按住右鍵就往右
        x = x + 3

    screen.fill("white")                       # ③ 先塗白清掉舊畫面
    pygame.draw.circle(screen, "orange", (x, 150), 20)   # 再畫圓形
    pygame.display.flip()                      #    把畫好的顯示出來
    clock.tick(60)                             # 每秒最多 60 圈

pygame.quit()`, "pygame 範例：按右鍵讓橘色圓形往右移動")}
<h3>你已經看得懂的部分</h3>
<table class="t">
<tr><td class="mono">import pygame</td><td>第 15 課：匯入工具箱</td></tr>
<tr><td class="mono">while running:</td><td>第 13 課：while 迴圈，running 變成 False 就停</td></tr>
<tr><td class="mono">for event in ...</td><td>第 12 課：for 走過每一個事件</td></tr>
<tr><td class="mono">if keys[...]:</td><td>第 10 課：if 判斷有沒有按鍵</td></tr>
<tr><td class="mono">x = x + 3</td><td>第 5 課：變數更新</td></tr>
<tr><td class="mono">(400, 300)</td><td>多個值用小括號包起來，代表寬和高</td></tr></table>
${N("fact", "已查證", "pygame 的座標原點在視窗左上角，x 往右增加、y 往下增加。")}
${N("guess", "要怎麼真的執行（推論）", "需要在 Windows 電腦安裝 Python，再安裝 pygame。安裝步驟會變動，學到這裡時跟 Claude 說「教我安裝 Python 和 pygame」，會查最新的方式一步步教你。")}
</div>`},
/* ---------- 23 碰撞 ---------- */
{ emoji: "", title: "碰撞偵測：有沒有撞到？", goal: "理解用方框判斷碰撞的原理，並自己寫出判斷函式",
body: `
<div class="card"><h2>遊戲怎麼知道「撞到了」</h2>
<p>電腦看不懂圖片裡畫的是什麼。做法是：替每個角色想像一個<b>看不見的方框</b>，判斷兩個方框有沒有重疊。</p>
${FIG(BODY_FIG.collide, "圖解：方框重疊就是撞到")}
<p>一個方框用 4 個數字描述：左上角的 x、y，以及寬 w、高 h。</p>
</div>
<div class="card"><h2>判斷規則</h2>
<p>兩個方框<b>沒有撞到</b>，只有四種情況：A 完全在 B 的左邊、右邊、上面、下面。只要都不是，就是撞到了。</p>
${R(`def hit(ax, ay, aw, ah, bx, by, bw, bh):
    if ax + aw < bx:   # A 在 B 左邊
        return False
    if bx + bw < ax:   # A 在 B 右邊
        return False
    if ay + ah < by:   # A 在 B 上面
        return False
    if by + bh < ay:   # A 在 B 下面
        return False
    return True

print(hit(0, 0, 50, 50, 100, 100, 50, 50))   # 離很遠
print(hit(0, 0, 60, 60, 40, 30, 60, 60))     # 有重疊`)}
${N("tip", "看不懂就逐步看", "按「逐步看」，看每一個 if 是成立還是不成立，就知道為什麼結果是 False 或 True。")}
</div>
<div class="card"><h2>pygame 已經幫你做好了</h2>
<p>實際用 pygame 時，不用自己寫上面的函式。pygame 有現成的方框 <span class="k">Rect</span>，用 <span class="k">colliderect</span> 就能判斷：</p>
${CODE(`player = pygame.Rect(0, 0, 60, 60)      # x, y, 寬, 高
enemy = pygame.Rect(40, 30, 60, 60)
if player.colliderect(enemy):
    print("撞到了！")`, "pygame 寫法")}
<p>但自己寫過一次，你就知道它背後在做什麼。遇到奇怪的碰撞 bug 時，你會知道從哪裡查。</p>
</div>`},
];
/* 插在「下一步」那一課之前 */
LESSONS.splice(LESSONS.length - 1, 0, ...NEW_LESSONS);
