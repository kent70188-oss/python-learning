/* ===== 課文圖解（v4.2） =====
   水彩底圖（art/bgN.webp）＋細線條、半透明面板的 SVG。
   人物用像素小人（照插畫女主角設計），用字元圖畫出來，改字就能改圖。 */
const { BODY_FIG, PIXEL } = (() => {
const INK = "#14303d", SUB = "#54707c", TEAL = "var(--dT,#1f9d98)", DEEP = "var(--dD,#0b6b68)", RED = "#e8594c", REDT = "#c03a2f", GOLD = "#f6c453", SKY = "#5fb6cf", PUR = "#8f5fd6";
const SANS = `-apple-system,"PingFang TC","Noto Sans TC",sans-serif`, MONO = `"SF Mono",Menlo,Consolas,"PingFang TC",monospace`;
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* 文字：a 對齊（m 置中、s 靠左、e 靠右） */
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" xml:space="preserve" font-family='${o.mono ? MONO : SANS}' font-size="${o.z || 14}" font-weight="${o.w || 600}" fill="${o.c || INK}" text-anchor="${{ s: "start", e: "end" }[o.a] || "middle"}"${o.op ? ` opacity="${o.op}"` : ""}>${o.raw ? s : e(s)}</text>`;
const M = (x, y, s, o = {}) => T(x, y, s, { mono: 1, ...o });
/* 程式碼上色 */
const HL = s => s.replace(/("[^"]*")|(#.*)|\b(def|return|if|else|elif|while|for|in|class|True|try|except)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()|([^"#\w]+|\w+)/g, (m, str, com, kw, num, fn) => { const c = str ? "#ffd98a" : com ? "#8fa9b3" : kw ? "#ff9d92" : num ? "#ffc48a" : fn ? "#7fe0d8" : "#eaf6f5"; return `<tspan fill="${c}">${e(m)}</tspan>`; });
const C = (x, y, s, o = {}) => T(x, y, HL(s), { mono: 1, a: "s", raw: 1, z: 13.5, ...o });
/* 面板 */
const card = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${o.f || "url(#gw)"}" stroke="${o.st || "#14303d"}" stroke-opacity="${o.so ?? .22}" stroke-width="${o.sw || 1.1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.flat ? "" : ' filter="url(#sh)"'}${o.op ? ` opacity="${o.op}"` : ""}/>`;
const dark = (x, y, w, h, r = 10) => `${card(x, y, w, h, { f: "url(#gd)", r, so: .5 })}<path d="M${x + r},${y + 1} h${w - 2 * r}" stroke="#fff" stroke-opacity=".28"/>`;
const tint = (x, y, w, h, g, o = {}) => card(x, y, w, h, { f: `url(#g${g})`, so: .12, ...o });
const num = (x, y, n, g = "t") => `<circle cx="${x}" cy="${y}" r="10" fill="url(#g${g})" filter="url(#sh)"/>${T(x, y + 4.4, n, { z: 12.5, w: 800, c: g === "y" ? INK : "#fff" })}`;
const tick = (x, y, ok, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g${ok ? "t" : "r"})" filter="url(#sh)"/><path d="${ok ? `M${x - 4},${y} l3,3.4 l5.4,-6.6` : `M${x - 3.2},${y - 3.2} l6.4,6.4 m0,-6.4 l-6.4,6.4`}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const line = (d, c = INK, w = 1.4, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const ar = (d, c = "t") => `<path d="${d}" fill="none" stroke="${{ t: TEAL, r: RED, y: "#d99a1c", g: "#8aa2ab" }[c]}" stroke-width="2.4" stroke-linecap="round" marker-end="url(#a${c})"/>`;
const pill = (x, y, s, g = "t", o = {}) => { const w = o.wd || [...s].reduce((n, c) => n + (c > "\u2e80" ? 12.5 : 7.6), 18); return `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="24" rx="12" fill="url(#g${g})" filter="url(#sh)"/>${T(x, y + 4.5, s, { z: 12.5, w: 700, c: g === "y" || g === "w" ? INK : "#fff", mono: o.mono })}`; };
const dots = (x, y) => [RED, GOLD, "#57c9a8"].map((c, i) => `<circle cx="${x + i * 11}" cy="${y}" r="3.2" fill="${c}"/>`).join("");
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 L2.6,5Z" fill="${c}"/></marker>`;
const DEFS = `<defs>${grad("gw", "#ffffff", "#f1faf9")}${grad("gd", "var(--dn1,#1f4656)", "var(--dn2,#0e2530)")}${grad("gt", "var(--d1,#34bdb4)", "var(--d2,#168b87)")}${grad("gr", "#f47c6e", "#d94638")}${grad("gy", "#ffe19a", "#f3bb45")}${grad("gs", "var(--ds1,#8ad3e3)", "var(--ds2,#4aa5c0)")}${grad("gm", "var(--dm1,#e2f6f3)", "var(--dm2,#c4ebe6)")}${grad("gp", "#fdeae6", "#f9cfc7")}${grad("gk", "#ffffff", "#dfeaed")}
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="2" flood-color="#0b3a46" flood-opacity=".22"/></filter>${mk("at", TEAL)}${mk("ar", RED)}${mk("ay", "#d99a1c")}${mk("ag", "#8aa2ab")}</defs>`;

/* ===== 像素小人（照插畫女主角設計）＝字元圖：一個字＝一格 ===== */
const PAL = { K: "#14303d", W: "#fbfeff", H: "#b9dde4", T: "#4fbdb9", S: "#ffe2d1", R: "#f8a598", E: "#0d6f7a", e: "#45d6ce", M: "#d9574a", w: "#ffffff", s: "#cfe4e9", A: "#22a7a1", a: "#14736f", r: "#e8594c", B: "#33475a", G: "#5fd3c6", g: "#33a79c", L: "#d6fbf5", Y: "#f6c453", y: "#b9832a", I: "#dff3f7" };
const HEAD = ["......KKKKKKKK......", "....KKWWWWWWWWKK....", "...KWWWWWWWWWWWWK...", "..KWWWWWWWWWWWWWWK..", "..KWWWHWWWWWWHWWWK..", ".KWWWWHWWHWWWWHWWWK.", ".KWWWHWWWHWWHWWHWWK.", ".KWWHSHWHSSHWHSHWWK."];
const EYES = { open: [".KWHSKKSSSSSSKKSHWK.", ".KWHSeESSSSSSEeSHWK.", ".KWHSeESSSSSSEeSHWK."], happy: [".KWHSSSSSSSSSSSSHWK.", ".KWHSSKSSSSSSKSSHWK.", ".KWHSKSKSSSSKSKSHWK."] };
const JAW = o => [".KWHRRSSSSSSSSRRHWK.", o ? ".KWWTSSSKMMKSSSTWWK." : ".KWWTSSSSMMSSSSTWWK.", o ? "..KWTKSSSMMSSSKTWK.." : "..KWTKSSSSSSSSKTWK..", "..KHTKKKrrrrKKKTHK.."];
const BODY = { stand: ["...KKwwwArrAwwwKK...", "...KwwwwAAAAwwwwK...", "...KwsKAAAAAAKswK...", "...KSKKAAAAAAKKSK...", "....K.KAaAAaAK.K...."], wide: ["KKKKwwwwArrAwwwwKKKK", "KSwwwwwwAAAAwwwwwwSK", "KKKKKKKAAAAAAKKKKKKK", "......KAAAAAAK......", "......KAaAAaAK......"], reach: ["...KKwwwArrAwwwwKKKK", "...KwwwwAAAAwwwwwwSK", "...KwsKAAAAAAKKKKKKK", "...KSKKAAAAAAK......", "....K.KAaAAaAK......"] };
const LEGS = { stand: ["......KAAAAAAK......", "......KaaKKaaK......", "......KBBKKBBK......", "......KBBKKBBK......", "......KKK..KKK......"], jump: [".....KAAAAAAAAK.....", ".....KaaKKKKaaK.....", ".....KBBK..KBBK.....", ".....KBBK..KBBK.....", ".....KKK....KKK....."], w1: ["......KAAAAAAK......", ".....KaaKKKaaK......", "....KBBK..KBBK......", "....KKKK..KBBKK.....", "..........KKKK......"], w2: ["......KAAAAAAK......", "......KaaKKKaaK.....", "......KBBK..KBBK....", ".....KKBBK..KKKK....", "......KKKK.........."] };
const SLM = [".....KKKK.....", "...KKGGGGKK...", "..KGLLGGGGGK..", ".KGLLGGGGGGGK.", ".KGLGKGGGKGGK.", "KGGGGKGGGKGGGK", "KGGGGGGGGGGGGK", "KGGGGGKKGGGGgK", "KgGGGGGGGGGggK", ".KKKKKKKKKKKK."];
const SWORD = ["......KK", ".....KIK", "....KIK.", "...KIK..", "K.KIK...", "KYIK....", ".KYK....", "KyKYK...", "KK.KK..."];
const BOT = [".......YY.......", ".......KK.......", "..KKKKKKKKKKKK..", ".KIIIIIIIIIIIIK.", ".KIKKKKKKKKKKIK.", "KKIKKeKKKKeKKIKK", "KAIKKeKKKKeKKIAK", "KKIKKKKeeKKKKIKK", ".KIKKKKKKKKKKIK.", ".KIIIIIIIIIIIIK.", "..KKKKKKKKKKKK..", "...KAAAAAAAAK...", "..KKAAYAArAAKK..", ".KIKAAAAAAAAKIK.", "..KKKKKKKKKKKK..", "...KBBK..KBBK...", "...KKKK..KKKK..."];
/* 底部選單用的小道具 */
const PROP = {
  house: ["....K....", "...KrK...", "..KrrrK..", ".KrrrrrK.", "KKKKKKKKK", ".KIIyyIK.", ".KIIyyIK.", ".KKKKKKK."],
  book: ["KKKKKKKKKK", "KIIIKKIIIK", "KIyIKKIyIK", "KIIIKKIIIK", "KYYYYYYYYK", "KKKKKKKKKK"],
  pencil: ["......KK.", ".....KrrK", "....KYrrK", "...KYYYK.", "..KYYYK..", ".KYYYK...", ".KSYK....", ".KKK....."],
  sign: ["KKKKKKKKKKK", "KIIKIIIKIIK", "KIKIIIIIKIK", "KIKIIIIIKIK", "KIIKIIIKIIK", "KKKKKKKKKKK"],
  bang: ["KKKK", "KYYK", "KYYK", "KYYK", "KKKK", "KYYK", "KKKK"],
  gear: ["...K...", ".KKYKK.", ".KYYYK.", "KYYKYYK", ".KYYYK.", ".KKYKK.", "...K..."],
};
/* 把字元圖畫成像素：q 一格多大、pal 換色、flip 左右翻 */
const PX = (rows, x, y, q, o = {}) => { const by = {}, W = rows[0].length; rows.forEach((r, j) => { for (let i = 0; i < W;) { const c = r[i]; let n = 1; while (r[i + n] === c) n++; if (c !== ".") (by[c] = by[c] || []).push(`M${i},${j}h${n}v1h-${n}z`); i += n; } }); return `<g transform="translate(${x} ${y}) scale(${o.flip ? -q : q} ${q})${o.flip ? ` translate(${-W} 0)` : ""}" shape-rendering="crispEdges">${Object.entries(by).map(([c, d]) => `<path fill="${(o.pal || {})[c] || ("TEeAarGgLHs".includes(c) ? `var(--p${c},${PAL[c]})` : PAL[c])}" d="${d.join("")}"/>`).join("")}</g>`; };
/* 底部選單的小人：每個主題一套造型。pal 換色、over 疊在女主角身上的配件（列號: 字元圖）、其餘是夥伴和道具 */
const SKIN = {
  light: { pal: {}, over: {}, err: [SLM, 4, 12, 1.4], set: [BOT, 2, 7, 1.1], prop: PROP },
  dark: {
    pal: { K: "#1a1013", W: "#fdf7f6", H: "#d3bfc0", T: "#a98f93", E: "#8e1220", e: "#ff5a5f", w: "#54464c", s: "#3c3136", A: "#54464c", a: "#2f262a", r: "#e2303f", M: "#96182a", N: "#54464c", B: "#6b1a28", I: "#fff1ea", Y: "#f0c27a", y: "#a87b35" },
    over: { 0: "....KKNNNNNNNKK.....", 1: "...KNNNNNNNNNNNK....", 2: "..KNNNNNNNNNNNNNK...", 3: ".KKrrrrrrrrrrrrrrKK.", 14: "...KrrrrrrrrrrrrKKK.", 15: "...KMrrrrrrrrrrMrrrK", 16: "....KKMrrMKKKKKMrrrK", 17: ".......KrrK....KMrrK", 18: ".......KMMK.....KKK." },
    err: [["....KKKKKK....", "..KKWWWWWWKK..", ".KWWWWWWWWWWK.", ".KWWWWWWWWWWK.", "KWWrrWWWWrrWWK", "KWWrrWWWWrrWWK", "KWWWWWKKWWWWWK", "KWWWWWKKWWWWWK", "KWWWWWWWWWWWWK", "KWHWWWHHWWWHWK", "KHKHHKKKKHHKHK", ".K.KK....KK.K."], 2, 9, 1.4],
    set: [["KK........KK..", "KNK......KNK..", "KNNKKKKKKNNK..", "KNNNNNNNNNNK..", "KNYYNNNNYYNK..", "KNYKNNNNKYNK..", "KNNNNrrNNNNK..", ".KKNNNNNNKK.KK", "..KrrrrrrK.KNK", "..KNNYYNNK.KNK", ".KNNNNNNNNKNNK", ".KNNNNNNNNNNK.", ".KWWKNNKWWNK..", ".KKKKKKKKKK..."], 1, 7, 1.35],
    prop: {
      house: ["KKKKKKKKKKK", "KrrrrrrrrrK", ".KKrKKKrKK.", ".KrrrrrrrK.", ".KKrKKKrKK.", "..KrK.KrK..", "..KrK.KrK..", "..KrK.KrK..", "..KKK.KKK.."],
      book: ["KKKKKKKKKK", "KrrrrrrrrK", "KrrYYYYrrK", "KrrYrrYrrK", "KrrYYYYrrK", "KrrrrrrrrK", "KIIIIIIIIK", "KKKKKKKKKK"],
      pencil: ["......KK.", ".....KWWK", "....KWWrK", "...KWWrK.", "..KWWrK..", "..KWrK...", ".KYKK....", "KYK......", "KK......."],
      sign: ["KYKKKKKKKYK", "KYIIKIKIIYK", "KYIKIIIKIYK", "KYIKIIIKIYK", "KYIIKIKIIYK", "KYKKKKKKKYK"],
      bang: ["KKKK", "KrrK", "KrrK", "KrrK", "KKKK", "KrrK", "KKKK"], gear: PROP.gear,
    },
  },
  cyber: {
    pal: { K: "#05080e", W: "#f2fdff", H: "#9fe6f2", T: "#ff5c9a", E: "#0a6a86", e: "#2de2ee", w: "#46566f", s: "#33415a", A: "#46566f", a: "#2a3549", r: "#fcee21", M: "#ff2e63", N: "#46566f", B: "#1f9fb0", Y: "#fcee21", y: "#a59a00", c: "#2de2ee", d: "#0b5566", V: "#19c9dc", I: "#f2fdff" },
    over: { 0: "......YYYYYYYY......", 1: "....YY........YY....", 2: "...Y............Y...", 7: "KKK..............KKK", 8: "KYK.KKKKKKKKKKKK.KYK", 9: "KcK.VVWVVVVVVVVV.KcK", 10: "KcK.VWVVVVVVVVVV.KcK", 11: "KYK.KKKKKKKKKKKK.KYK", 12: "KKK..............KKK", 14: "....KYYYYYYYYYYK....", 16: "....Y....cc.........", 17: "....Y....cc.........", 18: ".........cc.........", 19: ".........cc........." },
    lift: { 5: "....KKKKKKKKKKKK....", 6: "....VVWVVVVVVVVV....", 7: "KKK.KKKKKKKKKKKK.KKK", 8: "KYK..............KYK", 9: "KcK..............KcK", 10: "KcK..............KcK", 11: "KYK..............KYK" },
    err: [["....c....c....", ".....K..K.....", "...KKMMMMKK...", "K.KMMMMMMMMK.K", ".KMMccMMccMMK.", ".KMMccMMccMMK.", "KKMMMMMMMMMMKK", ".KMKcKccKcKMK.", ".KMMKKKKKKMMK.", "K.KMMMMMMMMK.K", "...KKMMMMKK...", "..K..K..K..K.."], 2, 9, 1.4],
    set: [["YYYYY......YYYYY", "..K..........K..", "..KKKKKKKKKKKK..", ".KNNNNNNNNNNNNK.", "KNNNKKKKKKKKNNNK", "KNNKcWccccccKNNK", "KNNKccccccccKNNK", "KNNNKKKKKKKKNNNK", ".KNNNYYNNYYNNNK.", "..KKKKKKKKKKKK..", "....cc....cc....", "....cc....cc....", ".....c....c....."], 1, 9, 1.15],
    prop: {
      house: ["....M....", "....K....", "..KKKKK..", "..KcNYK..", "..KNNNKKK", "..KYNcKcK", "..KNNNKNK", "..KcNYKYK", "..KKKKKKK"],
      book: ["KKKKKKKKKK", "KddddddddK", "KdcddcccdK", "KdccdddddK", "KdcddccddK", "KddddddddK", "KKKKKKKKKK"],
      pencil: ["......ccc", ".....cWc.", "....cWc..", "...cWc...", "..cWc....", ".KYK.....", "KYK......", "KK......."],
      sign: ["ccccccccccc", "cddWdddWddc", "cdWdddddWdc", "cdWdddddWdc", "cddWdddWddc", "ccccccccccc"],
      bang: ["KKKK", "KMMK", "KMMK", "KMMK", "KKKK", "KMMK", "KKKK"], gear: ["...K...", ".KKcKK.", ".KcccK.", "KccKccK", ".KcccK.", ".KKcKK.", "...K..."],
    },
  },
};
/* 穿上主題造型的女主角：先把配件疊到字元圖上，再畫 */
const DRESS = (sk, x, y, o = {}) => { const ov = { ...sk.over, ...(o.eye === "happy" ? sk.lift : {}) }, rows = [...HEAD, ...EYES[o.eye || "open"], ...JAW(o.o), ...BODY[o.arm || "stand"], ...LEGS[o.leg || "stand"]].map((r, j) => ov[j] ? [...r].map((c, i) => ov[j][i] === "." ? c : ov[j][i]).join("") : r); return PX(o.head ? rows.slice(0, 15) : rows, x, y, o.q || 1, { pal: sk.pal, flip: o.flip }); };
/* 圖解裡的女主角：三個主題各畫一份，用 CSS 只顯示目前主題那一份（指定 pal 的角色不換裝） */
const HERO = (x, y, q, o = {}) => o.pal ? PX([...HEAD, ...EYES[o.eye || "open"], ...JAW(o.o), ...BODY[o.arm || "stand"], ...LEGS[o.leg || "stand"]], x, y, q, o) : Object.entries(SKIN).map(([t, sk]) => `<g class="sk sk-${t}">${DRESS(sk, x, y, { ...o, q })}</g>`).join("");
const shade = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${(w * .18).toFixed(1)}" fill="#0b3a46" opacity=".22"/>`;
const MEI = { W: "#a9714f", H: "#7d4c33", T: "#5e3725", A: "#ee8d84", a: "#bf5a54", e: "#8a5a3a", E: "#43291b", r: "#f6c453" };
/* 一張圖解：高度、底圖編號、下方重點、內容 */
const D = (h, bg, cap, body) => `<div class="dg" style="--b:url(art/bg${bg}.webp);--bd:url(art/dark/bg${bg}.webp);--bc:url(art/cyber/bg${bg}.webp)"><svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${e(cap).replace(/"/g, "&quot;")}">${DEFS}${body}</svg><div class="dg-cap">${e(cap)}</div></div>`;
/* 鍵盤：* 開頭的鍵會標成黃色 */
const KB = (rows, y0, kh, z) => `${card(8, 10, 324, rows.length * (kh + 7) + 11, { f: "var(--dk,#d3e6ea)", so: .3, r: 13 })}` + rows.map((r, j) => { const tot = r.reduce((n, k) => n + (k[1] || 1), 0), u = (310 - (r.length - 1) * 4) / tot; let x = 15; return r.map(k => { const [s, w = 1] = k, hot = s[0] === "*" && s.length > 1, w2 = w * u, y = y0 + j * (kh + 7), t = hot ? s.slice(1) : s; const g = s === "" ? "" : `<rect x="${x.toFixed(1)}" y="${y}" width="${w2.toFixed(1)}" height="${kh}" rx="6" fill="url(#g${hot ? "y" : "k"})" stroke="#14303d" stroke-opacity=".2" filter="url(#sh)"/>${T((x + w2 / 2).toFixed(1), y + kh / 2 + z * .36, t, { z: t.length > 2 ? z * .74 : z, w: 600, mono: t.length < 3 })}`; x += w2 + 4; return g; }).join(""); }).join("");
const K = s => s.split(" ").map(k => { const m = k.match(/^(.+)~([\d.]+)$/); return m ? [m[1], +m[2]] : [k]; });

return {
/* 介面也會用到的像素角色 */
PIXEL: { HERO, PX, BOT, SLM, SKIN, DRESS, shade },
BODY_FIG: {
flow: D(156, 1, "電腦一定從第 1 行開始，一行一行往下做",
  `${dark(12, 20, 104, 66)}${dots(24, 32)}${C(22, 54, 'print("A")', { z: 13 })}${C(22, 74, 'print("B")', { z: 13 })}${ar("M122,53 L136,53", "r")}
  ${card(143, 18, 80, 56, { r: 8, f: "url(#gd)" })}${card(148, 23, 70, 46, { r: 5, f: "url(#gm)", flat: 1 })}${line("M176,74 L172,86 M190,74 L194,86 M164,87 L202,87", INK, 3)}<g transform="translate(183 46)"><circle r="13" fill="none" stroke="${TEAL}" stroke-width="5" stroke-dasharray="6.200 4" /><circle r="10" fill="url(#gt)"/><circle r="4" fill="#fff"/></g>
  ${ar("M230,53 L246,53", "r")}${dark(256, 20, 72, 66)}${M(292, 48, "A", { z: 17, c: "#fff" })}${M(292, 74, "B", { z: 17, c: "#fff" })}
  ${num(64, 107, 1, "s")}${num(183, 107, 2, "y")}${num(292, 107, 3)}${T(64, 134, "程式碼", { z: 15, w: 800 })}${T(183, 134, "執行", { z: 15, w: 800 })}${T(292, 134, "輸出", { z: 15, w: 800 })}${T(64, 150, "你寫的", { z: 12, c: SUB })}${T(183, 150, "電腦照著做", { z: 12, c: SUB })}${T(292, 150, "結果", { z: 12, c: SUB })}`),
runbox: D(214, 3, "想試什麼，就直接改程式再執行一次",
  `${dark(16, 14, 308, 150, 14)}${dots(32, 30)}${C(32, 62, 'print("哈囉")', { z: 17 })}<rect x="16.500" y="78" width="307" height="42" fill="#fff" fill-opacity=".1"/>
  ${pill(67, 99, "執行", "t", { wd: 82 })}${pill(170, 99, "逐步看", "y", { wd: 82 })}${pill(273, 99, "改改看", "w", { wd: 82 })}${T(32, 148, "哈囉", { a: "s", z: 16, c: "#fff" })}${T(308, 147, "← 結果在這裡", { a: "e", z: 12.5, c: "#a9d8d5" })}
  ${[["跑程式", 67], ["一行一行看", 170], ["自己修改", 273]].map(([t, x]) => `${line(`M${x},170 L${x},180`, "#bfe6e2", 1.4)}${T(x, 198, t, { z: 14, w: 800, c: "#fff" })}`).join("")}`),
kb123: D(180, 2, "黃色＝寫程式常用的符號", KB([K("1 2 3 4 5 6 7 8 9 0"), K('- / *: ; *( *) $ & @ *"'), K("*#+=~1.6 . , ? ! *' ⌫~1.6"), K("ABC~1.6 space~5 ↵~1.6")], 18, 33, 16)),
kbsym: D(140, 2, "按「#+=」之後出現的符號", KB([K("*[ *] { } *# % ^ ** *+ *="), K("*_ \\ | ~ *< *> € £ ¥ •"), K("123~1.6 . , ? ! ' ⌫~1.6")], 18, 33, 16)),
pckb: D(180, 4, "黃色＝寫程式常用的鍵", KB([K("` 1 2 *3 4 5 6 7 *8 *9 *0 *- *="), K("*Tab~1.6 Q W E R T Y U I O P *[ *]"), K("Caps~1.8 A S D F G H J K L *; *'"), K("*Shift~2.3 Z X C V B N M *, *. */")], 18, 33, 13)),
errmsg: D(170, 1, "先看最後一行，再看 line 幾",
  `${dark(10, 14, 320, 76, 12)}<rect x="131" y="25" width="60" height="24" rx="6" fill="${SKY}" fill-opacity=".45"/>${M(20, 42, 'File "<exec>",', { a: "s", z: 12.5, c: "#9db8c1" })}${M(161, 42, "line 1", { z: 13, c: "#fff", w: 700 })}
  <rect x="17" y="59" width="80" height="22" rx="6" fill="url(#gr)"/>${M(57, 74.500, "NameError", { z: 12.5, c: "#fff", w: 700 })}${M(102, 74, ": name 'Print' is not defined", { a: "s", z: 11.6, c: "#ffd98a" })}
  ${ar("M232,37 L198,37", "t")}${T(240, 42, "① 在第幾行", { a: "s", z: 13.5, c: "#a8ece6", w: 800 })}
  ${ar("M57,116 L57,87", "r")}${ar("M212,116 L212,87", "y")}${card(12, 120, 108, 36)}${T(66, 143, "② 錯誤種類", { w: 800, c: REDT })}${card(130, 120, 198, 36)}${T(229, 143, "③ 原因：沒有定義 Print", { w: 800, z: 14 })}`),
box: D(178, 4, "標籤＝變數名稱，盒子裡＝裝的資料",
  [["name", '"Seb"', 92, "r"], ["age", "30", 248, "t"]].map(([k, v, x, g]) => `<path d="M${x - 58},78 L${x - 40},58 L${x + 58},58 L${x + 40},78Z" fill="#a9743f" stroke="${INK}" stroke-opacity=".35"/>${card(x - 34, 20, 68, 62, { r: 7 })}${M(x, 54, v, { z: 18, w: 800 })}
  <path d="M${x - 58},78 L${x + 40},78 L${x + 40},160 L${x - 58},160Z" fill="url(#gbx)" stroke="${INK}" stroke-opacity=".4" filter="url(#sh)"/><path d="M${x + 40},78 L${x + 58},58 L${x + 58},138 L${x + 40},160Z" fill="#b98248" stroke="${INK}" stroke-opacity=".4"/>${pill(x - 9, 120, k, g, { mono: 1, wd: 70 })}`).join("") + `<defs>${grad("gbx", "#eec48d", "#d79f5f")}</defs>`),
convert: D(160, 2, "文字不能直接算，要先轉成數字",
  `${card(18, 46, 104, 66, { f: "url(#gp)" })}${M(70, 88, '"30"', { z: 27, w: 800, c: REDT })}${card(218, 46, 104, 66, { f: "url(#gm)" })}${M(270, 88, "30", { z: 30, w: 800, c: DEEP })}
  ${ar("M104,40 Q170,6 236,39", "t")}${ar("M236,118 Q170,152 104,119", "r")}${pill(170, 26, 'int("30")', "t", { mono: 1, wd: 92 })}${pill(170, 134, "str(30)", "r", { mono: 1, wd: 76 })}${T(46, 134, "文字 str", { z: 13, c: REDT, w: 800 })}${T(294, 134, "整數 int", { z: 13, c: DEEP, w: 800 })}`),
order: D(174, 1, "想先算加法？用括號：(2 + 3) * 4 = 20",
  `${card(40, 14, 260, 44)}<rect x="112" y="20" width="84" height="32" rx="8" fill="url(#gp)"/>${M(56, 43, "2 +", { a: "s", z: 21 })}${M(154, 43, "3 * 4", { z: 21, c: REDT, w: 800 })}${num(212, 36, 1, "r")}${T(228, 41, "先算乘法", { a: "s", z: 14, w: 800 })}
  ${ar("M154,60 L154,68", "r")}${card(40, 72, 260, 44)}${M(56, 101, "2 +", { a: "s", z: 21 })}${M(154, 101, "12", { z: 21, c: REDT, w: 800 })}${num(212, 94, 2, "s")}${T(228, 99, "再算加法", { a: "s", z: 14, w: 800 })}
  ${ar("M110,118 L110,126", "t")}${tint(40, 130, 260, 38, "t")}${M(110, 157, "14", { z: 23, c: "#fff", w: 800 })}${T(228, 154, "答案", { a: "s", c: "#fff", w: 800 })}`),
ifflow: D(214, 2, "條件成立走左邊，不成立走右邊",
  `${pill(170, 22, "開始", "w", { wd: 76 })}${ar("M170,36 L170,45", "g")}<path d="M170,52 L258,96 L170,140 L82,96Z" fill="url(#gw)" stroke="${TEAL}" stroke-width="1.600" filter="url(#sh)"/>${M(170, 95, "score >= 60", { z: 14.5, w: 800 })}${T(170, 113, "成立嗎？", { z: 12.5, c: SUB })}
  ${ar("M84,99 Q58,116 58,150", "t")}${ar("M256,99 Q282,116 282,150", "r")}${pill(44, 112, "是", "t")}${pill(296, 112, "否", "r")}${tint(12, 160, 146, 42, "t")}${T(85, 186, "印出「及格」", { z: 15, c: "#fff", w: 800 })}${tint(182, 160, 146, 42, "r")}${T(255, 186, "印出「不及格」", { z: 15, c: "#fff", w: 800 })}`),
indent: D(196, 3, "前面有沒有空格，決定它屬不屬於 if",
  `${dark(14, 14, 312, 122, 12)}<rect x="22" y="47" width="296" height="54" rx="7" fill="#34bdb4" fill-opacity=".25"/><rect x="22" y="47" width="4" height="54" rx="2" fill="#4fd8cc"/>
  ${C(30, 37, "if age >= 18:", { z: 15 })}${M(32, 68, "····", { a: "s", z: 15, c: "#7fe0d8" })}${C(70, 68, 'print("可以買")', { z: 15 })}${M(32, 92, "····", { a: "s", z: 15, c: "#7fe0d8" })}${C(70, 92, 'print("請出示證件")', { z: 15 })}${C(30, 122, 'print("謝謝光臨")', { z: 15 })}
  <rect x="24" y="150" width="13" height="13" rx="3" fill="#34bdb4"/>${T(46, 161.500, "綠色兩行前面空 4 格：成立才做", { a: "s", c: "#fff" })}<rect x="24" y="174" width="13" height="13" rx="3" fill="none" stroke="#fff"/>${T(46, 185.500, "最後一行沒空格：一定會做", { a: "s", c: "#fff" })}`),
input: D(188, 4, "從最裡面往外做：先 input，再 int",
  `${shade(44, 119, 22)}${HERO(18, 44, 2.6, { eye: "happy", arm: "reach" })}${card(20, 10, 56, 28, { r: 14 })}<path d="M42,37 l6,9 l4,-9Z" fill="#f6fcfb"/>${T(48, 29, "30", { z: 16, w: 800 })}${ar("M80,86 L90,86", "r")}${shade(128, 119, 26)}${PX(BOT, 100, 62, 3.4)}${M(128, 53, "input()", { z: 13.5, w: 800, c: DEEP })}
  ${ar("M160,90 L172,90", "r")}${card(182, 66, 58, 48)}${M(211, 97, '"30"', { z: 18, w: 800, c: REDT })}${T(211, 58, "文字", { z: 12.5, c: REDT, w: 800 })}${ar("M244,90 L264,90", "t")}${M(256, 78, "int", { z: 12, w: 800, c: DEEP })}${tint(274, 66, 52, 48, "t")}${M(300, 97, "30", { z: 19, w: 800, c: "#fff" })}${T(300, 58, "數字", { z: 12.5, c: DEEP, w: 800 })}
  ${dark(34, 140, 272, 36)}${C(50, 163, 'age = int(input("你幾歲？"))', { z: 14.5 })}`),
klass: D(212, 1, "同一張設計圖，可以做出很多個角色",
  `<rect x="12" y="14" width="142" height="184" rx="10" fill="url(#gbp)" filter="url(#sh)"/>${line("M36,14 V198 M60,14 V198 M84,14 V198 M108,14 V198 M132,14 V198 M12,38 H154 M12,62 H154 M12,86 H154 M12,110 H154 M12,134 H154 M12,158 H154 M12,182 H154", "#ffffff", .5, 'opacity=".28"')}${M(83, 40, "class Player", { z: 15, w: 800, c: "#fff" })}<g opacity=".95">${HERO(58, 50, 2.5, { pal: Object.fromEntries("WHTSRweMAasrBE".split("").map(c => [c, "#2f86a3"]).concat([["K", "#d9f6ff"]])) })}</g>${T(24, 150, "資料", { a: "s", z: 13, c: "#ffe19a", w: 800 })}${M(60, 150, "name, hp", { a: "s", z: 13.5, c: "#fff" })}${T(24, 178, "動作", { a: "s", z: 13, c: "#ffe19a", w: 800 })}${M(60, 178, "attack()", { a: "s", z: 13.5, c: "#fff" })}
  ${ar("M160,92 L182,68", "r")}${ar("M160,122 L182,146", "r")}${[["a", "Seb", 30, 14, {}], ["b", "小美", 25, 110, { pal: MEI, eye: "happy" }]].map(([k, n, hp, y, o]) => `${card(194, y, 134, 88)}${shade(226, y + 80, 20)}${HERO(203, y + 14, 2.3, o)}${T(256, y + 27, `物件 ${k}`, { a: "s", z: 13, c: DEEP, w: 800 })}${T(256, y + 48, n, { a: "s", z: 15, w: 800 })}${M(256, y + 69, `hp=${hp}`, { a: "s", z: 14, c: REDT, w: 800 })}`).join("")}<defs>${grad("gbp", "var(--dn1,#2c7f9e)", "var(--dn2,#17536d)")}</defs>`),
battle: D(204, 5, "你行動 → 敵人行動 → 檢查血量",
  `${shade(84, 134, 36)}${HERO(44, 36, 3.8, { arm: "reach" })}${PX(SWORD, 112, 63, 3.8)}${shade(262, 134, 40)}${PX(SLM, 222, 76, 5.8)}<path d="M196,62 l6,14 l15,-5 l-7,14 l13,8 l-15,3 l1,15 l-11,-10 l-11,10 l1,-15 l-15,-3 l13,-8 l-7,-14 l15,5Z" fill="url(#gy)" stroke="#fff" stroke-width="2" stroke-linejoin="round" transform="translate(39 16) scale(.8)"/>
  <text x="206" y="42" text-anchor="middle" font-family='${SANS}' font-size="25" font-weight="900" fill="${RED}" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">攻擊 7！</text>
  ${[["勇者", 21, 30, 10, "t"], ["史萊姆", 6, 15, 174, "r"]].map(([n, h, m, x, g]) => `${card(x, 148, 156, 46)}${T(x + 12, 167, n, { a: "s", z: 13.5, w: 800 })}${M(x + 145, 167, `HP ${h}/${m}`, { a: "e", z: 12.5 })}<rect x="${x + 12}" y="176" width="133" height="9" rx="4.500" fill="#cfdfe3"/><rect x="${x + 12}" y="176" width="${(133 * h / m).toFixed(1)}" height="9" rx="4.500" fill="url(#g${g})"/>`).join("")}`),
road: D(214, 5, "走到 pygame，下一步做自己的作品！",
  `${[["Python 基礎", "本站課程", 44, "t"], ["class", "角色資料", 76, "s"], ["pygame", "有畫面", 108, "y"], ["自己的作品", "貪食蛇…", 140, "r"]].map(([a, b, h, g], i) => { const x = 10 + i * 81, y = 204 - h, c = g === "y" ? INK : "#fff"; return `${tint(x, y, 78, h, g, { r: 7 })}${T(x + 39, y + 20, a, { z: 13, w: 800, c })}${T(x + 39, y + 37, b, { z: 12, c })}${i < 2 ? tick(x + 39, y - 16, 1, 11) : ""}`; }).join("")}${shade(211, 95, 20)}${HERO(186, 32, 2.5, { eye: "happy", arm: "wide" })}${card(92, 14, 88, 28, { r: 14 })}<path d="M170,40 l14,10 l-3,-14Z" fill="#f4fbfa"/>${T(136, 33, "我在這裡！", { z: 13.5, w: 800 })}${line("M300,62 V16", INK, 2.6)}<path d="M301,16 l24,9 l-24,10Z" fill="url(#gr)" stroke="#fff"/>`),
elif: D(202, 1, "change = 1.5：第二個成立，就停在這裡",
  [["change > 3", "大漲", 0], ["change > 0", "小漲", 1], ["change == 0", "平盤", 2], ["else", "下跌", 2]].map(([c, r, k], i) => { const y = 14 + i * 46, on = k === 1; return `<g${k === 2 ? ' opacity=".5"' : ""}>${on ? tint(14, y, 146, 36, "t") : card(14, y, 146, 36)}${M(87, y + 23, c, { z: 14.5, c: on ? "#fff" : INK, w: 700 })}${ar(`M168,${y + 18} L190,${y + 18}`, on ? "t" : "g")}${on ? tint(202, y, 82, 36, "y") : card(202, y, 82, 36)}${T(243, y + 23, r, { z: 15, w: 800 })}</g>${k === 2 ? T(308, y + 23, "跳過", { z: 12.5, c: SUB }) : tick(308, y + 18, on, 11)}${i < 3 ? line(`M87,${y + 38} L87,${y + 44}`, i < 1 ? INK : "#8aa2ab", 1.6) : ""}`; }).join("")),
list: D(166, 2, "從左邊數從 0 開始，從右邊數從 -1 開始",
  `${M(14, 26, "stocks =", { a: "s", z: 14.5, w: 700 })}${["2330", "2317", "2454"].map((s, i) => { const x = 14 + i * 105; return `${card(x, 36, 102, 54)}<rect x="${x}" y="36" width="102" height="5" rx="2.500" fill="url(#gt)"/>${M(x + 51, 70, `"${s}"`, { z: 18, w: 800 })}${line(`M${x + 51},92 L${x + 51},100`, "#8aa2ab")}${pill(x + 51, 113, `[${i}]`, "r", { mono: 1, wd: 52 })}${pill(x + 51, 144, `[${i - 3}]`, "w", { mono: 1, wd: 52 })}`; }).join("")}`),
loop: D(164, 4, "每一圈，s 自動換成下一個",
  `${line("M20,34 L320,34", TEAL, 2, 'stroke-dasharray="2 6"')}${["2330", "2317", "2454"].map((s, i) => { const x = 14 + i * 106; return `${tint(x, 16, 100, 36, "s")}${M(x + 50, 40, `"${s}"`, { z: 16, w: 800, c: "#fff" })}${ar(`M${x + 24},58 L${x + 24},82`, "r")}${pill(x + 66, 71, `第 ${i + 1} 圈`, "y")}${card(x, 92, 100, 60)}${T(x + 50, 113, "s 裝的是", { z: 12.5, c: SUB })}${M(x + 50, 138, `"${s}"`, { z: 17, w: 800, c: DEEP })}`; }).join("")}`),
range: D(150, 1, "從 1 開始，到 6「之前」就停",
  `${dark(102, 12, 136, 34)}${C(117, 35, "range(1, 6)", { z: 16 })}${line("M16,82 L324,82", "#8aa2ab", 1.6)}${[0, 1, 2, 3, 4, 5, 6].map(n => { const x = 34 + n * 45, in_ = n > 0 && n < 6; return `<circle cx="${x}" cy="82" r="${in_ ? 18 : 15}" fill="url(#g${in_ ? "t" : "w"})" stroke="#14303d" stroke-opacity=".2" filter="url(#sh)"/>${M(x, 88, n, { z: 17, w: 800, c: in_ ? "#fff" : "#8aa2ab" })}`; }).join("")}${line("M293,93 L315,71", RED, 2.4)}${T(304, 116, "不算", { z: 13, c: REDT, w: 800 })}
  ${line("M64,108 Q64,116 72,116 L161,116 L169,122 L177,116 L251,116 Q259,116 259,108", TEAL, 1.6)}${T(169, 141, "拿到 1、2、3、4、5", { w: 800, c: DEEP })}`),
whileflow: D(194, 2, "做完一圈就回去再檢查，直到不成立",
  `<path d="M160,14 L254,58 L160,102 L66,58Z" fill="url(#gw)" stroke="${TEAL}" stroke-width="1.600" filter="url(#sh)"/>${M(160, 57, "money < 2000", { z: 14, w: 800 })}${T(160, 75, "成立嗎？", { z: 12.5, c: SUB })}${ar("M160,105 L160,132", "t")}${pill(184, 118, "是", "t")}${ar("M250,62 Q290,82 290,132", "r")}${pill(296, 78, "否", "r")}
  ${tint(72, 141, 152, 42, "t")}${T(148, 167, "做一圈：錢 × 1.1", { z: 15, c: "#fff", w: 800 })}${tint(240, 141, 88, 42, "r")}${T(284, 167, "離開迴圈", { z: 15, c: "#fff", w: 800 })}${ar("M68,162 Q14,150 22,100 Q28,66 60,60", "y")}${T(12, 176, "再檢查", { a: "s", z: 12.5, c: "#8a5b00", w: 800 })}`),
call: D(176, 3, "x 收到 7，再繼續往下執行",
  `${dark(12, 14, 184, 150, 12)}${dots(26, 28)}${C(24, 54, "def add(a, b):")}${C(24, 76, "    return a + b")}<rect x="18" y="102" width="172" height="24" rx="6" fill="${GOLD}" fill-opacity=".28"/>${C(24, 119, "x = add(3, 4)")}${C(24, 144, "print(x)")}
  ${ar("M196,114 Q218,96 200,56", "y")}${tint(226, 20, 102, 54, "y")}${T(277, 42, "① 跳進函式", { z: 13.5, w: 800 })}${M(277, 62, "a=3, b=4", { z: 13 })}${ar("M277,79 L277,92", "y")}${tint(226, 102, 102, 54, "t")}${T(277, 124, "② 帶結果回來", { z: 13.5, w: 800, c: "#fff" })}${M(277, 144, "return 7", { z: 13, c: "#fff" })}`),
prob: D(178, 1, "random() 會給一個 0～1 的小數",
  `<g filter="url(#sh)"><path d="M28,20 H112 V62 H28 Q18,62 18,52 V30 Q18,20 28,20Z" fill="url(#gr)"/><path d="M112,20 H312 Q322,20 322,30 V52 Q322,62 312,62 H112Z" fill="url(#gm)"/></g>${T(65, 49, "30%", { z: 21, w: 800, c: "#fff" })}${T(217, 49, "70%", { z: 21, w: 800, c: DEEP })}${[["0", 18], ["0.3", 112], ["1", 322]].map(([s, x]) => `${line(`M${x},65 L${x},71`)}${M(x, 85, s, { z: 13 })}`).join("")}
  ${T(62, 112, "爆擊！", { z: 19, w: 900, c: REDT })}${T(217, 111, "普通攻擊", { z: 16, w: 800 })}${dark(54, 130, 232, 36)}${C(68, 153, "if random.random() < 0.3:", { z: 13.5 })}`),
rps: D(238, 4, "箭頭指向誰，就是打贏誰",
  (() => { const h = { cut: `<path d="M-7,-3 L-12,-23 Q-12,-28 -8,-27 L-1,-7 L5,-27 Q10,-28 10,-23 L7,-3 Q14,2 11,11 Q6,20 -3,19 Q-13,17 -12,5Z"/><path d="M-6,4 Q2,1 8,5 M-7,10 Q-1,8 4,10"/>`, rock: `<path d="M-15,-8 Q-14,-14 -8,-13 Q-6,-17 -1,-15 Q3,-18 7,-14 Q13,-15 15,-8 L15,5 Q14,17 1,17 Q-15,17 -16,4Z"/><path d="M-8,-12 V-2 M0,-14 V-3 M8,-13 V-3 M-15,1 Q-4,-2 7,2"/>`, paper: `<path d="M-13,6 L-15,-13 Q-13,-18 -10,-13 L-8,-3 L-7,-22 Q-4,-26 -2,-22 L-1,-4 L2,-24 Q6,-27 7,-22 L6,-3 L10,-18 Q14,-21 15,-16 L12,8 Q9,19 -1,19 Q-11,18 -13,6Z"/>` };
    const n = (x, y, k, t, g) => `<circle cx="${x}" cy="${y}" r="37" fill="url(#g${g})" filter="url(#sh)"/><circle cx="${x}" cy="${y}" r="33" fill="none" stroke="#fff" stroke-opacity=".55"/><g transform="translate(${x} ${y - 6}) scale(.92)" fill="#fff" stroke="${INK}" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round">${h[k]}</g>${T(x, y + 27, t, { z: 14, w: 900, c: g === "y" ? INK : "#fff" })}`;
    return `${n(170, 50, "cut", "剪刀", "r")}${n(66, 180, "rock", "石頭", "y")}${n(274, 180, "paper", "布", "t")}${ar("M84,138 Q100,98 128,75", "y")}${ar("M212,75 Q240,98 256,137", "r")}${ar("M230,186 Q170,204 110,187", "t")}${T(56, 100, "石頭贏剪刀", { z: 13 })}${T(284, 100, "剪刀贏布", { z: 13 })}${T(170, 176, "布贏石頭", { z: 13 })}`; })()),
dict: D(192, 2, "用「名字」（鍵）找東西，不用記編號",
  `${dark(8, 12, 324, 32)}${C(17, 32.500, 'hero = {"名字": "Seb", "血量": 30, "攻擊": 6}', { z: 11.4 })}${[['"名字"', '"Seb"', "s"], ['"血量"', "30", "t"], ['"攻擊"', "6", "r"]].map(([k, v, g], i) => { const x = 14 + i * 106; return `${card(x, 58, 100, 80)}<path d="M${x},86 V68 Q${x},58 ${x + 10},58 H${x + 90} Q${x + 100},58 ${x + 100},68 V86Z" fill="url(#g${g})"/>${T(x + 50, 77, k, { z: 14.5, w: 800, c: "#fff" })}${M(x + 50, 120, v, { z: 21, w: 800 })}`; }).join("")}${dark(84, 151, 172, 32)}${C(100, 172, 'hero["血量"] → 30', { z: 14 })}`),
string: D(164, 4, "每個字都有編號（從 0 開始）",
  `${M(18, 27, 'word = "Python"', { a: "s", z: 14.5, w: 700 })}${[..."Python"].map((c, i) => { const x = 14 + i * 53; return `${i < 2 ? tint(x, 38, 47, 50, "y") : card(x, 38, 47, 50)}${M(x + 23.5, 71, c, { z: 24, w: 800 })}${M(x + 23.5, 106, i, { z: 14.5, w: 800, c: REDT })}`; }).join("")}${dark(14, 120, 146, 33)}${C(28, 141, 'word[0] → "P"', { z: 13.5 })}${dark(172, 120, 156, 33)}${C(182, 141, 'word[0:2] → "Py"', { z: 13.5 })}`),
tryx: D(182, 2, "出錯就由 except 接住，程式不會當掉",
  `${card(14, 14, 132, 54)}${T(80, 35, "try：先試試看", { w: 800 })}${M(80, 56, 'int("abc")', { z: 14 })}${tint(206, 14, 120, 54, "r")}${T(266, 36, "失敗！", { z: 17, w: 900, c: "#fff" })}${T(266, 56, '"abc" 不是數字', { z: 12, c: "#fff" })}${ar("M152,41 L196,41", "r")}
  ${ar("M262,74 Q250,96 206,104", "r")}${line("M44,108 L44,168 M296,108 L296,168", INK, 4)}<path d="M44,112 Q170,176 296,112" fill="none" stroke="url(#gt)" stroke-width="5" stroke-linecap="round"/>${line("M44,122 Q170,186 296,122", "#7bbdb9", 1)}${line(Array.from({ length: 20 }, (_, i) => { const t = (i + .5) / 20.5, y = u => 112 + 64 * 2 * u * (1 - u); return `M${(44 + 252 * t).toFixed(1)},${y(t).toFixed(1)} l6,10 M${(50 + 252 * t).toFixed(1)},${y(t).toFixed(1)} l-6,10`; }).join(" "), "#7bbdb9", 1)}
  ${HERO(150, 76, 2.2, { arm: "wide", leg: "jump", o: 1 })}${pill(84, 92, "except：安全網", "t")}`),
coord: D(208, 1, "y 越大，位置越「下面」",
  `${card(48, 40, 276, 156, { r: 4 })}${line("M103,40 V196 M158,40 V196 M213,40 V196 M268,40 V196 M48,79 H324 M48,118 H324 M48,157 H324", "#bfe0e2", 1)}${ar("M48,40 L178,40", "t")}${ar("M48,40 L48,150", "r")}<circle cx="48" cy="40" r="6.500" fill="url(#gy)" stroke="${INK}"/>${T(12, 24, "(0, 0) 左上角", { a: "s", w: 800, z: 13.5 })}${T(130, 24, "x：往右變大 →", { a: "s", z: 13.5, c: DEEP, w: 800 })}${[..."往下變大"].map((c, i) => T(26, 96 + i * 17, c, { z: 13.5, c: REDT, w: 800 })).join("")}${M(26, 78, "y", { z: 15, c: REDT, w: 800 })}
  ${line("M213,40 V140 M48,140 H213", INK, 1.3, 'stroke-dasharray="4 4"')}${shade(236, 187, 18)}${HERO(213, 140, 1.8)}<circle cx="213" cy="140" r="5" fill="url(#gr)" stroke="#fff" stroke-width="1.500"/>${pill(270, 128, "(165, 104)", "w", { mono: 1, wd: 94 })}`),
frames: D(182, 3, "每秒跑 60 圈，看起來就像在動",
  `${[0, 1, 2, 3].map(i => { const x = 12 + i * 80, hx = x + [3, 12, 24, 32][i], y = [36, 26, 26, 36][i]; return `${card(x, 18, 76, 82, { r: 7, f: "url(#gm)" })}<path d="M${x + 1},90 h74 v3 q0,6 -6,6 h-62 q-6,0 -6,-6Z" fill="url(#gt)"/>${HERO(hx, y, 2, { leg: ["w1", "jump", "jump", "w2"][i], arm: i % 3 ? "wide" : "stand" })}${T(x + 38, 118, `第 ${i + 1} 格`, { z: 12.5, c: "#d5efed" })}`; }).join("")}
  ${[["① 看按鍵", "s"], ["② 改位置", "y"], ["③ 畫畫面", "t"]].map(([t, g], i) => `${tint(12 + i * 112, 134, 92, 36, g)}${T(58 + i * 112, 157, t, { z: 14, w: 800, c: g === "y" ? INK : "#fff" })}${i < 2 ? ar(`M${107 + i * 112},152 l8,0`, "y") : ""}`).join("")}`),
collide: D(186, 5, "方框有重疊，就是撞到",
  `${pill(84, 22, "沒撞到", "w")}${pill(254, 22, "撞到了！", "r")}${line("M170,14 V172", "#fff", 1.6, 'stroke-dasharray="4 5"')}
  ${shade(44, 143, 22)}${HERO(20, 74, 2.4)}<rect x="18" y="71" width="52" height="75" fill="#5fb6cf" fill-opacity=".16" stroke="#0f6f8c" stroke-width="2" stroke-dasharray="5 3"/>${shade(126, 143, 24)}${PX(SLM, 102, 108, 3.4)}<rect x="98" y="105" width="56" height="41" fill="#e8594c" fill-opacity=".14" stroke="${REDT}" stroke-width="2" stroke-dasharray="5 3"/>
  ${shade(218, 143, 22)}${HERO(194, 74, 2.4, { o: 1 })}<rect x="192" y="71" width="52" height="75" fill="#5fb6cf" fill-opacity=".16" stroke="#0f6f8c" stroke-width="2" stroke-dasharray="5 3"/>${PX(SLM, 236, 108, 3.4)}<rect x="230" y="105" width="58" height="41" fill="#e8594c" fill-opacity=".14" stroke="${REDT}" stroke-width="2" stroke-dasharray="5 3"/><rect x="230" y="105" width="14" height="41" fill="${PUR}" fill-opacity=".75"/>
  ${pill(254, 166, "紫色＝重疊的部分", "w", { wd: 136 })}`),
tags: D(154, 4, "兩張名牌，貼在同一個 23 上",
  `${dark(14, 14, 148, 32)}${C(62, 35, "x = 23", { z: 14.5 })}${dark(178, 14, 148, 32)}${C(230, 35, "y = x", { z: 14.5 })}${line("M92,98 Q116,98 132,100 M248,98 Q224,98 208,100", "#8a6a3a", 1.8)}<path d="M18,82 h52 l22,16 l-22,16 h-52 q-6,0 -6,-6 v-20 q0,-6 6,-6Z" fill="url(#gr)" filter="url(#sh)"/><circle cx="80" cy="98" r="3.500" fill="#fff"/>${M(42, 105, "x", { z: 20, w: 800, c: "#fff" })}
  <path d="M322,82 h-52 l-22,16 l22,16 h52 q6,0 6,-6 v-20 q0,-6 -6,-6Z" fill="url(#gt)" filter="url(#sh)"/><circle cx="260" cy="98" r="3.500" fill="#fff"/>${M(298, 104, "y", { z: 20, w: 800, c: "#fff" })}<circle cx="170" cy="100" r="42" fill="url(#gy)" filter="url(#sh)"/><circle cx="170" cy="100" r="37" fill="none" stroke="#fff" stroke-opacity=".7"/>${M(170, 111, "23", { z: 32, w: 800 })}`),
alias: D(190, 1, "想要真的複製一份，請用 b = a.copy()",
  `${dark(8, 14, 110, 32)}${C(18, 35, "a = [1, 2]", { z: 13.5 })}${dark(124, 14, 72, 32)}${C(139, 35, "b = a", { z: 13.5 })}${dark(202, 14, 130, 32)}${C(212, 35, "b.append(3)", { z: 13.5 })}
  ${line("M74,98 L98,98 M266,98 L242,98", "#8a6a3a", 1.8)}<path d="M16,84 h40 l18,14 l-18,14 h-40 q-6,0 -6,-6 v-16 q0,-6 6,-6Z" fill="url(#gr)" filter="url(#sh)"/>${M(34, 104, "a", { z: 18, w: 800, c: "#fff" })}<path d="M324,84 h-40 l-18,14 l18,14 h40 q6,0 6,-6 v-16 q0,-6 -6,-6Z" fill="url(#gt)" filter="url(#sh)"/>${M(306, 104, "b", { z: 18, w: 800, c: "#fff" })}
  ${tint(98, 64, 144, 68, "s")}${[1, 2, 3].map((n, i) => `${n === 3 ? tint(105 + i * 44, 74, 42, 48, "y") : card(105 + i * 44, 74, 42, 48)}${M(126 + i * 44, 105, n, { z: 20, w: 800 })}`).join("")}${pill(170, 160, "用 b 加了 3，用 a 看也有 3！", "w", { wd: 226 })}`),
}};
})();
