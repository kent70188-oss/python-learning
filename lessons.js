/* ===== 課程內容 ===== */
const _e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* 可執行程式框 */
const PRE = code => `<pre class="code">${String(code).replace(/^\n/, "").replace(/\s+$/, "").split("\n").map(l => `<span class="l">${_e(l) || " "}</span>`).join("")}</pre>`;
const RBHEAD = (name) => `<div class="rb-head"><span class="dots"><i></i><i></i><i></i></span><span class="fn">${name || "main.py"}</span></div>`;
function R(code, cap) {
  code = code.replace(/^\n/, "").replace(/\s+$/, "");
  return `<div class="runbox" data-code="${encodeURIComponent(code)}">${RBHEAD(cap)}${PRE(code)}
    <div class="acts"><button class="b-run">執行</button><button class="b-trace">逐步看</button><button class="b-edit">改改看</button></div>
    <div class="out"></div></div>`;
}
/* 程式解剖：parts = [[文字, 編號]]，notes = [[編號, 名稱, 說明]] */
function A(parts, notes) {
  return `<div class="anat"><div class="line">${parts.map(([t, n]) =>
    n ? `<span class="tok c${n}">${_e(t)}<sup class="c${n}">${"①②③④⑤⑥"[n - 1]}</sup></span>` : `<span class="tok c0">${_e(t)}</span>`).join("")}</div>
    <ol>${notes.map(([n, name, d]) => `<li><span class="b bg${n}">${n}</span><div><b>${name}</b>　${d}</div></li>`).join("")}</ol></div>`;
}
const N = (k, t, h) => `<div class="note ${k}"><b class="h">${t}</b>${h}</div>`;
const S = (n, h) => `<div class="step"><div class="n">${n}</div><div>${h}</div></div>`;
const M = h => `<div class="only-m">${h}</div>`;
const D = h => `<div class="only-d">${h}</div>`;
const K = s => `<span class="k">${_e(s)}</span>`;
const KEY = s => `<span class="key">${s}</span>`;
const X = (q, hint, ans, explain) => `<div class="ex"><div class="q">練習：${q}</div>
  <details><summary>提示</summary>${hint}</details>
  <details><summary>參考答案</summary>${R(ans)}${explain || ""}</details></div>`;
const FIG = (svg, cap) => `<div class="fig">${svg}<div class="cap">${cap}</div></div>`;

/* ---------- 圖 ---------- */
const svgKey = (x, y, w, t, hl) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="6" fill="${hl ? "#f5c542" : "#3a4256"}"/><text x="${x + w / 2}" y="${y + 23}" font-size="16" text-anchor="middle" fill="${hl ? "#111" : "#eee"}" font-family="Menlo,monospace">${_e(t)}</text>`;
function kbRow(keys, y, hl, x0 = 6, w = 30, gap = 4) { return keys.map((k, i) => svgKey(x0 + i * (w + gap), y, w, k, hl.includes(k))).join(""); }
const FIG_KB123 = `<svg viewBox="0 0 350 170" xmlns="http://www.w3.org/2000/svg"><rect width="350" height="170" rx="10" fill="#1c2030"/>
${kbRow(["1","2","3","4","5","6","7","8","9","0"], 8, [])}
${kbRow(["-","/",":",";","(",")","$","&","@",'"'], 48, [":", "(", ")", '"'])}
${svgKey(6, 88, 56, "#+=", true)}${kbRow([".",",","?","!","'"], 88, ["'"], 76, 40, 6)}${svgKey(300, 88, 44, "⌫")}
${svgKey(6, 128, 56, "ABC")}${svgKey(68, 128, 30, "")}${svgKey(104, 128, 170, "space")}${svgKey(280, 128, 64, "return")}</svg>`;
const FIG_KBSYM = `<svg viewBox="0 0 350 130" xmlns="http://www.w3.org/2000/svg"><rect width="350" height="130" rx="10" fill="#1c2030"/>
${kbRow(["[","]","{","}","#","%","^","*","+","="], 8, ["[", "]", "#", "*", "+", "="])}
${kbRow(["_","\\","|","~","<",">","€","£","¥","•"], 48, ["_", "<", ">"])}
${svgKey(6, 88, 56, "123")}${kbRow([".",",","?","!","'"], 88, [], 76, 40, 6)}${svgKey(300, 88, 44, "⌫")}</svg>`;
const FIG_PCKB = `<svg viewBox="0 0 470 190" xmlns="http://www.w3.org/2000/svg"><rect width="470" height="190" rx="10" fill="#1c2030"/>
${kbRow(["`","1","2","3","4","5","6","7","8","9","0","-","="], 8, ["3", "8", "9", "0", "-", "="], 6, 26, 4)}
${svgKey(6, 48, 44, "Tab", true)}${kbRow(["Q","W","E","R","T","Y","U","I","O","P","[","]"], 48, ["[", "]"], 54, 26, 4)}
${svgKey(6, 88, 52, "Caps")}${kbRow(["A","S","D","F","G","H","J","K","L",";","'"], 88, [";", "'"], 62, 26, 4)}${svgKey(398, 88, 66, "Enter", true)}
${svgKey(6, 128, 66, "Shift", true)}${kbRow(["Z","X","C","V","B","N","M",",",".","/"], 128, [",", ".", "/"], 76, 26, 4)}
<text x="235" y="184" font-size="12" text-anchor="middle" fill="#aaa">黃色＝寫程式常用的鍵</text></svg>`;
const FIG_BOX = `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg">
<rect x="20" y="40" width="130" height="90" rx="10" fill="#2c3440" stroke="#8fc1ff" stroke-width="2"/>
<rect x="35" y="20" width="100" height="32" rx="6" fill="#ff8fa3"/><text x="85" y="42" text-anchor="middle" font-size="18" fill="#111" font-family="Menlo,monospace">name</text>
<text x="85" y="100" text-anchor="middle" font-size="20" fill="#ffd479" font-family="Menlo,monospace">"Seb"</text>
<rect x="190" y="40" width="130" height="90" rx="10" fill="#2c3440" stroke="#8fc1ff" stroke-width="2"/>
<rect x="205" y="20" width="100" height="32" rx="6" fill="#ff8fa3"/><text x="255" y="42" text-anchor="middle" font-size="18" fill="#111" font-family="Menlo,monospace">age</text>
<text x="255" y="100" text-anchor="middle" font-size="24" fill="#7ee0a1" font-family="Menlo,monospace">30</text></svg>`;
const FIG_IF = `<svg viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg" font-size="15" fill="#eee">
<rect x="110" y="6" width="120" height="34" rx="8" fill="#3d3d40"/><text x="170" y="28" text-anchor="middle">開始</text>
<line x1="170" y1="40" x2="170" y2="60" stroke="#8c98ad" stroke-width="2"/>
<polygon points="170,60 280,105 170,150 60,105" fill="#3a2a10" stroke="#f5c542" stroke-width="2"/><text x="170" y="100" text-anchor="middle">score >= 60</text><text x="170" y="120" text-anchor="middle" font-size="13" fill="#f5c542">成立嗎？</text>
<line x1="60" y1="105" x2="40" y2="105" stroke="#7ee0a1" stroke-width="2"/><line x1="40" y1="105" x2="40" y2="190" stroke="#7ee0a1" stroke-width="2"/><text x="22" y="150" fill="#7ee0a1">是</text>
<line x1="280" y1="105" x2="300" y2="105" stroke="#ff8fa3" stroke-width="2"/><line x1="300" y1="105" x2="300" y2="190" stroke="#ff8fa3" stroke-width="2"/><text x="308" y="150" fill="#ff8fa3">否</text>
<rect x="2" y="190" width="150" height="40" rx="8" fill="#12301f" stroke="#7ee0a1"/><text x="77" y="215" text-anchor="middle">印出「及格」</text>
<rect x="188" y="190" width="150" height="40" rx="8" fill="#3a1520" stroke="#ff8fa3"/><text x="263" y="215" text-anchor="middle">印出「不及格」</text></svg>`;
const FIG_LIST = `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" font-family="Menlo,monospace">
${["\"2330\"", "\"2317\"", "\"2454\""].map((t, i) => `<rect x="${20 + i * 105}" y="30" width="95" height="50" rx="8" fill="#2c3440" stroke="#8fc1ff" stroke-width="2"/><text x="${67 + i * 105}" y="62" text-anchor="middle" font-size="17" fill="#ffd479">${_e(t)}</text><text x="${67 + i * 105}" y="105" text-anchor="middle" font-size="15" fill="#ff8fa3">編號 ${i}</text>`).join("")}
<text x="20" y="20" font-size="15" fill="#8c98ad">stocks =</text></svg>`;
const FIG_LOOP = `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="#eee">
${["\"2330\"", "\"2317\"", "\"2454\""].map((t, i) => `<rect x="${15 + i * 110}" y="15" width="90" height="36" rx="8" fill="#2c3440" stroke="#8fc1ff"/><text x="${60 + i * 110}" y="39" text-anchor="middle" font-family="Menlo,monospace" fill="#ffd479">${_e(t)}</text>
<line x1="${60 + i * 110}" y1="51" x2="${60 + i * 110}" y2="80" stroke="#7ee0a1" stroke-width="2"/><text x="${60 + i * 110}" y="72" text-anchor="middle" font-size="12" fill="#7ee0a1">第${i + 1}圈</text>
<rect x="${15 + i * 110}" y="82" width="90" height="50" rx="8" fill="#12301f" stroke="#7ee0a1"/><text x="${60 + i * 110}" y="103" text-anchor="middle" font-size="12">s 裝的是</text><text x="${60 + i * 110}" y="122" text-anchor="middle" font-family="Menlo,monospace" fill="#ffd479">${_e(t)}</text>`).join("")}</svg>`;
const FIG_FUNC = `<svg viewBox="0 0 340 140" xmlns="http://www.w3.org/2000/svg" font-size="15" fill="#eee">
<text x="10" y="40" fill="#ffd479" font-family="Menlo,monospace">3, 4</text><text x="10" y="60" font-size="12" fill="#8c98ad">放進去的材料</text><text x="10" y="76" font-size="12" fill="#8c98ad">（參數）</text>
<line x1="70" y1="45" x2="110" y2="60" stroke="#8c98ad" stroke-width="2"/>
<rect x="110" y="25" width="120" height="80" rx="12" fill="#2d1f3d" stroke="#d7a6ff" stroke-width="2"/><text x="170" y="60" text-anchor="middle" font-family="Menlo,monospace">add()</text><text x="170" y="84" text-anchor="middle" font-size="12" fill="#d7a6ff">a + b</text>
<line x1="230" y1="65" x2="270" y2="65" stroke="#8c98ad" stroke-width="2"/>
<text x="280" y="70" fill="#7ee0a1" font-family="Menlo,monospace" font-size="20">7</text><text x="270" y="95" font-size="12" fill="#8c98ad">吐出結果</text><text x="270" y="111" font-size="12" fill="#8c98ad">（return）</text></svg>`;
const FIG_RUNBOX = `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="#eee">
<rect x="10" y="10" width="320" height="150" rx="12" fill="#1a1a1c" stroke="#3d3d40"/>
<text x="26" y="45" font-family="Menlo,monospace" fill="#eee">print("哈囉")</text>
<rect x="10" y="70" width="160" height="40" fill="#2a2a2d"/><text x="90" y="95" text-anchor="middle" font-weight="bold">執行</text>
<rect x="170" y="70" width="160" height="40" fill="#2a2a2d"/><text x="250" y="95" text-anchor="middle" font-weight="bold">改改看</text>
<rect x="10" y="110" width="320" height="50" fill="#111113"/><text x="26" y="140" font-family="Menlo,monospace">哈囉</text>
<text x="90" y="185" text-anchor="middle" fill="#f5c542" font-size="13">① 按這裡跑程式</text><text x="250" y="185" text-anchor="middle" fill="#f5c542" font-size="13">② 搬到練習區修改</text>
<text x="324" y="140" text-anchor="end" fill="#7ee0a1" font-size="12">③ 結果在這</text></svg>`;

/* ======================================================== */
const LESSONS = [
/* ---------- 0 ---------- */
{ emoji: "", title: "開始之前：程式是什麼？", goal: "知道「程式」和「Python」是什麼，不用寫任何東西",
body: `
<div class="card"><h2>程式＝給電腦的食譜</h2>
<p>電腦很快，但<b>非常笨</b>：它不會猜你的意思，只會一行一行、照字面去做。</p>
<p>就像一份食譜：「1. 打兩顆蛋　2. 加鹽　3. 攪拌」。<b>程式</b>就是寫給電腦的步驟清單。寫錯一個字，它就不會做，而且會告訴你「我看不懂」（這就是錯誤訊息）。</p>
<h3>Python 是什麼？</h3>
<p>電腦有很多種「語言」，Python 是其中一種。它的特色是<b>長得很像英文</b>，所以最適合初學者。遊戲、股票分析、自動交易、網站、AI 都常用 Python。這套課程的終點是<b>寫出你自己的遊戲</b>。</p>
<h3>你會一直看到的三件事</h3>
<ul><li><b>程式碼（code）</b>：你寫的那些英文和符號。</li>
<li><b>執行（run）</b>：叫電腦照著程式碼做一次。</li>
<li><b>輸出（output）</b>：電腦做完後顯示給你看的結果。</li></ul>
${FIG(BODY_FIG.flow, "圖解：程式從寫好到出現結果的三個步驟")}
</div>
${N("tip", "學習心態", "出錯是正常的，專業工程師每天也會出錯幾十次。重點不是不出錯，而是學會<b>看懂錯誤訊息</b>，這個網站的 錯誤頁會幫你翻譯。")}
${N("fact", "在這個網站學習的方式", "每課都有可以直接執行的程式框。不需要安裝任何軟體，手機和電腦都能用。")}
`},
/* ---------- 1 ---------- */
{ emoji: "", title: "準備練習環境與鍵盤", goal: "會按「執行」，並且會打出程式需要的半形符號",
body: `
<div class="card"><h2>步驟 1：認識程式框</h2>
<p>這個網站的每一課都有像下面這樣的框框：</p>
${FIG(BODY_FIG.runbox, "示意圖：程式框的三個部分")}
<p>現在就試試看，按下面的 <b>執行</b>：</p>
${R(`print("哈囉，我開始學 Python 了")`)}
${N("warn", "第一次要等", "第一次按會看到「正在下載 Python 執行器」，大約 10～30 秒（看網路速度）。畫面上方右邊的燈變成<b>綠色「可以執行」</b>就完成了。之後再按就會很快。")}
</div>

