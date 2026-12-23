/* ===== 每課補充：生活比喻、逐步看、小步驟練習、選擇題 ===== */
/* practice: { q, starter, expect（期望的畫面輸出）, hint, ans } */
/* quiz: { q, o: [選項], a: 正確選項編號, why } */
const EXTRA = {
0: {
  analogy: `<p><b>把電腦想成一個「超級聽話、但完全不會變通」的新來店員。</b></p>
  <p>你在便利商店交代新人：「把架上的牛奶排整齊」。有經驗的店員會自己判斷，新人卻可能問：「哪一個架子？排成幾排？過期的要不要拿掉？」</p>
  <p>電腦比這個新人還誇張：<b>你寫什麼它就做什麼，一個字都不會幫你補</b>。寫程式，就是把事情拆成電腦一定看得懂的小步驟，一行寫一個。</p>
  <p>電腦讀程式的順序跟你讀文章一樣：<b>從第一行開始，由上往下，一行做完才做下一行</b>。下面的「一步一步看」可以親眼看到這件事。</p>`,
  trace: `print("早安")
print("我要開始學 Python")
print("加油")`,
  traceNote: "按「開始逐步執行」，再一直按「下一步」。注意黃色那行怎麼由上往下移動，右邊的畫面輸出怎麼一行一行出現。",
  quiz: [
    { q: "電腦執行程式的順序是？", o: ["隨便挑一行先做", "從最上面一行開始，一行一行往下", "從最下面往上", "全部同時做"], a: 1, why: "沒有特別指示時，Python 一定是從第 1 行開始，一行做完才做下一行。" },
    { q: "下面哪一個最像「程式」？", o: ["一張照片", "一份照步驟做的食譜", "一首歌的旋律", "一本小說"], a: 1, why: "程式和食譜一樣，都是「照順序做的步驟清單」。" },
    { q: "程式出現錯誤訊息代表什麼？", o: ["電腦壞了", "你不適合學程式", "電腦看不懂其中某一行，正在告訴你哪裡有問題", "要重灌系統"], a: 2, why: "錯誤訊息是電腦在跟你說「我看不懂這裡」。這是正常的，學會看它就好。" },
  ],
},
1: {
  analogy: `<p><b>半形和全形，就像一對長得很像的雙胞胎。</b></p>
  <p>雙胞胎哥哥和弟弟外表幾乎一樣，但<b>身分證字號不同</b>。銀行辦事時只看身分證字號，不看長相，所以拿弟弟的證件去領哥哥的錢會被拒絕。</p>
  <p>電腦也是這樣：每個字在電腦裡都有一個<b>編號</b>，電腦只看編號。</p>
  <ul><li>英文鍵盤打出來的 <b>(</b>，編號是 <b>40</b>（半形）→ Python 認得</li>
  <li>注音鍵盤打出來的 <b>（</b>，編號是 <b>65288</b>（全形）→ Python 不認得</li></ul>
  <p>兩個在螢幕上看起來很像，<b>有時候甚至完全一樣</b>，但對電腦來說是兩個完全不同的字。</p>
  <p><b>怎麼分辨？</b>看寬度。全形字比較「胖」，佔的位置跟一個中文字一樣寬；半形字比較「瘦」。上面圖裡紅色寬格子就是全形。</p>
  <p><b>最簡單的做法：</b>打程式時先切到英文鍵盤，就不會打到全形。不確定的時候，貼到「練習健檢」按「幫我檢查」，它會直接告訴你哪個符號是全形。</p>`,
  quiz: [
    { q: "下面哪一個括號 Python 看得懂？", o: ["（ ）", "( )", "【 】", "「 」"], a: 1, why: "只有英文鍵盤打出來的半形 ( ) 才行。（ ）是中文輸入法打出的全形括號。" },
    { q: "下面哪個地方可以放中文和全形符號？", o: ["print 這個字", "括號", "引號 \" \" 裡面的文字", "任何地方都可以"], a: 2, why: "引號裡面是要顯示給人看的文字，可以打中文。程式本身的指令和符號都要用英文半形。" },
    { q: "iPhone 為什麼要關掉「智慧型標點符號」？", o: ["會比較省電", "它會把直引號 \" 自動變成彎引號 “，Python 看不懂", "讓字變大", "沒有原因"], a: 1, why: "彎引號 “ ” 對 Python 來說是不認識的字元，會出現錯誤。" },
  ],
},
2: {
  analogy: `<p><b>print 就像對店裡的廣播系統說話。</b></p>
  <p>你按下廣播鍵說：「歡迎光臨」，喇叭就會把這句話播出來。<span class="k">print("歡迎光臨")</span> 就是叫電腦把「歡迎光臨」顯示在畫面上。</p>
  <ul><li><b>print</b>：按下廣播鍵（指令名稱）</li>
  <li><b>( )</b>：麥克風。要播的內容一定要放進去</li>
  <li><b>" "</b>：告訴電腦「這是一句話，照念就好」，不要當成指令</li></ul>
  <p>如果沒有引號，電腦會以為「歡迎光臨」是一個它應該認識的指令，結果找不到，就會報錯。</p>`,
  trace: `print("歡迎光臨")
print(3 + 5)
print("3 + 5")
print("今天", "天氣好")`,
  traceNote: "特別注意第 2 行和第 3 行：一個沒有引號，電腦會計算；一個有引號，電腦照字面印出。",
  practice: [
    { q: "讓畫面印出：<span class='k'>我會寫程式了</span>", starter: 'print("")', expect: "我會寫程式了", hint: "把文字打在兩個引號的中間。", ans: 'print("我會寫程式了")' },
    { q: "用兩行 print，印出兩行：<br><span class='k'>你好</span><br><span class='k'>再見</span>", starter: "", expect: "你好\n再見", hint: "寫兩行，每行一個 print(\"...\")。", ans: 'print("你好")\nprint("再見")' },
    { q: "讓 Python 自己算出 25 × 4 並印出結果（畫面要出現 100）", starter: "print()", expect: "100", hint: "乘號是 *，算式不要加引號。", ans: "print(25 * 4)" },
  ],
  quiz: [
    { q: "<span class='k'>print(\"5 + 5\")</span> 會印出什麼？", o: ["10", "5 + 5", "錯誤", "55"], a: 1, why: "有引號就是文字，照原樣印出 5 + 5。" },
    { q: "<span class='k'>print(5 + 5)</span> 會印出什麼？", o: ["10", "5 + 5", "錯誤", "55"], a: 0, why: "沒有引號，Python 會把它當算式計算，得到 10。" },
    { q: "哪一行寫法正確？", o: ["Print(\"hi\")", "print(\"hi\")", "print(hi)", "print(\"hi)"], a: 1, why: "print 要小寫、括號和引號都要成對。" },
  ],
},
3: {
  analogy: `<p><b>錯誤訊息就像汽車儀表板的警示燈。</b></p>
  <p>警示燈亮了不代表車要報廢，而是告訴你「哪裡需要檢查」。Python 的錯誤訊息會告訴你三件事：</p>
  <ol><li><b>在哪裡</b>：line 幾（第幾行）</li><li><b>什麼種類</b>：例如 NameError（名字錯）、SyntaxError（寫法錯）</li><li><b>原因</b>：冒號後面那句英文</li></ol>
  <p>看不懂英文沒關係，這個網站會在紅字下面加上黃色的中文解釋。</p>`,
  practice: [
    { q: "下面的程式有錯，修好它，讓畫面印出 <span class='k'>早安</span>", starter: 'Print("早安")', expect: "早安", hint: "Python 的指令都是小寫。", ans: 'print("早安")' },
    { q: "修好它，讓畫面印出 <span class='k'>晚安</span>", starter: 'print("晚安)', expect: "晚安", hint: "引號要成對，結尾少了一個。", ans: 'print("晚安")' },
    { q: "修好它，讓畫面印出 <span class='k'>你好</span>", starter: "print(你好)", expect: "你好", hint: "「你好」是要顯示的文字，要用引號包起來。", ans: 'print("你好")' },
  ],
  quiz: [
    { q: "錯誤訊息最重要的是先看哪裡？", o: ["第一行", "最後一行", "中間", "都不用看"], a: 1, why: "最後一行寫著錯誤種類和原因，最有用。" },
    { q: "<span class='k'>NameError: name 'Print' is not defined</span> 是什麼意思？", o: ["Python 不認識 Print 這個名字", "電腦沒網路", "引號沒成對", "數字太大"], a: 0, why: "NameError 是名字錯誤。正確的是小寫 print。" },
    { q: "看到 SyntaxError 通常代表？", o: ["寫法（語法）不符合規則，例如少了括號或引號", "電腦太慢", "答案算錯", "網路斷線"], a: 0, why: "Syntax 是「語法」，代表寫法有問題。" },
  ],
},
4: {
  analogy: `<p><b>註解就像你在食譜旁邊用鉛筆寫的小筆記。</b></p>
  <p>例如在「加鹽」旁邊寫「上次太鹹，這次少一點」。炒菜的人照食譜做，但不會把筆記當成步驟。</p>
  <p>在 Python 裡，<span class="k">#</span> 後面的字就是鉛筆筆記：電腦會<b>完全跳過</b>，只有人會看。</p>`,
  trace: `# 這行是筆記，電腦會跳過
print("A")
# print("B")
print("C")  # 後面這段也是筆記`,
  traceNote: "注意黃色那行會直接跳過有 # 開頭的行。",
  practice: [
    { q: "只加一個 #，讓程式只印出 1 和 3", starter: "print(1)\nprint(2)\nprint(3)", expect: "1\n3", hint: "在 print(2) 那行最前面加 #。", ans: "print(1)\n# print(2)\nprint(3)" },
  ],
  quiz: [
    { q: "<span class='k'># print(\"hi\")</span> 執行後會印出什麼？", o: ["hi", "# print(\"hi\")", "什麼都不印", "錯誤"], a: 2, why: "# 開頭整行都是註解，電腦會跳過。" },
    { q: "註解的用途是？", o: ["讓程式跑更快", "寫給人看的說明，或暫時關掉某行程式", "讓電腦印出文字", "沒有用途"], a: 1, why: "註解是給人看的，也常用來暫時停用某一行。" },
  ],
},
5: {
  analogy: `<p><b>變數就像超商的「寄物櫃」，每格貼著名字標籤。</b></p>
  <ul><li><span class="k">price = 35</span>：把 35 放進貼著「price」的櫃子。</li>
  <li><span class="k">print(price)</span>：打開 price 櫃子，看裡面是什麼（35）。</li>
  <li><span class="k">price = 40</span>：把櫃子裡的 35 拿出來丟掉，換成 40。<b>一格只放一樣東西</b>。</li></ul>
  <p><b>= 不是「等於」，而是「放進去」。</b>讀法是「price 設為 35」。所以 <span class="k">price = price + 5</span> 意思是：先打開櫃子拿出 40，加 5 得到 45，再放回同一格。</p>`,
  trace: `price = 35
print(price)
price = 40
price = price + 5
print(price)`,
  traceNote: "看右邊「變數盒子」：每執行一行，price 裡裝的東西怎麼變。變了的那格會用綠色標出來。",
  practice: [
    { q: "建立變數 <span class='k'>name</span> 放 <span class='k'>\"小明\"</span>，然後用 print(name) 印出來", starter: "name = \nprint(name)", expect: "小明", hint: "文字要加引號：name = \"小明\"", ans: 'name = "小明"\nprint(name)' },
    { q: "已經有 <span class='k'>coins = 10</span>。在中間加一行，讓 coins 增加 5，最後印出 15", starter: "coins = 10\n\nprint(coins)", expect: "15", hint: "coins = coins + 5", ans: "coins = 10\ncoins = coins + 5\nprint(coins)" },
    { q: "建立 <span class='k'>a = 3</span>、<span class='k'>b = 4</span>，印出兩個相加的結果 7", starter: "a = 3\nb = 4\n", expect: "7", hint: "print(a + b)", ans: "a = 3\nb = 4\nprint(a + b)" },
  ],
  quiz: [
    { q: "<span class='k'>x = 5</span> 的意思是？", o: ["x 等於 5 嗎？", "把 5 放進變數 x", "x 乘以 5", "印出 5"], a: 1, why: "一個等號 = 是「把右邊放進左邊」。" },
    { q: "執行完 <span class='k'>x = 5</span>、<span class='k'>x = 8</span> 之後，x 是多少？", o: ["5", "8", "13", "5 和 8"], a: 1, why: "一個變數只裝一樣東西，新的會把舊的換掉。" },
    { q: "<span class='k'>x = 2</span> 之後執行 <span class='k'>x = x * 3</span>，x 變成？", o: ["2", "3", "6", "錯誤"], a: 2, why: "先算右邊 2 * 3 = 6，再放回 x。" },
    { q: "哪個變數名稱是<b>合法</b>的？", o: ["1st_price", "buy price", "buy_price", "buy-price"], a: 2, why: "不能數字開頭、不能有空格、不能有減號。用底線 _ 連接。" },
  ],
},
6: {
  analogy: `<p><b>資料的種類，就像便利商店把商品分成不同區。</b></p>
  <ul><li><b>文字 str</b>：像商品的名稱標籤「茶葉蛋」，只能看、不能拿來算。</li>
  <li><b>整數 int</b>：像庫存數量 12 顆，可以加減。</li>
  <li><b>小數 float</b>：像重量 0.5 公斤。</li>
  <li><b>真假 bool</b>：像「有沒有開門」，只有是（True）或否（False）。</li></ul>
  <p>重點：<b>"12"（有引號）是標籤上寫的字，12（沒引號）才是真正的數量。</b>標籤上的字不能直接拿來算，要先轉換。</p>`,
  trace: `a = 12
b = "12"
print(a + a)
print(b + b)
c = int(b)
print(c + c)`,
  traceNote: "注意變數表的「種類」欄：a 是整數，b 是文字。第 4 行文字相加是「接起來」，變成 1212。",
  practice: [
    { q: "把文字 <span class='k'>\"20\"</span> 轉成整數後加 5，印出 25", starter: 'x = "20"\nprint(x + 5)', expect: "25", hint: "用 int(x) 把文字轉成整數。", ans: 'x = "20"\nprint(int(x) + 5)' },
    { q: "讓程式印出 <span class='k'>我今年30歲</span>（30 是數字變數）", starter: 'age = 30\nprint("我今年" + age + "歲")', expect: "我今年30歲", hint: "數字要先用 str(age) 轉成文字才能和文字接在一起。", ans: 'age = 30\nprint("我今年" + str(age) + "歲")' },
  ],
  quiz: [
    { q: "<span class='k'>\"7\"</span> 是什麼種類？", o: ["整數", "小數", "文字", "真假"], a: 2, why: "有引號就是文字（str）。" },
    { q: "<span class='k'>print(\"3\" + \"4\")</span> 印出？", o: ["7", "34", "錯誤", "3 4"], a: 1, why: "文字相加是接起來。" },
    { q: "<span class='k'>print(\"3\" + 4)</span> 會？", o: ["印出 7", "印出 34", "出現錯誤", "印出 3 4"], a: 2, why: "文字和數字不能直接相加，Python 不知道你要接起來還是相加。" },
  ],
},
7: {
  analogy: `<p><b>Python 就是一台超強的計算機，只是有幾個按鍵長得不一樣：</b></p>
  <ul><li>乘號不是 ×，是 <span class="k">*</span></li><li>除號不是 ÷，是 <span class="k">/</span></li>
  <li><span class="k">//</span>：除完只要整數。像「100 元能買幾個 35 元的便當」→ 100 // 35 = 2 個</li>
  <li><span class="k">%</span>：除完剩多少。「買完 2 個便當還剩幾元」→ 100 % 35 = 30 元</li></ul>`,
  trace: `money = 100
price = 35
count = money // price
left = money % price
print("可以買", count, "個")
print("剩下", left, "元")`,
  practice: [
    { q: "一杯咖啡 45 元，買 3 杯，印出總價 135", starter: "price = 45\n", expect: "135", hint: "print(price * 3)", ans: "price = 45\nprint(price * 3)" },
    { q: "有 50 元，一顆茶葉蛋 13 元。印出兩行：可以買幾顆、剩幾元（3 和 11）", starter: "money = 50\negg = 13\n", expect: "3\n11", hint: "用 // 算幾顆，用 % 算剩下。", ans: "money = 50\negg = 13\nprint(money // egg)\nprint(money % egg)" },
  ],
  quiz: [
    { q: "<span class='k'>7 // 2</span> 等於？", o: ["3.5", "3", "1", "4"], a: 1, why: "// 只留整數部分。" },
    { q: "<span class='k'>7 % 2</span> 等於？", o: ["3.5", "3", "1", "0"], a: 2, why: "% 是餘數，7 除以 2 餘 1。" },
    { q: "<span class='k'>2 + 3 * 4</span> 等於？", o: ["20", "14", "24", "9"], a: 1, why: "先乘除後加減：3 * 4 = 12，再加 2。" },
  ],
},
8: {
  analogy: `<p><b>input 就像店員問客人問題，然後把答案寫在便條紙上。</b></p>
  <p><span class="k">drink = input("要喝什麼？")</span>：店員問「要喝什麼？」，等客人回答「拿鐵」，再把「拿鐵」寫在貼著 drink 的便條紙上。</p>
  <p><b>重點：便條紙上寫的永遠是「字」。</b>客人說「3 杯」，紙上寫的也是文字 "3"，不是數字。要拿來算錢，必須先用 <span class="k">int()</span> 把它變成真正的數字。</p>`,
  trace: `cups = int(input("要幾杯？"))
total = cups * 45
print("總共", total, "元")`,
  traceNote: "執行到第 1 行時會跳出小視窗讓你輸入，輸入一個數字（例如 2）。",
  quiz: [
    { q: "使用者在 input 輸入 5，拿到的是？", o: ["整數 5", "文字 \"5\"", "小數 5.0", "看情況"], a: 1, why: "input 拿到的永遠是文字。" },
    { q: "要把輸入轉成整數，應該怎麼寫？", o: ["int(input(\"?\"))", "input(int(\"?\"))", "input(\"?\").int", "integer(input())"], a: 0, why: "先執行 input 拿到文字，再用外面的 int() 轉成整數。" },
    { q: "使用者會輸入 9.7 這種有小數點的數字，要用？", o: ["int()", "float()", "str()", "不用轉"], a: 1, why: "有小數點用 float()。int(\"9.7\") 會出錯。" },
  ],
},
9: {
  analogy: `<p><b>f 字串就像填空題的考卷。</b></p>
  <p>考卷上印著：「我叫＿＿＿，今年＿＿＿歲」。f 字串就是把空格寫成 <span class="k">{ }</span>，Python 會自動把變數的值填進去。</p>
  <p>最前面的 <b>f</b> 是在告訴 Python：「這張是填空考卷，看到 { } 要幫我填」。忘了寫 f，Python 就會把 {name} 原封不動地印出來。</p>`,
  trace: `name = "Seb"
age = 30
print(f"我叫{name}，今年{age}歲")
print("我叫{name}")`,
  traceNote: "比較第 3 行和第 4 行：第 4 行少了 f，大括號就被原樣印出來。",
  practice: [
    { q: "用 f 字串印出 <span class='k'>小明有 5 顆蘋果</span>", starter: 'name = "小明"\nn = 5\nprint("")', expect: "小明有 5 顆蘋果", hint: 'print(f"{name}有 {n} 顆蘋果")', ans: 'name = "小明"\nn = 5\nprint(f"{name}有 {n} 顆蘋果")' },
    { q: "印出價格到小數第 2 位：<span class='k'>價格 3.14</span>", starter: "price = 3.14159\n", expect: "價格 3.14", hint: '{price:.2f}', ans: 'price = 3.14159\nprint(f"價格 {price:.2f}")' },
  ],
  quiz: [
    { q: "<span class='k'>x = 3</span> 時，<span class='k'>print(f\"x={x}\")</span> 印出？", o: ["x={x}", "x=3", "3=3", "錯誤"], a: 1, why: "f 字串會把 {x} 換成 3。" },
    { q: "<span class='k'>print(\"x={x}\")</span>（沒有 f）印出？", o: ["x={x}", "x=3", "錯誤", "x="], a: 0, why: "沒有 f 就是普通文字，照原樣印出。" },
  ],
},
10: {
  analogy: `<p><b>if 就像超商的「18 歲以下不能買酒」規定。</b></p>
  <p>店員結帳時會想：「<b>如果</b>客人滿 18 歲 → 可以賣；<b>否則</b> → 不能賣」。寫成程式就是：</p>
  <div class="runbox"><pre>if age >= 18:
    print("可以購買")
else:
    print("不能購買")</pre></div>
  <ul><li><b>冒號 :</b> 像是說「那麼…」，後面接要做的事。</li>
  <li><b>縮排（前面空 4 格）</b>：表示這些事是「屬於這個條件的」。就像清單裡的子項目會往右縮一點。</li>
  <li><b>== 兩個等號</b>是「問：一樣嗎？」；一個 = 是「放進去」。</li></ul>`,
  trace: `age = 16
if age >= 18:
    print("可以購買")
else:
    print("不能購買")
print("謝謝光臨")`,
  traceNote: "看黃色那行怎麼「跳過」不成立的那一段。可以按「改改看」把 16 改成 20 再逐步看一次，比較差別。",
  practice: [
    { q: "score 是 75。如果大於等於 60 印出 <span class='k'>及格</span>，否則印出 <span class='k'>不及格</span>", starter: "score = 75\nif score >= 60:\n    \nelse:\n    ", expect: "及格", hint: "在冒號下面那行（已經空了 4 格）寫 print(\"及格\")。", ans: 'score = 75\nif score >= 60:\n    print("及格")\nelse:\n    print("不及格")' },
    { q: "下面的程式有 2 個錯誤，修好它（應該印出 <span class='k'>相等</span>）", starter: 'a = 5\nif a = 5\n    print("相等")', expect: "相等", hint: "比較要用 ==，if 那行結尾要冒號。", ans: 'a = 5\nif a == 5:\n    print("相等")' },
  ],
  quiz: [
    { q: "比較兩個值是否相等，要用？", o: ["=", "==", "===", ":="], a: 1, why: "兩個等號 == 是比較；一個 = 是放進變數。" },
    { q: "if 那一行結尾一定要有？", o: ["分號 ;", "冒號 :", "逗號 ,", "句號 ."], a: 1, why: "if、elif、else、for、while、def 那行結尾都要冒號。" },
    { q: "x = 3 時，下面會印出什麼？<div class='runbox'><pre>if x > 5:\n    print(\"大\")\nprint(\"結束\")</pre></div>", o: ["大 和 結束", "只有 結束", "只有 大", "什麼都沒有"], a: 1, why: "3 > 5 不成立，跳過縮排的 print(\"大\")。最後一行沒縮排，一定會執行。" },
  ],
},
11: {
  analogy: `<p><b>串列就像一整排編了號的置物櫃，或購物清單。</b></p>
  <p>一個變數只能裝一樣東西，如果有 50 支股票，難道要建 50 個變數？串列可以把很多東西放在同一個名字底下：</p>
  <div class="runbox"><pre>shop = ["牛奶", "麵包", "蛋"]</pre></div>
  <p>櫃子的編號<b>從 0 開始</b>（不是 1）：shop[0] 是牛奶、shop[1] 是麵包、shop[2] 是蛋。這是電腦的習慣，一開始會不太順，多練幾次就會記住。</p>`,
  trace: `shop = ["牛奶", "麵包"]
print(shop[0])
shop.append("蛋")
print(len(shop))
print(shop)`,
  practice: [
    { q: "印出串列裡的 <span class='k'>香蕉</span>", starter: 'fruits = ["蘋果", "香蕉", "芒果"]\n', expect: "香蕉", hint: "香蕉是第二個，編號是 1：fruits[1]", ans: 'fruits = ["蘋果", "香蕉", "芒果"]\nprint(fruits[1])' },
    { q: "把 <span class='k'>40</span> 加到串列最後，再印出總和 100", starter: "nums = [10, 20, 30]\n", expect: "100", hint: "nums.append(40)，再 print(sum(nums))", ans: "nums = [10, 20, 30]\nnums.append(40)\nprint(sum(nums))" },
  ],
  quiz: [
    { q: "<span class='k'>a = [\"x\", \"y\", \"z\"]</span>，<span class='k'>a[0]</span> 是？", o: ["\"x\"", "\"y\"", "\"z\"", "錯誤"], a: 0, why: "編號從 0 開始，a[0] 是第一個。" },
    { q: "同上，<span class='k'>len(a)</span> 是？", o: ["2", "3", "0", "z"], a: 1, why: "len 是個數，有 3 個。" },
    { q: "同上，<span class='k'>a[3]</span> 會？", o: ["得到 \"z\"", "出現 IndexError 錯誤", "得到空白", "得到 3"], a: 1, why: "3 個東西只有編號 0、1、2，沒有 3。" },
  ],
},
12: {
  analogy: `<p><b>for 迴圈就像店員盤點貨架：「對每一個商品，都檢查一次有效期限」。</b></p>
  <div class="runbox"><pre>for item in shelf:
    檢查(item)</pre></div>
  <p>讀法：「對 shelf 裡的<b>每一個</b> item，都做一次底下縮排的事」。第 1 圈 item 是第一個商品，第 2 圈換成第二個……全部做完就離開。</p>
  <p><span class="k">range(5)</span> 像是「從 0 數到 4」，用在「同一件事做 5 次」，例如「伏地挺身做 5 下」。</p>`,
  trace: `total = 0
for p in [30, 45, 25]:
    total = total + p
print("總共", total)`,
  traceNote: "每一圈 p 會換成下一個數字，total 會越加越多。這種「準備一個 0，每圈加進去」的寫法非常常用。",
  practice: [
    { q: "用 for 和 range 印出 1 到 5（每行一個）", starter: "for i in range():\n    print(i)", expect: "1\n2\n3\n4\n5", hint: "range(1, 6) 會產生 1 到 5。", ans: "for i in range(1, 6):\n    print(i)" },
    { q: "用 for 把串列每個名字前面加「你好」印出：<br><span class='k'>你好 阿明</span><br><span class='k'>你好 小華</span>", starter: 'names = ["阿明", "小華"]\n', expect: "你好 阿明\n你好 小華", hint: 'for n in names:\n    print("你好", n)', ans: 'names = ["阿明", "小華"]\nfor n in names:\n    print("你好", n)' },
    { q: "算出 1 加到 10 的總和，印出 55", starter: "total = 0\nfor i in range(1, 11):\n    \nprint(total)", expect: "55", hint: "迴圈裡寫 total = total + i", ans: "total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(total)" },
  ],
  quiz: [
    { q: "<span class='k'>range(3)</span> 會產生？", o: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], a: 1, why: "從 0 開始，不包含 3。" },
    { q: "下面會印出幾次 hi？<div class='runbox'><pre>for i in range(4):\n    print(\"hi\")</pre></div>", o: ["3", "4", "5", "1"], a: 1, why: "range(4) 有 0,1,2,3 共 4 個，所以跑 4 圈。" },
    { q: "迴圈結束後才要執行一次的程式，應該？", o: ["縮排 4 格", "不要縮排，對齊 for", "寫在 for 上面", "加 #"], a: 1, why: "有縮排的在迴圈裡會重複；沒縮排的在迴圈外，只做一次。" },
  ],
},
13: {
  analogy: `<p><b>while 就像「一直補貨，直到貨架滿了為止」。</b></p>
  <p>你不知道要搬幾箱，只知道停止的條件：「貨架滿了就停」。每搬一箱就看一下，還沒滿就繼續。</p>
  <p>for 適合「知道要做幾次」；while 適合「不知道幾次，做到某個條件達成為止」。</p>
  <p><b>危險：</b>如果忘了在迴圈裡「真的搬貨」，貨架永遠不會滿，你就會永遠搬下去（無限迴圈）。這個網站跑超過 5 秒會自動停下來，在自己的電腦上則要按 Ctrl + C。</p>`,
  trace: `stock = 2
while stock < 5:
    stock = stock + 1
    print("補一箱，現在", stock)
print("滿了")`,
  practice: [
    { q: "用 while 從 3 倒數到 1，最後印出「發射」", starter: "n = 3\nwhile n > 0:\n    print(n)\n    \nprint(\"發射\")", expect: "3\n2\n1\n發射", hint: "迴圈裡要讓 n 變小：n = n - 1", ans: 'n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("發射")' },
  ],
  quiz: [
    { q: "下面會發生什麼？<div class='runbox'><pre>x = 1\nwhile x < 3:\n    print(x)</pre></div>", o: ["印出 1 2", "無限印出 1（無限迴圈）", "什麼都不印", "錯誤"], a: 1, why: "迴圈裡沒有改變 x，x 永遠是 1，條件永遠成立。" },
    { q: "break 的作用是？", o: ["暫停 1 秒", "立刻跳出迴圈", "跳到下一圈", "結束整台電腦"], a: 1, why: "break 會立刻離開整個迴圈。" },
  ],
},
14: {
  analogy: `<p><b>函式就像飲料店的「點餐按鈕」。</b></p>
  <p>店長只要設定一次「珍奶 = 加紅茶 + 加奶 + 加珍珠 + 搖一搖」，之後店員每次按「珍奶」按鈕，就自動照這些步驟做，不用每次重新交代。</p>
  <ul><li><span class="k">def</span>：設定按鈕（定義函式）。設定時<b>不會</b>真的做飲料。</li>
  <li><b>參數</b>：點餐時給的選項，例如甜度、冰塊。</li>
  <li><span class="k">return</span>：把做好的飲料交給客人（把結果交回去）。</li></ul>`,
  trace: `def make_tea(sugar):
    cup = "紅茶" + sugar
    return cup

a = make_tea("半糖")
b = make_tea("無糖")
print(a, b)`,
  traceNote: "注意：第 1 行 def 只是設定，不會跳進去。到第 5 行呼叫時，黃色那行才會跳進函式裡，做完再回來。",
  practice: [
    { q: "完成函式 double，讓它回傳數字的 2 倍，最後印出 14", starter: "def double(n):\n    return \n\nprint(double(7))", expect: "14", hint: "return n * 2", ans: "def double(n):\n    return n * 2\n\nprint(double(7))" },
    { q: "寫一個函式 hello(name)，回傳「你好，名字」，印出 <span class='k'>你好，小明</span>", starter: "def hello(name):\n    \n\nprint(hello(\"小明\"))", expect: "你好，小明", hint: 'return "你好，" + name', ans: 'def hello(name):\n    return "你好，" + name\n\nprint(hello("小明"))' },
  ],
  quiz: [
    { q: "只寫了 def 定義函式、沒有呼叫，裡面的程式會執行嗎？", o: ["會", "不會", "執行一半", "看電腦心情"], a: 1, why: "def 只是把機器做好，要呼叫才會動。" },
    { q: "<span class='k'>return</span> 的作用？", o: ["印出結果", "把結果交回給呼叫的地方，並結束函式", "重新開始", "刪除函式"], a: 1, why: "return 是「交回去」，不是印出來。要看到結果還是要 print。" },
  ],
},
15: {
  analogy: `<p><b>random 就像遊戲裡的骰子和抽卡機。</b></p>
  <p><span class="k">random.randint(1, 6)</span> 就是擲一顆骰子；<span class="k">random.choice(卡池)</span> 就是從卡池裡抽一張。每次結果都不一樣，遊戲才有驚喜感。</p>
  <p><span class="k">import random</span> 像是「先把骰子從抽屜拿出來」，不拿出來就不能擲。</p>`,
  trace: `import random
dice = random.randint(1, 6)
if dice == 6:
    print("擲出 6，再擲一次！")
else:
    print("擲出", dice)`,
  quiz: [
    { q: "<span class='k'>random.randint(1, 3)</span> 可能得到？", o: ["只有 1 和 2", "1、2、3 其中一個", "0 到 3", "1.5"], a: 1, why: "randint 兩頭都包含。" },
    { q: "使用 random 之前要先寫？", o: ["use random", "import random", "random()", "什麼都不用"], a: 1, why: "要先 import 匯入工具箱。" },
    { q: "要 25% 的機率觸發爆擊，可以寫？", o: ["if random.random() < 0.25:", "if random.random() > 25:", "if random.randint(25):", "if 25%:"], a: 0, why: "random.random() 是 0～1 的小數，小於 0.25 的機率剛好 25%。" },
  ],
},
16: {
  analogy: `<p><b>寫遊戲之前，先用「說故事」的方式把規則講清楚。</b></p>
  <p>例如剪刀石頭布：「每一回合，玩家出拳、電腦隨機出拳、比較誰贏、記分。玩家說不玩了就結束。」</p>
  <p>這段話裡：「每一回合」→ while 迴圈；「隨機」→ random；「比較誰贏」→ if；「記分」→ 變數加一。<b>把中文翻成程式，就是寫遊戲的第一步。</b></p>`,
  quiz: [
    { q: "遊戲中「一直重複玩，直到玩家說不玩」最適合用？", o: ["if", "while 迴圈", "print", "list"], a: 1, why: "不知道玩幾回合、直到條件達成才停，用 while。" },
    { q: "<span class='k'>continue</span> 和 <span class='k'>break</span> 的差別？", o: ["一樣", "continue 跳回迴圈開頭；break 整個離開", "break 跳回開頭；continue 離開", "都會結束程式"], a: 1, why: "continue 只跳過這一圈剩下的部分。" },
  ],
},
17: {
  analogy: `<p><b>所有回合制遊戲都是同一個骨架：</b></p>
  <ol><li>顯示狀態（雙方血量）</li><li>玩家行動</li><li>敵人行動</li><li>檢查有沒有人倒下 → 沒有就回到 1</li></ol>
  <p>這就是「遊戲迴圈」。之後學 pygame 做有畫面的遊戲時，也是同樣的迴圈，只是每秒跑 60 次，並且把「印文字」換成「畫圖」。</p>`,
  quiz: [
    { q: "RPG 範例裡 <span class='k'>while hp > 0 and m_hp > 0:</span> 代表？", o: ["任一方活著就繼續", "雙方都活著才繼續下一回合", "只看玩家血量", "只跑一次"], a: 1, why: "and 是兩個條件都要成立。" },
    { q: "要讓怪物每次出現都不一樣，用了什麼？", o: ["input", "random.choice", "len", "def"], a: 1, why: "random.choice 從怪物清單隨機挑一隻。" },
  ],
},
};
