/* ===== 每課最上面的插畫 =====
   圖檔在 art/（AI 繪製的原創角色，沒有文字）；對話框和程式碼用網頁文字疊上去，才清楚又好改。
   say：對話框　code：程式碼　pos：對話框位置（tl 左上、tr 右上、ml 左中、mr 右中） */
const ART = {
0: { say: "一項一項照做！", code: "一行做完，才做下一行", pos: "tl" },
1: { say: "長得一樣？", code: '( 半形 ≠ （ 全形', pos: "tl" },
2: { say: "歡迎光臨！", code: 'print("歡迎光臨")', pos: "tr" },
3: { say: "警示燈亮了！", code: "NameError: line 3", pos: "tl" },
4: { say: "筆記不用照做喔", code: "# 上次太鹹", pos: "tl" },
5: { say: "一格放一樣東西", code: "price = 35", pos: "tr" },
6: { say: "分類放好！", code: '"茶葉蛋"  12  0.5  True', pos: "tl" },
7: { say: "100 元買幾個？", code: "100 // 35 = 2", pos: "tr" },
8: { say: "要幾杯？", code: 'cups = input("要幾杯？")', pos: "tr" },
9: { say: "把空格填起來", code: 'f"我叫{name}"', pos: "tr" },
10: { say: "滿 18 歲了嗎？", code: "if age >= 18:", pos: "tr" },
11: { say: "第 0 格是牛奶！", code: "shop[0]", pos: "tl" },
12: { say: "每一箱都要檢查", code: "for item in shelf:", pos: "tl" },
13: { say: "還沒滿，再搬一箱！", code: "while boxes < 5:", pos: "tl" },
14: { say: "按一下就做好了！", code: "def 珍奶(甜度):", pos: "tr" },
15: { say: "會抽到什麼呢？", code: "random.choice(卡池)", pos: "tl" },
16: { say: "剪刀石頭布！", code: "if me == pc:", pos: "tl" },
17: { say: "看招！", code: "hp = hp - dmg", pos: "tl" },
18: { say: "藥水還剩幾瓶？", code: 'bag["藥水"]', pos: "mr" },
19: { say: "先洗乾淨再用", code: '"  YeS  ".strip().lower()', pos: "tl" },
20: { say: "掉下去也有安全網", code: "try:  /  except:", pos: "tl" },
21: { say: "一個模具，很多口味", code: "class Cake:", pos: "tl" },
22: { say: "翻快一點就會動！", code: "clock.tick(60)", pos: "tl" },
23: { say: "差點撞到！", code: "a.colliderect(b)", pos: "tr" },
};
/* 課文頁的完整版：教學內容直接放在插畫上。
   b：疊在畫上的內容（list 清單、row 底部並排的格子、其他自訂）　cap：圖片下方的重點　
   s：完整版的對話框位置（沒寫＝不放）　c：完整版要不要放程式碼標籤 */