<div class="card"><h2>步驟 2：最重要的觀念——半形 vs 全形</h2>
<p>程式裡的符號一定要用<b>半形（英文鍵盤打出來的）</b>。中文輸入法打出來的是<b>全形</b>，看起來很像，但電腦認為是完全不同的字：</p>
<table class="t"><tr><th>正確（半形）</th><th>錯誤（全形）</th></tr>
<tr><td class="mono">( ) " : ,</td><td class="mono">（ ） ＂ ： ，</td></tr></table>
<p>小技巧：全形符號比較「胖」，後面通常會多一點空白。</p>
<p><b>例外：</b>放在引號 <span class="k">" "</span> 裡面的文字，要打中文、全形都可以，因為那是要顯示給人看的內容。</p>
</div>

${M(`<div class="card"><h2>步驟 3（iPhone）：關掉「智慧型標點符號」</h2>
<p>iPhone 預設會把直的引號 <span class="k">"</span> 自動改成彎的 <span class="k">“ ”</span>，Python 看不懂彎引號。關掉方法：</p>
${S(1, "回到主畫面，打開灰色齒輪圖示的 <b>「設定」</b> App。")}
${S(2, "往下滑，點 <b>「一般」</b>。")}
${S(3, "點 <b>「鍵盤」</b>。")}
${S(4, "找到 <b>「智慧型標點符號」</b>，把右邊的開關關掉（從綠色變灰色）。")}
${N("fact", "已查證", "「設定」→「一般」→「鍵盤」頁面中確實有「智慧型標點符號」選項。")}
${N("tip", "也可以關掉「自動大寫」", "同一頁的「自動大寫」也建議關掉，不然打 print 時第一個字母會被自動變成大寫 Print，Python 會看不懂。")}
${N("guess", "推論", "這個網站的練習區已經設定成不自動大寫，而且遇到彎引號會自動幫你換掉並提醒你。但在其他地方寫程式時，還是建議關掉這兩個設定。")}
</div>
<div class="card"><h2>步驟 4（iPhone）：用英文鍵盤打符號</h2>
${S(1, "點任何輸入框叫出鍵盤。")}
${S(2, "如果是注音鍵盤，按左下角的 <b>地球 </b> 鍵，切換到 <b>English</b> 鍵盤。（按住 會跳出清單可以直接選）")}
${S(3, "按左下角 <b>「123」</b>，會看到下面這一頁。黃色的是寫程式最常用的：")}
${FIG(BODY_FIG.kb123, "示意圖：iPhone 英文鍵盤按「123」後的畫面（黃色＝常用）")}
${S(4, "再按左邊的 <b>「#+=」</b>，會看到更多符號，等號 = 、加號 + 、方括號 [ ] 、井字號 # 都在這：")}
${FIG(BODY_FIG.kbsym, "示意圖：按「#+=」後的畫面")}
${N("guess", "推論", "以上鍵盤排列是 iPhone 美式英文鍵盤的常見樣子，不同 iOS 版本可能略有差異。")}
${N("tip", "偷懶方法", "這個網站的 <b>練習</b> 頁，輸入框上方有一排符號按鈕，直接點就能輸入，保證是半形。")}
</div>`)}

${D(`<div class="card"><h2>步驟 3（電腦）：切換到英文輸入</h2>
${S(1, "看螢幕右下角工作列，如果顯示 <b>「中」</b>，代表是中文輸入。")}
${S(2, "按一下鍵盤左下方的 " + KEY("Shift") + "，變成 <b>「英」</b> 就是英文輸入。（微軟注音的預設切換鍵）")}
${S(3, "如果打出來的英文字母很「寬」，代表在全形模式，按 " + KEY("Shift") + " + " + KEY("空白鍵") + " 切回半形。")}
${N("guess", "推論", "以上是 Windows 內建「微軟注音」的預設行為。如果你用其他輸入法（例如新酷音），切換鍵可能不同。")}
</div>
<div class="card"><h2>步驟 4（電腦）：常用符號在鍵盤哪裡</h2>
${FIG(BODY_FIG.pckb, "示意圖：電腦鍵盤，黃色是寫程式常用的鍵")}
<table class="t"><tr><th>符號</th><th>按法</th></tr>
<tr><td class="mono">(</td><td>${KEY("Shift")} + ${KEY("9")}</td></tr>
<tr><td class="mono">)</td><td>${KEY("Shift")} + ${KEY("0")}</td></tr>
<tr><td class="mono">"</td><td>${KEY("Shift")} + ${KEY("'")}（Enter 左邊第二個）</td></tr>
<tr><td class="mono">:</td><td>${KEY("Shift")} + ${KEY(";")}（L 的右邊）</td></tr>
<tr><td class="mono">=</td><td>${KEY("=")}（Backspace 左邊）</td></tr>
<tr><td class="mono">+</td><td>${KEY("Shift")} + ${KEY("=")}</td></tr>
<tr><td class="mono">*</td><td>${KEY("Shift")} + ${KEY("8")}</td></tr>
<tr><td class="mono">#</td><td>${KEY("Shift")} + ${KEY("3")}</td></tr>
<tr><td class="mono">_</td><td>${KEY("Shift")} + ${KEY("-")}</td></tr>
<tr><td class="mono">[ ]</td><td>P 右邊那兩個鍵</td></tr>
<tr><td>縮排</td><td>${KEY("Tab")}（Q 的左邊，在本站會變成 4 個空格）</td></tr></table>
<p>「${KEY("Shift")} + ${KEY("9")}」的意思是：<b>先按住 Shift 不放，再按 9</b>，然後兩個一起放開。</p>
</div>`)}

<div class="card"><h2>備用方案：Programiz 線上編譯器</h2>
<p>如果這個網站的執行器載入失敗，也可以用別的網站練習：</p>
${M(S(1, "到右下角「設定」→「來源與連結」→「課程內容參考的來源」，點「Programiz 線上編譯器」，會用 <b>Safari</b> 打開。"))}
${D(S(1, "到右下角「設定」→「來源與連結」→「課程內容參考的來源」，點「Programiz 線上編譯器」，會用瀏覽器打開。"))}
${S(2, "標著 <b>main.py</b> 的區域是寫程式的地方，把原本的範例刪掉再輸入。")}
${S(3, "按編輯區附近的 <b>Run</b>，結果出現在 <b>Output</b> 區塊。")}
${N("fact", "已查證", "該頁面編輯區標示為 main.py，Run 按鈕在 Visualize 旁邊，結果顯示在 Output 區。")}
</div>
${X("把上面那行程式改成印出你自己的名字。按「改改看」搬到練習區修改，再按執行。", "只要改引號裡面的字就好，引號和括號都不要動。", `print("我是 Seb")`)}
`},
/* ---------- 2 ---------- */
{ emoji: "", title: "第一行程式：print", goal: "完全看懂 print(\"…\") 每個符號的意思，並能印出任何文字",
body: `
<div class="card"><h2>逐字拆解</h2>
${A([["print", 1], ["(", 2], ['"', 3], ["哈囉", 4], ['"', 3], [")", 2]], [
  [1, "print", "英文「印出來」。這是 Python 內建的一個<b>指令（函式）</b>，功能是把東西顯示在畫面上。一定要全部小寫。"],
  [2, "( )　小括號", "放在指令後面，意思是「要交給這個指令處理的東西放這裡」。<b>左右一定要成對。</b>"],
  [3, '" "　雙引號', "告訴 Python：「中間這段是<b>文字</b>，照原樣顯示就好，不要當成指令」。也要成對。"],
  [4, "哈囉", "你想顯示的內容，中英文、數字、空格、全形符號都可以。"]])}
${R(`print("哈囉")`)}
</div>
<div class="card"><h2>一次印很多行</h2>
<p>程式會<b>從上到下</b>一行一行執行。每個 print 印完會自動換行。</p>
${R(`print("第一行")
print("第二行")
print("第三行")`)}
<h3>一個 print 印好幾樣東西</h3>
<p>用<b>逗號 <span class="k">,</span></b> 隔開，Python 會自動在中間加一個空格：</p>
${A([["print", 1], ["(", 0], ['"今天"', 2], [",", 3], [" ", 0], ['"天氣好"', 2], [")", 0]], [
  [1, "print", "印出來"], [2, "兩段文字", "各自用引號包起來"], [3, ",　逗號", "分隔要印的東西。印出來時變成一個空格。"]])}
