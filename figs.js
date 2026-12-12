/* ===== 生活比喻插圖（自繪 SVG） ===== */
const C = { bg: "#1f2a22", card: "#2c2c2e", line: "#8e8e93", txt: "#f2f2f7", dim: "#a1a1a6", y: "#ffd479", g: "#34c759", b: "#5ac8fa", r: "#ff6b81", p: "#d7a6ff", o: "#ffb86b", skin: "#f1c27d", dark: "#1c1c1e" };
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 14}" fill="${o.fill || C.txt}" text-anchor="${o.anchor || "middle"}" font-weight="${o.bold ? 700 : 400}" font-family="${o.mono ? "Menlo,Consolas,monospace" : "-apple-system,PingFang TC,Microsoft JhengHei,sans-serif"}">${s}</text>`;
const RR = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${f}" ${o.s ? `stroke="${o.s}" stroke-width="${o.sw || 2}"` : ""}/>`;
const CI = (x, y, r, f, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o.s ? `stroke="${o.s}" stroke-width="${o.sw || 2}"` : ""}/>`;
const LN = (x1, y1, x2, y2, s = C.line, w = 2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
const AR = (x1, y1, x2, y2, s = C.y) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 9; return LN(x1, y1, x2, y2, s, 2.5) + `<polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)} ${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}" fill="${s}"/>`; };
/* 小人：x,y 為頭中心 */
const PERSON = (x, y, shirt = C.b, o = {}) => `${CI(x, y, 13, C.skin)}${o.hat ? RR(x - 15, y - 17, 30, 8, o.hat, { r: 3 }) : ""}<path d="M${x - 18},${y + 46} Q${x - 18},${y + 16} ${x},${y + 16} Q${x + 18},${y + 16} ${x + 18},${y + 46} Z" fill="${shirt}"/>${CI(x - 4, y - 2, 1.8, C.dark)}${CI(x + 4, y - 2, 1.8, C.dark)}<path d="M${x - 4},${y + 5} Q${x},${y + 8} ${x + 4},${y + 5}" stroke="${C.dark}" stroke-width="1.5" fill="none"/>`;
const BUBBLE = (x, y, w, h, s, tx, ty, o = {}) => `${RR(x, y, w, h, o.f || "#ffffff", { r: 12 })}<polygon points="${tx},${ty} ${x + w * 0.3},${y + h - 1} ${x + w * 0.3 + 14},${y + h - 1}" fill="${o.f || "#ffffff"}"/>${T(x + w / 2, y + h / 2 + 5, s, { fill: o.c || C.dark, size: o.size || 14, bold: true, mono: o.mono })}`;
const SVG = (inner, h = 210) => `<svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${RR(0, 0, 340, h, C.bg, { r: 14 })}${inner}</svg>`;