const ART_FULL = (() => {
const AT = (l, t, w, h) => `left:${l}%;top:${t}%;width:${w}%${h ? `;height:${h}%` : ""}`;
const A_LIST = (st, title, items) => `<div class="ab" style="${st}">${title ? `<b class="at">${title}</b>` : ""}${items.map(x => `<div class="al">${x}</div>`).join("")}</div>`;
const A_ROW = (cells, cols = cells.length, dn) => `<div class="ar${dn ? " dn" : ""}" style="grid-template-columns:repeat(${cols},1fr)">${cells.map(([k, v, c]) => `<div class="ac ${c || ""}"><span>${k}</span><b>${v}</b></div>`).join("")}</div>`;
const A_KEY = s => `<span class="ak">${[...s].map(c => `<i class="${/[（）＂]/.test(c) ? "f" : c > "\u2e80" ? "z" : ""}">${c === "＂" ? "\"" : c}</i>`).join("")}</span>`;
const N = n => `<i class="an">${n}</i>`, OK = `<i class="an ok">✓</i>`, NO = `<i class="an no">✕</i>`;
return {
0: { s: "tr", say: "好！", b: A_LIST(AT(3, 5, 38), "工作清單", [`<mark>${N(1)}開燈</mark>`, `${N(2)}掃地`, `${N(3)}排牛奶`]), cap: "從第 1 行開始，一行做完才做下一行" },
1: { s: "tl", b: A_ROW([[`${OK}半形（英文鍵盤）`, "<code>(</code> 編號 40"], [`${NO}全形（注音鍵盤）`, "<code>（</code> 編號 65288", "red"], [`${OK}正確：格子都窄`, A_KEY('print("你好")'), "wd"], [`${NO}錯誤：紅格特別寬`, A_KEY("print（＂你好＂）"), "red wd"]], 2, 1), cap: "電腦只看編號，不看長相" },
2: { s: "tr", c: 1, cap: "你寫 print(…)，電腦就把裡面的字喊出來" },
3: { s: "tl", b: A_ROW([["<code>line 3</code>", "在第 3 行"], ["<code>NameError</code>", "名字打錯了", "red"]]), cap: "錯誤訊息＝警示燈：告訴你哪裡要檢查" },
4: { b: A_LIST(AT(3, 5, 47), "番茄炒蛋", [`${N(1)}打蛋`, `${N(2)}加鹽 <em># 太鹹</em>`, `${N(3)}下鍋炒`]), cap: "電腦只做 1、2、3，# 後面的筆記會跳過" },
5: { s: "tr", b: A_ROW([["price", "35"], ["name", '"Seb"'], ["coins", "10"]]), cap: "變數＝貼著名字的寄物櫃，裡面的東西可以換" },
6: { s: "tl", b: A_ROW([["文字 str", '"茶葉蛋"'], ["整數 int", "12"], ["小數 float", "0.5"], ["真假 bool", "True"]]), cap: '"12" 是標籤上的字，12 才是真的數量' },
7: { b: A_LIST(AT(60, 5, 37), "", ["<code>100 // 35 = 2</code>", "買得起 2 個"]) + A_LIST(AT(60, 36, 37), "", ["<code>100 % 35 = 30</code>", "剩下 30 元"]), cap: "// 算「能買幾個」，% 算「剩多少」" },
8: { s: "tr", b: A_LIST(AT(3, 5, 27), "便條紙", ["cups =", '<code class="big">"3"</code>']), c: 1, cap: "便條紙上寫的是「字」，要算錢先用 int()" },
9: { b: A_ROW([['<code>f"我叫<u>{name}</u>，今年<u>{age}</u>歲"</code>', "→ 我叫 Seb，今年 30 歲"]], 1, 1), cap: "f 寫在最前面，{ } 就會自動填入資料" },
10: { c: 1, b: A_LIST(AT(3, 34, 28), "", [`${OK}滿 18`, "可以買"]) + A_LIST(AT(70, 34, 27) + ";--no10:1", "", [`${NO}未滿`, "不能買"]), cap: "if 就是店員心裡的這條規定" },
11: { s: "tr", b: A_LIST(AT(3, 5, 32), "shop", ["<code>[0]</code> 牛奶", "<code>[1]</code> 麵包", "<code>[2]</code> 蛋"]), c: 1, cap: "編號從 0 開始：shop[0] 是牛奶" },
12: { b: A_LIST(AT(3, 5, 34), "", [`${OK}第 1 圈`, `${OK}第 2 圈`, "<mark>第 3 圈…</mark>", "第 4 圈"]), c: 1, cap: "for item in shelf：每一個都檢查一次" },
13: { b: A_LIST(AT(3, 5, 35), "", ["目前 3 層", '<span class="blk">■■■□□</span>', "最多 5 層"]), c: 1, cap: "還沒滿 → 再搬一箱；滿了 → 停止" },
14: { b: A_LIST(AT(3, 5, 31), "", [`${N(1)}按一下`, `${N(2)}自動做`, `${N(3)}交飲料`]), c: 1, cap: "設定一次，一直重複用。return：做好以後交給客人" },
15: { s: "tl", b: A_ROW([["擲骰子", "<code>randint(1, 6)</code>"], ["抽卡", "<code>choice(卡池)</code>", "red"]]), cap: "每次結果都不一樣，遊戲才有驚喜！" },
16: { s: "tl", b: A_ROW([[`${N(1)}每一回合`, "<code>while True:</code>"], [`${N(2)}電腦出拳`, "<code>random.choice(拳)</code>"], [`${N(3)}比較誰贏`, "<code>if me == pc:</code>"], [`${N(4)}記分`, "<code>win = win + 1</code>"]], 2, 1) + `<svg class="apx a16" viewBox="0 0 16 17" aria-hidden="true">${PIXEL.PX(PIXEL.BOT, 0, 0, 1)}</svg>`, cap: "先用中文說規則，再一句一句翻成程式" },
17: { s: "tl", b: A_ROW([[N(1), "顯示血量"], [N(2), "玩家行動"], [N(3), "敵人行動"], [N(4), "誰倒下了", "red"]]) + `<svg class="apx a17" viewBox="0 0 14 10" aria-hidden="true">${PIXEL.PX(PIXEL.SLM, 0, 0, 1)}</svg>`, cap: "遊戲迴圈：沒有人倒下 → 回到 1，再跑一圈" },
18: { b: A_LIST(AT(69, 30, 28), "背包", ["藥水 ×3", "炸彈 ×1", "鑰匙 ×2"]), c: 1, code: 'bag["藥水"] → 3', cap: "背包每一格都貼著名稱，用名字就找得到" },
19: { b: A_LIST(AT(3, 5, 37), "", ['<code>"  YeS  "</code>', "↓ <code>.strip()</code>", "↓ <code>.lower()</code>", '<mark><code>"yes"</code></mark>']), cap: "像洗菜：先洗掉多餘的東西，再拿來用" },
20: { b: A_ROW([["<code>try</code>", "走走看"], ["<code>except</code>", "安全網接住", "red"]]), cap: "下面有安全網（except）：失手也不會受傷" },
21: { b: A_LIST(AT(3, 2, 42), "模具 class", ["草莓・抹茶・芋頭"]), c: 1, cap: "一個模具，做出很多個不同口味的蛋糕" },
22: { s: "tl", b: A_ROW([["第 1 頁", "手放下"], ["第 2 頁", "手抬高"], ["第 3 頁", "跳起來"]]), cap: "每頁只差一點點，翻快就會動（每秒 60 頁）" },
23: { b: `<div class="abox" style="${AT(23, 5, 56, 90)}"><span>角色的方框</span></div><div class="abox red" style="${AT(72, 60, 26, 36)}"><svg class="amon" viewBox="0 0 14 10" aria-hidden="true">${PIXEL.PX(PIXEL.SLM, 0, 0, 1)}</svg><span>怪物</span></div><div class="ahit" style="${AT(72, 60, 7, 35)}"></div><div class="ab" style="left:auto;right:3%;top:30%;width:auto"><div class="al">紫色＝重疊</div><b class="at">撞到！</b></div>`, cap: "電腦看不懂圖片，只比較兩個看不見的方框" },
};
})();
/* 每種畫風用自己顏色的插畫 */
const artSrc = i => `art/${{ dark: "dark/", cyber: "cyber/" }[document.documentElement.dataset.theme] || ""}${i}.webp`;
window.addEventListener("themechange", () => document.querySelectorAll(".art img[data-i]").forEach(m => { m.src = artSrc(m.dataset.i); }));
/* full＝課文頁完整版；沒有 full 是首頁的小圖 */
const artHTML = (i, full) => {
  const a = ART[i]; if (!a) return "";
  const f = full ? ART_FULL[i] : { s: a.pos, c: 1 };
  return `<figure class="art"><div class="art-in"><img src="${artSrc(i)}" data-i="${i}" width="1024" height="704" decoding="async" alt="第 ${i} 課插畫：${_e(f.cap || a.say)}">${f.b || ""}${f.s ? `<div class="art-say ${f.s}">${_e(f.say || a.say)}</div>` : ""}${f.c ? `<div class="art-code">${_e(f.code || a.code)}</div>` : ""}</div>${f.cap ? `<figcaption>${_e(f.cap)}</figcaption>` : ""}</figure>`;
};