${R(`print("今天", "天氣好")`)}
<h3>印數字</h3>
<p>數字<b>不用加引號</b>，而且 Python 會幫你算：</p>
${R(`print(100)
print(3 + 5)
print("3 + 5")`)}
<p>注意第 2 行和第 3 行的差別：沒有引號，Python 會<b>計算</b>得到 8；有引號，Python 把它當<b>文字</b>，原樣印出「3 + 5」。</p>
</div>
${N("warn", "初學者最常犯的 4 個錯", `<ol><li>大寫：${K("Print")} ✗ → ${K("print")} ✓</li><li>全形括號：${K("print（\"哈囉\"）")} ✗</li><li>少了引號：${K("print(哈囉)")} ✗</li><li>引號不成對：${K("print(\"哈囉)")} ✗</li></ol>下一課會教你看懂這些錯誤。`)}
${X("印出三行：你的名字、你住的城市、你最喜歡的食物。", "寫三行 print，每行一個。", `print("Seb")
print("台灣")
print("牛肉麵")`)}
${X("用一個 print 印出「1 + 1 = 2」，其中 2 要讓 Python 自己算出來。", "前半段是文字（要引號），後半段是算式（不要引號），中間用逗號隔開。", `print("1 + 1 =", 1 + 1)`)}
`},
/* ---------- 3 ---------- */
{ emoji: "", title: "看懂錯誤訊息", goal: "看到紅字不慌張，知道錯在哪一行、什麼原因",
body: `
<div class="card"><h2>故意犯錯看看</h2>
<p>按下面每一個的 執行，看看會出現什麼。這個網站會在紅字下方加上<b>黃色的中文解釋</b>。</p>
${R(`Print("哈囉")`, "錯誤 1：P 大寫了")}
${R(`print("哈囉)`, "錯誤 2：少了右邊的引號")}
${R(`print（"哈囉"）`, "錯誤 3：用了全形括號")}
${R(`print(哈囉)`, "錯誤 4：文字忘了加引號")}
</div>
<div class="card"><h2>錯誤訊息怎麼讀</h2>
<p>以錯誤 1 為例，Python 會顯示類似：</p>
<div class="runbox"><pre>File "&lt;exec&gt;", line 1, in &lt;module&gt;
NameError: name 'Print' is not defined</pre></div>
${A([["line 1", 1], [" ... ", 0], ["NameError", 2], [": ", 0], ["name 'Print' is not defined", 3]], [
  [1, "line 1", "錯誤發生在<b>第 1 行</b>。程式很長時，先看這個數字找位置。"],
  [2, "NameError", "<b>錯誤種類</b>。NameError 是「名字錯誤」，Python 不認識這個名字。"],
  [3, "冒號後面", "<b>錯誤原因</b>。這裡是說：「Print 這個名字沒有被定義」，也就是 Python 不知道 Print 是什麼（因為正確的是小寫 print）。"]])}
${FIG(BODY_FIG.errmsg, "圖解：錯誤訊息的三個重點")}
${N("tip", "三步驟", "① 看<b>最後一行</b>的錯誤種類　② 看 <b>line 幾</b>　③ 到 錯誤 頁查中文，或把整段紅字複製給 Claude 問。")}
${N("fact", "補充", "SyntaxError（語法錯誤）會有一個 <span class='k'>^</span> 符號，指著 Python「覺得怪怪的」位置。真正的錯誤常在箭頭附近或前面一點。")}
</div>
${X("下面的程式有 2 個錯，修好它讓它能執行。<br><span class='k'>print(\"早安\"</span><br><span class='k'>print(晚安)</span>", "第 1 行少了什麼括號？第 2 行的晚安是文字還是指令？", `print("早安")
print("晚安")`)}
`},
/* ---------- 4 ---------- */
{ emoji: "", title: "註解 #：寫給自己看的筆記", goal: "會用 # 寫筆記，並知道 Python 會跳過它",
body: `
<div class="card"><h2># 後面的字，Python 不會執行</h2>
${A([["print(\"買進\")", 0], ["  ", 0], ["# 這是我的筆記", 1]], [[1, "#　井字號", "從 # 開始到這行結束，都是<b>註解</b>。Python 完全忽略，是寫給「人」看的說明。"]])}
${R(`# 這一整行是註解，不會被執行
print("A")   # 這裡也可以寫筆記
# print("B")  這行前面有 #，所以 B 不會印出來
print("C")`)}
<h3>註解有什麼用？</h3>
<ul><li>提醒自己這段程式在做什麼（一個月後你一定會忘）。</li>
<li>暫時「關掉」某一行程式，不用刪掉它（工程師叫這個「註解掉」）。</li></ul>
</div>
${M(N("tip", "iPhone 打 #", "英文鍵盤 → 「123」→「#+=」→ 第一排中間的 #。或用練習區上方的 # 按鈕。"))}
${D(N("tip", "電腦打 #", KEY("Shift") + " + " + KEY("3")))}
${X("下面的程式會印出 1、2、3。只加一個 # 讓它只印出 1 和 3。<br><span class='k'>print(1)</span><br><span class='k'>print(2)</span><br><span class='k'>print(3)</span>", "在不想執行的那行最前面加 #。", `print(1)
# print(2)
print(3)`)}
`},
/* ---------- 5 ---------- */
{ emoji: "", title: "變數：貼了標籤的盒子", goal: "會建立變數、修改變數，並看懂 = 的真正意思",
body: `
<div class="card"><h2>變數是什麼</h2>
<p>變數就像一個<b>貼了名字標籤的盒子</b>，可以把資料放進去，之後用名字拿出來用。</p>
${FIG(BODY_FIG.box, "示意圖：兩個變數 name 和 age")}
${A([["name", 1], [" ", 0], ["=", 2], [" ", 0], ['"Seb"', 3]], [
  [1, "name", "<b>變數名稱</b>（盒子的標籤），名字你自己取。"],
  [2, "=　等號", "<b>不是數學的「等於」！</b>意思是「把右邊的東西<b>放進</b>左邊的盒子」。讀法：「name 設為 Seb」。"],
  [3, '"Seb"', "要放進去的資料。有引號，所以是文字。"]])}
${R(`name = "Seb"
age = 30
print(name)
print(age)
print("name")`)}
<p>注意最後一行：<span class="k">print(name)</span> 印出盒子裡的東西「Seb」；<span class="k">print("name")</span> 有引號，印出的是「name」這四個字母。</p>
</div>
<div class="card"><h2>盒子裡的東西可以換</h2>
${R(`price = 100
print(price)
price = 120      # 把盒子裡的 100 拿掉，換成 120
print(price)
price = price + 5   # 先算右邊 120 + 5 = 125，再放回 price
print(price)`)}
<p>第 5 行 <span class="k">price = price + 5</span> 在數學上不成立，但在 Python 很常見：<b>永遠先算等號右邊，算完再放進左邊</b>。</p>
</div>
<div class="card"><h2>變數取名規則</h2>
<table class="t"><tr><th>規則</th><th>✓ 可以</th><th>✗ 不行</th></tr>
<tr><td>只能用英文字母、數字、底線 _</td><td class="mono">stock_price</td><td class="mono">stock-price</td></tr>
<tr><td>不能用數字開頭</td><td class="mono">day1</td><td class="mono">1day</td></tr>
<tr><td>不能有空格</td><td class="mono">my_name</td><td class="mono">my name</td></tr>
<tr><td>大小寫算不同的名字</td><td colspan="2">${K("Age")} 和 ${K("age")} 是兩個不同的盒子</td></tr>
<tr><td>不要跟指令同名</td><td class="mono">text</td><td class="mono">print</td></tr></table>
${N("tip", "好習慣", "名字要看得懂意思。用 <span class='k'>buy_price</span> 比 <span class='k'>a</span> 好太多。多個英文字用底線 _ 連起來。")}
${N("guess", "補充", "Python 技術上允許中文變數名稱（例如 價格 = 100），但實務上幾乎沒人這樣做，建議用英文。")}
</div>
${X("建立變數 city 放你住的城市、變數 year 放 2027，然後用一個 print 把兩個一起印出來。", "print(city, year)，逗號隔開。", `city = "台北"
year = 2027
print(city, year)`)}
${X("猜猜看這段程式最後印出什麼，再按執行確認：<br><span class='k'>x = 5</span><br><span class='k'>x = x * 2</span><br><span class='k'>x = x - 3</span><br><span class='k'>print(x)</span>", "一行一行算：5 → 10 → ?", `x = 5
x = x * 2
x = x - 3
print(x)`, "<p>答案是 7。</p>")}
`},
/* ---------- 6 ---------- */
{ emoji: "", title: "資料的種類（型別）", goal: "分得出文字、整數、小數、真假四種資料",
body: `
<div class="card"><h2>四種最基本的資料</h2>
<table class="t"><tr><th>中文</th><th>Python 名稱</th><th>例子</th><th>說明</th></tr>
<tr><td>文字（字串）</td><td class="mono">str</td><td class="mono">"你好" "2330"</td><td>有引號的都是文字，就算裡面是數字</td></tr>
<tr><td>整數</td><td class="mono">int</td><td class="mono">30 -5 0</td><td>沒有小數點</td></tr>
<tr><td>小數（浮點數）</td><td class="mono">float</td><td class="mono">9.7 0.5</td><td>有小數點</td></tr>
<tr><td>真假（布林）</td><td class="mono">bool</td><td class="mono">True False</td><td>只有兩種值，第一個字母要大寫</td></tr></table>
<p>用 <span class="k">type()</span> 可以問 Python「這是什麼種類」：</p>
${A([["print", 1], ["(", 0], ["type", 2], ["(", 0], ["9.7", 3], ["))", 4]], [
  [1, "print", "把結果印出來"], [2, "type", "英文「種類」，回答這個資料是什麼型別"], [3, "9.7", "要檢查的資料"], [4, "))", "兩層括號：type( ) 包在 print( ) 裡面，所以結尾要兩個右括號"]])}
${R(`print(type("你好"))
print(type(30))
print(type(9.7))
print(type(True))
print(type("30"))`)}
<p>看最後一行：<span class="k">"30"</span> 有引號，所以是 <b>str（文字）</b>，不是數字！</p>
</div>
<div class="card"><h2>為什麼要分種類？</h2>
<p>因為同一個符號，對不同種類做的事不一樣：</p>
${R(`print(30 + 30)
print("30" + "30")`)}
<p>數字 + 數字 = 相加（60）；文字 + 文字 = 接起來（3030）。</p>
${R(`print("30" + 30)`, "文字 + 數字 = 錯誤！試試看")}
<p>Python 不知道你要「相加」還是「接起來」，所以直接報錯。下一課會教怎麼轉換。</p>
</div>
<div class="card"><h2>種類轉換</h2>
<table class="t"><tr><th>寫法</th><th>意思</th><th>例子 → 結果</th></tr>
<tr><td class="mono">int( )</td><td>轉成整數</td><td class="mono">int("30") → 30</td></tr>
<tr><td class="mono">float( )</td><td>轉成小數</td><td class="mono">float("9.7") → 9.7</td></tr>
<tr><td class="mono">str( )</td><td>轉成文字</td><td class="mono">str(30) → "30"</td></tr></table>
${FIG(BODY_FIG.convert, "圖解：int() 和 str() 讓資料互相轉換")}
${R(`print(int("30") + 30)
print("30" + str(30))`)}
</div>
${X("讓 <span class='k'>print(\"我今年\" + 30 + \"歲\")</span> 不要出錯。", "30 是數字，要先轉成文字才能跟文字接在一起。", `print("我今年" + str(30) + "歲")`)}
`},
/* ---------- 7 ---------- */
{ emoji: "", title: "數學運算", goal: "會用 Python 當計算機，看懂 + - * / // % **",
body: `
<div class="card"><h2>運算符號一覽</h2>
<table class="t"><tr><th>符號</th><th>意思</th><th>例子</th><th>結果</th></tr>
<tr><td class="mono">+</td><td>加</td><td class="mono">7 + 2</td><td>9</td></tr>
<tr><td class="mono">-</td><td>減</td><td class="mono">7 - 2</td><td>5</td></tr>
<tr><td class="mono">*</td><td>乘（不是 x！）</td><td class="mono">7 * 2</td><td>14</td></tr>
<tr><td class="mono">/</td><td>除（結果一定是小數）</td><td class="mono">7 / 2</td><td>3.5</td></tr>
<tr><td class="mono">//</td><td>除完只留整數（無條件捨去）</td><td class="mono">7 // 2</td><td>3</td></tr>
<tr><td class="mono">%</td><td>取餘數</td><td class="mono">7 % 2</td><td>1</td></tr>
<tr><td class="mono">**</td><td>次方</td><td class="mono">7 ** 2</td><td>49</td></tr></table>
${R(`print(7 + 2)
print(7 - 2)
print(7 * 2)
print(7 / 2)
print(7 // 2)
print(7 % 2)
print(7 ** 2)`)}
</div>
<div class="card"><h2>先乘除後加減，括號優先</h2>
${FIG(BODY_FIG.order, "圖解：先乘除、後加減")}
${R(`print(2 + 3 * 4)
print((2 + 3) * 4)`)}
<p>跟數學一樣。不確定的時候就加括號，最保險。</p>
<h3>實際例子：買股票要多少錢</h3>
${R(`price = 9.7      # 每股價格（美元）
shares = 30      # 買幾股
cost = price * shares
print("總成本：", cost)`)}
${N("fact", "小數的小怪癖", "電腦算小數偶爾會出現像 0.30000000000000004 這種結果，這是電腦儲存小數的方式造成的，不是你寫錯。可以用 <span class='k'>round(數字, 2)</span> 四捨五入到小數第 2 位。")}
${R(`print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))`)}
</div>
${X("一個月薪水 35000，一年 12 個月，再加 2 個月年終，算出年收入並印出。", "35000 * (12 + 2)", `salary = 35000
total = salary * (12 + 2)
print("年收入：", total)`)}
${X("有 100 顆糖分給 7 個人，每人分幾顆？剩幾顆？", "用 // 算每人幾顆，用 % 算剩幾顆。", `candy = 100
people = 7
print("每人：", candy // people)
print("剩下：", candy % people)`)}
`},
/* ---------- 8 ---------- */
{ emoji: "⌨", title: "input：讓使用者輸入", goal: "會用 input() 問問題，並把答案轉成數字來計算",
body: `
<div class="card"><h2>input 拆解</h2>
${A([["name", 1], [" = ", 0], ["input", 2], ["(", 0], ['"你叫什麼名字？"', 3], [")", 0]], [
  [1, "name", "變數，用來<b>裝使用者輸入的答案</b>。"],
  [2, "input", "英文「輸入」。程式會<b>停下來等</b>使用者打字，按確定後才繼續。"],
  [3, '"你叫什麼名字？"', "顯示給使用者看的問題（提示文字）。"]])}
