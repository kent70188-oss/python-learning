/* ===== 插圖（自繪 SVG）：生活比喻 + 課文圖解 ===== */
const C = { bg: "#ffffff", card: "#f2f2f7", line: "#8e8e93", txt: "#1c1c1e", dim: "#6e6e73", y: "#c27c00", g: "#1f9d4c", b: "#0a7bd6", r: "#e0364f", p: "#8e44ad", o: "#e67e22", skin: "#f5c99b", hair: "#3b2a20", dark: "#1c1c1e",
  fy: "#ffd60a", fg: "#34c759", fb: "#64c8ff", fr: "#ff8a9a", fp: "#d7a6ff", fo: "#ffb86b", lg: "#e7f7ec", lr: "#fdecef", ly: "#fff6d9", lb: "#e8f3fd" };
const DEFS = `<defs>
<linearGradient id="gBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1fbf4"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#fdf8ec"/></linearGradient>
<linearGradient id="gBg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef6ff"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#f6f1ff"/></linearGradient>
<pattern id="pDots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#1c1c1e" opacity=".07"/></pattern>
<linearGradient id="gShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<filter id="fSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1c1c1e" flood-opacity=".16"/></filter>
<filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`;
const FONT = "-apple-system,PingFang TC,Microsoft JhengHei,Noto Sans TC,sans-serif";
const T = (x, y, s, o = {}) => `<text ${o.pre ? 'xml:space="preserve" style="white-space:pre"' : ""} x="${x}" y="${y}" font-size="${o.size || 14}" fill="${o.fill || C.txt}" text-anchor="${o.anchor || "middle"}" font-weight="${o.bold ? 700 : 400}" font-family="${o.mono ? "Menlo,Consolas,monospace" : FONT}">${s}</text>`;
const RR = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${f}" ${o.s ? `stroke="${o.s}" stroke-width="${o.sw || 2}"` : ""} ${o.flat ? "" : 'filter="url(#fSh)"'}/>${o.shine ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="url(#gShine)"/>` : ""}`;
const CI = (x, y, r, f, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o.s ? `stroke="${o.s}" stroke-width="${o.sw || 2}"` : ""} ${o.sh ? 'filter="url(#fSh)"' : ""}/>`;
const LN = (x1, y1, x2, y2, s = C.line, w = 2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
const AR = (x1, y1, x2, y2, s = C.y, w = 2.5) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 10; return LN(x1, y1, x2 - Math.cos(a) * 4, y2 - Math.sin(a) * 4, s, w) + `<polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.42)},${y2 - h * Math.sin(a - 0.42)} ${x2 - h * Math.cos(a + 0.42)},${y2 - h * Math.sin(a + 0.42)}" fill="${s}"/>`; };
const CURVE = (x1, y1, cx, cy, x2, y2, s = C.y) => { const a = Math.atan2(y2 - cy, x2 - cx), h = 10; return `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" stroke="${s}" stroke-width="2.5" fill="none" stroke-linecap="round"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.42)},${y2 - h * Math.sin(a - 0.42)} ${x2 - h * Math.cos(a + 0.42)},${y2 - h * Math.sin(a + 0.42)}" fill="${s}"/>`; };
/* Q 版人物：x,y 為頭中心（大頭、大眼、短身體） */
const PERSON = (x, y, shirt = C.fb, o = {}) => {
  const hair = o.hairColor || (shirt === C.fp || shirt === C.p ? "#5b3a29" : C.hair);
  const sk = C.skin;
  return `<g filter="url(#fSh)">
  <ellipse cx="${x - 8}" cy="${y + 50}" rx="7" ry="3.5" fill="#3a3a3c"/><ellipse cx="${x + 8}" cy="${y + 50}" rx="7" ry="3.5" fill="#3a3a3c"/>
  <path d="M${x - 15},${y + 47} Q${x - 17},${y + 20} ${x},${y + 19} Q${x + 17},${y + 20} ${x + 15},${y + 47} Z" fill="${shirt}"/>
  <ellipse cx="${x - 17}" cy="${y + 32}" rx="5" ry="8" fill="${shirt}" transform="rotate(20 ${x - 17} ${y + 32})"/><ellipse cx="${x + 17}" cy="${y + 32}" rx="5" ry="8" fill="${shirt}" transform="rotate(-20 ${x + 17} ${y + 32})"/>
  ${CI(x - 19, y + 39, 4.2, sk)}${CI(x + 19, y + 39, 4.2, sk)}
  <ellipse cx="${x}" cy="${y}" rx="20" ry="19" fill="${sk}"/>
  <path d="M${x - 21},${y + 2} Q${x - 23},${y - 22} ${x},${y - 22} Q${x + 23},${y - 22} ${x + 21},${y + 2} L${x + 17},${y - 4} L${x + 11},${y - 8} L${x + 6},${y - 3} L${x},${y - 9} L${x - 6},${y - 4} L${x - 12},${y - 9} L${x - 17},${y - 3} Z" fill="${hair}"/>
  ${o.hat ? `<path d="M${x - 21},${y - 8} Q${x},${y - 34} ${x + 21},${y - 8} Z" fill="${o.hat}"/>${RR(x - 4, y - 12, 30, 6, o.hat, { r: 3, flat: 1 })}` : ""}
  </g>
  <ellipse cx="${x - 7}" cy="${y + 3}" rx="3.6" ry="4.6" fill="${C.dark}"/><ellipse cx="${x + 7}" cy="${y + 3}" rx="3.6" ry="4.6" fill="${C.dark}"/>
  ${CI(x - 6, y + 1.2, 1.4, "#ffffff")}${CI(x + 8, y + 1.2, 1.4, "#ffffff")}
  <ellipse cx="${x - 13}" cy="${y + 10}" rx="4" ry="2.4" fill="#ff8f9e" opacity=".75"/><ellipse cx="${x + 13}" cy="${y + 10}" rx="4" ry="2.4" fill="#ff8f9e" opacity=".75"/>
  ${o.mood === "o" ? `<ellipse cx="${x}" cy="${y + 12}" rx="2.6" ry="3" fill="#b03a48"/>` : `<path d="M${x - 4},${y + 10} Q${x},${y + 14.5} ${x + 4},${y + 10}" stroke="#7a2e38" stroke-width="1.8" fill="#ff9aa8" stroke-linecap="round"/>`}`;
};
const BUBBLE = (x, y, w, h, s, tx, ty, o = {}) => `<g filter="url(#fSh)"><polygon points="${tx},${ty} ${x + w * 0.3},${y + h - 1} ${x + w * 0.3 + 14},${y + h - 1}" fill="${o.f || "#ffffff"}" stroke="#d1d1d6" stroke-width="1.5"/>${RR(x, y, w, h, o.f || "#ffffff", { r: 14, flat: 1, s: "#d1d1d6", sw: 1.5 })}<polygon points="${tx},${ty - 3} ${x + w * 0.3 + 1.5},${y + h - 2} ${x + w * 0.3 + 12.5},${y + h - 2}" fill="${o.f || "#ffffff"}"/></g>${T(x + w / 2, y + h / 2 + 5, s, { fill: o.c || C.dark, size: o.size || 14, bold: true, mono: o.mono })}`;
const CHIP = (x, y, s, col = C.y) => { const w = s.length * 13 + 22; return `${RR(x - w / 2, y - 15, w, 24, "#1c1c1e0d", { r: 12, flat: 1 })}${T(x, y + 2, s, { size: 12, fill: col, bold: true })}`; };
const SVG = (inner, h = 210, bg = "gBg") => `<svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${DEFS}<rect x="0" y="0" width="340" height="${h}" rx="16" fill="url(#${bg})"/><rect x="0" y="0" width="340" height="${h}" rx="16" fill="url(#pDots)"/>${inner}</svg>`;
const SVGB = (inner, h = 210) => SVG(inner, h, "gBg2");

