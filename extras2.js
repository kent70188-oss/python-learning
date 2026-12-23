/* ===== 進階課程（第 18～23 課）的比喻、逐步看、練習、測驗 ===== */
/* 比喻插圖 */
Object.assign(ANALOGY_FIG, {
18: SVG(`${RR(40, 30, 150, 150, "#c98a4b", { r: 18 })}${RR(55, 20, 120, 30, "#a86d34", { r: 12 })}${RR(70, 70, 90, 90, "#e3b07a", { r: 10, flat: 1 })}
${[["藥水", "3", C.fr], ["炸彈", "1", C.fo], ["鑰匙", "2", C.fy]].map(([k, v, c], i) => `${RR(76, 78 + i * 26, 78, 22, "#ffffff", { r: 6, flat: 1 })}${CI(88, 89 + i * 26, 6, c)}${T(100, 94 + i * 26, k, { size: 12, anchor: "start" })}${T(146, 94 + i * 26, "×" + v, { size: 12, bold: true, anchor: "end" })}`).join("")}
${T(115, 196, "背包：每格貼著物品名稱", { size: 11, fill: C.dim })}
${PERSON(262, 70, C.fg)}${BUBBLE(214, 6, 110, 30, "藥水剩幾瓶？", 250, 46, { size: 12 })}${T(262, 150, 'bag["藥水"] → 3', { mono: true, size: 12, fill: C.g, bold: true })}`, 210),
19: SVG(`${PERSON(56, 70, C.fp)}${BUBBLE(10, 6, 104, 30, "  YeS  ", 50, 46, { mono: true })}
${AR(110, 100, 150, 100)}${RR(154, 76, 72, 48, C.lb, { r: 10, s: C.b })}${T(190, 98, ".strip()", { mono: true, size: 11, fill: C.b })}${T(190, 114, ".lower()", { mono: true, size: 11, fill: C.b })}
${AR(230, 100, 262, 100)}${RR(266, 80, 62, 40, C.lg, { r: 10, s: C.g })}${T(297, 106, '"yes"', { mono: true, bold: true, fill: C.g })}
${T(170, 170, "像洗菜：先洗掉多餘的東西，再拿來用", { size: 12, fill: C.y, bold: true })}`, 196),
20: SVG(`${RR(20, 40, 300, 12, "#c7c7cc", { r: 6, flat: 1 })}${T(170, 30, "走鋼索（try）", { size: 12, bold: true })}${PERSON(150, 2 + 20, C.fb)}
<path d="M30,150 Q170,200 310,150" stroke="${C.g}" stroke-width="3" fill="none"/>${[60, 100, 140, 180, 220, 260].map(x => LN(x, 158, x - 10, 175, C.g, 1.2) + LN(x, 158, x + 10, 175, C.g, 1.2)).join("")}
${T(170, 200, "下面有安全網（except）：失手也不會受傷", { size: 12, fill: C.g, bold: true })}`, 214),
21: SVG(`${RR(14, 40, 120, 120, "#e8f0ff", { r: 10, s: C.b })}${T(74, 62, "模具（class）", { size: 12, bold: true, fill: C.b })}<path d="M50,90 Q74,70 98,90 L98,130 L50,130 Z" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="6 4"/>
${AR(140, 100, 176, 100)}
${[0, 1, 2].map(i => `<path d="M${190 + i * 46},100 Q${208 + i * 46},84 ${226 + i * 46},100 L${226 + i * 46},132 L${190 + i * 46},132 Z" fill="${[C.fo, C.fg, C.fp][i]}" filter="url(#fSh)"/>${T(208 + i * 46, 150, ["草莓", "抹茶", "芋頭"][i], { size: 11 })}`).join("")}
${T(170, 186, "一個雞蛋糕模具，可以做出很多個不同口味的雞蛋糕", { size: 11, fill: C.dim })}`, 200),
22: SVG(`${[0, 1, 2, 3, 4].map(i => `${RR(18 + i * 62, 50, 56, 74, "#fffdf3", { r: 4, s: "#d8cfa8", sw: 1.5 })}${PERSON(46 + i * 62 , 78 - (i === 2 ? 8 : 0) , C.fb)}`).join("")}
${T(170, 30, "翻頁動畫：每一頁只差一點點", { size: 12, bold: true })}${AR(30, 150, 310, 150, C.y)}${T(170, 176, "快速翻過去 → 看起來在動（遊戲每秒翻 60 頁）", { size: 12, fill: C.y, bold: true })}`, 196),
23: SVG(`<rect x="40" y="50" width="80" height="80" fill="none" stroke="${C.b}" stroke-width="2" stroke-dasharray="6 4"/>${PERSON(80, 80, C.fb)}
<rect x="100" y="70" width="80" height="80" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="6 4"/><path d="M120,135 Q120,95 140,95 Q160,95 160,135 Z" fill="#9be38a" filter="url(#fSh)"/>${CI(133, 115, 3, C.dark)}${CI(147, 115, 3, C.dark)}
<rect x="100" y="70" width="20" height="60" fill="${C.p}" opacity=".35"/>
${T(250, 90, "虛線方框重疊了", { size: 12, fill: C.p, bold: true })}${T(250, 112, "→ 撞到！", { size: 14, fill: C.r, bold: true })}
${T(170, 180, "電腦看不懂圖片，只會比較兩個看不見的方框", { size: 12, fill: C.dim })}`, 200),
});