${R(`name = input("你叫什麼名字？")
print("你好，" + name)`)}
${M(N("tip", "在這個網站上", "按執行後，畫面會跳出一個小視窗讓你輸入，打完按「好」。"))}
${D(N("tip", "在這個網站上", "按執行後，瀏覽器上方會跳出一個小視窗讓你輸入，打完按「確定」或 Enter。"))}
</div>
<div class="card"><h2>超重要：input 拿到的一定是「文字」</h2>
<p>就算使用者輸入 30，input 給你的也是文字 <span class="k">"30"</span>。直接拿去算會出錯：</p>
${R(`age = input("你幾歲？")
print(age + 1)`, "試試看：輸入任何數字，會出錯")}
<p>解決方法：用 <span class="k">int()</span> 把它包起來轉成整數：</p>
${A([["age", 1], [" = ", 0], ["int", 2], ["(", 2], ["input(\"你幾歲？\")", 3], [")", 2]], [
  [1, "age", "裝結果的變數"], [2, "int( )", "把裡面的東西轉成整數"], [3, "input(...)", "先執行這個，拿到使用者輸入的文字"]])}
<p>執行順序是<b>從最裡面往外</b>：先 input 拿到文字 → 再 int 轉成數字 → 最後放進 age。</p>
${FIG(BODY_FIG.input, "圖解：使用者輸入 → 文字 → 轉成數字")}
${R(`age = int(input("你幾歲？"))
print("明年你", age + 1, "歲")`)}
${N("tip", "什麼時候用 int、什麼時候用 float", "會有小數點（例如股價 9.7）用 <span class='k'>float()</span>；一定是整數（例如股數）用 <span class='k'>int()</span>。")}
</div>
${X("問使用者兩個數字，印出兩個數字的總和。", "兩次 int(input(...))，再相加。", `a = int(input("第一個數字："))
b = int(input("第二個數字："))
print("總和是", a + b)`)}
`},
/* ---------- 9 ---------- */
{ emoji: "", title: "f 字串：把變數放進句子裡", goal: "會用 f\"...{變數}...\" 漂亮地組合文字",
body: `
<div class="card"><h2>為什麼需要 f 字串</h2>
<p>用 + 接文字很麻煩，數字還要 str() 轉換。f 字串可以直接把變數塞進句子：</p>
${A([["print", 0], ["(", 0], ["f", 1], ['"', 2], ["我叫", 0], ["{", 3], ["name", 4], ["}", 3], ["，今年", 0], ["{", 3], ["age", 4], ["}", 3], ["歲", 0], ['"', 2], [")", 0]], [
  [1, "f", "放在引號<b>前面</b>，告訴 Python「這是 f 字串，裡面的 { } 要特別處理」。不能有空格。"],
  [2, '" "', "一樣是文字的引號"],
  [3, "{ }　大括號", "「把這裡換成變數的值」"],
  [4, "name / age", "要放進去的變數名稱。數字不用轉換。"]])}
${R(`name = "Seb"
age = 30
print(f"我叫{name}，今年{age}歲")`)}
</div>
<div class="card"><h2>{ } 裡面也可以算</h2>
${R(`price = 9.7
shares = 30
print(f"總成本是 {price * shares} 美元")`)}
<h3>控制小數位數</h3>
${A([["{", 0], ["profit", 1], [":", 2], [".2f", 3], ["}", 0]], [
  [1, "profit", "變數"], [2, ":　冒號", "後面接「顯示格式」"], [3, ".2f", "顯示到小數點後 <b>2</b> 位（f = 小數）"]])}
${R(`profit = 12.3456
print(f"獲利 {profit:.2f} 美元")
print(f"獲利 {profit:.0f} 美元")`)}
<h3>加上千分位逗號</h3>
${R(`money = 3289025
print(f"總資產 NT\${money:,}")`)}
${N("warn", "常見錯誤", "忘了寫最前面的 f，大括號就會被原樣印出來，例如印出「我叫{name}」。")}
</div>
${X("問使用者名字和城市，用 f 字串印出「Seb 住在 台北」這樣的句子。", "兩個 input，再用 f\"{name} 住在 {city}\"。", `name = input("名字：")
city = input("城市：")
print(f"{name} 住在 {city}")`)}
`},
/* ---------- 10 ---------- */
{ emoji: "", title: "if 判斷：讓程式做選擇", goal: "會寫 if / elif / else，看懂冒號和縮排",
body: `
<div class="card"><h2>流程</h2>
${FIG(BODY_FIG.ifflow, "示意圖：if 判斷的流程")}
${R(`score = 75
if score >= 60:
    print("及格")
else:
    print("不及格")`)}
</div>
<div class="card"><h2>逐字拆解</h2>
${A([["if", 1], [" ", 0], ["score >= 60", 2], [":", 3]], [
  [1, "if", "英文「如果」。"], [2, "條件", "要檢查的事情。結果只會是 True（成立）或 False（不成立）。"], [3, ":　冒號", "「條件寫完了，下面是要做的事」。<b>一定要有，而且是半形。</b>"]])}
${A([["    ", 1], ["print(\"及格\")", 2]], [
  [1, "4 個空格（縮排）", "表示這一行<b>屬於上面的 if</b>，只有條件成立才會執行。縮排就是 Python 用來分「哪幾行是一組」的方法。"],
  [2, "要做的事", "可以有很多行，每行都要同樣縮排 4 格。"]])}
${A([["else", 1], [":", 2]], [[1, "else", "英文「否則」。上面的條件<b>不成立</b>時，做這裡。不用寫條件。"], [2, ":", "一樣要冒號，下一行一樣要縮排。"]])}
${FIG(BODY_FIG.indent, "圖解：縮排決定哪幾行屬於 if")}
${M(N("tip", "iPhone 怎麼縮排", "空白鍵按 4 下，或用練習區上方的 <b>⇥縮排</b> 按鈕（一次 4 格）。"))}
${D(N("tip", "電腦怎麼縮排", "在本站練習區按 " + KEY("Tab") + " 會輸入 4 個空格。"))}
</div>
<div class="card"><h2>比較符號</h2>
<table class="t"><tr><th>符號</th><th>意思</th><th>例子</th></tr>
<tr><td class="mono">==</td><td>等於（兩個等號！）</td><td class="mono">x == 5</td></tr>
<tr><td class="mono">!=</td><td>不等於</td><td class="mono">x != 5</td></tr>
<tr><td class="mono">&gt;</td><td>大於</td><td class="mono">x &gt; 5</td></tr>
<tr><td class="mono">&lt;</td><td>小於</td><td class="mono">x &lt; 5</td></tr>
<tr><td class="mono">&gt;=</td><td>大於或等於</td><td class="mono">x &gt;= 5</td></tr>
<tr><td class="mono">&lt;=</td><td>小於或等於</td><td class="mono">x &lt;= 5</td></tr></table>
${N("warn", "= 和 == 是完全不同的東西", "<span class='k'>=</span>（一個）是「放進盒子」；<span class='k'>==</span>（兩個）是「問：兩邊相等嗎？」。if 裡面要用 ==。")}
</div>
<div class="card"><h2>超過兩種情況：elif</h2>
<p><span class="k">elif</span> 是 else if 的縮寫，「不然的話，如果…」。Python 會<b>從上往下</b>檢查，第一個成立的就執行，後面的都跳過。</p>
${FIG(BODY_FIG.elif, "圖解：elif 由上往下檢查，第一個成立的就執行")}
${R(`change = -3.5   # 今天漲跌幅 %
if change > 3:
    print("大漲 🚀")
elif change > 0:
    print("小漲")
elif change == 0:
    print("平盤")
elif change > -3:
    print("小跌")
else:
    print("大跌 ⚠️")`)}
<h3>組合條件：and / or / not</h3>
<table class="t"><tr><td class="mono">and</td><td>而且：兩個條件<b>都</b>要成立</td></tr>
<tr><td class="mono">or</td><td>或者：<b>任一個</b>成立就好</td></tr>
<tr><td class="mono">not</td><td>相反</td></tr></table>
${R(`age = 25
has_passport = True
if age >= 18 and has_passport:
    print("可以申請打工度假")
else:
    print("條件不符")`)}
</div>
${X("問使用者輸入一個整數，判斷是偶數還是奇數。", "偶數除以 2 的餘數是 0。用 % 2 == 0。", `n = int(input("輸入整數："))
if n % 2 == 0:
    print("偶數")
else:
    print("奇數")`)}
${X("問使用者買進價和現在價，現價比買價高印「賺錢」，低印「虧錢」，一樣印「打平」。", "用 float(input())，三種情況用 if / elif / else。", `buy = float(input("買進價："))
now = float(input("現在價："))
if now > buy:
    print("賺錢")
elif now < buy:
    print("虧錢")
else:
    print("打平")`)}
`},
/* ---------- 11 ---------- */
{ emoji: "", title: "串列 list：一次裝很多東西", goal: "會建立串列、用編號拿東西、新增和計算長度",
body: `
<div class="card"><h2>串列長這樣</h2>
${FIG(BODY_FIG.list, "示意圖：串列裡每一格都有編號，從 0 開始")}
${A([["stocks", 1], [" = ", 0], ["[", 2], ['"2330"', 3], [", ", 4], ['"2317"', 3], [", ", 4], ['"2454"', 3], ["]", 2]], [
  [1, "stocks", "變數名稱"], [2, "[ ]　方括號", "代表這是一個<b>串列</b>（一排盒子）"], [3, "每一個值", "串列裡的東西，叫做「元素」"], [4, ",　逗號", "分隔每個元素"]])}
${R(`stocks = ["2330", "2317", "2454"]
print(stocks)
print(stocks[0])
print(stocks[2])
print(len(stocks))`)}
<p><span class="k">stocks[0]</span>：方括號裡放<b>編號</b>，拿出那一格。<b>編號從 0 開始</b>，所以第一個是 [0]。</p>
<p><span class="k">len()</span>：英文 length（長度），算串列裡有幾個東西。</p>
${N("tip", "小技巧", "<span class='k'>stocks[-1]</span> 可以拿到<b>最後一個</b>，不用知道總共有幾個。")}
</div>
<div class="card"><h2>修改串列</h2>
${R(`prices = [100, 105, 98]
prices.append(110)     # 加到最後面
print(prices)
prices[0] = 101        # 修改第 0 格
print(prices)
print("最高：", max(prices))
print("最低：", min(prices))
print("總和：", sum(prices))`)}
${A([["prices", 1], [".", 2], ["append", 3], ["(110)", 4]], [
  [1, "prices", "要操作的串列"], [2, ".　點", "「的」的意思：prices <b>的</b> append 功能"], [3, "append", "英文「附加」，加到最後"], [4, "(110)", "要加進去的東西"]])}