const ANALOGY_FIG = {
/* 0 聽話的店員照清單做事 */
0: SVG(`${PERSON(70, 70, C.fg, { hat: C.fr })}${T(70, 145, "超聽話的新店員", { size: 12, fill: C.dim })}
${RR(150, 22, 170, 150, "#fffbe6", { r: 6 })}${T(235, 46, "工作清單", { fill: C.dark, bold: true })}
${[["1. 開燈", 0], ["2. 掃地", 1], ["3. 排牛奶", 2]].map(([s, i]) => `${RR(165, 60 + i * 34, 140, 26, i === 0 ? C.fy : "#f0ebd0", { r: 5, flat: 1 })}${T(178, 78 + i * 34, s, { fill: C.dark, anchor: "start" })}`).join("")}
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
  const cells = (y, list) => { let x = 20, h = ""; for (const [ch, wide, bad] of list) { const w = wide ? 30 : 17; h += RR(x, y, w - 2, 26, bad ? C.lr : "#ffffff", { r: 3, s: bad ? C.r : "#c7c7cc", sw: 1, flat: 1 }) + T(x + (w - 2) / 2, y + 18, ch, { size: 14, fill: bad ? C.r : C.txt, mono: true }); x += w; } return h; };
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
2: SVG(`${PERSON(55, 85, C.fb)}${RR(80, 92, 30, 12, C.line, { r: 6 })}${CI(114, 98, 8, C.dim)}
${T(55, 165, "你寫 print(...)", { size: 12, fill: C.dim })}
${AR(130, 98, 175, 98)}
<polygon points="185,80 205,80 235,58 235,138 205,116 185,116" fill="${C.o}"/>
<path d="M248,78 Q262,98 248,118" stroke="${C.o}" stroke-width="3" fill="none"/><path d="M260,66 Q282,98 260,130" stroke="${C.o}" stroke-width="3" fill="none"/>
${BUBBLE(190, 150, 130, 34, "歡迎光臨", 215, 140)}
${T(170, 28, 'print("歡迎光臨")', { mono: true, fill: C.y, size: 16, bold: true })}`),
/* 3 儀表板警示燈 */
3: SVG(`${RR(20, 40, 300, 120, C.card, { r: 60 })}${CI(110, 100, 46, C.card, { s: C.line })}${LN(110, 100, 135, 75, C.r, 3)}${T(110, 135, "km/h", { size: 11, fill: C.dim })}
${CI(230, 85, 18, C.lr, { s: C.r })}${T(230, 92, "!", { size: 22, fill: C.r, bold: true })}${T(230, 128, "警示燈", { size: 12, fill: C.r })}
${T(170, 26, "錯誤訊息 = 警示燈：告訴你哪裡要檢查", { size: 13, fill: C.y })}
${T(170, 185, "line 3 → 在第 3 行　　NameError → 名字打錯", { size: 12, fill: C.dim })}`),
/* 4 食譜 + 鉛筆筆記 */
4: SVG(`${RR(30, 25, 190, 160, "#fffbe6", { r: 6 })}${T(125, 50, "番茄炒蛋", { fill: C.dark, bold: true })}
${T(48, 80, "1. 打蛋", { fill: C.dark, anchor: "start" })}${T(48, 108, "2. 加鹽", { fill: C.dark, anchor: "start" })}${T(48, 136, "3. 下鍋炒", { fill: C.dark, anchor: "start" })}
${T(120, 108, "# 上次太鹹", { fill: "#7a7a7a", anchor: "start", size: 13, mono: true })}
<g transform="rotate(35 280 90)">${RR(270, 30, 14, 110, C.fy, { r: 3 })}<polygon points="270,140 284,140 277,158" fill="${C.skin}"/></g>
${T(280, 190, "鉛筆筆記：不是步驟", { size: 12, fill: C.dim })}${T(125, 175, "電腦只做 1、2、3，跳過筆記", { size: 11, fill: "#555" })}`),
/* 5 寄物櫃 */
5: SVG(`${[["price", "35"], ["name", '"Seb"'], ["coins", "10"]].map(([n, v], i) => `${RR(25 + i * 102, 40, 90, 110, C.lb, { r: 8, s: C.b })}${RR(35 + i * 102, 30, 70, 22, C.r, { r: 6 })}${T(70 + i * 102, 46, n, { fill: C.dark, mono: true, bold: true, size: 13 })}${CI(102 + i * 102, 138, 3, C.dim)}${T(70 + i * 102, 105, v, { fill: C.y, mono: true, size: 18, bold: true })}`).join("")}
${T(170, 22, "變數 = 貼著名字的寄物櫃，一格放一樣東西", { size: 12, fill: C.dim })}
${T(170, 185, "price = 40  →  35 拿出來，換成 40", { mono: true, size: 13, fill: C.y })}`),
/* 6 商品分區 */
6: SVG(`${[["文字 str", '"茶葉蛋"', C.p], ["整數 int", "12", C.g], ["小數 float", "0.5", C.o], ["真假 bool", "True", C.b]].map(([n, v, c], i) => `${RR(14 + i * 80, 35, 72, 120, C.card, { r: 10, s: c })}${T(50 + i * 80, 58, n, { size: 11, fill: c, bold: true })}${T(50 + i * 80, 105, v, { size: v.length > 4 ? 12 : 15, fill: C.txt, mono: true, bold: true })}`).join("")}
${T(170, 22, "資料像商品一樣分區擺放", { size: 13, fill: C.dim })}${T(170, 182, '"12" 是標籤上的字　12 才是真的數量', { size: 12, fill: C.y })}`),
/* 7 便當與零錢 */
7: SVG(`${[0, 1].map(i => `${RR(30 + i * 75, 55, 62, 44, C.o, { r: 8 })}${RR(36 + i * 75, 61, 50, 32, "#fff2dc", { r: 5 })}${T(61 + i * 75, 83, "35元", { fill: C.dark, size: 12, bold: true })}`).join("")}
${[0, 1, 2].map(i => CI(225 + i * 26, 78, 11, C.fy, { s: C.o, sh: 1 })).join("")}${T(251, 112, "剩 30 元", { size: 12, fill: C.y })}
${T(98, 125, "買得起 2 個", { size: 12, fill: C.o })}
${T(170, 30, "100 元，便當一個 35 元", { size: 13, fill: C.dim })}
${T(98, 165, "100 // 35 = 2", { mono: true, fill: C.o, size: 15, bold: true })}${T(251, 165, "100 % 35 = 30", { mono: true, fill: C.y, size: 15, bold: true })}
${T(98, 188, "（能買幾個）", { size: 11, fill: C.dim })}${T(251, 188, "（剩多少）", { size: 11, fill: C.dim })}`),
/* 8 店員問問題 + 便條紙 */
8: SVG(`${PERSON(60, 80, C.fg, { hat: C.fr })}${BUBBLE(18, 14, 110, 34, "要幾杯？", 58, 62)}
${PERSON(180, 80, C.fp)}${BUBBLE(160, 14, 70, 34, "3", 178, 62, { size: 18 })}
${AR(205, 110, 245, 110)}
${RR(250, 70, 75, 75, C.fy, { r: 4 })}${T(287, 92, "cups", { fill: C.dark, mono: true, size: 12 })}${T(287, 125, '"3"', { fill: C.dark, mono: true, size: 22, bold: true })}
${T(170, 175, "便條紙上寫的永遠是「字」", { size: 13, fill: C.y })}${T(170, 197, "要算錢 → 先用 int() 變成數字", { size: 12, fill: C.dim })}`),
/* 9 填空考卷 */
9: SVG(`${RR(40, 28, 260, 110, "#fffbe6", { r: 6 })}${T(60, 62, "我叫", { fill: C.dark, anchor: "start", size: 16 })}${RR(100, 44, 70, 26, "#e8f7ff", { r: 4, s: C.b })}${T(135, 62, "{name}", { fill: "#0a6aa1", mono: true, size: 13 })}
${T(178, 62, "，今年", { fill: C.dark, anchor: "start", size: 16 })}${RR(232, 44, 52, 26, "#e8f7ff", { r: 4, s: C.b })}${T(258, 62, "{age}", { fill: "#0a6aa1", mono: true, size: 13 })}
${T(60, 112, "f", { fill: C.r, anchor: "start", size: 28, bold: true, mono: true })}${T(82, 110, "← 寫在最前面：這是填空考卷", { fill: "#555", anchor: "start", size: 12 })}
${AR(170, 145, 170, 168)}${T(170, 192, "我叫Seb，今年30歲", { fill: C.g, size: 16, bold: true })}`),
/* 10 18 歲門檻 */
10: SVG(`${RR(150, 30, 40, 40, C.card, { r: 20, s: C.y })}${T(170, 56, "18+", { fill: C.y, size: 13, bold: true })}
<polygon points="170,80 230,110 170,140 110,110" fill="${C.ly}" stroke="${C.y}" stroke-width="2"/>${T(170, 106, "age >= 18", { mono: true, size: 12, fill: C.txt })}${T(170, 124, "?", { size: 14, fill: C.y, bold: true })}
${LN(110, 110, 60, 110, C.g)}${LN(60, 110, 60, 145, C.g)}${T(85, 102, "成立", { size: 12, fill: C.g })}${RR(10, 148, 100, 34, C.lg, { s: C.g })}${T(60, 170, "可以購買", { fill: C.g, bold: true })}
${LN(230, 110, 280, 110, C.r)}${LN(280, 110, 280, 145, C.r)}${T(255, 102, "不成立", { size: 12, fill: C.r })}${RR(230, 148, 100, 34, C.lr, { s: C.r })}${T(280, 170, "不能購買", { fill: C.r, bold: true })}
${T(170, 200, "if 就是店員心裡的這條規定", { size: 12, fill: C.dim })}`),
/* 11 編號置物櫃 */
11: SVG(`${["牛奶", "麵包", "蛋"].map((v, i) => `${RR(30 + i * 98, 50, 86, 90, C.lb, { r: 8, s: C.b })}${T(73 + i * 98, 103, v, { size: 17, fill: C.y, bold: true })}${RR(48 + i * 98, 150, 50, 26, C.r, { r: 13 })}${T(73 + i * 98, 168, String(i), { fill: C.dark, bold: true, mono: true })}`).join("")}
${T(170, 30, 'shop = ["牛奶", "麵包", "蛋"]', { mono: true, size: 14, fill: C.txt })}${T(170, 198, "編號從 0 開始：shop[0] 是牛奶", { size: 12, fill: C.r })}`),
/* 12 盤點貨架 */
12: SVG(`${RR(20, 100, 300, 8, C.line, { r: 2 })}${[0, 1, 2, 3].map(i => `${RR(40 + i * 70, 58, 44, 42, [C.o, C.p, C.g, C.b][i], { r: 6 })}${T(62 + i * 70, 52, `第${i + 1}圈`, { size: 11, fill: i < 2 ? C.g : C.dim })}${i < 2 ? T(62 + i * 70, 84, "✓", { size: 20, fill: C.dark, bold: true }) : ""}`).join("")}
${PERSON(202, 152, C.fg, { hat: C.fr })}${AR(202, 136, 202, 112)}
${T(170, 26, "for item in shelf：每一個都檢查一次", { size: 13, fill: C.y })}${T(70, 175, "已檢查", { size: 12, fill: C.g })}${T(290, 175, "還沒", { size: 12, fill: C.dim })}`),
/* 13 補貨到滿 */
13: SVG(`${RR(40, 40, 120, 140, C.card, { r: 6, s: C.line })}${[0, 1, 2].map(i => RR(50, 150 - i * 26, 100, 22, C.o, { r: 4 })).join("")}${[3, 4].map(i => RR(50, 150 - i * 26, 100, 22, "none", { r: 4, s: C.dim, sw: 1.5 })).join("")}
${T(100, 28, "貨架（最多 5 箱）", { size: 12, fill: C.dim })}
${PERSON(240, 88, C.fg)}${RR(222, 112, 36, 26, C.o, { r: 4 })}${AR(215, 125, 165, 90)}
${T(250, 175, "還沒滿 → 再搬一箱", { size: 12, fill: C.y })}${T(250, 197, "滿了 → 停止", { size: 12, fill: C.g })}`),
/* 14 飲料店按鈕 */
14: SVG(`${RR(25, 40, 110, 130, C.card, { r: 12, s: C.p })}${RR(45, 60, 70, 40, C.p, { r: 10 })}${T(80, 86, "珍奶", { fill: C.dark, bold: true })}${T(80, 125, "def 珍奶(甜度):", { size: 10, fill: C.dim, mono: true })}${T(80, 150, "按一下就自動做", { size: 11, fill: C.dim })}
${AR(140, 105, 185, 105)}
<path d="M205,70 L285,70 L275,170 L215,170 Z" fill="#f6e7cf" stroke="${C.o}" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => CI(225 + i * 10, 158, 4, "#3b2a1a")).join("")}${LN(255, 50, 255, 100, C.r, 5)}
${T(245, 190, "return：把飲料交給客人", { size: 12, fill: C.y })}${T(170, 28, "設定一次，之後一直重複使用", { size: 12, fill: C.dim })}`),
/* 15 骰子與抽卡 */
15: SVG(`${RR(45, 55, 80, 80, "#ffffff", { r: 14, s: "#d1d1d6", sw: 1.5 })}${[[65, 75], [105, 75], [65, 95], [105, 95], [65, 115], [105, 115]].map(([x, y]) => CI(x, y, 6, C.dark)).join("")}${T(85, 165, "randint(1, 6)", { mono: true, size: 13, fill: C.y })}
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

