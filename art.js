/* ===== 每課最上面的插畫 =====
   圖檔在 art/（AI 繪製的原創角色，沒有文字）；對話框和程式碼用網頁文字疊上去，才清楚又好改。
   say：對話框　code：程式碼　pos：對話框位置（tl 左上、tr 右上、ml 左中、mr 右中） */
const ART = {
0: { say: "照清單，一項一項做！", code: "一行做完，才做下一行", pos: "tr" },
1: { say: "看起來一樣，其實不同？", code: '( 半形 ≠ （ 全形', pos: "tr" },
2: { say: "歡迎光臨！", code: 'print("歡迎光臨")', pos: "tr" },
3: { say: "警示燈亮了！", code: "NameError: line 3", pos: "tr" },
4: { say: "筆記不用照做喔", code: "# 上次太鹹", pos: "tr" },
5: { say: "一格放一樣東西", code: "price = 35", pos: "tr" },
6: { say: "分類放好！", code: '"茶葉蛋"  12  0.5  True', pos: "tr" },
7: { say: "100 元買得起幾個？", code: "100 // 35 = 2", pos: "tr" },
8: { say: "要幾杯？", code: 'cups = input("要幾杯？")', pos: "tr" },
9: { say: "把空格填起來", code: 'f"我叫{name}"', pos: "tr" },
10: { say: "滿 18 歲了嗎？", code: "if age >= 18:", pos: "tr" },
11: { say: "第 0 格是牛奶！", code: "shop[0]", pos: "tr" },
12: { say: "每一箱都要檢查", code: "for item in shelf:", pos: "tr" },
13: { say: "還沒滿，再搬一箱！", code: "while boxes < 5:", pos: "tr" },
14: { say: "按一下就做好了！", code: "def 珍奶(甜度):", pos: "tr" },
15: { say: "會抽到什麼呢？", code: "random.choice(卡池)", pos: "tr" },
16: { say: "剪刀、石頭、布！", code: "if me == pc:", pos: "tr" },
17: { say: "看招！", code: "hp = hp - dmg", pos: "tr" },
18: { say: "藥水還剩幾瓶？", code: 'bag["藥水"]', pos: "tr" },
19: { say: "先洗乾淨再用", code: '"  YeS  ".strip().lower()', pos: "tr" },
20: { say: "掉下去也有安全網", code: "try:  /  except:", pos: "tr" },
21: { say: "一個模具，很多口味", code: "class Cake:", pos: "tr" },
22: { say: "翻快一點就會動！", code: "clock.tick(60)", pos: "tr" },
23: { say: "差點撞到！", code: "a.colliderect(b)", pos: "tr" },
};
const artHTML = i => { const a = ART[i]; return a ? `<div class="art"><img src="art/${i}.webp" width="1024" height="704" decoding="async" alt="第 ${i} 課插畫：${_e(a.say)}"><div class="art-say ${a.pos}">${_e(a.say)}</div><div class="art-code">${_e(a.code)}</div></div>` : ""; };