</div>
${X("建立一個串列放 5 天的收盤價：[50, 52, 51, 55, 53]，印出最高價、最低價、平均價。", "平均 = sum(...) / len(...)", `close = [50, 52, 51, 55, 53]
print("最高", max(close))
print("最低", min(close))
print("平均", sum(close) / len(close))`)}
`},
/* ---------- 12 ---------- */
{ emoji: "", title: "for 迴圈：重複做事", goal: "會用 for 走過串列中每一個東西，以及用 range 重複固定次數",
body: `
<div class="card"><h2>for 走過串列</h2>
${FIG(BODY_FIG.loop, "示意圖：每一圈，s 會依序裝進下一個元素")}
${R(`stocks = ["2330", "2317", "2454"]
for s in stocks:
    print("檢查股票", s)
print("全部檢查完")`)}
${A([["for", 1], [" ", 0], ["s", 2], [" ", 0], ["in", 3], [" ", 0], ["stocks", 4], [":", 5]], [
  [1, "for", "「對每一個…」，開始一個迴圈"],
  [2, "s", "名字自己取。每一圈會<b>自動裝進</b>串列的下一個元素"],
  [3, "in", "「在…裡面」"],
  [4, "stocks", "要一個一個走過的串列"],
  [5, ":", "冒號，下面縮排的那幾行就是每一圈要做的事"]])}
<p>最後一行 <span class="k">print("全部檢查完")</span> <b>沒有縮排</b>，所以不在迴圈裡，只會在迴圈結束後執行一次。</p>
</div>
<div class="card"><h2>range：重複固定次數</h2>
${R(`for i in range(5):
    print("第", i, "次")`)}
<p><span class="k">range(5)</span> 會產生 0, 1, 2, 3, 4（<b>從 0 開始，不包含 5</b>），總共 5 個。</p>
${FIG(BODY_FIG.range, "圖解：range(1, 6) 包含哪些數字")}
<table class="t"><tr><th>寫法</th><th>產生</th></tr>
<tr><td class="mono">range(5)</td><td>0 1 2 3 4</td></tr>
<tr><td class="mono">range(1, 6)</td><td>1 2 3 4 5（從 1 開始，到 6 之前）</td></tr>
<tr><td class="mono">range(0, 10, 2)</td><td>0 2 4 6 8（每次跳 2）</td></tr></table>
</div>
<div class="card"><h2>迴圈 + 累加：最常見的組合</h2>
${R(`prices = [100, 105, 98, 110]
total = 0                 # 先準備一個空盒子放總和
for p in prices:
    total = total + p     # 每圈把 p 加進去
    print("目前總和", total)
print("最後總和", total)`)}
</div>
${X("用 for 和 range 印出 9 的乘法表（9x1=9 到 9x9=81）。", "range(1, 10)，然後 print(f\"9x{i}={9*i}\")", `for i in range(1, 10):
    print(f"9x{i}={9 * i}")`)}
${X("有一個串列 changes = [2.1, -1.5, 3.0, -0.5]（每天漲跌 %），用 for 算出上漲的天數。", "準備 up = 0，迴圈裡 if c > 0 就 up = up + 1。", `changes = [2.1, -1.5, 3.0, -0.5]
up = 0
for c in changes:
    if c > 0:
        up = up + 1
print("上漲天數：", up)`, "<p>注意 if 在 for 裡面，所以 if 縮排 4 格，if 下面那行要縮排 <b>8 格</b>。</p>")}
`},
/* ---------- 13 ---------- */
{ emoji: "", title: "while 迴圈：條件成立就一直做", goal: "會用 while 和 break，並知道怎麼避免無限迴圈",
body: `
<div class="card"><h2>while：只要條件成立，就重複</h2>
${FIG(BODY_FIG.whileflow, "圖解：while 的流程")}
${R(`money = 1000
year = 0
while money < 2000:
    money = money * 1.1   # 每年賺 10%
    year = year + 1
print(f"第 {year} 年翻倍，變成 {money:.0f}")`)}
${A([["while", 1], [" ", 0], ["money < 2000", 2], [":", 3]], [
  [1, "while", "英文「當…的時候」。每一圈開始前都會檢查條件"], [2, "條件", "成立就再跑一圈，不成立就離開迴圈"], [3, ":", "冒號 + 下面縮排"]])}
${N("warn", "無限迴圈", "如果條件永遠成立（例如忘了在迴圈裡改變 money），程式會永遠跑不完，在自己的電腦上要按 Ctrl + C 才能停。<b>這個網站超過 5 秒會自動幫你停下來</b>，並告訴你是哪一行。")}
</div>
<div class="card"><h2>for 和 while 怎麼選</h2>
<table class="t"><tr><td><b>for</b></td><td>知道要跑幾次，或要走過一個串列</td></tr>
<tr><td><b>while</b></td><td>不知道要跑幾次，跑到某個條件達成為止</td></tr></table>
<h3>break：立刻跳出迴圈</h3>
${R(`while True:
    ans = input("輸入 q 離開，或輸入任何字：")
    if ans == "q":
        print("掰掰")
        break
    print("你輸入了", ans)`)}
<p><span class="k">while True</span> 表示「永遠重複」，所以一定要搭配 <span class="k">break</span>（英文「打破」）來離開。</p>
</div>
${X("猜數字：答案是 7，讓使用者一直猜，猜對才印「答對了」並結束。", "while True + int(input()) + if guess == 7: break", `answer = 7
while True:
    guess = int(input("猜 1～10："))
    if guess == answer:
        print("答對了！")
        break
    print("不對，再猜")`)}
`},
/* ---------- 14 ---------- */
{ emoji: "", title: "函式 def：自己做指令", goal: "會用 def 包裝一段程式，並用 return 回傳結果",
body: `
<div class="card"><h2>函式＝會做事的小機器</h2>
${FIG(BODY_FIG.call, "示意圖：放進材料（參數），機器處理後吐出結果（return）")}
<p>print、input、len 都是 Python 內建的函式。你也可以自己做。</p>
${R(`def add(a, b):
    return a + b

result = add(3, 4)
print(result)
print(add(10, 20))`)}
${A([["def", 1], [" ", 0], ["add", 2], ["(", 0], ["a, b", 3], [")", 0], [":", 4]], [
  [1, "def", "define（定義）的縮寫，「我要做一個新函式」"],
  [2, "add", "函式名字，自己取，規則跟變數一樣"],
  [3, "a, b", "<b>參數</b>：呼叫時傳進來的材料，在函式裡當變數用"],
  [4, ":", "冒號，下面縮排的是函式內容"]])}
${A([["    ", 0], ["return", 1], [" ", 0], ["a + b", 2]], [
  [1, "return", "英文「回傳」。把結果交回給呼叫的人，並<b>結束</b>函式"], [2, "a + b", "要回傳的值"]])}
${N("fact", "定義 ≠ 執行", "寫 def 只是「做好機器」，不會執行。要寫 <span class='k'>add(3, 4)</span> 這樣「呼叫」它才會動。")}
</div>
<div class="card"><h2>為什麼要用函式</h2>
<ul><li><b>不用重複寫</b>：同樣的計算寫一次，到處呼叫。</li>
<li><b>好修改</b>：要改算法只改一個地方。</li>
<li><b>好閱讀</b>：<span class="k">calc_profit(...)</span> 一看就知道在幹嘛。</li></ul>
${R(`def calc_profit(buy, now, shares):
    profit = (now - buy) * shares
    pct = (now - buy) / buy * 100
    return profit, pct

p, pct = calc_profit(9.7, 11.2, 30)
print(f"損益 {p:.2f} 美元（{pct:.1f}%）")`)}
<p>return 後面用逗號可以一次回傳兩個值，接收時也用逗號分給兩個變數。</p>
</div>
${X("寫一個函式 bmi(weight, height)，回傳 體重 ÷ 身高(公尺)²，然後印出 bmi(70, 1.75) 的結果到小數第 1 位。", "return weight / height ** 2", `def bmi(weight, height):
    return weight / height ** 2

print(f"{bmi(70, 1.75):.1f}")`)}
`},
/* ---------- 15 ---------- */
{ emoji: "", title: "亂數 random：遊戲的靈魂", goal: "會用 random 產生隨機數字、隨機挑選，做出每次都不一樣的結果",
body: `
<div class="card"><h2>為什麼遊戲需要亂數</h2>
<p>擲骰子、抽卡、敵人出現的位置、攻擊有沒有爆擊，全都是「隨機」。沒有亂數，遊戲每次玩都一模一樣，就不好玩了。</p>
${A([["import", 1], [" ", 0], ["random", 2]], [
  [1, "import", "英文「匯入」。把 Python 額外的工具箱拿進來用。"],
  [2, "random", "工具箱的名字，專門處理「隨機」。這行要寫在程式<b>最上面</b>。"]])}
${A([["random", 1], [".", 2], ["randint", 3], ["(1, 6)", 4]], [
  [1, "random", "剛剛匯入的工具箱"], [2, ".", "「的」：random 工具箱<b>的</b>某個工具"],
  [3, "randint", "random integer（隨機整數）"], [4, "(1, 6)", "範圍：1 到 6，<b>兩頭都包含</b>"]])}
${R(`import random

dice = random.randint(1, 6)
print("你擲出了", dice)`)}
<p>多按幾次 執行，每次結果都不同。</p>
</div>
<div class="card"><h2>常用的亂數工具</h2>
<table class="t"><tr><th>寫法</th><th>做什麼</th></tr>
<tr><td class="mono">random.randint(1, 6)</td><td>1～6 隨機整數</td></tr>
<tr><td class="mono">random.choice(串列)</td><td>從串列隨機挑一個</td></tr>
<tr><td class="mono">random.random()</td><td>0～1 之間的隨機小數（用來算機率）</td></tr>
<tr><td class="mono">random.shuffle(串列)</td><td>把串列順序打亂（洗牌）</td></tr></table>
${R(`import random

monsters = ["史萊姆", "哥布林", "骷髏兵", "巨龍"]
print("出現了：", random.choice(monsters))

# 30% 機率爆擊
if random.random() < 0.3:
    print("💥 爆擊！傷害加倍")
else:
    print("普通攻擊")

cards = ["A", "K", "Q", "J"]
random.shuffle(cards)
print("洗牌後：", cards)`)}
${FIG(BODY_FIG.prob, "圖解：用小數做出機率")}
${N("tip", "機率的寫法", "random.random() 會給 0～1 的小數。「小於 0.3」的機率剛好是 30%。要 5% 就寫 &lt; 0.05。")}
</div>
${X("模擬擲兩顆骰子 10 次，每次印出兩顆的點數和總和。", "for i in range(10)，裡面兩次 random.randint(1, 6)。", `import random

for i in range(10):
    a = random.randint(1, 6)
    b = random.randint(1, 6)
    print(f"第{i + 1}次：{a} + {b} = {a + b}")`)}