/* ===== 課文圖解 ===== */
const KEY_ = (x, y, w, t, hl, h = 34) => `${RR(x, y, w, h, hl ? C.fy : "#ffffff", { r: 6, s: hl ? "#d4a800" : "#c7c7cc", sw: 1.2 })}${T(x + w / 2, y + h / 2 + 6, t, { size: 15, fill: C.dark, mono: true, bold: hl })}`;
const kbRow_ = (keys, y, hl, x0 = 6, w = 30, gap = 4) => keys.map((k, i) => KEY_(x0 + i * (w + gap), y, w, k, hl.includes(k))).join("");
const CODEBOX = (x, y, w, lines, o = {}) => `${RR(x, y, w, lines.length * 22 + 16, "#1c1c1e", { r: 10 })}${lines.map((l, i) => `${o.hl === i ? RR(x + 4, y + 8 + i * 22, w - 8, 22, "#5a4a10", { r: 4, flat: 1 }) : ""}${T(x + 12, y + 24 + i * 22, l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), { anchor: "start", mono: true, pre: true, size: 13, fill: o.colors && o.colors[i] || "#f2f2f7" })}`).join("")}`;
const DIAMOND = (cx, cy, w, h, label, sub) => `<polygon points="${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}" fill="${C.ly}" stroke="${C.y}" stroke-width="2" filter="url(#fSh)"/>${T(cx, cy + (sub ? -1 : 5), label, { mono: true, size: 12 })}${sub ? T(cx, cy + 15, sub, { size: 11, fill: C.y, bold: true }) : ""}`;
const BOX = (x, y, w, h, s, fill, stroke, o = {}) => `${RR(x, y, w, h, fill, { r: o.r ?? 10, s: stroke })}${T(x + w / 2, y + h / 2 + 5, s, { size: o.size || 13, bold: o.bold, mono: o.mono, fill: o.fill || C.txt })}`;