const ANALOGY_FIG = {
/* 0 聽話的店員照清單做事 */
0: SVG(`${PERSON(70, 70, C.g, { hat: C.r })}${T(70, 145, "超聽話的新店員", { size: 12, fill: C.dim })}
${RR(150, 22, 170, 150, "#fffbe6", { r: 6 })}${T(235, 46, "工作清單", { fill: C.dark, bold: true })}
${[["1. 開燈", 0], ["2. 掃地", 1], ["3. 排牛奶", 2]].map(([s, i]) => `${RR(165, 60 + i * 34, 140, 26, i === 0 ? "#ffe08a" : "#f0ebd0", { r: 5 })}${T(178, 78 + i * 34, s, { fill: C.dark, anchor: "start" })}`).join("")}
${AR(115, 75, 160, 73)}${T(170, 198, "從第 1 行開始，一行做完才做下一行", { size: 12, fill: C.y })}`),
/* 1 半形 vs 全形：雙胞胎、身分證編號不同 */
1: (() => {
  const card = (x, ch, title, num, how, ok) => `${RR(x, 34, 150, 128, "#f4f1e8", { r: 10, s: ok ? C.g : C.r, sw: 3 })}
    ${RR(x + 10, 48, 50, 60, "#ffffff", { r: 6, s: "#cfcfcf", sw: 1 })}${T(x + 35, 90, ch, { size: 34, fill: C.dark, bold: true, mono: true })}
    ${T(x + 70, 62, title, { size: 13, fill: C.dark, bold: true, anchor: "start" })}
    ${T(x + 70, 82, "編號", { size: 11, fill: "#666", anchor: "start" })}${T(x + 70, 102, num, { size: 16, fill: ok ? "#1e7a3c" : "#c0392b", bold: true, anchor: "start", mono: true })}
    ${T(x + 75, 130, how, { size: 11, fill: "#444" })}
    ${T(x + 75, 151, ok ? "Python 認得" : "Python 不認得", { size: 13, fill: ok ? "#1e7a3c" : "#c0392b", bold: true })}`;
  /* 用格子畫出寬度：窄格＝半形，寬格＝全形 */
  const cells = (y, list) => { let x = 20, h = ""; for (const [ch, wide, bad] of list) { const w = wide ? 30 : 17; h += RR(x, y, w - 2, 26, bad ? "#5a1520" : "#2c2c2e", { r: 3, s: bad ? C.r : "#48484a", sw: 1 }) + T(x + (w - 2) / 2, y + 18, ch, { size: 14, fill: bad ? C.r : C.txt, mono: true }); x += w; } return h; };
  const good = [["p"], ["r"], ["i"], ["n"], ["t"], ["("], ['"'], ["你", 1], ["好", 1], ['"'], [")"]];
  const bad = [["p"], ["r"], ["i"], ["n"], ["t"], ["（", 1, 1], ["＂", 1, 1], ["你", 1], ["好", 1], ["＂", 1, 1], ["）", 1, 1]];
  return SVG(`${T(170, 22, "長得像雙胞胎，但「身分證編號」不同", { size: 13, fill: C.y, bold: true })}
  ${card(14, "(", "半形括號", "40", "英文鍵盤打出來", true)}${card(176, "（", "全形括號", "65288", "注音鍵盤打出來", false)}
  ${T(20, 190, "電腦只看編號，不看長相。", { size: 12, fill: C.dim, anchor: "start" })}
  ${T(20, 220, "正確（每格窄窄的）", { size: 12, fill: C.g, anchor: "start" })}${cells(228, good)}
  ${T(20, 276, "錯誤（紅色格子特別寬，就是全形）", { size: 12, fill: C.r, anchor: "start" })}${cells(284, bad)}
  ${T(170, 334, "中文字本來就寬，放在引號裡沒問題", { size: 11, fill: C.dim })}`, 346);
})(),
/* 2 廣播 */
2: SVG(`${PERSON(55, 85, C.b)}${RR(80, 92, 30, 12, C.line, { r: 6 })}${CI(114, 98, 8, C.dim)}
${T(55, 165, "你寫 print(...)", { size: 12, fill: C.dim })}
${AR(130, 98, 175, 98)}
<polygon points="185,80 205,80 235,58 235,138 205,116 185,116" fill="${C.o}"/>
<path d="M248,78 Q262,98 248,118" stroke="${C.o}" stroke-width="3" fill="none"/><path d="M260,66 Q282,98 260,130" stroke="${C.o}" stroke-width="3" fill="none"/>
${BUBBLE(190, 150, 130, 34, "歡迎光臨", 215, 140)}
${T(170, 28, 'print("歡迎光臨")', { mono: true, fill: C.y, size: 16, bold: true })}`),
/* 3 儀表板警示燈 */
3: SVG(`${RR(20, 40, 300, 120, "#111113", { r: 60 })}${CI(110, 100, 46, C.card, { s: C.line })}${LN(110, 100, 135, 75, C.r, 3)}${T(110, 135, "km/h", { size: 11, fill: C.dim })}
${CI(230, 85, 18, "#5a1520", { s: C.r })}${T(230, 92, "!", { size: 22, fill: C.r, bold: true })}${T(230, 128, "警示燈", { size: 12, fill: C.r })}
${T(170, 26, "錯誤訊息 = 警示燈：告訴你哪裡要檢查", { size: 13, fill: C.y })}
${T(170, 185, "line 3 → 在第 3 行　　NameError → 名字打錯", { size: 12, fill: C.dim })}`),
/* 4 食譜 + 鉛筆筆記 */
4: SVG(`${RR(30, 25, 190, 160, "#fffbe6", { r: 6 })}${T(125, 50, "番茄炒蛋", { fill: C.dark, bold: true })}
${T(48, 80, "1. 打蛋", { fill: C.dark, anchor: "start" })}${T(48, 108, "2. 加鹽", { fill: C.dark, anchor: "start" })}${T(48, 136, "3. 下鍋炒", { fill: C.dark, anchor: "start" })}
${T(120, 108, "# 上次太鹹", { fill: "#7a7a7a", anchor: "start", size: 13, mono: true })}
<g transform="rotate(35 280 90)">${RR(270, 30, 14, 110, C.y, { r: 3 })}<polygon points="270,140 284,140 277,158" fill="${C.skin}"/></g>
${T(280, 190, "鉛筆筆記：不是步驟", { size: 12, fill: C.dim })}${T(125, 175, "電腦只做 1、2、3，跳過筆記", { size: 11, fill: "#555" })}`),
/* 5 寄物櫃 */
5: SVG(`${[["price", "35"], ["name", '"Seb"'], ["coins", "10"]].map(([n, v], i) => `${RR(25 + i * 102, 40, 90, 110, "#2f3a4a", { r: 8, s: C.b })}${RR(35 + i * 102, 30, 70, 22, C.r, { r: 6 })}${T(70 + i * 102, 46, n, { fill: C.dark, mono: true, bold: true, size: 13 })}${CI(102 + i * 102, 138, 3, C.dim)}${T(70 + i * 102, 105, v, { fill: C.y, mono: true, size: 18, bold: true })}`).join("")}
${T(170, 22, "變數 = 貼著名字的寄物櫃，一格放一樣東西", { size: 12, fill: C.dim })}
${T(170, 185, "price = 40  →  35 拿出來，換成 40", { mono: true, size: 13, fill: C.y })}`),
/* 6 商品分區 */
6: SVG(`${[["文字 str", '"茶葉蛋"', C.p], ["整數 int", "12", C.g], ["小數 float", "0.5", C.o], ["真假 bool", "True", C.b]].map(([n, v, c], i) => `${RR(14 + i * 80, 35, 72, 120, C.card, { r: 10, s: c })}${T(50 + i * 80, 58, n, { size: 11, fill: c, bold: true })}${T(50 + i * 80, 105, v, { size: v.length > 4 ? 12 : 15, fill: C.txt, mono: true, bold: true })}`).join("")}
${T(170, 22, "資料像商品一樣分區擺放", { size: 13, fill: C.dim })}${T(170, 182, '"12" 是標籤上的字　12 才是真的數量', { size: 12, fill: C.y })}`),
/* 7 便當與零錢 */
7: SVG(`${[0, 1].map(i => `${RR(30 + i * 75, 55, 62, 44, C.o, { r: 8 })}${RR(36 + i * 75, 61, 50, 32, "#fff2dc", { r: 5 })}${T(61 + i * 75, 83, "35元", { fill: C.dark, size: 12, bold: true })}`).join("")}
${[0, 1, 2].map(i => CI(225 + i * 26, 78, 11, C.y, { s: C.o })).join("")}${T(251, 112, "剩 30 元", { size: 12, fill: C.y })}
${T(98, 125, "買得起 2 個", { size: 12, fill: C.o })}
${T(170, 30, "100 元，便當一個 35 元", { size: 13, fill: C.dim })}
${T(98, 165, "100 // 35 = 2", { mono: true, fill: C.o, size: 15, bold: true })}${T(251, 165, "100 % 35 = 30", { mono: true, fill: C.y, size: 15, bold: true })}
${T(98, 188, "（能買幾個）", { size: 11, fill: C.dim })}${T(251, 188, "（剩多少）", { size: 11, fill: C.dim })}`),
/* 8 店員問問題 + 便條紙 */
8: SVG(`${PERSON(60, 80, C.g, { hat: C.r })}${BUBBLE(18, 14, 110, 34, "要幾杯？", 58, 62)}
${PERSON(180, 80, C.p)}${BUBBLE(160, 14, 70, 34, "3", 178, 62, { size: 18 })}
${AR(205, 110, 245, 110)}
${RR(250, 70, 75, 75, C.y, { r: 4 })}${T(287, 92, "cups", { fill: C.dark, mono: true, size: 12 })}${T(287, 125, '"3"', { fill: C.dark, mono: true, size: 22, bold: true })}
${T(170, 175, "便條紙上寫的永遠是「字」", { size: 13, fill: C.y })}${T(170, 197, "要算錢 → 先用 int() 變成數字", { size: 12, fill: C.dim })}`),
/* 9 填空考卷 */
9: SVG(`${RR(40, 28, 260, 110, "#fffbe6", { r: 6 })}${T(60, 62, "我叫", { fill: C.dark, anchor: "start", size: 16 })}${RR(100, 44, 70, 26, "#e8f7ff", { r: 4, s: C.b })}${T(135, 62, "{name}", { fill: "#0a6aa1", mono: true, size: 13 })}
${T(178, 62, "，今年", { fill: C.dark, anchor: "start", size: 16 })}${RR(232, 44, 52, 26, "#e8f7ff", { r: 4, s: C.b })}${T(258, 62, "{age}", { fill: "#0a6aa1", mono: true, size: 13 })}
${T(60, 112, "f", { fill: C.r, anchor: "start", size: 28, bold: true, mono: true })}${T(82, 110, "← 寫在最前面：這是填空考卷", { fill: "#555", anchor: "start", size: 12 })}
${AR(170, 145, 170, 168)}${T(170, 192, "我叫Seb，今年30歲", { fill: C.g, size: 16, bold: true })}`),
/* 10 18 歲門檻 */
10: SVG(`${RR(150, 30, 40, 40, C.card, { r: 20, s: C.y })}${T(170, 56, "18+", { fill: C.y, size: 13, bold: true })}
<polygon points="170,80 230,110 170,140 110,110" fill="#3a2a10" stroke="${C.y}" stroke-width="2"/>${T(170, 106, "age >= 18", { mono: true, size: 12, fill: C.txt })}${T(170, 124, "?", { size: 14, fill: C.y, bold: true })}
${LN(110, 110, 60, 110, C.g)}${LN(60, 110, 60, 145, C.g)}${T(85, 102, "成立", { size: 12, fill: C.g })}${RR(10, 148, 100, 34, "#173a24", { s: C.g })}${T(60, 170, "可以購買", { fill: C.g, bold: true })}
${LN(230, 110, 280, 110, C.r)}${LN(280, 110, 280, 145, C.r)}${T(255, 102, "不成立", { size: 12, fill: C.r })}${RR(230, 148, 100, 34, "#3a1520", { s: C.r })}${T(280, 170, "不能購買", { fill: C.r, bold: true })}
${T(170, 200, "if 就是店員心裡的這條規定", { size: 12, fill: C.dim })}`),
/* 11 編號置物櫃 */
11: SVG(`${["牛奶", "麵包", "蛋"].map((v, i) => `${RR(30 + i * 98, 50, 86, 90, "#2f3a4a", { r: 8, s: C.b })}${T(73 + i * 98, 103, v, { size: 17, fill: C.y, bold: true })}${RR(48 + i * 98, 150, 50, 26, C.r, { r: 13 })}${T(73 + i * 98, 168, String(i), { fill: C.dark, bold: true, mono: true })}`).join("")}
${T(170, 30, 'shop = ["牛奶", "麵包", "蛋"]', { mono: true, size: 14, fill: C.txt })}${T(170, 198, "編號從 0 開始：shop[0] 是牛奶", { size: 12, fill: C.r })}`),
/* 12 盤點貨架 */
12: SVG(`${RR(20, 100, 300, 8, C.line, { r: 2 })}${[0, 1, 2, 3].map(i => `${RR(40 + i * 70, 58, 44, 42, [C.o, C.p, C.g, C.b][i], { r: 6 })}${T(62 + i * 70, 52, `第${i + 1}圈`, { size: 11, fill: i < 2 ? C.g : C.dim })}${i < 2 ? T(62 + i * 70, 84, "✓", { size: 20, fill: C.dark, bold: true }) : ""}`).join("")}
${PERSON(202, 150, C.g, { hat: C.r })}${AR(202, 136, 202, 112)}
${T(170, 26, "for item in shelf：每一個都檢查一次", { size: 13, fill: C.y })}${T(70, 175, "已檢查", { size: 12, fill: C.g })}${T(290, 175, "還沒", { size: 12, fill: C.dim })}`),
/* 13 補貨到滿 */
13: SVG(`${RR(40, 40, 120, 140, C.card, { r: 6, s: C.line })}${[0, 1, 2].map(i => RR(50, 150 - i * 26, 100, 22, C.o, { r: 4 })).join("")}${[3, 4].map(i => RR(50, 150 - i * 26, 100, 22, "none", { r: 4, s: C.dim, sw: 1.5 })).join("")}
${T(100, 28, "貨架（最多 5 箱）", { size: 12, fill: C.dim })}
${PERSON(240, 90, C.g)}${RR(222, 112, 36, 26, C.o, { r: 4 })}${AR(215, 125, 165, 90)}
${T(250, 175, "還沒滿 → 再搬一箱", { size: 12, fill: C.y })}${T(250, 197, "滿了 → 停止", { size: 12, fill: C.g })}`),
/* 14 飲料店按鈕 */
14: SVG(`${RR(25, 40, 110, 130, C.card, { r: 12, s: C.p })}${RR(45, 60, 70, 40, C.p, { r: 10 })}${T(80, 86, "珍奶", { fill: C.dark, bold: true })}${T(80, 125, "def 珍奶(甜度):", { size: 10, fill: C.dim, mono: true })}${T(80, 150, "按一下就自動做", { size: 11, fill: C.dim })}
${AR(140, 105, 185, 105)}
<path d="M205,70 L285,70 L275,170 L215,170 Z" fill="#f3e3c8" stroke="${C.o}" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => CI(225 + i * 10, 158, 4, "#3b2a1a")).join("")}${LN(255, 50, 255, 100, C.r, 5)}
${T(245, 190, "return：把飲料交給客人", { size: 12, fill: C.y })}${T(170, 28, "設定一次，之後一直重複使用", { size: 12, fill: C.dim })}`),
/* 15 骰子與抽卡 */
15: SVG(`${RR(45, 55, 80, 80, "#ffffff", { r: 14 })}${[[65, 75], [105, 75], [65, 95], [105, 95], [65, 115], [105, 115]].map(([x, y]) => CI(x, y, 6, C.dark)).join("")}${T(85, 165, "randint(1, 6)", { mono: true, size: 13, fill: C.y })}
${[0, 1, 2].map(i => `<g transform="rotate(${(i - 1) * 12} 250 140)">${RR(222, 50, 56, 84, i === 1 ? C.p : C.card, { r: 8, s: C.p })}${i === 1 ? T(250, 98, "SSR", { fill: C.dark, bold: true }) : T(250, 98, "?", { fill: C.p, size: 22, bold: true })}</g>`).join("")}
${T(250, 165, "choice(卡池)", { mono: true, size: 13, fill: C.y })}${T(170, 28, "每次結果都不一樣，遊戲才有驚喜", { size: 12, fill: C.dim })}`),
/* 16 中文 → 程式 */
16: SVG(`${[["每一回合", "while"], ["電腦隨機出拳", "random"], ["比較誰贏", "if"], ["記分", "win = win + 1"]].map(([a, b], i) => `${RR(15, 22 + i * 44, 130, 34, "#fffbe6", { r: 6 })}${T(80, 44 + i * 44, a, { fill: C.dark, size: 13 })}${AR(150, 39 + i * 44, 185, 39 + i * 44)}${RR(190, 22 + i * 44, 135, 34, C.card, { r: 6, s: C.b })}${T(257, 44 + i * 44, b, { fill: C.b, mono: true, size: 13 })}`).join("")}
${T(170, 203, "先用中文說規則，再一句一句翻成程式", { size: 12, fill: C.y })}`),
/* 17 遊戲迴圈 */
17: SVG(`${[["顯示血量", 170, 40], ["玩家行動", 280, 105], ["敵人行動", 170, 170], ["有人倒下?", 60, 105]].map(([s, x, y]) => `${RR(x - 52, y - 18, 104, 36, C.card, { r: 18, s: C.g })}${T(x, y + 5, s, { size: 13 })}`).join("")}
${AR(222, 50, 262, 84, C.g)}${AR(262, 126, 222, 160, C.g)}${AR(118, 160, 78, 126, C.g)}${AR(78, 84, 118, 50, C.g)}
${T(170, 110, "遊戲迴圈", { size: 15, fill: C.y, bold: true })}${T(60, 145, "沒有 → 繼續", { size: 10, fill: C.dim })}`),
};