`},
/* ---------- 16 ---------- */
{ emoji: "", title: "遊戲專題 1：剪刀石頭布", goal: "做出第一個完整的小遊戲：輸入、亂數、判斷、計分、重玩",
body: `
<div class="card"><h2>遊戲規則（先想清楚再寫）</h2>
<ol><li>玩家輸入 剪刀 / 石頭 / 布，輸入 q 結束。</li>
<li>電腦用 random.choice 隨機出拳。</li>
<li>判斷輸贏，記錄比分。</li>
<li>結束時印出總比分。</li></ol>
${FIG(BODY_FIG.rps, "圖解：剪刀石頭布的勝負關係")}
${N("tip", "寫遊戲的第一步", "先用中文把規則一條一條寫下來，再翻譯成程式。這個習慣在寫大遊戲時一樣重要。")}
</div>
${R(`import random

choices = ["剪刀", "石頭", "布"]
win = 0     # 玩家贏的次數
lose = 0    # 玩家輸的次數
draw = 0    # 平手次數

def judge(player, computer):
    # 回傳 "贏"、"輸" 或 "平手"
    if player == computer:
        return "平手"
    if (player == "剪刀" and computer == "布") or \\
       (player == "石頭" and computer == "剪刀") or \\
       (player == "布" and computer == "石頭"):
        return "贏"
    return "輸"

print("=== 剪刀石頭布 ===")
while True:
    player = input("出拳（剪刀/石頭/布，q 離開）：")
    if player == "q":
        break
    if player not in choices:
        print("請輸入 剪刀、石頭 或 布")
        continue
    computer = random.choice(choices)
    result = judge(player, computer)
    print(f"你出 {player}，電腦出 {computer} → {result}")
    if result == "贏":
        win = win + 1
    elif result == "輸":
        lose = lose + 1
    else:
        draw = draw + 1

print(f"最終比分：贏 {win}、輸 {lose}、平手 {draw}")`)}
<div class="card"><h2>新看到的東西</h2>
<table class="t">
<tr><td class="mono">not in</td><td>「不在…裡面」。player not in choices＝玩家輸入的不是三個選項之一</td></tr>
<tr><td class="mono">continue</td><td>英文「繼續」。<b>跳過這一圈剩下的部分</b>，直接回到迴圈開頭（跟 break 不同，break 是整個離開）</td></tr>
<tr><td class="mono">\\</td><td>反斜線，放在行尾表示「這行還沒寫完，接到下一行」，讓太長的條件可以分行寫</td></tr></table>
</div>
${X("挑戰：改成「先贏 3 次的人獲勝」，有人到 3 勝就自動結束遊戲。", "把 while True 改成 while win < 3 and lose < 3:，最後用 if 判斷誰贏。", `import random

choices = ["剪刀", "石頭", "布"]
win = 0
lose = 0
beats = {"剪刀": "布", "石頭": "剪刀", "布": "石頭"}  # 左邊打得贏右邊

while win < 3 and lose < 3:
    player = input(f"[{win}:{lose}] 出拳：")
    if player not in choices:
        print("輸入錯誤")
        continue
    computer = random.choice(choices)
    print("電腦出", computer)
    if beats[player] == computer:
        win = win + 1
        print("你贏這局")
    elif beats[computer] == player:
        lose = lose + 1
        print("你輸這局")
    else:
        print("平手")

if win == 3:
    print("🏆 你獲勝！")
else:
    print("💀 電腦獲勝")`, "<p>參考答案偷偷用了「字典」<span class='k'>{ }</span>：beats[\"剪刀\"] 會拿到 \"布\"，意思是剪刀打得贏布。字典下一個階段會正式教。</p>")}
`},
/* ---------- 17 ---------- */
{ emoji: "", title: "遊戲專題 2：文字版打怪 RPG", goal: "用變數管理血量、用函式處理攻擊、用迴圈做回合制戰鬥",
body: `
<div class="card"><h2>設計</h2>
<ul><li>勇者：HP 30，攻擊 4～8，可以喝藥水回 10 HP（3 瓶）。</li>
<li>怪物：隨機出現，各有不同 HP 和攻擊力。</li>
<li>每回合玩家選：1 攻擊、2 喝藥水、3 逃跑。</li>
<li>有 20% 機率爆擊（傷害 ×2）。</li></ul>
${FIG(BODY_FIG.battle, "圖解：回合制戰鬥畫面")}
<p>這就是所有回合制遊戲（寶可夢、勇者鬥惡龍）的最基本骨架：<b>遊戲迴圈 → 玩家行動 → 敵人行動 → 檢查勝負</b>。</p>
</div>
${R(`import random

hp = 30
potions = 3
monster_list = [
    ["史萊姆", 15, 3],   # [名字, HP, 最大攻擊力]
    ["哥布林", 22, 5],
    ["骷髏兵", 28, 6],
]

def player_attack():
    dmg = random.randint(4, 8)
    if random.random() < 0.2:
        print("💥 爆擊！")
        dmg = dmg * 2
    return dmg

m = random.choice(monster_list)
m_name = m[0]
m_hp = m[1]
m_atk = m[2]
print(f"⚠️ 野生的 {m_name} 出現了！（HP {m_hp}）")

while hp > 0 and m_hp > 0:
    print(f"\\n勇者 HP {hp}｜{m_name} HP {m_hp}｜藥水 {potions}")
    act = input("1 攻擊　2 喝藥水　3 逃跑：")
    if act == "1":
        dmg = player_attack()
        m_hp = m_hp - dmg
        print(f"你造成 {dmg} 點傷害")
    elif act == "2":
        if potions > 0:
            potions = potions - 1
            hp = hp + 10
            print("你喝了藥水，HP +10")
        else:
            print("沒有藥水了！")
            continue
    elif act == "3":
        print("你逃跑了…")
        break
    else:
        print("請輸入 1、2 或 3")
        continue

    if m_hp > 0:
        e = random.randint(1, m_atk)
        hp = hp - e
        print(f"{m_name} 攻擊你，造成 {e} 點傷害")

if m_hp <= 0:
    print(f"🎉 你打倒了 {m_name}！")
elif hp <= 0:
    print("💀 你被打倒了… GAME OVER")`)}