const BODY_FIG = {
/* 第0課：程式 → 執行 → 輸出 */
flow: SVGB(`${T(170, 26, "寫程式 → 按執行 → 看結果", { size: 14, bold: true })}
${CODEBOX(14, 46, 110, ['print("A")', 'print("B")'])}${T(69, 120, "① 程式碼", { size: 12, fill: C.b, bold: true })}${T(69, 138, "（你寫的）", { size: 11, fill: C.dim })}
${AR(130, 68, 160, 68, C.y)}
${RR(166, 40, 70, 56, "#e5e5ea", { r: 8 })}${RR(172, 46, 58, 38, "#1c1c1e", { r: 4, flat: 1 })}${T(201, 70, "Py", { fill: C.fb, bold: true, mono: true })}${RR(186, 96, 30, 8, "#c7c7cc", { r: 2, flat: 1 })}${T(201, 120, "② 執行", { size: 12, fill: C.y, bold: true })}${T(201, 138, "（電腦照著做）", { size: 11, fill: C.dim })}
${AR(242, 68, 268, 68, C.y)}
${RR(272, 46, 56, 56, "#111113", { r: 8 })}${T(300, 70, "A", { fill: "#f2f2f7", mono: true })}${T(300, 90, "B", { fill: "#f2f2f7", mono: true })}${T(300, 120, "③ 輸出", { size: 12, fill: C.g, bold: true })}${T(300, 138, "（畫面結果）", { size: 11, fill: C.dim })}
${CHIP(170, 172, "電腦一定從第 1 行開始，一行一行往下做", C.y)}`, 196),

/* 第1課：程式框示意 */
runbox: SVGB(`${RR(20, 20, 300, 150, "#1c1c1e", { r: 12 })}${T(36, 52, 'print("哈囉")', { anchor: "start", mono: true, fill: "#f2f2f7" })}
${[["執行", C.fb], ["逐步看", C.fy], ["改改看", "#f2f2f7"]].map(([t, c], i) => `${RR(20 + i * 100, 72, 100, 38, "#2a2a2d", { r: 0, flat: 1 })}${T(70 + i * 100, 96, t, { fill: c, bold: true })}`).join("")}
${RR(20, 110, 300, 60, "#111113", { r: 0, flat: 1 })}${T(36, 145, "哈囉", { anchor: "start", mono: true, fill: "#f2f2f7" })}
${CHIP(70, 194, "① 跑程式", C.b)}${CHIP(170, 194, "② 一行一行看", C.y)}${CHIP(270, 194, "③ 自己修改", C.dim)}${T(300, 148, "結果", { size: 12, fill: C.g, bold: true })}`, 214),

/* 第1課：iPhone 鍵盤 */
kb123: SVGB(`${RR(6, 6, 328, 158, "#d1d4db", { r: 10, flat: 1 })}
${kbRow_(["1","2","3","4","5","6","7","8","9","0"], 14, [], 12, 28, 4.2)}${kbRow_(["-","/",":",";","(",")","$","&amp;","@",'"'], 52, [":", "(", ")", '"'], 12, 28, 4.2)}
${KEY_(12, 90, 52, "#+=", true)}${kbRow_([".",",","?","!","'"], 90, ["'"], 78, 40, 6)}${KEY_(296, 90, 34, "⌫")}
${KEY_(12, 128, 52, "ABC")}${KEY_(70, 128, 30, "🌐")}${KEY_(106, 128, 170, "space")}${KEY_(282, 128, 48, "↵")}
${T(170, 186, "黃色＝寫程式常用的符號", { size: 12, fill: C.y, bold: true })}`, 198),
kbsym: SVGB(`${RR(6, 6, 328, 120, "#d1d4db", { r: 10, flat: 1 })}
${kbRow_(["[","]","{","}","#","%","^","*","+","="], 14, ["[", "]", "#", "*", "+", "="], 12, 28, 4.2)}${kbRow_(["_","\\","|","~","&lt;","&gt;","€","£","¥","•"], 52, ["_", "&lt;", "&gt;"], 12, 28, 4.2)}
${KEY_(12, 90, 52, "123")}${kbRow_([".",",","?","!","'"], 90, [], 78, 40, 6)}${KEY_(296, 90, 34, "⌫")}
${T(170, 150, "按「#+=」之後出現的符號", { size: 12, fill: C.y, bold: true })}`, 164),
pckb: SVGB(`${RR(6, 6, 328, 172, "#d1d4db", { r: 10, flat: 1 })}
${kbRow_(["`","1","2","3","4","5","6","7","8","9","0","-","="], 14, ["3", "8", "9", "0", "-", "="], 10, 22, 2.6)}
${KEY_(10, 52, 36, "Tab", true)}${kbRow_(["Q","W","E","R","T","Y","U","I","O","P","[","]"], 52, ["[", "]"], 49, 22, 2.6)}
${KEY_(10, 90, 42, "Caps")}${kbRow_(["A","S","D","F","G","H","J","K","L",";","'"], 90, [";", "'"], 55, 22, 2.6)}
${KEY_(10, 128, 54, "Shift", true)}${kbRow_(["Z","X","C","V","B","N","M",",",".","/"], 128, [",", ".", "/"], 67, 22, 2.6)}
${T(170, 198, "黃色＝寫程式常用的鍵", { size: 12, fill: C.y, bold: true })}`, 210),

/* 第3課：錯誤訊息怎麼讀 */
errmsg: SVGB(`${RR(14, 20, 312, 74, "#1c1c1e", { r: 10 })}
${T(26, 46, 'File "&lt;exec&gt;", line 1', { anchor: "start", mono: true, size: 13, fill: "#f2f2f7" })}
${T(26, 74, "NameError", { anchor: "start", mono: true, size: 13, fill: C.fr, bold: true })}${T(108, 74, ": name 'Print' is not defined", { anchor: "start", mono: true, size: 12, fill: "#f2f2f7" })}
${AR(150, 54, 150, 112, C.b)}${BOX(96, 114, 108, 32, "① 第幾行", C.lb, C.b, { bold: true, fill: C.b })}
${AR(60, 82, 40, 152, C.r)}${BOX(8, 154, 96, 32, "② 錯誤種類", C.lr, C.r, { bold: true, fill: C.r })}
${AR(240, 82, 262, 152, C.g)}${BOX(212, 154, 120, 32, "③ 原因", C.lg, C.g, { bold: true, fill: C.g })}
${T(170, 210, "先看最後一行，再看 line 幾", { size: 12, fill: C.dim })}`, 222),

/* 第5課：變數盒子 */
box: SVGB(`${[["name", '"Seb"', C.y], ["age", "30", C.g]].map(([n, v, c], i) => `${RR(36 + i * 150, 46, 120, 96, C.lb, { r: 12, s: C.b })}${RR(51 + i * 150, 30, 90, 30, C.fr, { r: 8 })}${T(96 + i * 150, 51, n, { mono: true, bold: true, size: 15 })}${T(96 + i * 150, 104, v, { mono: true, bold: true, size: 22, fill: c })}`).join("")}
${T(170, 172, "標籤＝變數名稱　　盒子裡＝裝的資料", { size: 12, fill: C.dim })}`, 188),

/* 第6課：型別轉換 */
convert: SVGB(`${BOX(18, 70, 90, 46, '"30"', C.lr, C.p, { mono: true, bold: true, size: 18, fill: C.p })}${T(63, 134, "文字 str", { size: 12, fill: C.p, bold: true })}
${BOX(232, 70, 90, 46, "30", C.lg, C.g, { mono: true, bold: true, size: 18, fill: C.g })}${T(277, 134, "整數 int", { size: 12, fill: C.g, bold: true })}
${CURVE(110, 80, 170, 40, 228, 80, C.g)}${CHIP(170, 40, "int(\"30\")", C.g)}
${CURVE(230, 108, 170, 150, 112, 108, C.p)}${CHIP(170, 158, "str(30)", C.p)}
${T(170, 196, "文字不能直接算，要先轉成數字", { size: 12, fill: C.dim })}`, 210),

/* 第7課：先乘除後加減 */
order: SVGB(`${T(170, 30, "2 + 3 * 4", { mono: true, size: 22, bold: true })}
${RR(150, 44, 60, 4, C.o, { r: 2, flat: 1 })}${T(250, 52, "先算乘法", { size: 12, fill: C.o, bold: true })}
${AR(180, 54, 180, 80, C.o)}${T(170, 104, "2 + 12", { mono: true, size: 22, bold: true })}
${AR(170, 114, 170, 138, C.b)}${T(250, 130, "再算加法", { size: 12, fill: C.b, bold: true })}${T(170, 164, "14", { mono: true, size: 26, bold: true, fill: C.g })}
${T(170, 196, "想先算加法？用括號：(2 + 3) * 4 = 20", { size: 12, fill: C.dim })}`, 210),

/* 第8課：input 流程 */
input: SVGB(`${PERSON(40, 60, C.fp)}${BUBBLE(4, 4, 70, 30, "30", 36, 44, { size: 16 })}
${AR(66, 82, 92, 82)}${BOX(96, 62, 76, 40, "input()", C.lb, C.b, { mono: true, bold: true, fill: C.b })}
${AR(176, 82, 196, 82)}${BOX(200, 62, 54, 40, '"30"', C.lr, C.p, { mono: true, bold: true, fill: C.p })}${T(227, 118, "文字", { size: 11, fill: C.p, bold: true })}
${AR(258, 82, 274, 82)}${BOX(278, 62, 48, 40, "30", C.lg, C.g, { mono: true, bold: true, fill: C.g })}${T(302, 118, "數字", { size: 11, fill: C.g, bold: true })}
${T(266, 54, "int()", { mono: true, size: 12, fill: C.g, bold: true })}
${CHIP(170, 160, "age = int(input(\"你幾歲？\"))", C.txt)}${T(170, 194, "從最裡面往外做：先 input，再 int，最後放進 age", { size: 11, fill: C.dim })}`, 208),

/* 第10課：if 流程 */
ifflow: SVGB(`${BOX(120, 12, 100, 30, "開始", C.card, "#c7c7cc", { r: 15 })}${AR(170, 42, 170, 58, C.line)}
${DIAMOND(170, 98, 170, 76, "score >= 60", "成立嗎？")}
${LN(85, 98, 46, 98, C.g)}${AR(46, 98, 46, 176, C.g)}${T(66, 90, "是", { size: 13, fill: C.g, bold: true })}
${LN(255, 98, 294, 98, C.r)}${AR(294, 98, 294, 176, C.r)}${T(274, 90, "否", { size: 13, fill: C.r, bold: true })}
${BOX(6, 180, 140, 38, "印出「及格」", C.lg, C.g, { bold: true, fill: C.g })}${BOX(194, 180, 140, 38, "印出「不及格」", C.lr, C.r, { bold: true, fill: C.r })}`, 232),

/* 第10課：縮排＝屬於誰 */
indent: SVGB(`${CODEBOX(14, 16, 312, ["if age >= 18:", '    print("可以買")', '    print("請出示證件")', 'print("謝謝光臨")'], { colors: ["#f2f2f7", C.fg, C.fg, "#f2f2f7"] })}
${RR(20, 50, 4, 44, C.fg, { r: 2, flat: 1 })}
${T(20, 140, "綠色那兩行前面空 4 格 → 屬於 if，條件成立才做", { size: 12, fill: C.g, anchor: "start", bold: true })}
${T(20, 164, "最後一行沒空格 → 不屬於 if，一定會做", { size: 12, fill: C.dim, anchor: "start" })}`, 180),

/* 第10課：elif 由上往下檢查 */
elif: SVGB(`${[["change > 3", "大漲"], ["change > 0", "小漲"], ["change == 0", "平盤"], ["else", "下跌"]].map(([c, r], i) => `${BOX(20, 14 + i * 46, 130, 34, c, i === 1 ? C.ly : "#ffffff", i === 1 ? C.y : "#c7c7cc", { mono: true, size: 12, bold: i === 1 })}${AR(154, 31 + i * 46, 196, 31 + i * 46, i === 1 ? C.g : "#c7c7cc")}${BOX(200, 14 + i * 46, 80, 34, r, i === 1 ? C.lg : C.card, i === 1 ? C.g : "#d1d1d6", { bold: i === 1, fill: i === 1 ? C.g : C.dim })}${i < 3 ? LN(85, 48 + i * 46, 85, 60 + i * 46, C.r, 2, "4 3") : ""}`).join("")}
${T(300, 31, "✗", { fill: C.r, bold: true })}${T(300, 77, "✓", { fill: C.g, bold: true })}${T(170, 210, "change = 1.5：第一個不成立往下，第二個成立就停", { size: 11, fill: C.dim })}`, 222),

/* 第11課：串列編號 */
list: SVGB(`${T(20, 28, "stocks =", { anchor: "start", mono: true, size: 14, fill: C.dim })}
${['"2330"', '"2317"', '"2454"'].map((t, i) => `${RR(20 + i * 104, 42, 94, 54, C.lb, { r: 10, s: C.b })}${T(67 + i * 104, 75, t, { mono: true, size: 16, bold: true, fill: C.y })}${CHIP(67 + i * 104, 118, `[${i}]`, C.r)}${CHIP(67 + i * 104, 148, `[${i - 3}]`, C.dim)}`).join("")}
${T(170, 178, "從左邊數從 0 開始；從右邊數從 -1 開始", { size: 12, fill: C.dim })}`, 192),

/* 第12課：for 每圈換一個 */
loop: SVGB(`${['"2330"', '"2317"', '"2454"'].map((t, i) => `${RR(18 + i * 106, 16, 92, 38, C.lb, { r: 8, s: C.b })}${T(64 + i * 106, 41, t, { mono: true, fill: C.y, bold: true })}${AR(64 + i * 106, 58, 64 + i * 106, 86, C.g)}${T(92 + i * 106, 76, `第${i + 1}圈`, { size: 11, fill: C.g, bold: true })}${RR(18 + i * 106, 90, 92, 54, C.lg, { r: 8, s: C.g })}${T(64 + i * 106, 112, "s 裝的是", { size: 11, fill: C.dim })}${T(64 + i * 106, 133, t, { mono: true, fill: C.y, bold: true })}`).join("")}
${T(170, 172, "for s in stocks：每一圈 s 自動換成下一個", { size: 12, fill: C.dim })}`, 186),

/* 第12課：range 數線 */
range: SVGB(`${LN(20, 70, 320, 70, C.line, 2)}${[0, 1, 2, 3, 4, 5, 6].map(n => `${LN(30 + n * 46, 64, 30 + n * 46, 76, C.line)}${T(30 + n * 46, 96, n, { mono: true, size: 14 })}`).join("")}
${[1, 2, 3, 4, 5].map(n => CI(30 + n * 46, 70, 9, C.fg, { sh: 1 })).join("")}${CI(30 + 6 * 46, 70, 9, "#ffffff", { s: C.r })}${LN(30 + 6 * 46 - 5, 65, 30 + 6 * 46 + 5, 75, C.r, 2)}
${T(170, 30, "range(1, 6)", { mono: true, size: 18, bold: true })}${T(170, 126, "從 1 開始，到 6「之前」停 → 1 2 3 4 5", { size: 12, fill: C.g, bold: true })}${T(170, 150, "（6 本身不包含）", { size: 11, fill: C.r })}`, 166),

/* 第13課：while 流程 */
whileflow: SVGB(`${DIAMOND(120, 56, 170, 70, "money < 2000", "成立嗎？")}
${AR(120, 92, 120, 120, C.g)}${T(134, 110, "是", { size: 12, fill: C.g, bold: true, anchor: "start" })}
${BOX(50, 122, 140, 40, "做一圈：錢 × 1.1", C.lg, C.g, { bold: true, fill: C.g, size: 12 })}
<path d="M50,142 Q14,142 14,90 Q14,56 34,56" stroke="${C.b}" stroke-width="2.5" fill="none"/><polygon points="36,56 26,51 26,61" fill="${C.b}"/>${T(12, 190, "做完回去再檢查", { size: 11, fill: C.b, anchor: "start" })}
${LN(205, 56, 262, 56, C.r)}${AR(262, 56, 262, 120, C.r)}${T(232, 48, "否", { size: 12, fill: C.r, bold: true })}
${BOX(214, 122, 100, 40, "離開迴圈", C.lr, C.r, { bold: true, fill: C.r })}`, 206),

/* 第14課：函式呼叫來回 */
call: SVGB(`${CODEBOX(14, 14, 150, ["def add(a, b):", "    return a + b", "", "x = add(3, 4)", "print(x)"], { hl: 3 })}
${CURVE(164, 92, 220, 70, 168, 36, C.y)}${T(232, 66, "① 跳進去", { size: 12, fill: C.y, bold: true, anchor: "start" })}${T(232, 84, "a=3, b=4", { size: 11, fill: C.dim, anchor: "start", mono: true })}
${CURVE(168, 54, 270, 110, 166, 100, C.g)}${T(232, 124, "② return 7", { size: 12, fill: C.g, bold: true, anchor: "start" })}${T(232, 142, "帶著結果跳回來", { size: 11, fill: C.dim, anchor: "start" })}
${T(170, 158, "③ x 收到 7，繼續往下執行", { size: 12, fill: C.b, bold: true })}`, 172),

/* 第15課：機率 */
prob: SVGB(`${T(170, 26, "random.random() 會給一個 0～1 之間的小數", { size: 12, fill: C.dim })}
${RR(20, 50, 90, 34, C.fr, { r: 0, flat: 1 })}${RR(110, 50, 210, 34, "#e5e5ea", { r: 0, flat: 1 })}${RR(20, 50, 300, 34, "none", { r: 6, s: "#8e8e93", sw: 1.5, flat: 1 })}
${T(65, 72, "30%", { bold: true, fill: C.dark })}${T(215, 72, "70%", { bold: true, fill: C.dim })}
${T(20, 104, "0", { mono: true })}${T(110, 104, "0.3", { mono: true })}${T(320, 104, "1", { mono: true })}
${T(65, 130, "< 0.3 → 爆擊！", { size: 12, fill: C.r, bold: true })}${T(215, 130, "其他 → 普通攻擊", { size: 12, fill: C.dim })}
${CHIP(170, 162, "if random.random() < 0.3:", C.txt)}`, 180),

/* 第16課：剪刀石頭布關係 */
rps: SVGB(`${[["剪刀", 170, 40, C.fr], ["布", 270, 160, C.fb], ["石頭", 70, 160, C.fo]].map(([t, x, y, c]) => `${CI(x, y, 30, c, { sh: 1 })}${T(x, y + 5, t, { bold: true })}`).join("")}
${AR(198, 62, 248, 130, C.g)}${T(240, 92, "剪刀贏布", { size: 11, fill: C.g, bold: true, anchor: "start" })}
${AR(240, 160, 102, 160, C.g)}${T(170, 182, "布贏石頭", { size: 11, fill: C.g, bold: true })}
${AR(92, 130, 142, 62, C.g)}${T(100, 92, "石頭贏剪刀", { size: 11, fill: C.g, bold: true, anchor: "end" })}
${T(170, 205, "箭頭指向誰，就是打贏誰", { size: 12, fill: C.dim })}`, 216),

/* 第17課：戰鬥畫面 */
battle: SVGB(`${PERSON(70, 70, C.fb, { hat: C.fy })}${T(70, 140, "勇者", { size: 12, bold: true })}
${RR(30, 150, 80, 10, "#e5e5ea", { r: 5, flat: 1 })}${RR(30, 150, 56, 10, C.fg, { r: 5, flat: 1 })}${T(70, 176, "HP 21/30", { size: 11, mono: true })}
<path d="M240,95 Q240,45 270,45 Q300,45 300,95 Q300,118 270,118 Q240,118 240,95 Z" fill="#9be38a" filter="url(#fSh)"/>${CI(259, 78, 4, C.dark)}${CI(281, 78, 4, C.dark)}<path d="M262,94 Q270,100 278,94" stroke="${C.dark}" stroke-width="2" fill="none"/>
${T(270, 140, "史萊姆", { size: 12, bold: true })}${RR(230, 150, 80, 10, "#e5e5ea", { r: 5, flat: 1 })}${RR(230, 150, 30, 10, C.fr, { r: 5, flat: 1 })}${T(270, 176, "HP 6/15", { size: 11, mono: true })}
${AR(110, 80, 228, 80, C.r)}${T(170, 70, "攻擊 7！", { size: 13, fill: C.r, bold: true })}
${T(170, 200, "每一回合：你行動 → 敵人行動 → 檢查血量", { size: 12, fill: C.dim })}`, 212),

/* 第18課：學習路線 */
road: SVGB(`${[["Python 基礎", "本站課程", C.fg], ["class 類別", "整理角色資料", C.fb], ["pygame", "有畫面的遊戲", C.fo], ["自己的作品", "貪食蛇、射擊…", C.fp]].map(([a, b, c], i) => `${RR(14 + i * 80, 150 - i * 34, 74, 34 + i * 34, c, { r: 8 })}${T(51 + i * 80, 140 - i * 34, a, { size: 12, bold: true })}${T(51 + i * 80, 172 - i * 34 + i * 34, b, { size: 10, fill: C.dark })}`).join("")}
${T(211, 206, "↑ 你在這裡", { size: 12, fill: C.g, bold: true })}`, 216),
};