Object.assign(EXTRA, {
18: {
  analogy: `<p><b>字典就像遊戲裡的背包，每一格都貼著物品名稱。</b></p>
  <p>想知道藥水還剩幾瓶，你不會說「給我看第 0 格」，而是直接說「藥水」。字典就是這樣：用<b>名字（鍵）</b>找<b>內容（值）</b>。</p>
  <p>串列要記編號，字典只要記名字，所以角色數值、背包物品、設定選項，都很適合用字典存。</p>`,
  trace: `bag = {"藥水": 3}
bag["藥水"] = bag["藥水"] - 1
bag["鑰匙"] = 1
print(bag)`,
  practice: [
    { q: "印出這個角色的攻擊力（畫面要出現 6）", starter: 'hero = {"名字": "Seb", "血量": 30, "攻擊": 6}\n', expect: "6", hint: 'print(hero["攻擊"])', ans: 'hero = {"名字": "Seb", "血量": 30, "攻擊": 6}\nprint(hero["攻擊"])' },
    { q: "角色被打了 10 點，讓血量變成 20 再印出來", starter: 'hero = {"血量": 30}\n\nprint(hero["血量"])', expect: "20", hint: 'hero["血量"] = hero["血量"] - 10', ans: 'hero = {"血量": 30}\nhero["血量"] = hero["血量"] - 10\nprint(hero["血量"])' },
  ],
  quiz: [
    { q: "字典用什麼符號包起來？", o: ["[ ]", "( )", "{ }", "< >"], a: 2, why: "字典用大括號 { }，串列用方括號 [ ]。" },
    { q: "<span class='k'>d = {\"a\": 1}</span> 之後執行 <span class='k'>d[\"b\"] = 2</span>，d 變成？", o: ["錯誤", "{\"a\": 1, \"b\": 2}", "{\"b\": 2}", "{\"a\": 2}"], a: 1, why: "沒有這個鍵就會自動新增。" },
    { q: "拿一個不存在的鍵 <span class='k'>d[\"x\"]</span> 會？", o: ["得到 0", "得到空白", "出現 KeyError", "自動新增"], a: 2, why: "直接拿不存在的鍵會出錯。不確定有沒有時用 d.get(\"x\", 0)。" },
  ],
},
19: {
  analogy: `<p><b>處理玩家輸入的文字，就像洗菜。</b></p>
  <p>玩家可能打「  YeS  」：前後多了空白，大小寫也亂七八糟。直接拿來比對 "yes" 會失敗。</p>
  <p>先用 <span class="k">.strip()</span> 把前後空白洗掉，再用 <span class="k">.lower()</span> 全部變小寫，就是乾淨的 "yes"，判斷就不會出錯。</p>`,
  trace: `word = "Python"
first = word[0]
part = word[0:2]
big = word.upper()
print(first, part, big)`,
  practice: [
    { q: "印出這個字串的最後一個字 <span class='k'>n</span>", starter: 'word = "Python"\n', expect: "n", hint: "最後一個字的編號是 -1：word[-1]", ans: 'word = "Python"\nprint(word[-1])' },
    { q: "把玩家輸入整理乾淨後印出 <span class='k'>yes</span>", starter: 'ans = "  YES "\n', expect: "yes", hint: "ans.strip().lower()", ans: 'ans = "  YES "\nprint(ans.strip().lower())' },
  ],
  quiz: [
    { q: "<span class='k'>\"Hello\"[1]</span> 是？", o: ["\"H\"", "\"e\"", "\"l\"", "錯誤"], a: 1, why: "編號從 0 開始，[1] 是第二個字 e。" },
    { q: "<span class='k'>\"ABCDE\"[1:3]</span> 是？", o: ["\"BC\"", "\"BCD\"", "\"AB\"", "\"ABC\""], a: 0, why: "從編號 1 到 3「之前」，也就是編號 1、2：B、C。" },
    { q: "要判斷玩家輸入的字有沒有「龍」，寫法是？", o: ["\"龍\" in text", "text.find == 龍", "text has \"龍\"", "if 龍"], a: 0, why: "用 in 檢查包含。" },
  ],
},
20: {
  analogy: `<p><b>try / except 就像走鋼索時下面的安全網。</b></p>
  <p>try 是「我要試著走過去」，except 是「萬一掉下來，有網子接住」。有了網子，失手也不會受傷，表演（程式）可以繼續。</p>
  <p>沒有網子的話，一失手（出錯），整場表演就結束了（程式當掉）。</p>`,
  trace: `text = "12a"
try:
    n = int(text)
    print("成功", n)
except ValueError:
    print("不是數字")
print("繼續")`,
  traceNote: "注意：int(text) 失敗後，黃色那行直接跳到 except，try 裡面的 print(\"成功\") 被跳過了。",
  practice: [
    { q: "用 try / except 讓程式不要當掉，印出 <span class='k'>輸入錯誤</span>", starter: 'text = "abc"\ntry:\n    n = int(text)\n    print(n)\n', expect: "輸入錯誤", hint: "在下面加 except ValueError:，再縮排 print(\"輸入錯誤\")", ans: 'text = "abc"\ntry:\n    n = int(text)\n    print(n)\nexcept ValueError:\n    print("輸入錯誤")' },
    { q: "加碼：補上 except，讓讀不到存檔時印出 <span class='k'>沒有存檔，從頭開始</span>，並回傳預設值 <span class='k'>{\"potions\": 3}</span>", starter: 'import json\n\ndef load_save():\n    try:\n        with open("practice_save.json", "r") as f:\n            return json.load(f)\n    # 在這裡補上 except\n\nsave = load_save()\nprint("藥水", save["potions"])', expect: "沒有存檔，從頭開始\n藥水 3", hint: "讀不到檔案的錯誤叫 FileNotFoundError。在 try 下面、跟 try 對齊寫 except FileNotFoundError:，裡面縮排印出提示，再 return {\"potions\": 3}", ans: 'import json\n\ndef load_save():\n    try:\n        with open("practice_save.json", "r") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        print("沒有存檔，從頭開始")\n        return {"potions": 3}\n\nsave = load_save()\nprint("藥水", save["potions"])' },
  ],
  quiz: [
    { q: "try 裡面某一行出錯後，會發生什麼？", o: ["程式當掉", "跳過 try 剩下的程式，執行 except", "繼續執行 try 剩下的程式", "重新執行一次"], a: 1, why: "一出錯就直接跳到 except。" },
    { q: "<span class='k'>int(\"abc\")</span> 會出現哪一種錯誤？", o: ["NameError", "ValueError", "IndexError", "KeyError"], a: 1, why: "值的內容不對（不是數字），是 ValueError。" },
  ],
},
21: {
  analogy: `<p><b>class 就像雞蛋糕的模具。</b></p>
  <p>模具只要一個，就能做出很多個雞蛋糕。每個雞蛋糕形狀一樣，但口味可以不同。</p>
  <ul><li><b>class</b>：模具（設計圖），規定「要有哪些資料、會做哪些動作」。</li>
  <li><b>物件</b>：照模具做出來的每一個雞蛋糕（每一個角色）。</li>
  <li><b>__init__</b>：倒麵糊、加口味的那一步，每做一個就會自動做一次。</li>
  <li><b>self</b>：「這一個雞蛋糕自己」。在模具的說明書裡，用 self 代表「現在正在做的這一個」。</li></ul>`,
  trace: `class Cake:
    def __init__(self, flavor):
        self.flavor = flavor

a = Cake("草莓")
b = Cake("抹茶")
print(a.flavor, b.flavor)`,
  traceNote: "看第 5、6 行：每做一個 Cake，都會跳進 __init__ 一次，self 分別代表 a 和 b。",
  practice: [
    { q: "完成 class，讓程式印出 <span class='k'>史萊姆 10</span>", starter: 'class Monster:\n    def __init__(self, name, hp):\n        self.name = name\n        \n\nm = Monster("史萊姆", 10)\nprint(m.name, m.hp)', expect: "史萊姆 10", hint: "在空白那行寫 self.hp = hp", ans: 'class Monster:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n\nm = Monster("史萊姆", 10)\nprint(m.name, m.hp)' },
    { q: "幫 Monster 加一個 hurt 方法，讓血量減少，最後印出 6", starter: 'class Monster:\n    def __init__(self, hp):\n        self.hp = hp\n\n    def hurt(self, dmg):\n        \n\nm = Monster(10)\nm.hurt(4)\nprint(m.hp)', expect: "6", hint: "self.hp = self.hp - dmg", ans: 'class Monster:\n    def __init__(self, hp):\n        self.hp = hp\n\n    def hurt(self, dmg):\n        self.hp = self.hp - dmg\n\nm = Monster(10)\nm.hurt(4)\nprint(m.hp)' },
  ],
  quiz: [
    { q: "<span class='k'>__init__</span> 什麼時候會執行？", o: ["要自己呼叫", "做出新物件時自動執行", "程式結束時", "永遠不會"], a: 1, why: "寫 Player(...) 做出新物件時，Python 自動執行 __init__。" },
    { q: "方法裡的 <span class='k'>self</span> 代表？", o: ["整個 class", "現在這一個物件自己", "上一個物件", "Python"], a: 1, why: "a.hurt(7) 時 self 就是 a；b.hurt(3) 時 self 就是 b。" },
    { q: "class 名字習慣怎麼寫？", o: ["全部小寫 player", "第一個字母大寫 Player", "全部大寫 PLAYER", "加底線 _player"], a: 1, why: "class 名稱習慣第一個字母大寫，一看就知道是設計圖。" },
  ],
},
22: {
  analogy: `<p><b>遊戲畫面會動，原理跟課本角落的翻頁動畫一樣。</b></p>
  <p>每一頁只畫一點點不同，快速翻過去，眼睛就會覺得小人在動。</p>
  <p>遊戲迴圈每跑一圈就是「畫一頁」：先看玩家按了什麼 → 更新角色位置 → 把整個畫面重畫。一秒翻 60 頁，看起來就非常流暢。</p>`,
  trace: `x = 0
for frame in range(4):
    x = x + 2
    print("." * x + "O")`,
  practice: [
    { q: "模擬角色往上跳：y 從 100 開始，每格畫面減 10，跑 3 格後印出 70", starter: "y = 100\nfor frame in range(3):\n    \nprint(y)", expect: "70", hint: "pygame 裡往上是 y 變小：y = y - 10", ans: "y = 100\nfor frame in range(3):\n    y = y - 10\nprint(y)" },
  ],
  quiz: [
    { q: "pygame 視窗的 (0, 0) 在哪裡？", o: ["正中間", "左下角", "左上角", "右上角"], a: 2, why: "原點在左上角，x 往右變大、y 往下變大。" },
    { q: "角色要往上移動，y 應該？", o: ["變大", "變小", "不變", "變成 0"], a: 1, why: "y 越大越下面，所以往上要減少。" },
    { q: "<span class='k'>clock.tick(60)</span> 的意思比較接近？", o: ["遊戲只跑 60 秒", "每秒最多跑 60 圈（60 格畫面）", "角色移動 60 格", "等 60 秒"], a: 1, why: "讓遊戲迴圈每秒最多跑 60 次，速度才會穩定。" },
  ],
},
23: {
  analogy: `<p><b>電腦判斷碰撞，就像玩「躲避球」時只看有沒有碰到身體外圍。</b></p>
  <p>電腦看不懂圖片裡的史萊姆長怎樣，所以替每個角色套一個<b>看不見的方框</b>。兩個方框只要有一點重疊，就算撞到。</p>
  <p>這個方法很快，雖然不是百分之百準（方框角落可能是空的），但大部分遊戲都夠用。</p>`,
  trace: `ax, aw = 0, 50
bx, bw = 30, 50
if ax + aw < bx:
    print("A 在左邊，沒撞到")
elif bx + bw < ax:
    print("A 在右邊，沒撞到")
else:
    print("撞到了")`,
  traceNote: "先只看左右方向：A 的右邊（0+50=50）有沒有超過 B 的左邊（30）？",
  practice: [
    { q: "只看左右方向：A 從 x=0、寬 40；B 從 x=60、寬 40。判斷結果要印出 <span class='k'>沒撞到</span>", starter: "ax, aw = 0, 40\nbx, bw = 60, 40\nif ax + aw < bx:\n    print()\nelse:\n    print(\"撞到了\")", expect: "沒撞到", hint: "0 + 40 = 40，比 60 小，代表 A 整個在 B 左邊。在 print() 裡填入 \"沒撞到\"。", ans: 'ax, aw = 0, 40\nbx, bw = 60, 40\nif ax + aw < bx:\n    print("沒撞到")\nelse:\n    print("撞到了")' },
  ],
  quiz: [
    { q: "電腦怎麼判斷兩個角色撞到？", o: ["看圖片顏色", "看兩個看不見的方框有沒有重疊", "看角色名字", "隨機決定"], a: 1, why: "最常用的方法是方框（Rect）重疊判斷。" },
    { q: "A 方框 x=0、寬 50；B 方框 x=80。左右方向有沒有重疊？", o: ["有", "沒有", "不一定", "會出錯"], a: 1, why: "A 的右邊在 0+50=50，還沒到 B 的左邊 80，所以沒重疊。" },
  ],
},
});