<div class="card"><h2>重點解說</h2>
<table class="t">
<tr><td class="mono">m[0] m[1] m[2]</td><td>怪物資料是一個串列，用編號拿出名字、HP、攻擊力</td></tr>
<tr><td class="mono">while hp &gt; 0 and m_hp &gt; 0</td><td><b>遊戲迴圈</b>：雙方都還活著就繼續下一回合</td></tr>
<tr><td class="mono">\\n</td><td>在文字裡代表「換行」，讓每回合之間空一行比較好讀</td></tr>
<tr><td class="mono">continue</td><td>輸入錯誤或沒藥水時，不讓怪物攻擊，直接重來這回合</td></tr></table>
${N("tip", "挑戰改造", "① 打倒怪物後獲得經驗值，累積到 20 升級（攻擊力提高）② 連續打 3 隻怪物 ③ 加入「防禦」指令，這回合受到的傷害減半 ④ 加入商店，用打怪得到的金幣買藥水。")}
</div>
`},
/* ---------- 18 ---------- */
{ emoji: "", title: "下一步：通往真正的遊戲", goal: "知道從文字遊戲走到有畫面的遊戲，要學哪些東西、依什麼順序",
body: `
<div class="card"><h2>你現在的位置</h2>
<p>學完前面的課，你已經會遊戲最核心的東西：<b>變數（狀態）、判斷（規則）、迴圈（遊戲迴圈）、亂數（不確定性）、函式（整理程式）、字典和 class（管理角色）</b>。第 22、23 課也已經在網頁裡玩過 pygame 遊戲了。接下來就是做出自己的作品。</p>
</div>
<div class="card"><h2>建議路線</h2>
${FIG(BODY_FIG.road, "圖解：從 Python 基礎走到自己的遊戲")}
${S(1, "<b>先在這個網頁改造「接星星」</b><br>做做看第 23 課的「改改看」三個挑戰，尤其是用 class 把星星和炸彈做成物件。這樣最能確認前面的觀念有沒有學會。")}
${S(2, "<b>在電腦安裝 Python</b><br>小遊戲可以在這個網頁玩；要用自己的圖片和音效、做更大的遊戲，就需要裝在電腦上（見下方說明）。")}
${S(3, "<b>深入學 pygame</b><br>pygame 是 Python 最常被用來入門 2D 遊戲的套件：開視窗、畫圖片、讀鍵盤滑鼠、播音效（安裝時請裝 pygame-ce）。除了接星星，常見的練習作品還有「打磚塊」。")}
${S(4, "<b>做自己的小遊戲</b><br>例如貪食蛇、太空射擊、平台跳躍。")}
${S(5, "<b>（選擇性）換到遊戲引擎</b><br>想做更大型或 3D 的遊戲時，業界常用 Unity（C#）、Godot（GDScript，語法很像 Python）、Unreal（C++）。Python 學到的邏輯可以直接帶過去。")}
${N("guess", "推論", "以上路線是一般常見的學習順序，不是唯一正解。哪一步要花多久因人而異。")}
</div>
<div class="card"><h2>推薦資源</h2><p>遊戲開發的書和教學網站整理在右下角 <b>設定</b> 裡的「推薦學習資源」。下一步最推薦 <b>Program Arcade Games</b>：從零基礎教到用 pygame 做出有畫面的遊戲，網站版免費。</p>
<button class="btn" onclick="go('settings');setTimeout(()=>document.getElementById('res').scrollIntoView(),50)">打開推薦資源</button></div>
<div class="card"><h2>關於在電腦安裝 Python</h2>
${N("fact", "已查證", "Python 官方網站的 Windows 下載頁目前推薦使用新的「<b>Python install manager</b>」安裝（版本 26.5），最新的 Python 版本是 3.15.3。")}
${N("fact", "已查證（2026-12-23，Python 套件網站 PyPI）", "原本的 <b>pygame</b> 最後一次更新是 2024 年，Windows 安裝檔只支援到 Python 3.13，新版 Python 裝不起來。請改裝社群接手維護的 <b>pygame-ce</b>，它支援到 3.15，程式裡一樣寫 <span class='k'>import pygame</span>，本站的範例都不用改。")}
${S(1, "從 Python 官方網站下載並安裝 Python。")}
${S(2, "打開「終端機」（在開始功能表搜尋 <b>終端機</b> 或 <b>cmd</b>），輸入 <span class='k'>py -m pip install pygame-ce</span> 再按 Enter。")}
${S(3, "輸入 <span class='k'>py -m pygame.examples.aliens</span>，有跳出小遊戲就代表成功。")}
${N("warn", "不要兩個都裝", "pygame 和 pygame-ce 同時安裝會互相打架。如果裝過舊的，先輸入 <span class='k'>py -m pip uninstall pygame</span>。")}
${N("guess", "推論", "以上步驟我沒有在真的 Windows 電腦上試過。畫面不一樣或出現錯誤時，把整段訊息貼給 Claude 問。")}
</div>
`},
];

/* ======================================================== */
const SYMBOLS = [
{ s: "print", name: "印出", desc: "把東西顯示在畫面上。", ex: 'print("hi")' },
{ s: "input", name: "輸入", desc: "停下來等使用者打字，拿到的永遠是文字。", ex: 'x = input("問題")' },
{ s: "( )", name: "小括號", desc: "① 放在函式名稱後，裡面放要交給它的東西 ② 數學運算時優先計算。一定成對。", ex: "print(1 + 2)", kbm: "123 頁面第二排中間", kbd: "Shift+9、Shift+0" },
{ s: '" "', name: "雙引號", desc: "包住文字（字串）。開頭和結尾要成對。", ex: '"你好"', kbm: "123 頁面第二排最右邊（記得關閉智慧型標點符號）", kbd: "Shift + ' （Enter 左邊第二個鍵）" },
{ s: "' '", name: "單引號", desc: "跟雙引號一樣可以包文字，兩種都行，但同一段要用同一種。", ex: "'你好'", kbm: "123 頁面第三排", kbd: "' 鍵（Enter 左邊第二個）" },
{ s: "=", name: "指定（放進盒子）", desc: "把右邊的值放進左邊的變數。<b>不是</b>「等於」。", ex: "price = 100", kbm: "#+= 頁面第一排最右邊", kbd: "Backspace 左邊的 = 鍵" },
{ s: "==", name: "等於（比較）", desc: "問兩邊是否相等，結果是 True 或 False。用在 if 裡。", ex: "if x == 5:" },
{ s: "!=", name: "不等於", desc: "兩邊不相等時為 True。", ex: "if x != 0:", kbm: "123 頁面的 ! 再接 =", kbd: "Shift+1 再按 =" },
{ s: "> <", name: "大於、小於", desc: "比較大小。", ex: "if price > 100:", kbm: "#+= 頁面第二排", kbd: "Shift + , 和 Shift + ." },
{ s: ">= <=", name: "大於等於、小於等於", desc: "比較大小（包含相等）。等號一定在後面。", ex: "if score >= 60:" },
{ s: ":", name: "冒號", desc: "放在 if、elif、else、for、while、def 那一行的最後，表示「下面縮排的是我的內容」。在 f 字串 {x:.2f} 裡是格式設定。", ex: "if x > 0:", kbm: "123 頁面第二排第三個", kbd: "Shift + ;（L 右邊）" },
{ s: "縮排", name: "每行前面的 4 個空格", desc: "表示這幾行屬於上面那個冒號。同一組的空格數要一樣。", ex: "    print(x)", kbm: "空白鍵按 4 下，或練習區的 ⇥縮排 按鈕", kbd: "Tab 鍵（本站練習區）" },
{ s: ",", name: "逗號", desc: "分隔多個東西：print 的多個值、串列元素、函式參數。", ex: "print(a, b)" },
{ s: ".", name: "點", desc: "① 小數點 9.7 ② 「的」：stocks.append 是 stocks 的 append 功能。", ex: "prices.append(5)" },
{ s: "#", name: "井字號（註解）", desc: "後面的文字是筆記，Python 不執行。", ex: "# 這是註解", kbm: "#+= 頁面第一排中間", kbd: "Shift + 3" },
{ s: "[ ]", name: "方括號", desc: "① 建立串列 [1, 2, 3] ② 用編號拿東西 stocks[0]。", ex: "stocks[0]", kbm: "#+= 頁面第一排最左邊", kbd: "P 右邊兩個鍵" },
{ s: "{ }", name: "大括號", desc: "在 f 字串裡代表「這裡放變數」。也用來建立字典。", ex: 'f"{name}"', kbm: "#+= 頁面第一排", kbd: "Shift + [ 和 Shift + ]" },
{ s: "_", name: "底線", desc: "變數名稱裡用來連接英文字，因為不能有空格。", ex: "buy_price", kbm: "#+= 頁面第二排最左邊", kbd: "Shift + -" },
{ s: "+", name: "加 / 接起來", desc: "數字相加；文字接在一起。", ex: '"A" + "B"' },
{ s: "-", name: "減", desc: "減法，也可表示負數。", ex: "10 - 3" },
{ s: "*", name: "乘", desc: "乘法（不是 x）。文字 * 數字 = 重複。", ex: '"ha" * 3', kbd: "Shift + 8" },
{ s: "/", name: "除", desc: "除法，結果一定是小數。", ex: "7 / 2 → 3.5" },
{ s: "//", name: "整數除法", desc: "除完只留整數部分。", ex: "7 // 2 → 3" },
{ s: "%", name: "取餘數", desc: "除完剩下多少。常用來判斷偶數 n % 2 == 0。", ex: "7 % 2 → 1" },
{ s: "**", name: "次方", desc: "幾次方。", ex: "2 ** 3 → 8" },
{ s: "f\"\"", name: "f 字串", desc: "引號前加 f，裡面的 {變數} 會被換成值。", ex: 'f"我{age}歲"' },
{ s: "int", name: "整數 / 轉成整數", desc: "integer 的縮寫。int(\"30\") → 30。", ex: "int(input())" },
{ s: "float", name: "小數 / 轉成小數", desc: "浮點數。float(\"9.7\") → 9.7。", ex: "float(input())" },
{ s: "str", name: "文字 / 轉成文字", desc: "string（字串）的縮寫。str(30) → \"30\"。", ex: 'str(30) + "歲"' },
{ s: "bool", name: "真假值", desc: "只有 True 和 False 兩種。", ex: "is_ok = True" },
{ s: "True False", name: "真、假", desc: "第一個字母一定大寫。", ex: "while True:" },
{ s: "None", name: "空、沒有值", desc: "代表「什麼都沒有」。", ex: "x = None" },
{ s: "type", name: "查種類", desc: "回答資料是什麼型別。", ex: "type(9.7)" },
{ s: "len", name: "長度", desc: "length 的縮寫，算有幾個東西或幾個字。", ex: "len(stocks)" },
{ s: "round", name: "四捨五入", desc: "round(數字, 小數位數)。", ex: "round(3.14159, 2)" },
{ s: "max min sum", name: "最大、最小、總和", desc: "對串列做計算。", ex: "max(prices)" },
{ s: "if", name: "如果", desc: "條件成立才執行下面縮排的程式。", ex: "if x > 0:" },
{ s: "elif", name: "不然的話，如果", desc: "else if 的縮寫，前面的條件都不成立時再檢查這個。", ex: "elif x == 0:" },
{ s: "else", name: "否則", desc: "上面條件全部不成立時執行。不用寫條件。", ex: "else:" },
{ s: "and", name: "而且", desc: "兩個條件都成立才為 True。", ex: "if a > 0 and b > 0:" },
{ s: "or", name: "或者", desc: "任一個成立就為 True。", ex: "if a > 0 or b > 0:" },
{ s: "not", name: "相反", desc: "把 True 變 False，False 變 True。", ex: "if not done:" },
{ s: "for", name: "對每一個", desc: "重複執行，依序走過串列或 range。", ex: "for s in stocks:" },
{ s: "in", name: "在…裡面", desc: "for 裡用來指定要走過什麼；也可以檢查東西在不在串列裡。", ex: '"2330" in stocks' },
{ s: "range", name: "數字範圍", desc: "range(5) 產生 0~4。常配合 for 用來重複固定次數。", ex: "for i in range(5):" },
{ s: "while", name: "當…的時候", desc: "條件成立就一直重複。", ex: "while x < 10:" },
{ s: "break", name: "跳出迴圈", desc: "立刻離開 for 或 while。", ex: "break" },
{ s: "def", name: "定義函式", desc: "define 的縮寫，自己做一個新指令。", ex: "def add(a, b):" },
{ s: "return", name: "回傳", desc: "把函式的結果交出去，並結束函式。", ex: "return a + b" },
{ s: ".append", name: "加到最後", desc: "在串列最後面加一個東西。", ex: "prices.append(100)" },
{ s: "+= -=", name: "加上去再放回去", desc: "score += 1 就是 score = score + 1 的簡寫。-= *= 也一樣。", ex: "score += 1" },
{ s: "continue", name: "跳過這一圈", desc: "跳過這一圈剩下的部分，回到迴圈開頭。", ex: "continue" },
{ s: "import", name: "匯入工具箱", desc: "把額外的功能拿進來用，寫在程式最上面。", ex: "import random" },
{ s: "random", name: "亂數工具箱", desc: "擲骰子、隨機挑選。要先 import random。", ex: "random.randint(1, 6)" },
{ s: "{ : }", name: "字典 dict", desc: "用名字（鍵）找內容（值）。", ex: 'hero = {"血量": 30}' },
{ s: ".strip .lower .split", name: "整理文字", desc: "去掉前後空白、變小寫、切成串列。", ex: "ans.strip().lower()" },
{ s: "try except", name: "接住錯誤", desc: "先試試看，出錯就改做 except 裡的事，程式不會當掉。", ex: "except ValueError:" },
{ s: "class", name: "設計圖（類別）", desc: "規定一種東西有哪些資料、會做哪些動作，再照著做出很多個。", ex: "class Player:" },
{ s: "self", name: "這個物件自己", desc: "寫在 class 的方法裡，代表現在正在用的那一個。", ex: "self.hp = hp" },
{ s: "__init__", name: "初始設定", desc: "做出新物件時自動執行。前後各兩個底線。", ex: "def __init__(self, hp):" },
{ s: "with open", name: "打開檔案", desc: "打開檔案，用完自動關好。\"r\" 是讀、\"w\" 是寫。", ex: 'with open("a.txt") as f:' },
];

const ERRORS = [
{ name: "SyntaxError", zh: "語法錯誤：寫法不合規則", desc: "Python 根本讀不懂你的程式，所以<b>一行都不會執行</b>。訊息裡的 ^ 會指出大概位置。", ex: 'print("哈囉"', fix: "檢查：括號、引號是否成對；有沒有全形符號；if/for/def 結尾有沒有冒號。" },
{ name: "SyntaxError: invalid character '（' (U+FF08)", zh: "用了全形符號", desc: "最常見的中文使用者錯誤。中文輸入法打出的（ ）： ， ＂都是全形。", ex: 'print（"哈囉"）', fix: "切換成英文鍵盤，重新打那個符號。" },
{ name: "SyntaxError: unterminated string literal", zh: "引號沒有結束", desc: "文字開頭有引號，但找不到結尾的引號。", ex: 'print("哈囉)', fix: "在文字結尾補上同樣的引號。" },
{ name: "SyntaxError: expected ':'", zh: "少了冒號", desc: "if、elif、else、for、while、def 那一行最後要有冒號。", ex: "if x > 5\n    print(x)", fix: "在該行最後加上半形冒號 :" },
{ name: "IndentationError", zh: "縮排錯誤", desc: "每行開頭的空格不對。可能是冒號下一行沒縮排（expected an indented block），或不該縮排的地方縮排了（unexpected indent），或同一組空格數不同。", ex: "if x > 5:\nprint(x)", fix: "冒號下面的行縮排 4 格；同一組的每行空格數一樣；其他行從最左邊開始。" },
{ name: "NameError: name 'xxx' is not defined", zh: "不認識這個名字", desc: "Python 找不到這個名字。", ex: "Print(\"hi\")\nprint(nmae)", fix: "① 檢查拼字與大小寫 ② 如果是文字，加上引號 ③ 變數要先建立（=）才能使用。" },
{ name: "TypeError: can only concatenate str (not \"int\") to str", zh: "文字和數字不能用 + 接", desc: "用 + 把文字和數字放在一起。", ex: 'print("我" + 30 + "歲")', fix: "用 str() 把數字轉成文字，或改用 f 字串 f\"我{30}歲\"。" },
{ name: "TypeError: unsupported operand type(s)", zh: "這兩種資料不能這樣算", desc: "最常見原因：input() 拿到的是文字，沒轉換就拿去做數學。", ex: 'age = input("幾歲")\nprint(age - 1)', fix: "用 int(input(...)) 或 float(input(...))。" },
{ name: "ValueError: invalid literal for int()", zh: "無法轉成整數", desc: "int() 收到的文字不是整數，例如 \"9.7\"、\"abc\" 或空白。", ex: 'int("9.7")', fix: "有小數點用 float()；檢查輸入是不是數字。" },
{ name: "ZeroDivisionError", zh: "除以零", desc: "數學上不能除以 0。", ex: "print(10 / 0)", fix: "檢查分母，必要時先用 if 判斷是不是 0。" },
{ name: "IndexError: list index out of range", zh: "編號超出範圍", desc: "串列沒有那麼多個。編號從 0 開始，3 個元素只有 0、1、2。", ex: "a = [1, 2, 3]\nprint(a[3])", fix: "檢查編號；最後一個可以用 a[-1]。" },
{ name: "TypeError: '>' not supported between instances of 'str' and 'int'", zh: "拿文字和數字比大小", desc: "最常見原因：input() 拿到的是文字，沒轉成數字就拿去比較。", ex: 'age = input("幾歲")\nif age > 18:\n    print("成年")', fix: "用 int(input(...)) 先轉成數字。" },
{ name: "TypeError: f() missing 1 required positional argument", zh: "呼叫函式時少給資料", desc: "def 那行寫了幾個參數，呼叫時就要給幾個。", ex: "def add(a, b):\n    return a + b\nadd(3)", fix: "補上少的資料，例如 add(3, 4)。" },
{ name: "KeyError", zh: "字典裡沒有這個鍵", desc: "鍵的拼字要完全一樣，多一個空格也算不同。", ex: 'hero = {"血量": 30}\nprint(hero["金幣"])', fix: "檢查拼字，或用 hero.get(\"金幣\", 0)，沒有時就給 0。" },
{ name: "AttributeError: 'list' object has no attribute 'xxx'", zh: "這種資料沒有這個功能", desc: "點後面的名字打錯，或變數裡裝的不是你以為的東西。", ex: "a = [1, 2]\na.push(3)", fix: "檢查拼字（串列新增是 append）；用 print(type(a)) 看看它是什麼種類。" },
{ name: "UnboundLocalError", zh: "函式裡的變數還沒有值", desc: "在函式裡修改外面的變數，Python 會把它當成函式自己的新變數。", ex: "score = 0\ndef add():\n    score = score + 1\nadd()", fix: "把它當參數傳進去，算完用 return 交回來。" },
{ name: "ModuleNotFoundError: No module named 'xxx'", zh: "找不到這個工具箱", desc: "import 後面的名字打錯，或這個套件還沒有安裝。", ex: "import randon", fix: "檢查拼字；在電腦上用 py -m pip install 套件名稱 安裝。" },
{ name: "FileNotFoundError", zh: "找不到檔案", desc: "要讀的檔案不存在，例如第一次玩、還沒有存檔。", ex: 'open("save.json")', fix: "檢查檔名，或用 try / except FileNotFoundError 處理（第 20 課）。" },
];

/* 新手常見錯誤（整理自網路文章，2026-12-12 查詢） */
const MISTAKES = [
{ t: "縮排錯誤（最常見）", d: "Python 靠每行前面的空格決定哪幾行是一組，空格數不對就會出錯。從網路複製貼上程式碼時特別容易亂掉。", bad: "if 5 > 3:\n    print(\"A\")\n  print(\"B\")", good: "if 5 > 3:\n    print(\"A\")\n    print(\"B\")", src: ["https://www.guvi.in/blog/python-mistakes-beginners-make/", "https://cloud.tencent.com/developer/article/2561673", "https://hackmd.io/@yizhewang/rJ0FImAg9"] },
{ t: "Tab 和空格混用", d: "Tab 和空格在畫面上看起來一樣，但 Python 認為不同。同一個程式只用一種，建議全部用 4 個空格。", src: ["https://dev.to/bikkisingh/stop-breaking-your-own-code-15-common-python-mistakes-beginners-must-avoid-in-2026-9a7", "https://ithelp.ithome.com.tw/questions/10195210"] },
{ t: "= 和 == 搞混", d: "一個等號是「放進變數」，兩個等號是「比較是否相等」。if 裡面要用 ==。", bad: "if score = 60:", good: "if score == 60:", src: ["https://www.guvi.in/blog/python-mistakes-beginners-make/"] },
{ t: "input() 拿到的是文字，忘了轉數字", d: "就算使用者打數字，input() 給的也是文字，直接拿去算會出現 TypeError。", bad: "age = input(\"幾歲？\")\nprint(age + 1)", good: "age = int(input(\"幾歲？\"))\nprint(age + 1)", src: ["https://www.guvi.in/blog/python-mistakes-beginners-make/"] },
{ t: "括號不成對", d: "多一個或少一個括號。程式越複雜越容易發生，寫完一行就數一下左右括號數量。", bad: "print(\"True\"))", good: "print(\"True\")", src: ["https://hackmd.io/@yizhewang/rJ0FImAg9"] },
{ t: "全形符號（中文使用者特有）", d: "用中文輸入法打出的（ ）： ， ＂是全形，Python 看不懂。只有引號裡面的文字可以用全形。", bad: "print（\"哈囉\"）", good: "print(\"哈囉\")", src: ["https://hackmd.io/@yizhewang/rJ0FImAg9"] },
{ t: "變數名稱跟內建函式撞名", d: "例如把變數取名叫 print、list、input，會把原本的功能蓋掉，之後再用就壞了。", bad: "list = [1, 2, 3]\nprint = 5", good: "numbers = [1, 2, 3]\ntotal = 5", src: ["https://codeforces.com/blog/damianwolf", "https://medium.com/@huzaifazahoor654/10-mistakes-newbie-python-developers-make-aaa4d6ca3b7d"] },
{ t: "以為小數計算一定精準", d: "電腦存小數有誤差，0.1 + 0.2 不會剛好等於 0.3。顯示時用 round() 或 f\"{x:.2f}\"。", bad: "print(0.1 + 0.2 == 0.3)", good: "print(round(0.1 + 0.2, 2) == 0.3)", src: ["https://www.activestate.com/blog/top-10-coding-mistakes-in-python-how-to-avoid-them/"] },
{ t: "大小寫打錯", d: "Python 分大小寫：print 不能寫 Print，True 不能寫 true。", bad: "Print(\"hi\")\nok = true", good: "print(\"hi\")\nok = True", src: ["https://docs.python.org/zh-tw/3/tutorial/controlflow.html"] },
];

/* 學習資源（2026-12-12 上網查證；介紹皆為繁體中文，網址不顯示） */
const RESOURCES = [
{ cat: "國內（中文）", items: [
 { n: "彭彭的課程：Python 入門教學", u: "https://www.youtube.com/playlist?list=PL-g0fdC5RMboYEyt6QS2iLb_1m7QcgfHk", lang: "中文影片．免費", d: "台灣很多初學者用的免費 YouTube 系列影片，一集一個主題，從安裝、變數、運算、if 判斷、迴圈到函式。看影片學習的人很適合，可以搭配本站的練習一起用。", tag: "推薦" },
 { n: "清華大學 MOOC：Python 語言程式入門", u: "https://mooc.nthu.edu.tw/", lang: "中文．線上課程．需報名", d: "清大周百祥教授的線上課，有影片、練習題和測驗。強調動手寫程式，也用生活化的比喻幫助記憶。報名有費用，金額和開課時間每年不同，請以官網為準。" },
 { n: "常見的 Python 錯誤訊息（王一哲）", u: "https://hackmd.io/@yizhewang/rJ0FImAg9", lang: "繁體中文．免費", d: "台灣老師整理學生最常遇到的錯誤訊息，附截圖與解法，例如縮排錯誤、括號不成對。看不懂錯誤時可以查。" },
 { n: "Python 官方教學（繁體中文）", u: "https://docs.python.org/zh-tw/3/tutorial/", lang: "繁體中文．免費", d: "Python 官方的教學文件，有正體中文翻譯。官方自己說明這份是給已經會一點程式的人看的，不是新手入門，所以建議學完本站之後再當參考書查。" },
 { n: "初學者 Pygame 實戰：做出 Chrome 小恐龍遊戲", u: "https://vocus.cc/article/6739a977fd89780001b439c1", lang: "繁體中文．免費", d: "一步一步用 pygame 做出 Chrome 離線時的小恐龍跳躍遊戲，閱讀約 60 分鐘。作者提醒會用到大量 class（物件導向），建議先學會 class 再看。", tag: "遊戲" },
 { n: "交大助教 PyGame 教學", u: "https://github.com/LeeLin2602/PyGame_Tutorial", lang: "繁體中文．免費", d: "大學助教寫的 pygame 入門講義，說明遊戲畫面為什麼會動（每秒刷新很多次）、怎麼開視窗、顯示文字、處理鍵盤滑鼠和播放聲音。", tag: "遊戲" },
 { n: "Pygame 基本介紹（SIRLA 暑期特訓）", u: "https://hackmd.io/@NetJagaimo/B1scMoNxS", lang: "繁體中文．免費．附錄影", d: "營隊課程講義，附上課錄影。從「遊戲是什麼：輸入、邏輯、輸出」講起，再帶你做躲石頭和太空戰機小遊戲。", tag: "遊戲" },
 { n: "Pygame Zero 中文文件", u: "https://pygame-zero.readthedocs.io/zh-cn/latest/", lang: "簡體中文．免費", d: "Pygame Zero 是為教學設計的簡化版 pygame，不用先理解複雜的事件迴圈就能做遊戲。文件有從 Scratch 轉到 Python 的教學，例如做一個小鳥穿管子的遊戲。", tag: "遊戲" },
]},
{ cat: "國外（英文，以下是中文介紹）", items: [
 { n: "Python Tutor：程式視覺化工具", u: "https://pythontutor.com/", lang: "英文介面．免費．免註冊", d: "貼上程式按 Visualize，就能一步一步往前、往後看每一行執行時變數怎麼變化，像本站的「逐步看」。手機瀏覽器也能用。", tag: "推薦" },
 { n: "Invent Your Own Computer Games with Python（用 Python 發明你自己的遊戲）", u: "https://inventwithpython.com/invent4thed/", lang: "英文．線上免費閱讀", d: "專門寫給從來沒寫過程式的人，每一章做一個遊戲：猜數字、吊死鬼猜字、井字遊戲等，後面幾章用 pygame 做有畫面、動畫和聲音的遊戲。最符合你「學 Python 寫遊戲」的目標。", tag: "遊戲" },
 { n: "Program Arcade Games（用 Python 和 Pygame 做街機遊戲）", u: "https://programarcadegames.com/", lang: "英文．網站版免費", d: "不需要程式基礎，從零教到用 pygame 做出有畫面的遊戲，包含猜數字、畫圖、動畫和遊戲手把。作者曾在遊戲業工作 15 年。", tag: "遊戲" },
 { n: "Microsoft：Python 初學者影片（Python for Beginners）", u: "https://aka.ms/PythonBeginnerSeries", lang: "英文影片．免費", d: "微軟出的 44 支短影片，大部分只有幾分鐘，從印出 Hello World、字串、數字、if 判斷，一路講到呼叫 API。適合零碎時間看。" },
 { n: "Kaggle Learn：Python", u: "https://www.kaggle.com/learn/python", lang: "英文．免費．瀏覽器內練習", d: "約 5 小時的短課程，直接在瀏覽器裡寫程式，內容包含語法、函式、判斷、串列、迴圈、字串和字典。需要註冊免費帳號，完成可拿到證書。" },
 { n: "freeCodeCamp：Python 認證課程", u: "https://www.freecodecamp.org/", lang: "英文．免費", d: "非營利組織的免費課程，有大量互動練習和專案。做完 5 個認證專案並通過考試，可以拿到免費的 Python 證書。" },
 { n: "Python for Everybody（給所有人的 Python）", u: "https://www.py4e.com/", lang: "英文．教材免費", d: "密西根大學老師的課，影片、課本、作業都免費，網站內登入就能參加，有自動批改作業。同一門課在 Coursera 上要拿證書需付費。" },
 { n: "哈佛 CS50P：Python 程式入門", u: "https://cs50.harvard.edu/python/", lang: "英文影片（可開字幕）．免費", d: "哈佛大學的課，給有或沒有經驗、想專門學 Python 的人，從函式、變數、判斷、迴圈一路教到物件導向。課程免費，證書另外付費。" },
 { n: "哈佛 CS50G：2D 遊戲開發入門", u: "https://pll.harvard.edu/subject/programming", lang: "英文．免費", d: "以超級瑪利歐、寶可夢、憤怒鳥等遊戲為主題的遊戲開發課，程度較高，建議會 Python 和 class 之後再看。（連結是哈佛課程列表頁，在裡面找 CS50G）", tag: "遊戲" },
 { n: "pygame 官方文件", u: "https://www.pygame.org/docs/", lang: "英文", d: "pygame 官方網站，有快速入門範例（開視窗、遊戲迴圈、用 WASD 移動角色）、新手指南與完整功能說明。", tag: "遊戲" },
 { n: "Real Python：PyGame 入門", u: "https://realpython.com/pygame-a-primer/", lang: "英文", d: "一步步做出完整的閃避障礙物小遊戲：玩家上下左右移動，躲開從右邊飛來的障礙物。先講遊戲設計，再寫程式。", tag: "遊戲" },
 { n: "Coddy：pygame 教學與參考", u: "https://coddy.tech/docs/pygame", lang: "英文", d: "免費的 pygame 說明：遊戲迴圈、繪圖、鍵盤滑鼠、圖片、角色（sprite）、碰撞、文字、音效、動畫，也解釋 pygame 和社群版 pygame-ce 的差別。", tag: "遊戲" },
]},
];
