/* ===== 插圖（自繪 SVG，v3.0 漫畫風） =====
   ANALOGY_FIG：生活比喻，漫畫分鏡（每章一個底色）
   BODY_FIG：課文圖解，畫在稿紙上的手繪圖
   手繪感的做法：線條用固定亂數微微抖動（wob）、右下方的線比較粗（IP）、網點（tone）、集中線（RAYS）。
   沒有用濾鏡，手機捲動才順。 */
const { ANALOGY_FIG, BODY_FIG } = (() => {

/* ---------- 顏色：f 填色、t 文字、l 淡色 ---------- */
const INK = "#1b2b3a", SUB = "#4f6472", PAPER = "#fbfdfc";
const sky = { f: "#8fcbe0", t: "#1b6480", l: "#e0f1f6" }, mint = { f: "#62c9bb", t: "#0f6b66", l: "#dcf4f0" }, amber = { f: "#ffdc7d", t: "#8f5a00", l: "#fff3d2" },
  coral = { f: "#f26b5c", t: "#bf3328", l: "#fde3dd" }, lilac = { f: "#a9bbe0", t: "#3f5596", l: "#e6ecf8" }, peach = { f: "#f9ab93", t: "#a9452b", l: "#fdebe4" }, grey = { f: "#c5d0d6", t: SUB, l: "#eff4f5" };
/* 整套配色：藍綠＋白＋紅，跟 art/ 裡的插畫一致 */
const BG = { sky: ["#c4e7ec", "#86c3cd"], mint: ["#c2ebe3", "#83cabf"], lemon: ["#e4f2ee", "#a9d3cb"], rose: ["#fbe0da", "#efa598"], lilac: ["#d6e1f1", "#a0b6d8"] };
const DEFS = `<defs><pattern id="m-tone" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.5" cy="2.5" r="1.05" fill="${INK}"/></pattern><pattern id="m-tone2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="1.5" fill="#fff"/></pattern><pattern id="m-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0,2.5 L5,2.5" stroke="${INK}" stroke-width="1.1"/></pattern></defs>`;

/* 固定亂數：每次打開畫出來都一樣 */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const wob = a => (rnd() - .5) * 2 * a;
const n1 = v => Math.round(v * 10) / 10;

/* ---------- 文字 ---------- */
const FONT = "-apple-system,PingFang TC,Microsoft JhengHei,Noto Sans TC,sans-serif", MONO = "SF Mono,Menlo,Consolas,PingFang TC,monospace";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TW = (s, size, mono) => [...String(s)].reduce((n, c) => n + (c.codePointAt(0) > 0x2000 ? 1 : mono ? 0.61 : 0.57), 0) * size; /* 估計文字寬度 */
const fit = (s, size, mono, max) => { const w = TW(s, size, mono); return max && w > max ? Math.floor(size * max / w * 10) / 10 : size; };
const T = (x, y, s, o = {}) => `<text ${o.mono ? 'xml:space="preserve" style="white-space:pre" ' : ""}x="${n1(x)}" y="${n1(y)}" font-size="${fit(s, o.size || 13, o.mono, o.max)}" fill="${o.c || INK}" text-anchor="${o.a || "middle"}" font-weight="${o.w || 500}" font-family="${o.mono ? MONO : FONT}">${esc(s)}</text>`;
const B = (x, y, s, o = {}) => T(x, y, s, { w: 800, ...o });
/* 漫畫狀聲字：外圈白邊、墨線、填色 */
const SFX = (x, y, s, size, c, rot = -8) => { const a = `x="0" y="0" font-size="${size}" font-weight="900" text-anchor="middle" font-family="${FONT}" stroke-linejoin="round"`; return `<g transform="translate(${x} ${y}) rotate(${rot}) skewX(-8)"><text ${a} fill="#fff" stroke="#fff" stroke-width="9">${esc(s)}</text><text ${a} fill="${INK}" stroke="${INK}" stroke-width="4.6">${esc(s)}</text><text ${a} fill="${c}">${esc(s)}</text></g>`; };
/* 程式碼上色（深色底） */
const TOK = /(#.*$)|("[^"]*")|\b(if|elif|else|for|in|while|def|return|class|import|try|except|True|False)\b|\b([a-z_]+)(?=\()|(\d+(?:\.\d+)?)/g;
const HL = s => { let out = "", i = 0; for (const m of String(s).matchAll(TOK)) { out += esc(s.slice(i, m.index)); out += `<tspan fill="${m[1] ? "#a9a4bd" : m[2] ? "#ffd772" : m[3] ? "#d3b8ff" : m[4] ? "#8fd3ff" : "#ffb98a"}">${esc(m[0])}</tspan>`; i = m.index + m[0].length; } return out + esc(s.slice(i)); };
const CODE = (x, y, s, o = {}) => `<text xml:space="preserve" style="white-space:pre" x="${n1(x)}" y="${n1(y)}" font-size="${fit(s, o.size || 13, true, o.max)}" fill="${o.c || "#f6f3ff"}" text-anchor="${o.a || "start"}" font-weight="600" font-family="${MONO}">${o.c ? esc(s) : HL(s)}</text>`;

/* ---------- 筆觸 ---------- */
const L = (d, c = INK, w = 2.2, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const P = (d, f, extra = "") => `<path d="${d}" fill="${f}" ${extra}/>`;
const O = (x, y, r, f, extra = "") => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f}" ${extra}/>`;
const E = (x, y, rx, ry, f, extra = "") => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const SK = w => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* 上墨：先畫一份往右下偏的墨線，讓線條有粗細 */
const IP = (d, f, o = {}) => `${o.flat ? "" : `<path d="${d}" transform="translate(${o.dx ?? 1} ${o.dy ?? 1.5})" fill="${INK}" ${SK(o.sw || 2.2)}/>`}<path d="${d}" fill="${f}" ${SK(o.sw || 2.2)}/>${o.tone ? `<path d="${d}" fill="url(#m-tone)" opacity="${o.tone}"/>` : ""}`;
const rr = (x, y, w, h, r, k = 1) => { r = Math.min(r, w / 2, h / 2); return `M${n1(x + r)},${n1(y + wob(k * .5))} Q${n1(x + w / 2)},${n1(y + wob(k))} ${n1(x + w - r)},${n1(y)} Q${n1(x + w)},${n1(y)} ${n1(x + w)},${n1(y + r)} Q${n1(x + w + wob(k))},${n1(y + h / 2)} ${n1(x + w)},${n1(y + h - r)} Q${n1(x + w)},${n1(y + h)} ${n1(x + w - r)},${n1(y + h)} Q${n1(x + w / 2)},${n1(y + h + wob(k))} ${n1(x + r)},${n1(y + h)} Q${n1(x)},${n1(y + h)} ${n1(x)},${n1(y + h - r)} Q${n1(x + wob(k))},${n1(y + h / 2)} ${n1(x)},${n1(y + r)} Q${n1(x)},${n1(y)} ${n1(x + r)},${n1(y + wob(k * .5))}Z`; };
const IR = (x, y, w, h, f = "#fff", r = 8, o = {}) => IP(rr(x, y, w, h, r, o.k ?? 1.2), f, o);
const FR = (x, y, w, h, f, r = 0, extra = "") => P(rr(x, y, w, h, r, .4), f, extra); /* 不描邊 */
const IO = (x, y, r, f, o = {}) => `${o.flat ? "" : `<circle cx="${n1(x + .9)}" cy="${n1(y + 1.3)}" r="${r}" fill="${INK}" ${SK(o.sw || 2.2)}/>`}<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f}" ${SK(o.sw || 2.2)}/>`;
const IE = (x, y, rx, ry, f, o = {}) => `${o.flat ? "" : `<ellipse cx="${n1(x + .9)}" cy="${n1(y + 1.3)}" rx="${rx}" ry="${ry}" fill="${INK}" ${SK(o.sw || 2.2)}/>`}<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${f}" ${SK(o.sw || 2.2)}/>`;
const TONE = (d, op = .3) => P(d, "url(#m-tone)", `opacity="${op}"`);
/* 地上的影子：排線 */
const GND = (x, y, rx, ry = 5) => E(x, y, rx, ry, "url(#m-hatch)", 'opacity=".75"');
/* 集中線 */
const RAYS = (cx, cy, r0, n = 46, c = "#fff", op = .8) => { let d = ""; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + wob(.05), w = .008 + rnd() * .022, r = r0 * (1 + rnd() * .55), q = 420; d += `M${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a) * .8)} L${n1(cx + q * Math.cos(a - w))},${n1(cy + q * Math.sin(a - w))} L${n1(cx + q * Math.cos(a + w))},${n1(cy + q * Math.sin(a + w))}Z`; } return P(d, c, `opacity="${op}"`); };
/* 漸層網點：從角落往外越來越小 */
const HT = (x0, y0, reach, c = "#fff", op = .7) => { let d = ""; const g = 9; for (let i = -Math.ceil(reach / g); i <= reach / g; i++) for (let k = -Math.ceil(reach / g); k <= reach / g; k++) { const x = x0 + i * g + (k & 1 ? g / 2 : 0), y = y0 + k * g, r = 4.4 * (1 - Math.hypot(x - x0, y - y0) / reach); if (r < .5 || x < 0 || x > 340 || y < 0) continue; d += `M${n1(x - r)},${n1(y)}a${n1(r)},${n1(r)} 0 1,0 ${n1(2 * r)},0a${n1(r)},${n1(r)} 0 1,0 ${n1(-2 * r)},0`; } return P(d, c, `opacity="${op}"`); };
/* 箭頭：墨線包色 */
const ARR = (x1, y1, x2, y2, c = coral.f, o = {}) => {
  const b = o.bend || 0, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, cx = (x1 + x2) / 2 - dy / len * b, cy = (y1 + y2) / 2 + dx / len * b, w = o.w || 4;
  const a = Math.atan2(y2 - cy, x2 - cx), h = o.h || 11, q = s => `${n1(x2 - h * Math.cos(a + s))},${n1(y2 - h * Math.sin(a + s))}`;
  const line = `M${x1},${y1} Q${n1(cx)},${n1(cy)} ${n1(x2 - h * .7 * Math.cos(a))},${n1(y2 - h * .7 * Math.sin(a))}`, head = `M${x2},${y2} L${q(.56)} L${q(-.56)}Z`, da = o.dash ? `stroke-dasharray="${o.dash}"` : "";
  return `${o.dash ? "" : L(line, INK, w + 3.6)}<path d="${head}" fill="${INK}" ${SK(4.6)}/>${L(line, o.dash ? INK : c, w, da)}<path d="${head}" fill="${c}"/>`;
};
const STAR = (x, y, r, c = "#fff") => IP(`M${x},${y - r} Q${x + r * .2},${y - r * .2} ${x + r},${y} Q${x + r * .2},${y + r * .2} ${x},${y + r} Q${x - r * .2},${y + r * .2} ${x - r},${y} Q${x - r * .2},${y - r * .2} ${x},${y - r}Z`, c, { sw: 1.6, flat: 1 });
/* 爆炸框 */
const BURST = (x, y, rx, ry, f = "#fff", n = 13) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI - .2, k = i % 2 ? .76 : 1 + wob(.08); d += `${i ? "L" : "M"}${n1(x + rx * k * Math.cos(a))},${n1(y + ry * k * Math.sin(a))} `; } return IP(d + "Z", f, { dx: 1.6, dy: 2.2 }); };
/* 對話框 */
const BUB = (x, y, w, h, s, tx, ty, o = {}) => { const bx = Math.max(x + 16, Math.min(x + w - 16, tx)); const up = ty < y; const tail = up ? `M${bx - 7},${y + 4} Q${n1((bx + tx) / 2 - 3)},${n1((y + ty) / 2)} ${tx},${ty} Q${n1((bx + tx) / 2 + 5)},${n1((y + ty) / 2)} ${bx + 7},${y + 4}Z` : `M${bx - 7},${y + h - 4} Q${n1((bx + tx) / 2 - 3)},${n1((y + h + ty) / 2)} ${tx},${ty} Q${n1((bx + tx) / 2 + 5)},${n1((y + h + ty) / 2)} ${bx + 7},${y + h - 4}Z`; const body = rr(x, y, w, h, h / 2, 1.5); return `${IP(tail, "#fff")}${IP(body, "#fff")}${P(tail, "#fff")}${T(x + w / 2, y + h / 2 + (o.size || 15) * .36, s, { size: o.size || 15, w: 800, mono: o.mono, max: w - 16 })}`; };
/* 旁白框 */
const NOTE = (x, y, s, o = {}) => { const z = o.size || 12.5, w = o.width || TW(s, z, o.mono) + 18, h = o.h || 24; return `${IR(x - w / 2, y - h / 2, w, h, o.f || "#fff", o.r ?? 3, { sw: 1.8 })}${B(x, y + z * .36, s, { size: z, c: o.c || INK, mono: o.mono })}`; };
const NUM = (x, y, n, c = amber.f, r = 10) => `${IO(x, y, r, c, { sw: 1.8 })}${B(x, y + r * .45, n, { size: r * 1.3 })}`;
const OK = (x, y, r = 10) => `${IO(x, y, r, mint.f, { sw: 2 })}${L(`M${x - r * .45},${y} L${n1(x - r * .08)},${n1(y + r * .42)} L${n1(x + r * .62)},${n1(y - r * .62)}`, INK, r * .3)}`;
const NO = (x, y, r = 10) => `${IO(x, y, r, coral.f, { sw: 2 })}${L(`M${x - r * .4},${y - r * .4} L${x + r * .4},${y + r * .4} M${x + r * .4},${y - r * .4} L${x - r * .4},${y + r * .4}`, INK, r * .3)}`;
/* 深色程式碼條 / 視窗 */
const CS = (x, y, w, s, size = 14, h = 28) => `${IR(x, y, w, h, INK, 6, { sw: 2 })}${CODE(x + w / 2, y + h / 2 + size * .36, s, { a: "middle", size, max: w - 18 })}`;
const WIN = (x, y, w, lines, o = {}) => { const lh = o.lh || 21, h = 20 + lines.length * lh + 9; return `${IR(x, y, w, h, INK, 8)}${["#ff7f7a", "#ffd04f", "#7fd39b"].map((c, i) => O(x + 13 + i * 11, y + 12, 3.4, c)).join("")}${lines.map((l, i) => `${o.hl === i ? FR(x + 5, y + 21 + i * lh, w - 10, lh, amber.f, 4, 'opacity=".32"') : ""}${CODE(x + 12, y + 36 + i * lh, l, { size: o.size || 13, max: w - 18 })}`).join("")}`; };
/* 圖解用的方塊 */
const BX = (x, y, w, h, c = grey, o = {}) => `${IR(x, y, w, h, o.f || c.l, o.r ?? 8)}${o.plain ? "" : TONE(`M${x + w - 3},${y + h - 3} L${x + w - 3},${y + h * .45} L${x + w * .55},${y + h - 3}Z`, .22)}`;

/* ---------- 漫畫人物：x,y 是頭的中心，L / R 是左右手的位置 ---------- */
const MAN = (x, y, o = {}) => {
  const skin = "#ffdfc2", sh = "#f4b58e", shirt = o.shirt || sky.f, hair = o.hair || "#3a2f45", hl = o.hl || "#7d6c93", s = o.s || 1.15, lh = o.L || [-20, 42], rh = o.R || [20, 42], m = o.mood || "smile";
  const arm = (sx, [hx, hy]) => { const mx = (sx + hx) / 2 + Math.sign(sx) * 5, my = (27 + hy) / 2 + 2, a = `M${sx},27 Q${n1(mx)},${n1(my)} ${hx},${hy}`, px = .25 * sx + .5 * mx + .25 * hx, py = .25 * 27 + .5 * my + .25 * hy, sl = `M${sx},27 Q${n1((sx + mx) / 2)},${n1((27 + my) / 2)} ${n1(px)},${n1(py)}`; return L(a, INK, 9.6) + L(a, skin, 5.8) + L(sl, INK, 12.4) + L(sl, shirt, 8.4) + IO(hx, hy, 4.6, skin, { sw: 1.9, flat: 1 }); };
  const eye = ex => m === "happy" ? L(`M${ex - 4.5},4.500 Q${ex},-2.500 ${ex + 4.5},4.500`, INK, 2.3) : m === "o" ? `${E(ex, 2.5, 4.6, 6, "#fff", SK(1.7))}${O(ex, 3, 1.7, INK)}` : `${E(ex, 2.5, 4.2, 5.8, "#fff")}${E(ex, 3, 3.5, 5.2, INK)}${E(ex, 5.4, 2.4, 2.4, o.iris || "#7a5a9e")}${O(ex - 1.1, .6, 1.6, "#fff")}${O(ex + 1.3, 5.2, .8, "#fff")}${L(`M${ex - 4.8},-.5 Q${ex},-5 ${ex + 4.8},-.5`, INK, 2.2)}`;
  const mouth = { smile: L("M-5,11 Q0,15.500 5,11", INK, 1.8), talk: `${P("M-6,10 Q0,11.500 6,10 Q5,18 0,18 Q-5,18 -6,10Z", "#a8323f", SK(1.6))}${P("M-4,11 Q0,12 4,11 L3.500,12.800 Q0,13.600 -3.500,12.800Z", "#fff")}`, happy: `${P("M-7,9.500 Q0,11.500 7,9.500 Q6,18.500 0,18.500 Q-6,18.500 -7,9.500Z", "#a8323f", SK(1.7))}${P("M-5,10.800 Q0,12 5,10.800 L4.300,12.800 Q0,13.800 -4.300,12.800Z", "#fff")}`, o: E(0, 13.5, 2.8, 3.6, "#a8323f", SK(1.7)) }[m];
  const body = "M-12,46 C-15,34 -14,20 -6,19 L6,19 C14,20 15,34 12,46 Q0,49.500 -12,46Z";
  return `${o.nogrd ? "" : GND(x + 3, y + 62 * s, 28 * s, 4.5 * s)}<g transform="translate(${x} ${y}) scale(${s}${o.flip ? " 1) scale(-1 1" : ""})">
${o.girl ? IP("M-21,-4 C-28,8 -27,20 -29,28 C-22,29 -17,26 -14,20 L14,20 C17,26 22,29 29,28 C27,20 28,8 21,-4Z", hair, { sw: 2 }) : ""}
${L("M-6,45 L-7,55 M6,45 L7,55", INK, 11.5)}${L("M-6,45 L-7,55 M6,45 L7,55", o.pants || "#5d6b99", 7.6)}
${IP("M-15,61 C-16,54 -4,53 -3,57 L-3,61Z M3,61 L3,57 C4,53 16,54 15,61Z", o.shoes || coral.f, { sw: 1.9, dx: .6, dy: .9 })}
${o.back ? arm(-11, lh) : ""}${IP(body, shirt, { sw: 2 })}${TONE("M12,46 C15,34 14,24 9,20 Q8,36 0,48.500 Q6,48.500 12,46Z", .34)}
${o.apron ? `${P("M-8,28 L8,28 L10.500,45.500 Q0,48.500 -10.500,45.500Z", o.apron, SK(1.7))}${L("M-7,28 L-5,20 M7,28 L5,20", INK, 1.7)}${L("M-4,38 L4,38", "#fff", 1.5)}` : L("M-4,20 L0,24.500 L4,20", INK, 1.6)}
${o.back ? "" : arm(-11, lh)}${arm(11, rh)}
${IP("M-21,2 L-26,-3 L-21.500,-6 L-27,-13 L-20,-14 L-22,-23 L-13,-20.500 L-10,-29 L-3,-23 L6,-30 L8,-22 L18,-25 L17,-16.500 L26,-15 L21,-7 L26,-1 L20,3Z", hair, { sw: 2 })}
${E(-19, 4, 3.6, 4.6, skin, SK(1.8))}${E(19, 4, 3.6, 4.6, skin, SK(1.8))}
${IP("M-18.500,-5 C-20,8 -13,16 -5,20 Q0,22 5,20 C13,16 20,8 18.500,-5 C17,-21 -17,-21 -18.500,-5Z", skin, { sw: 2, dx: .5, dy: 1 })}
${P("M-18,-4 L-15,4 L-10,-3 L-7,3 L-1,-4 L4,2 L9,-4 L13,3 L18,-4 L17,-12 L-17,-12Z", sh, 'opacity=".55" transform="translate(0 1.500)"')}
${eye(-8)}${eye(8)}${m === "o" ? L("M-13,-8 L-5,-9.500 M13,-8 L5,-9.500", INK, 1.8) : ""}
${L("M-15.500,9.500 l2,-3 M-12.500,10.500 l2,-3 M10.500,10.500 l2,-3 M13.500,9.500 l2,-3", "#f0716f", 1.4)}${L("M-.6,7.800 L.8,8.400", INK, 1.3)}${mouth}
${P("M-20,1 C-22,-15 -13,-23 0,-23 C13,-23 22,-15 20,1 Q18.500,-3 16.500,-6.500 Q15.500,-1 12.500,1.500 Q11.500,-4 9,-8 Q6,-2 2,0 Q2,-5 0,-9 Q-4,-2 -8.500,.5 Q-8,-4 -9.500,-8 Q-13,-2 -15.500,1.500 Q-15.500,-3 -16.500,-6 Q-18.500,-3 -20,1Z", hair, SK(1.7))}
${L("M-13,-14 Q-9,-18.500 -3,-19 M2,-19 Q6,-19 9,-17", hl, 2.6)}
${o.hat ? `${IP("M-22,-9 C-24,-34 24,-34 22,-9 Q0,-16 -22,-9Z", o.hat, { sw: 2 })}${TONE("M8,-26 C20,-24 23,-16 22,-9 Q14,-12 6,-12.500Z", .34)}${IP("M-8,-13.500 C10,-16 24,-13 35,-5 C36,-1.500 30,-1 26,-2.500 C14,-7 4,-8.500 -8,-8.500Z", o.hat, { sw: 2 })}${L("M-16,-18 Q-12,-25 -5,-26.500", "#fff", 2.2)}` : ""}
${o.sweat ? P("M25,-12 q6,8 0,11 q-6,-3 0,-11Z", "#a9dcf8", SK(1.5)) : ""}
</g>`;
};
/* 女主角：白短髮、藍綠眼睛、藍綠圍裙 */
const CLERK = (x, y, o = {}) => MAN(x, y, { girl: 1, shirt: "#fff", apron: "#1f9d98", hair: "#f1f7f8", hl: "#9ccdd4", iris: "#2cc4bd", ...o });
const GIRL = (x, y, o = {}) => MAN(x, y, { girl: 1, hair: "#7b4a35", hl: "#c98f6c", shirt: "#ffb3c1", iris: "#3e7fa6", ...o });
const SLIME = (x, y, s = 1, c = "#9be27a") => { const d = "M-31,16 C-33,-8 -14,-22 -4,-34 Q0,-39 3,-33 C12,-20 33,-8 31,16 Q29,26 16,24 Q8,28 0,25 Q-9,28 -17,24 Q-29,26 -31,16Z"; return `${GND(x + 3, y + 26 * s, 36 * s, 5 * s)}<g transform="translate(${x} ${y}) scale(${s})">${IP(d, c)}${TONE("M31,16 C33,-6 16,-18 8,-27 Q18,4 -6,25 Q8,28 16,24 Q29,26 31,16Z", .3)}${L("M-17,-10 Q-22,-3 -23,4", "#fff", 3.4)}${E(-9, 1, 4, 5.6, INK)}${E(10, 1, 4, 5.6, INK)}${O(-10.4, -1.4, 1.5, "#fff")}${O(8.6, -1.4, 1.5, "#fff")}${L("M-15,-8 L-6,-5 M16,-8 L7,-5", INK, 2.3)}${P("M-6,10 Q0,12 7,10 Q5,18 0,18 Q-5,18 -6,10Z", "#a8323f", SK(1.7))}</g>`; };

/* ---------- 小物件 ---------- */
const CRATE = (x, y, s, c = "#e3ab6d") => `${IR(x, y, s, s * .82, c, 2, { sw: 1.9, k: .6 })}${TONE(`M${x + s},${y} L${x + s},${y + s * .82} L${x + s * .3},${y + s * .82}Z`, .24)}${P(`M${x + s * .4},${y} h${s * .2} v${s * .3} l${-s * .1},${-s * .08} l${-s * .1},${s * .08}Z`, "#fff", SK(1.3))}`;
const COIN = (x, y, r = 14) => `${IO(x, y, r, amber.f)}${O(x, y, r * .72, "none", SK(1.3))}${B(x, y + r * .33, "10", { size: r * .85 })}${L(`M${n1(x - r * .8)},${n1(y - r * .25)} Q${n1(x - r * .6)},${n1(y - r * .7)} ${n1(x - r * .1)},${n1(y - r * .85)}`, "#fff", 2)}`;
const MILK = (x, y) => `${IP(`M${x - 15},${y - 12} L${x - 9},${y - 27} L${x + 9},${y - 27} L${x + 15},${y - 12}Z`, "#fff")}${IR(x - 10, y - 34, 20, 8, sky.f, 1, { sw: 1.8 })}${IR(x - 15, y - 12, 30, 39, "#fff", 1)}${P(`M${x - 14},${y + 6} Q${x - 7},${y - 2} ${x},${y + 6} T${x + 14},${y + 6} L${x + 14},${y + 26} L${x - 14},${y + 26}Z`, sky.f)}${B(x, y + 20, "MILK", { size: 9 })}`;
const BREAD = (x, y) => `${IP(`M${x - 25},${y + 25} L${x - 24},${y + 2} C${x - 36},${y - 18} ${x - 10},${y - 25} ${x},${y - 20} C${x + 10},${y - 25} ${x + 36},${y - 18} ${x + 24},${y + 2} L${x + 25},${y + 25}Z`, "#d98c45")}${P(`M${x - 18},${y + 19} L${x - 18},${y} C${x - 27},${y - 13} ${x - 8},${y - 18} ${x},${y - 14} C${x + 8},${y - 18} ${x + 27},${y - 13} ${x + 18},${y} L${x + 18},${y + 19}Z`, "#ffe7bd", SK(1.4))}${L(`M${x - 8},${y} l3,2 M${x + 6},${y - 5} l3,1 M${x + 2},${y + 10} l3,1`, INK, 1.4)}`;
const EGG = (x, y, c = "#fff6e6", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${IP("M0,-23 C12,-22 19,-3 19,6 C19,18 10,24 0,24 C-10,24 -19,18 -19,6 C-19,-3 -12,-22 0,-23Z", c)}${TONE("M10,-14 C17,-6 19,1 19,6 C19,18 10,24 0,24 C12,14 14,0 10,-14Z", .3)}${L("M-9,-6 Q-7,-12 -3,-15", "#fff", 2.8)}</g>`;
const BOBA = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${GND(3, 54, 34)}${L("M12,-62 L5,-6", INK, 10)}${L("M12,-62 L5,-6", coral.f, 6)}${IP("M-29,-34 L29,-34 L22,46 Q21,52 15,52 L-15,52 Q-21,52 -22,46Z", "#fff")}${P("M-26.500,-18 Q-14,-26 0,-18 T26.500,-18 L20.500,45 Q20,50 14,50 L-14,50 Q-20,50 -20.500,45Z", "#dfa772")}${P("M-26.500,-18 Q-14,-26 0,-18 T26.500,-18 L25,-4 Q12,4 0,-4 T-25,-4Z", "#fbe4c6")}${TONE("M24,-10 L20.500,45 Q20,50 14,50 L2,50 Q16,20 14,-14Z", .28)}${[[-12, 42], [-1, 43], [10, 42], [-7, 33], [5, 33], [15, 33], [-15, 32]].map(([a, b]) => O(a, b, 5, "#3a2530") + O(a - 1.6, b - 1.7, 1.4, "#fff")).join("")}${IR(-33, -41, 66, 9, "#fff", 4)}${L("M-19,-10 L-16,30", "#fff", 3.4)}</g>`;
const BENTO = (x, y) => `${IR(x, y, 70, 48, "#d2483f", 7)}${FR(x + 5, y + 5, 34, 38, "#fff", 3, SK(1.5))}${O(x + 22, y + 24, 5, coral.f, SK(1.5))}${L(`M${x + 11},${y + 12} l3,1 M${x + 30},${y + 36} l3,1 M${x + 30},${y + 11} l2,2 M${x + 11},${y + 35} l3,-1`, "#b9b3c6", 1.4)}${FR(x + 43, y + 5, 22, 17, "#8fd672", 3, SK(1.5))}${L(`M${x + 47},${y + 14} q4,-6 7,0 t7,0`, INK, 1.4)}${FR(x + 43, y + 26, 22, 17, amber.f, 3, SK(1.5))}${L(`M${x + 48},${y + 31} l12,7 M${x + 48},${y + 38} l12,-7`, INK, 1.4)}`;

/* ---------- 版面 ---------- */
const plain = s => String(s).replace(/"/g, "&quot;").replace(/</g, "&lt;");
const wrap = (h, cap, inner) => `<svg viewBox="0 0 340 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${plain(cap)}">${DEFS}<rect width="340" height="${h}" rx="9" fill="${PAPER}"/>${inner}</svg>`;
const CAP = (h, cap) => T(170, h - 13, cap, { size: 14, w: 800, max: 318 });
/* 漫畫分鏡。o.floor 地板高度、o.rays 集中線中心 */
const SCENE = (tone, h, cap, inner, o = {}) => { const [a, b] = BG[tone], H = h - 44, fl = o.floor; return wrap(h, cap, `<svg x="6" y="6" width="328" height="${H}" viewBox="6 6 328 ${H}">${`<rect x="0" y="0" width="340" height="${h}" fill="${a}"/>`}${o.rays ? RAYS(o.rays[0], o.rays[1], o.rays[2] || 90) : HT(o.ht || 330, 10, 150)}${fl ? `${P(`M0,${fl} Q90,${fl - 3} 170,${fl} T340,${fl - 1} L340,${h} L0,${h}Z`, b)}${L(`M0,${fl} Q90,${fl - 3} 170,${fl} T340,${fl - 1}`, INK, 2)}${L(`M20,${fl + 9} l26,0 M288,${fl + 13} l30,0 M150,${fl + 17} l20,0`, INK, 1.3, 'opacity=".5"')}` : ""}${inner}</svg>${P(rr(6, 6, 328, H, 3, 1.2), "none", SK(3.4))}${CAP(h, cap)}`); };
/* 稿紙圖解 */
const DIAG = (h, cap, inner) => wrap(h, cap, `${HT(336, h, 120, "#f7c4ba", .6)}${HT(4, 4, 90, "#b5e2de", .9)}${P(rr(5, 5, 330, h - 10, 11, 1.2), "none", SK(2.6))}${inner}${cap ? CAP(h - 4, cap) : ""}`);

const ANALOGY = {
0: SCENE("sky", 240, "從第 1 行開始，一行做完才做下一行", `
${CLERK(74, 76, { R: [34, 6], mood: "happy" })}${SFX(118, 36, "好！", 22, amber.f)}${NOTE(74, 176, "超聽話的新店員")}
${IR(160, 22, 160, 162, "#c98a52", 8)}${L("M168,60 q3,20 0,50 M313,70 q-3,30 0,70", INK, 1.2)}${IR(170, 36, 140, 140, "#fff", 2, { flat: 1 })}${IR(214, 13, 52, 20, "#b7b3c7", 5)}${O(240, 19, 3, INK)}
${B(240, 57, "工作清單", { size: 16 })}${L("M205,63 Q240,60 275,64", coral.f, 3)}
${["開燈", "掃地", "排牛奶"].map((s, i) => `${i ? "" : FR(177, 70, 126, 30, amber.f, 5)}${NUM(193, 85 + i * 33, i + 1, i ? "#fff" : peach.f, 10)}${T(211, 90 + i * 33, s, { a: "start", size: 16, w: i ? 600 : 800 })}`).join("")}`, { floor: 148, ht: 20 }),

1: (() => {
  const card = (x, ch, title, num, how, ok) => { const c = ok ? mint : coral; return `${IR(x, 42, 146, 122, "#fff", 8)}${IR(x, 42, 146, 26, c.f, 8, { flat: 1 })}${B(x + 12, 60, title, { size: 14, a: "start" })}${ok ? OK(x + 131, 54, 9) : NO(x + 131, 54, 9)}
    ${IR(x + 12, 78, 48, 52, c.l, 4, { sw: 1.9 })}${B(x + 36, 115, ch, { size: 31, mono: 1 })}${T(x + 70, 92, "編號", { size: 12, c: SUB, a: "start" })}${B(x + 70, 115, num, { size: 20, c: c.t, a: "start", mono: 1 })}${T(x + 73, 153, how, { size: 13 })}`; };
  const cells = (y, list) => { let x = 24, h = ""; for (const [ch, wide, bad] of list) { const w = wide ? 30 : 18; h += IR(x, y, w - 3, 26, bad ? coral.f : "#fff", 3, { sw: 1.6, flat: !bad }) + T(x + (w - 3) / 2, y + 18, ch, { size: 14, mono: 1, w: 700 }); x += w; } return h; };
  const pre = [..."print"].map(c => [c]), mid = [["你", 1], ["好", 1]];
  return SCENE("sky", 356, "中文字本來就寬，放在引號裡沒問題", `
${B(170, 30, "長得像雙胞胎，但「身分證編號」不同", { size: 15 })}
${card(18, "(", "半形括號", "40", "英文鍵盤打的", 1)}${card(176, "（", "全形括號", "65288", "注音鍵盤打的", 0)}
${NOTE(170, 187, "電腦只看編號，不看長相！", { f: amber.f })}
${OK(34, 214, 9)}${B(50, 219, "正確：每格都窄窄的", { size: 14, a: "start" })}${cells(228, [...pre, ["("], ['"'], ...mid, ['"'], [")"]])}
${NO(34, 270, 9)}${B(50, 275, "錯誤：紅色格子特別寬＝全形", { size: 14, a: "start" })}${cells(281, [...pre, ["（", 1, 1], ["＂", 1, 1], ...mid, ["＂", 1, 1], ["）", 1, 1]])}`);
})(),

2: SCENE("sky", 240, "你寫 print(...)，電腦就把裡面的字喊出來", `
${CS(76, 14, 188, 'print("歡迎光臨")', 16, 30)}
${MAN(68, 86, { R: [30, 14], mood: "talk", shirt: amber.f })}
<g transform="rotate(-8 130 104)">${IP("M104,97 L118,97 L158,72 L158,136 L118,111 L104,111Z", coral.f)}${TONE("M118,111 L158,136 L158,112 L118,104Z", .35)}${IE(158, 104, 8, 32, "#fff")}${E(158, 104, 3.5, 13, INK)}${IR(112, 111, 9, 18, INK, 3, { flat: 1 })}</g>
${L("M178,72 L190,64 M182,100 L198,99 M180,130 L193,137", INK, 3.4)}
${BURST(262, 104, 72, 46)}${B(262, 111, "歡迎光臨！", { size: 18 })}`, { floor: 158, rays: [180, 104, 100] }),

3: SCENE("sky", 240, "錯誤訊息＝警示燈：告訴你哪裡要檢查", `
${IP("M12,160 L12,86 Q16,34 72,28 Q170,18 268,28 Q324,34 328,86 L328,160 Q170,174 12,160Z", "#5b5877", { dy: 3 })}${TONE("M12,160 L12,130 Q170,150 328,130 L328,160 Q170,174 12,160Z", .5)}${L("M26,82 Q32,46 76,40 Q120,35 160,34", "#fff", 2.6, 'opacity=".7"')}
${IO(78, 98, 42, "#fff")}${[...Array(9)].map((_, i) => { const a = Math.PI * (.8 + i * .175), p = r => `${n1(78 + r * Math.cos(a))},${n1(98 + r * Math.sin(a))}`; return L(`M${p(37)} L${p(i % 2 ? 32 : 28)}`, i > 6 ? coral.t : INK, 2.6); }).join("")}${L("M78,98 L98,78", coral.t, 4)}${O(78, 98, 6, INK)}${B(78, 129, "km/h", { size: 11 })}
${IR(134, 62, 108, 72, INK, 6, { sw: 3 })}${CODE(145, 91, "line 3", { size: 15 })}${B(145, 117, "NameError", { size: 15, c: "#ff9b96", mono: 1, a: "start" })}
${BURST(286, 98, 41, 41, amber.f, 14)}${IP("M286,74 L308,113 L264,113Z", coral.f)}${L("M286,87 L286,99", INK, 5)}${O(286, 107, 2.8, INK)}
${NOTE(90, 180, "line 3＝在第 3 行")}${NOTE(246, 180, "NameError＝名字打錯")}`),

4: SCENE("sky", 240, "電腦只做 1、2、3，# 後面的筆記會跳過", `
${IR(26, 18, 206, 170, "#fff", 3)}${FR(28, 20, 26, 166, coral.l)}${L("M54,20 L54,186", coral.f, 2)}${[0, 1, 2, 3].map(i => `${O(42, 42 + i * 40, 4, INK)}${L(`M22,${42 + i * 40} Q30,${36 + i * 40} 42,${42 + i * 40}`, INK, 3)}`).join("")}
${B(142, 48, "番茄炒蛋", { size: 19 })}${L("M96,56 Q142,52 190,57", coral.f, 3)}
${["打蛋", "加鹽", "下鍋炒"].map((s, i) => `${NUM(78, 84 + i * 36, i + 1, amber.f, 11)}${B(97, 90 + i * 36, s, { a: "start", size: 17 })}${L(`M64,${102 + i * 36} L222,${102 + i * 36}`, "#cfe3f0", 1.4)}`).join("")}
${T(138, 126, "# 太鹹", { a: "start", size: 17, c: "#8b8799", mono: 1, w: 600 })}${L("M134,132 Q165,137 200,131", "#8b8799", 1.6)}
<g transform="rotate(38 262 76)">${IR(253, 14, 19, 82, amber.f, 0)}${L("M259,24 L259,94 M266,24 L266,94", INK, 1.2)}${IR(253, 3, 19, 11, "#ff9db0", 4)}${IR(253, 14, 19, 9, "#c9c6d3", 0, { flat: 1, sw: 1.8 })}${IP("M253,96 L272,96 L262.500,117Z", "#ffdfc2")}${P("M259.300,110 L265.700,110 L262.500,117Z", INK)}</g>
${GND(284, 184, 44)}${IE(283, 166, 42, 15, "#fff")}${E(283, 164, 32, 9.5, "none", SK(1.3))}${IP("M256,163 Q258,147 275,151 Q288,142 300,152 Q313,155 309,164 Q284,174 256,163Z", amber.f, { sw: 1.9 })}${[[270, 158], [287, 155], [299, 161]].map(([x, y]) => E(x, y, 7, 5, "#ef5746", SK(1.5)) + L(`M${x - 3},${y - 2} l3,-1`, "#fff", 1.6)).join("")}${L("M270,138 q-5,-6 0,-11 M286,134 q-5,-6 0,-11 M300,138 q-5,-6 0,-11", INK, 1.8)}`, { floor: 160 }),

5: SCENE("mint", 240, "price = 40：把 35 拿出來，換成 40", `
${B(170, 32, "變數＝貼著名字的寄物櫃", { size: 16 })}${GND(174, 188, 160, 5)}
${[["price", "35", sky.f], ["name", '"Seb"', coral.f], ["coins", "10", amber.f]].map(([n, v, c], i) => { const x = 20 + i * 101; return `${IR(x, 44, 98, 140, c, 3, { dy: 3 })}${TONE(`M${x + 98},44 L${x + 98},184 L${x + 40},184Z`, .28)}${IR(x + 10, 52, 78, 24, "#fff", 2, { sw: 1.9 })}${B(x + 49, 69, n, { size: 15, mono: 1 })}${IR(x + 10, 86, 78, 56, INK, 3, { flat: 1 })}${IR(x + 18, 95, 62, 38, "#fff", 2, { sw: 1.8 })}${B(x + 49, 121, v, { size: 19, mono: 1, max: 54 })}${L(`M${x + 16},155 l34,0 M${x + 16},163 l34,0 M${x + 16},171 l34,0`, INK, 2.2)}${IO(x + 76, 163, 6, "#fff", { sw: 1.8 })}${O(x + 76, 163, 1.8, INK)}`; }).join("")}`, { floor: 172 }),

6: SCENE("mint", 240, '"12" 是標籤上的字，12 才是真的數量', `
${B(170, 31, "資料像商品一樣，分區擺放", { size: 16 })}
${[["文字", "str", '"茶葉蛋"', lilac.f], ["整數", "int", "12", mint.f], ["小數", "float", "0.5", peach.f], ["真假", "bool", "True", sky.f]].map(([n, e, v, c], i) => { const x = 14 + i * 79, m = x + 37; const icon = [
    EGG(m, 111, "#b0713f", .9) + L(`M${m - 9},104 l6,6 l-3,7 M${m + 3},100 l3,8 l7,3`, INK, 1.7),
    CRATE(m - 26, 111, 25) + CRATE(m + 1, 111, 25) + CRATE(m - 13, 90, 25),
    IR(m - 13, 92, 26, 42, "#fff", 5) + FR(m - 11, 112, 22, 20, sky.f, 3) + L(`M${m - 11},112 L${m + 11},112`, INK, 1.6) + IR(m - 7, 84, 14, 8, coral.f, 2, { flat: 1 }),
    IR(m - 26, 98, 52, 28, mint.f, 14) + IO(m + 12, 112, 10, "#fff", { sw: 2, flat: 1 }) + L(`M${m - 17},112 l5,5 l8,-9`, INK, 3)][i];
  return `${IR(x, 42, 74, 144, "#fff", 4, { dy: 2.500 })}${FR(x + 1, 43, 72, 34, c, 2)}${L(`M${x},77 L${x + 74},77`, INK, 2)}${B(m, 58, n, { size: 14 })}${B(m, 72, e, { size: 12, mono: 1 })}${icon}${L(`M${x},145 L${x + 74},145`, INK, 1.6)}${B(m, 171, v, { size: 16, mono: 1, max: 62 })}`; }).join("")}`),

7: SCENE("mint", 252, "// 算「能買幾個」，% 算「剩多少」", `
${B(170, 31, "口袋有 100 元，便當一個 35 元", { size: 16 })}
${BENTO(18, 48)}${BENTO(98, 48)}${[53, 133].map(x => NOTE(x, 103, "35 元", { f: amber.f, h: 20 })).join("")}
${COIN(222, 80, 17)}${COIN(258, 74, 17)}${COIN(294, 80, 17)}${NOTE(258, 108, "剩 30 元", { f: "#fff", h: 20 })}
${IR(16, 130, 150, 66, INK, 6)}${CODE(91, 157, "100 // 35 = 2", { a: "middle", size: 15.5 })}${B(91, 183, "買得起 2 個！", { size: 14, c: amber.f })}
${IR(176, 130, 150, 66, INK, 6)}${CODE(251, 157, "100 % 35 = 30", { a: "middle", size: 15.5 })}${B(251, 183, "剩下 30 元", { size: 14, c: amber.f })}`),

8: SCENE("mint", 246, "便條紙上寫的是「字」，要算錢先用 int()", `
${CLERK(62, 92, { mood: "talk", R: [27, 34] })}${GIRL(174, 92, { mood: "happy", L: [-27, 34] })}
${IR(2, 142, 226, 13, "#f0bd80", 2)}${IR(8, 155, 214, 60, "#d2925a", 0, { flat: 1 })}${TONE("M8,155 L222,155 L222,176 Q110,164 8,174Z", .4)}${BOBA(118, 122, .37)}
${BUB(12, 14, 104, 34, "要幾杯？", 58, 60)}${BUB(146, 14, 56, 34, "3", 172, 60, { size: 20 })}
${ARR(214, 118, 240, 118)}<g transform="rotate(5 288 110)">${IP("M250,68 L328,68 L328,142 L312,156 L250,156Z", amber.f)}${P("M328,142 L312,142 L312,156Z", "#fff", SK(1.8))}${T(288, 94, "cups", { size: 15, mono: 1, w: 700 })}${B(288, 132, '"3"', { size: 32, mono: 1 })}</g>${IO(289, 68, 6, coral.f, { sw: 1.8 })}`, { ht: 330 }),

9: SCENE("mint", 246, "f 寫在最前面，{ } 就會自動填入資料", `
${IR(22, 16, 296, 112, "#fff", 2, { dy: 2.500 })}${L("M44,17 L44,127", coral.f, 2)}${[0, 1, 2, 3].map(i => L(`M23,${40 + i * 24} L317,${40 + i * 24}`, "#cfe3f0", 1.3)).join("")}
${IO(70, 42, 16, coral.f)}${B(70, 50, "f", { size: 25, mono: 1 })}${B(96, 47, "這是一張「填空」考卷", { a: "start", size: 15 })}
${B(50, 101, "我叫", { a: "start", size: 20 })}${IR(94, 78, 80, 32, sky.l, 4)}${B(134, 100, "{name}", { size: 17, c: sky.t, mono: 1 })}
${B(176, 101, "，今年", { a: "start", size: 20 })}${IR(240, 78, 64, 32, sky.l, 4)}${B(272, 100, "{age}", { size: 17, c: sky.t, mono: 1 })}
${ARR(170, 134, 170, 155)}${IR(48, 159, 244, 34, amber.f, 17)}${B(170, 183, "我叫Seb，今年30歲", { size: 19 })}`),

10: SCENE("lemon", 246, "if 就是店員心裡的這條規定", `
${ARR(112, 104, 60, 140, mint.f, { bend: 22, w: 6, h: 14 })}${ARR(228, 104, 280, 140, coral.f, { bend: -22, w: 6, h: 14 })}
${IP("M170,54 L240,104 L170,154 L100,104Z", "#fff", { dy: 3 })}${B(170, 104, "age >= 18", { size: 16, mono: 1 })}${B(170, 125, "滿 18 歲？", { size: 13, c: SUB })}
${IO(170, 36, 23, coral.f)}${O(170, 36, 17, "#fff", SK(1.8))}${B(170, 42, "18+", { size: 16 })}
${SFX(70, 82, "成立", 20, mint.f, -6)}${SFX(272, 82, "不成立", 20, coral.f, 6)}
${IR(14, 146, 108, 46, "#fff", 8)}${OK(36, 169, 12)}${B(82, 175, "可以買", { size: 17 })}
${IR(218, 146, 108, 46, "#fff", 8)}${NO(240, 169, 12)}${B(286, 175, "不能買", { size: 17 })}`, { rays: [170, 104, 100] }),

11: SCENE("lemon", 246, "編號從 0 開始：shop[0] 是牛奶", `
${CS(36, 14, 268, 'shop = ["牛奶", "麵包", "蛋"]', 15, 30)}
${IR(14, 52, 312, 112, "#d2925a", 3, { dy: 3 })}
${["牛奶", "麵包", "蛋"].map((v, i) => { const x = 22 + i * 100, m = x + 48; return `${IR(x, 59, 95, 97, "#8a5632", 2, { flat: 1 })}${TONE(`M${x},59 L${x + 95},59 L${x + 95},76 Q${x + 48},84 ${x},76Z`, .6)}${[() => MILK(m, 102), () => BREAD(m, 104), () => EGG(m, 103)][i]()}${B(m, 149, v, { size: 14, c: "#fff" })}${IO(m, 180, 14, coral.f)}${B(m, 186.500, i, { size: 18, mono: 1 })}`; }).join("")}`),

12: SCENE("lemon", 250, "for item in shelf：每一個都檢查一次", `
${IR(12, 92, 316, 11, "#d2925a", 1)}${[36, 296].map(x => IR(x, 103, 7, 18, "#a86b3c", 0, { flat: 1 })).join("")}
${[peach.f, lilac.f, mint.f, sky.f].map((c, i) => { const x = 34 + i * 76; return `${CRATE(x, 51, 49, c)}${B(x + 24, 43, `第 ${i + 1} 圈`, { size: 13, c: i < 2 ? mint.t : i === 2 ? INK : SUB })}${i < 2 ? OK(x + 46, 54, 10) : i === 2 ? L(`M${x - 9},52 l-6,-6 M${x - 11},66 l-8,0 M${x + 58},52 l6,-6 M${x + 60},66 l8,0`, coral.t, 3) : ""}`; }).join("")}
${CLERK(210, 140, { s: .95, L: [-15, 36], R: [22, 0], mood: "talk", nogrd: 1 })}${IR(178, 166, 26, 34, "#c98a52", 2)}${FR(181, 171, 20, 27, "#fff")}${L("M184,178 l13,0 M184,184 l13,0 M184,190 l9,0", INK, 1.5)}
${NOTE(84, 142, "已檢查 2 個", { f: mint.f })}${BUB(246, 128, 82, 32, "第 3 個…", 238, 152, { size: 14 })}`),

13: SCENE("lemon", 246, "還沒滿 → 再搬一箱；滿了 → 停止", `
${GND(104, 192, 78, 5)}${[0, 1, 2, 3, 4].map(i => { const y = 158 - i * 33; return `${i < 3 ? CRATE(48, y, 29) + CRATE(83, y, 29) + CRATE(118, y, 29) : FR(50, y + 3, 96, 19, "#fff", 3, `opacity=".75" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 4"`)}${IR(34, y + 24, 130, 5, "#8d89a6", 0, { sw: 1.7 })}`; }).join("")}${IR(30, 16, 9, 176, "#8d89a6", 1)}${IR(159, 16, 9, 176, "#8d89a6", 1)}
${ARR(206, 100, 172, 62, coral.f, { bend: -12 })}
${CLERK(256, 100, { L: [-16, 36], R: [16, 36], mood: "talk", sweat: 1 })}${CRATE(234, 128, 44)}${SFX(300, 54, "嘿咻！", 21, amber.f, 8)}${NOTE(254, 184, "目前 3 層，最多 5 層")}`, { floor: 172, ht: 330 }),

14: SCENE("lemon", 246, "return：做好以後，把飲料交給客人", `
${B(170, 31, "設定一次，之後一直重複使用", { size: 16 })}
${GND(90, 194, 72)}${IR(20, 44, 136, 146, lilac.f, 10, { dy: 3 })}${TONE("M156,60 L156,180 Q156,190 146,190 L60,190Z", .3)}${IR(29, 53, 118, 32, INK, 4, { flat: 1 })}${CODE(88, 74, "def 珍奶(甜度):", { a: "middle", size: 13.5, max: 108 })}
${IE(88, 122, 38, 24, coral.t)}${IE(88, 116, 38, 24, coral.f, { flat: 1 })}${L("M60,106 Q72,97 88,97", "#fff", 3)}${B(88, 124, "珍奶", { size: 22 })}${B(88, 173, "按一下就自動做", { size: 14 })}
${SFX(186, 88, "叮！", 24, amber.f)}${ARR(168, 122, 212, 122, coral.f, { w: 6, h: 14 })}${BOBA(270, 126, 1.12)}${STAR(318, 74, 9)}${STAR(222, 160, 7)}`, { floor: 178, ht: 330 }),

15: SCENE("rose", 246, "每次結果都不一樣，遊戲才有驚喜！", `
${GND(94, 150, 54, 6)}<g transform="translate(92 88) rotate(-7)">${IP("M0,-52 L47,-27 L47,29 L0,54 L-47,29 L-47,-27Z", "#fff", { dy: 2.500 })}${P("M47,-27 L47,29 L0,54 L0,-2Z", "#d8d4e4")}${TONE("M47,-27 L47,29 L0,54 L0,-2Z", .3)}${L("M-47,-27 L0,-2 L47,-27 M0,-2 L0,54", INK, 2.2)}
${E(0, -27, 9, 5.5, coral.f, SK(1.5))}${[[-35, -8], [-23, 13], [-12, 34]].map(([a, b]) => E(a, b, 4.6, 6.4, INK, `transform="rotate(-14 ${a} ${b})"`)).join("")}${[[13, 12], [35, 0], [13, 36], [35, 24]].map(([a, b]) => E(a, b, 4.4, 6, INK, `transform="rotate(14 ${a} ${b})"`)).join("")}</g>${L("M26,62 q-8,14 -6,30 M34,52 l-6,-6 M152,136 q10,-10 11,-22", INK, 2.4)}
${[-1, 1].map(i => `<g transform="rotate(${i * 17} 250 178)">${IR(220, 44, 60, 88, lilac.f, 5)}${FR(226, 50, 48, 76, "none", 3, SK(1.5))}${B(250 + i * 10, 78, "?", { size: 24 })}</g>`).join("")}${BURST(250, 82, 52, 60, amber.f, 16)}${IR(221, 38, 58, 88, "#fff", 5)}${STAR(250, 64, 17, amber.f)}${B(250, 109, "SSR", { size: 21, c: coral.t })}
${CS(24, 164, 134, "randint(1, 6)", 15)}${CS(184, 164, 134, "choice(卡池)", 15)}`, { rays: [170, 90, 90] }),

16: SCENE("rose", 252, "先用中文說規則，再一句一句翻成程式", `
${B(80, 28, "中文規則", { size: 15 })}${B(252, 28, "Python", { size: 15 })}
${[["每一回合", "while True:"], ["電腦出拳", "random.choice(拳)"], ["比較誰贏", "if me == pc:"], ["記分", "win = win + 1"]].map(([a, b], i) => { const y = 37 + i * 41; return `${IR(16, y, 124, 33, "#fff", 4)}${NUM(35, y + 16.5, i + 1, amber.f, 10)}${B(52, y + 22, a, { a: "start", size: 16 })}${ARR(147, y + 16.5, 171, y + 16.5)}${IR(177, y, 148, 33, INK, 4)}${CODE(187, y + 21.5, b, { size: 14, max: 130 })}`; }).join("")}`),

17: SCENE("rose", 260, "沒有人倒下 → 回到開頭，再跑一圈", `
${ARR(228, 42, 278, 86, amber.f, { bend: -14, w: 5, h: 13 })}${ARR(278, 134, 228, 180, amber.f, { bend: -14, w: 5, h: 13 })}${ARR(112, 180, 62, 134, amber.f, { bend: -14, w: 5, h: 13 })}${ARR(62, 86, 112, 42, amber.f, { bend: -14, w: 5, h: 13 })}
${[[170, 36, "顯示血量", mint.f], [274, 110, "玩家行動", sky.f], [170, 186, "敵人行動", lilac.f], [68, 110, "有人倒下？", coral.f]].map(([x, y, s, c], i) => `${IR(x - 57, y - 19, 114, 38, "#fff", 19)}${NUM(x - 41, y, i + 1, c, 10.5)}${B(x + 13, y + 5.500, s, { size: 15, max: 74 })}`).join("")}
<g transform="translate(171 104) scale(.78) translate(-170 -106)">${IP("M140,92 Q170,84 200,92 Q216,100 214,124 Q209,136 196,125 L188,118 L152,118 L144,125 Q131,136 126,124 Q124,100 140,92Z", "#8d89a6")}${L("M148,97 L148,111 M141,104 L155,104", INK, 4.4)}${IO(187, 100, 4.4, coral.f, { sw: 1.5, flat: 1 })}${IO(197, 107, 4.4, amber.f, { sw: 1.5, flat: 1 })}</g>${B(170, 146, "遊戲迴圈", { size: 17 })}`, { rays: [170, 110, 80] }),

18: SCENE("lilac", 246, "背包每一格都貼著名稱，用名字就找得到", `
${GND(108, 194, 84)}${L("M72,46 Q72,14 106,14 Q140,14 140,46", INK, 12)}${L("M72,46 Q72,14 106,14 Q140,14 140,46", "#a86b3c", 7.5)}${IR(26, 36, 160, 156, "#dc9a58", 26, { dy: 3 })}${TONE("M186,80 L186,166 Q186,192 160,192 L70,192 Q170,170 172,80Z", .3)}${IP("M26,80 L26,62 Q26,36 52,36 L160,36 Q186,36 186,62 L186,80 Q106,104 26,80Z", "#b87a45")}${IR(94, 78, 24, 22, amber.f, 4)}${O(106, 89, 3, INK)}
${[["藥水", 3], ["炸彈", 1], ["鑰匙", 2]].map(([k, v], i) => { const y = 107 + i * 27; return `${IR(42, y, 128, 23, "#fff", 3, { sw: 1.7, flat: 1 })}${i === 0 ? P(`M54,${y + 3} L60,${y + 3} L60,${y + 8} Q67,${y + 12} 65,${y + 19} L49,${y + 19} Q47,${y + 12} 54,${y + 8}Z`, coral.f, SK(1.5)) : i === 1 ? `${O(56, y + 13, 7, INK)}${L(`M60,${y + 7} q3,-5 7,-3`, INK, 1.8)}${O(68, y + 4, 2.4, coral.f)}${O(54, y + 11, 1.6, "#fff")}` : `${O(53, y + 11.5, 5, amber.f, SK(1.6))}${O(53, y + 11.5, 1.4, INK)}${L(`M58,${y + 11.500} L69,${y + 11.500} M66,${y + 11.500} l0,4`, INK, 2.4)}`}${B(77, y + 17, k, { a: "start", size: 15 })}${B(160, y + 17, "×" + v, { a: "end", size: 15, c: coral.t })}`; }).join("")}
${MAN(262, 94, { shirt: mint.f, mood: "talk", L: [-26, 14] })}${BUB(202, 14, 126, 34, "藥水剩幾瓶？", 262, 60)}${CS(198, 166, 130, 'bag["藥水"] → 3', 14, 27)}`, { floor: 176, ht: 330 }),

19: SCENE("lilac", 240, "像洗菜：先洗掉多餘的東西，再拿來用", `
${GIRL(58, 90, { mood: "happy", R: [28, 26] })}${BUB(12, 14, 106, 34, '"  YeS  "', 58, 58, { mono: 1, size: 16 })}
${ARR(94, 128, 118, 128)}
${L("M176,46 L176,32 Q176,20 164,20 L146,20", INK, 13)}${L("M176,46 L176,32 Q176,20 164,20 L146,20", "#c9c6d3", 8)}${[[172, 60], [180, 70], [170, 80]].map(([x, y]) => P(`M${x},${y - 7} q7,9 0,13 q-7,-4 0,-13Z`, sky.f, SK(1.6))).join("")}
${GND(176, 178, 56)}${IP("M120,100 L228,100 L216,164 Q214,174 204,174 L144,174 Q134,174 132,164Z", "#fff", { dy: 2.500 })}${TONE("M228,100 L216,164 Q214,174 204,174 L166,174 Q204,150 210,100Z", .3)}${IE(174, 100, 55, 10, sky.f, { flat: 1 })}${IP("M158,101 Q148,82 164,80 Q170,70 180,79 Q198,78 192,101Z", "#8fd672", { flat: 1 })}${L("M175,99 Q173,90 168,86 M176,94 L184,87", INK, 1.5)}${[[142, 97, 8], [206, 97, 9], [218, 93, 5], [132, 91, 4]].map(([x, y, r]) => O(x, y, r, "#fff", SK(1.6))).join("")}
${B(174, 133, ".strip()", { size: 16, mono: 1, c: sky.t })}${B(174, 156, ".lower()", { size: 16, mono: 1, c: sky.t })}
${ARR(230, 128, 254, 128)}${BURST(292, 126, 42, 34, amber.f)}${B(292, 133, '"yes"', { size: 20, mono: 1 })}${SFX(284, 76, "乾淨！", 20, mint.f)}`, { floor: 158, ht: 20 }),

20: SCENE("lilac", 250, "下面有安全網（except）：失手也不會受傷", `
${[26, 300].map(x => `${IR(x, 78, 14, 140, amber.f, 1)}${[0, 1, 2, 3].map(i => P(`M${x},${96 + i * 28} l14,-9 l0,10 l-14,9Z`, INK)).join("")}${IR(x - 9, 70, 32, 10, coral.f, 2)}`).join("")}
${MAN(166, 40, { s: .86, nogrd: 1, L: [-34, 16], R: [34, 22], mood: "o", shirt: coral.f, sweat: 1 })}${L("M38,78 Q168,106 302,78", INK, 3.6)}
${L("M100,58 L232,54", INK, 6.5)}${L("M100,58 L232,54", "#dc9a58", 3)}${SFX(78, 44, "晃…", 21, lilac.f, -10)}${NOTE(272, 38, "try：試試看", { f: sky.f })}
${(() => { const top = x => 146 + 24 * Math.sin((x - 40) / 260 * Math.PI); let v = ""; for (let x = 52; x <= 290; x += 17) v += `M${x},${n1(top(x))} L${n1(x - 8.5)},${n1(top(x) + 14)} L${x},${n1(top(x) + 28)} L${n1(x + 8.5)},${n1(top(x) + 14)}Z `; return L(v, INK, 1.5); })()}${L("M40,146 Q170,194 300,146", INK, 7.5)}${L("M40,146 Q170,194 300,146", mint.f, 4)}
${NOTE(170, 134, "except：安全網", { f: mint.f })}`),

21: SCENE("lilac", 240, "一個模具，做出很多個不同口味的雞蛋糕", `
${(() => { const cake = "M-21,24 L-21,-4 C-21,-28 21,-28 21,-4 L21,24 Q0,28 -21,24Z";
  return `${GND(88, 180, 74)}${IR(150, 98, 28, 14, "#a86b3c", 5)}${IR(18, 38, 134, 138, "#7f7b9a", 10, { dy: 3 })}${TONE("M152,50 L152,166 Q152,176 142,176 L60,176Z", .4)}${IR(28, 48, 114, 118, "#4b4765", 6, { flat: 1 })}${B(85, 72, "模具（class）", { size: 15, c: "#fff" })}<g transform="translate(85 122) scale(1.35)">${IP(cake, INK, { flat: 1 })}${L(cake, amber.f, 1.8, 'stroke-dasharray="5 4"')}</g>
${ARR(184, 84, 212, 72, coral.f, { w: 5 })}
${[["草莓", "#ff9db0", 266, 66, 1], ["抹茶", "#9bd672", 230, 144, 0], ["芋頭", "#c3a6f5", 296, 144, 2]].map(([n, c, x, y, m]) => `${GND(x + 2, y + 30, 28, 4)}<g transform="translate(${x} ${y}) scale(1.12)">${IP(cake, c)}${TONE("M21,-4 L21,24 Q12,26 2,26 Q16,10 12,-18 Q21,-14 21,-4Z", .3)}${L("M-14,-8 Q-12,-15 -6,-17", "#fff", 2.6)}${m === 1 ? L("M-11,-1 q3,-5 6,0 M5,-1 q3,-5 6,0", INK, 2) : `${E(-7, -2, 2.6, 3.6, INK)}${E(7, -2, 2.6, 3.6, INK)}${O(-7.8, -3.5, 1, "#fff")}${O(6.2, -3.5, 1, "#fff")}`}${P("M-4,4 Q0,5 4,4 Q3,9 0,9 Q-3,9 -4,4Z", "#a8323f", SK(1.3))}${B(0, 21, n, { size: 11.5 })}</g>`).join("")}`; })()}`, { floor: 164, ht: 330 }),

22: SCENE("lilac", 246, "快速翻過去就在動（遊戲每秒翻 60 頁）", `
${B(170, 32, "翻頁動畫：每一頁只差一點點", { size: 16 })}
${[0, 1, 2, 3, 4].map(i => { const x = 13 + i * 64, up = [0, 17, 27, 17, 0][i]; return `${IR(x, 44, 58, 104, "#fff", 2, { dy: 2.500 })}${L(`M${x + 4},140 L${x + 54},140`, INK, 1.6)}${E(x + 29, 140, 13 - up / 4, 2.6, "url(#m-hatch)")}${up ? L(`M${x + 18},${134} l0,${-up * .5} M${x + 29},${136} l0,${-up * .5} M${x + 40},${134} l0,${-up * .5}`, INK, 1.4) : ""}${MAN(x + 29, 100 - up, { s: .62, nogrd: 1, shirt: sky.f, L: up ? [-24, 8] : [-20, 42], R: up ? [24, 8] : [20, 42], mood: up > 20 ? "happy" : "smile" })}`; }).join("")}
${ARR(22, 176, 318, 176, coral.f, { w: 6, h: 14 })}${SFX(170, 183, "啪啦啪啦", 22, amber.f, -3)}`, { ht: 20 }),

23: SCENE("lilac", 246, "電腦看不懂圖片，只比較兩個看不見的方框", `
${MAN(86, 78, { shirt: sky.f, mood: "o", R: [24, 30], sweat: 1 })}${SLIME(166, 132, 1)}
${FR(48, 42, 84, 112, "none", 2, `stroke="${sky.t}" stroke-width="3" stroke-dasharray="8 5"`)}${FR(116, 86, 98, 76, "none", 2, `stroke="${coral.t}" stroke-width="3" stroke-dasharray="8 5"`)}${FR(116, 86, 16, 68, lilac.t, 0, 'opacity=".55"')}
${NOTE(90, 27, "角色的方框", { f: sky.f })}${NOTE(165, 182, "怪物的方框", { f: coral.f })}
${BURST(268, 72, 62, 44, amber.f)}${SFX(268, 82, "撞到！", 27, coral.f)}${B(272, 140, "紫色＝重疊了", { size: 15, c: lilac.t })}`, { rays: [130, 110, 90] }),
};

/* ===== 課文圖解 ===== */
/* 鍵盤：[鍵, 寬度比例]，自動排滿一整排 */
const KBD = (rows, hl, cap) => { const H = 41, W = 306, h = rows.length * H + 18; return DIAG(h + 48, cap, `${IR(12, 13, 316, h - 4, "#a9a5bd", 9)}${rows.map((row, r) => { const ks = row.map(k => Array.isArray(k) ? k : [k, 1]), sum = ks.reduce((n, k) => n + k[1], 0), gap = 5, u = (W - gap * (ks.length - 1)) / sum; let x = 17; return ks.map(([k, w]) => { const kw = u * w, on = hl.includes(k), y = 20 + r * H; const out = k === "" ? "" : `${IR(x, y, kw, 30, on ? amber.f : "#fff", 4, { sw: 1.7, dx: .6, dy: 2, k: .5 })}${T(x + kw / 2, y + 20.500, k, { size: k.length > 2 ? 13 : 16, w: on ? 900 : 600, mono: 1, max: kw - 3 })}`; x += kw + gap; return out; }).join(""); }).join("")}`); };
const c3 = [sky, amber, mint];
const DIA = (x, y, w, h) => { const d = `M${x},${y - h / 2} L${x + w / 2},${y} L${x},${y + h / 2} L${x - w / 2},${y}Z`; return IP(d, amber.l, { dy: 2.500 }) + TONE(`M${x},${y + h / 2} L${x + w / 2},${y} L${x + w * .2},${y}Z`, .22); };

const BODY = {
flow: DIAG(222, "電腦一定從第 1 行開始，一行一行往下做", `
${WIN(14, 30, 110, ['print("A")', 'print("B")'], { size: 13.5, lh: 22 })}${ARR(132, 66, 154, 66)}
${IR(162, 28, 74, 60, "#c9c6d3", 5)}${FR(168, 34, 62, 44, INK, 3)}${O(186, 53, 3, "#fff")}${O(212, 53, 3, "#fff")}${L("M191,62 Q199,69 207,62", "#fff", 2.4)}${IP("M190,88 L208,88 L213,99 L185,99Z", "#a9a5bd", { sw: 1.9 })}
${ARR(243, 66, 265, 66)}${IR(273, 28, 52, 74, INK, 6)}${T(299, 60, "A", { size: 20, mono: 1, c: "#fff", w: 700 })}${T(299, 88, "B", { size: 20, mono: 1, c: "#fff", w: 700 })}
${[[69, "程式碼", "你寫的"], [199, "執行", "電腦照著做"], [299, "輸出", "結果"]].map(([x, a, b], i) => `${NUM(x, 126, i + 1, c3[i].f, 11)}${B(x, 155, a, { size: 16 })}${T(x, 174, b, { size: 13, c: SUB })}`).join("")}`),

runbox: DIAG(236, "", `${IR(20, 18, 300, 158, INK, 8)}${["#ff7f7a", "#ffd04f", "#7fd39b"].map((c, i) => O(36 + i * 12, 32, 3.8, c)).join("")}${CODE(36, 64, 'print("哈囉")', { size: 18 })}
${FR(22, 82, 296, 40, "#48425f")}${[["執行", sky.f], ["逐步看", amber.f], ["改改看", "#fff"]].map(([t, c], i) => `${i ? L(`M${20 + i * 100},90 L${20 + i * 100},114`, "#fff", 1.2, 'opacity=".4"') : ""}${B(70 + i * 100, 112, t, { size: 16, c })}`).join("")}
${B(36, 156, "哈囉", { a: "start", size: 18, c: "#fff" })}${NOTE(288, 152, "結果", { f: mint.f })}
${[["跑程式", sky.f], ["一行一行看", amber.f], ["自己修改", "#fff"]].map(([t, c], i) => `${NUM(70 + i * 100, 86, i + 1, c, 8.5)}${IR(23 + i * 100, 190, 94, 28, c, 14, { sw: 1.9 })}${B(70 + i * 100, 209, `${i + 1} ${t}`, { size: 14 })}`).join("")}`),

kb123: KBD([[..."1234567890"], [..."-/:;()$&@\""], [["#+=", 1.5], ["", .2], ".", ",", "?", "!", "'", ["", .2], ["⌫", 1.5]], [["ABC", 1.6], ["🌐", 1], ["space", 5], ["↵", 1.6]]], [":", "(", ")", '"', "#+=", "'"], "黃色＝寫程式常用的符號"),
kbsym: KBD([[..."[]{}#%^*+="], [..."_\\|~<>€£¥•"], [["123", 1.5], ["", .2], ".", ",", "?", "!", "'", ["", .2], ["⌫", 1.5]]], [..."[]#*+=_<>"], "按「#+=」之後出現的符號"),
pckb: KBD([[..."`1234567890-="], [["Tab", 1.7], ..."QWERTYUIOP[]"], [["Caps", 2], ..."ASDFGHJKL;'"], [["Shift", 2.6], ..."ZXCVBNM,./"]], ["3", "8", "9", "0", "-", "=", "Tab", "[", "]", ";", "'", "Shift", ",", ".", "/"], "黃色＝寫程式常用的鍵"),

errmsg: DIAG(234, "先看最後一行，再看 line 幾", `
${IR(14, 18, 312, 80, INK, 6)}${CODE(26, 46, 'File "<exec>",', { size: 14, c: "#a9a4bd" })}${FR(150, 29, 60, 25, sky.f, 4)}${B(180, 47, "line 1", { size: 15, mono: 1 })}${ARR(242, 41, 216, 41, sky.f, { w: 3 })}${B(248, 47, "1 第幾行", { a: "start", size: 15, c: "#9ad6ff" })}
${FR(22, 65, 84, 25, coral.f, 4)}${B(64, 83, "NameError", { size: 14, mono: 1 })}${CODE(109, 83, ": name 'Print' is not defined", { size: 13, c: "#a5ecbb", max: 212 })}
${ARR(64, 136, 64, 96, coral.f)}${ARR(220, 136, 220, 96, mint.f)}
${BX(14, 142, 104, 38, coral, { f: coral.f })}${B(66, 167, "2 錯誤種類", { size: 15 })}${BX(126, 142, 200, 38, mint, { f: mint.f })}${B(226, 167, "3 原因：沒有定義 Print", { size: 15 })}`),

box: DIAG(214, "標籤＝變數名稱，盒子裡＝裝的資料", `
${[["name", '"Seb"', coral.f, 92], ["age", "30", sky.f, 248]].map(([n, v, c, m]) => `${GND(m + 4, 170, 66)}${IP(`M${m - 54},78 L${m - 40},60 L${m + 40},60 L${m + 54},78Z`, "#8a5632")}${IR(m - 40, 22, 80, 62, "#fff", 4)}${B(m, 55, v, { size: 24, mono: 1, max: 66 })}${IP(`M${m - 54},78 L${m - 70},90 L${m - 68},97 L${m - 54},92Z M${m + 54},78 L${m + 70},90 L${m + 68},97 L${m + 54},92Z`, "#efbd85")}${IR(m - 54, 78, 108, 88, "#dc9a58", 1)}${TONE(`M${m + 54},78 L${m + 54},166 L${m - 20},166Z`, .28)}${IR(m - 38, 102, 76, 38, c, 3)}${B(m, 128, n, { size: 21, mono: 1 })}`).join("")}${L("M36,30 l-9,-7 M30,44 l-11,-2 M146,30 l9,-7 M150,44 l11,-2", INK, 2.6)}`),

convert: DIAG(226, "文字不能直接算，要先轉成數字", `
${ARR(112, 82, 224, 82, mint.f, { bend: -38 })}${ARR(228, 124, 114, 124, lilac.f, { bend: -38 })}
${BX(16, 72, 98, 62, lilac, { f: lilac.f })}${B(65, 111, '"30"', { size: 27, mono: 1 })}${B(65, 156, "文字 str", { size: 15, c: lilac.t })}
${BX(226, 72, 98, 62, mint, { f: mint.f })}${B(275, 112, "30", { size: 30, mono: 1 })}${B(275, 156, "整數 int", { size: 15, c: mint.t })}
${NOTE(170, 34, 'int("30")', { mono: 1, size: 15 })}${NOTE(170, 174, "str(30)", { mono: 1, size: 15 })}`),

order: DIAG(240, "想先算加法？用括號：(2 + 3) * 4 = 20", `
${FR(104, 20, 94, 36, peach.f, 6)}${B(118, 47, "2 + 3 * 4", { size: 27, mono: 1 })}${L("M106,58 Q150,54 196,59", coral.t, 3)}
${ARR(118, 66, 118, 84, peach.f)}${B(118, 113, "2 + 12", { size: 27, mono: 1 })}${ARR(118, 124, 118, 142, sky.f)}
${BURST(118, 172, 58, 28, amber.f)}${B(118, 182, "14", { size: 30, mono: 1 })}
${NUM(222, 38, 1, peach.f, 12)}${B(242, 44, "先算乘法", { a: "start", size: 17 })}${NUM(222, 104, 2, sky.f, 12)}${B(242, 110, "再算加法", { a: "start", size: 17 })}${OK(222, 171, 12)}${B(242, 177, "答案！", { a: "start", size: 17 })}`),

input: DIAG(236, "從最裡面往外做：先 input，再 int", `
${GIRL(46, 80, { mood: "talk", R: [24, 22], s: 1.05 })}${BUB(18, 12, 56, 32, "30", 46, 52, { size: 18 })}
${ARR(74, 102, 94, 102, coral.f, { h: 9 })}${BX(100, 78, 80, 46, sky, { f: sky.f })}${B(140, 107, "input()", { size: 16.5, mono: 1 })}
${ARR(186, 102, 204, 102, coral.f, { h: 9 })}${BX(210, 78, 48, 46, lilac, { f: lilac.f })}${B(234, 107, '"30"', { size: 17, mono: 1 })}${B(234, 145, "文字", { size: 14, c: lilac.t })}
${ARR(264, 102, 280, 102, coral.f, { h: 9 })}${BX(286, 78, 40, 46, mint, { f: mint.f })}${B(306, 107, "30", { size: 19, mono: 1 })}${B(306, 145, "數字", { size: 14, c: mint.t })}${NOTE(272, 54, "int()", { mono: 1, size: 14 })}
${CS(82, 160, 242, 'age = int(input("你幾歲？"))', 15, 32)}`),

ifflow: DIAG(246, "", `
${NOTE(170, 27, "開始", { size: 15, width: 80, r: 13 })}${ARR(170, 42, 170, 60, "#fff", { h: 9 })}
${ARR(92, 110, 52, 176, mint.f, { bend: 26, w: 5, h: 13 })}${ARR(248, 110, 288, 176, coral.f, { bend: -26, w: 5, h: 13 })}
${DIA(170, 110, 190, 92)}${B(170, 110, "score >= 60", { size: 17, mono: 1 })}${B(170, 131, "成立嗎？", { size: 14, c: SUB })}
${SFX(50, 96, "是", 24, mint.f)}${SFX(292, 96, "否", 24, coral.f, 6)}
${BX(12, 182, 150, 46, mint, { f: mint.f })}${B(87, 211, "印出「及格」", { size: 17 })}${BX(178, 182, 150, 46, coral, { f: coral.f })}${B(253, 211, "印出「不及格」", { size: 17 })}`),

indent: DIAG(222, "", `
${IR(14, 16, 312, 124, INK, 7)}${FR(22, 50, 296, 54, mint.f, 4, 'opacity=".25"')}${FR(22, 50, 5, 54, mint.f)}
${CODE(34, 42, "if age >= 18:", { size: 16 })}${[["可以買", 71], ["請出示證件", 96]].map(([s, y]) => `${[0, 1, 2, 3].map(i => O(39 + i * 9.7, y - 5, 2, mint.f)).join("")}${B(34 + 9.76 * 4, y, `print("${s}")`, { a: "start", size: 16, mono: 1, c: "#9ce9b4", max: 236 })}`).join("")}${CODE(34, 127, 'print("謝謝光臨")', { size: 16 })}
${IR(18, 153, 15, 15, mint.f, 2, { sw: 1.8 })}${B(42, 166, "綠色兩行前面空 4 格：屬於 if，成立才做", { a: "start", size: 15, max: 282 })}${IR(18, 185, 15, 15, "#fff", 2, { sw: 1.8 })}${T(42, 198, "最後一行沒有空格：不屬於 if，一定會做", { a: "start", size: 15, w: 600, max: 282 })}`),

elif: DIAG(246, "change = 1.5：第二個成立，就停在這裡", `
${[["change > 3", "大漲"], ["change > 0", "小漲"], ["change == 0", "平盤"], ["else", "下跌"]].map(([c, r], i) => { const y = 16 + i * 48, on = i === 1, off = i > 1; return `${i < 3 ? L(`M88,${y + 38} L88,${y + 50}`, INK, off || on ? 1.8 : 4, off || on ? 'stroke-dasharray="2 5"' : "") : ""}<g ${off ? 'opacity=".38"' : ""}>${BX(16, y, 146, 36, on ? mint : grey, { f: on ? mint.f : "#fff", plain: !on })}${B(89, y + 23.500, c, { size: 16, mono: 1 })}${ARR(170, y + 18, 198, y + 18, on ? amber.f : "#fff")}${BX(206, y, 78, 36, on ? amber : grey, { f: on ? amber.f : "#fff", plain: !on })}${B(245, y + 24, r, { size: 17 })}</g>${i === 0 ? NO(308, y + 18, 12) : on ? OK(308, y + 18, 12) : T(308, y + 23, "跳過", { size: 13, c: SUB })}`; }).join("")}`),

list: DIAG(218, "從左邊數從 0 開始，從右邊數從 -1 開始", `
${B(20, 34, "stocks =", { size: 17, mono: 1, a: "start" })}
${['"2330"', '"2317"', '"2454"'].map((t, i) => `${BX(18 + i * 102, 46, 100, 54, sky, { f: sky.f, r: 3 })}${B(68 + i * 102, 80, t, { size: 21, mono: 1 })}${IR(42 + i * 102, 111, 52, 27, coral.f, 13, { sw: 1.9 })}${B(68 + i * 102, 130, `[${i}]`, { size: 16, mono: 1 })}${IR(42 + i * 102, 147, 52, 27, "#fff", 13, { sw: 1.9 })}${B(68 + i * 102, 166, `[${i - 3}]`, { size: 16, mono: 1 })}`).join("")}`),

loop: DIAG(218, "for s in stocks：每一圈，s 自動換成下一個", `
${['"2330"', '"2317"', '"2454"'].map((t, i) => { const m = 64 + i * 106; return `${BX(m - 48, 18, 96, 40, sky, { f: sky.f, r: 3 })}${B(m, 45, t, { size: 19, mono: 1 })}${ARR(m - 26, 65, m - 26, 97, coral.f, { w: 5 })}${B(m + 16, 87, `第 ${i + 1} 圈`, { size: 15 })}${BX(m - 48, 104, 96, 70, mint, { f: "#fff", r: 6 })}${B(m, 126, "s 裝的是", { size: 14, c: SUB })}${B(m, 156, t, { size: 19, mono: 1, c: mint.t })}`; }).join("")}`),

range: DIAG(198, "從 1 開始，到 6「之前」就停", `
${CS(98, 16, 144, "range(1, 6)", 18, 32)}
${L("M18,98 L322,98", INK, 4)}${[0, 1, 2, 3, 4, 5, 6].map(n => { const x = 34 + n * 45.3, on = n > 0 && n < 6; return `${IO(x, 98, on ? 17 : 14, on ? mint.f : "#fff")}${on ? L(`M${n1(x - 11)},92 Q${n1(x - 8)},86 ${n1(x - 2)},85`, "#fff", 2.4) : ""}${B(x, 104.500, n, { size: 18, mono: 1, c: on ? INK : "#9a95a9" })}`; }).join("")}${L("M292,85 L320,111", coral.t, 4)}
${L("M62,124 Q62,134 80,134 L152,134 Q170,134 170,142 Q170,134 188,134 L260,134 Q278,134 278,124", INK, 2.4)}${B(170, 159, "拿到 1 2 3 4 5", { size: 15, c: mint.t })}${B(300, 136, "不算", { size: 14, c: coral.t })}`),

whileflow: DIAG(238, "做完一圈就回去再檢查一次，直到不成立", `
${ARR(140, 100, 140, 134, mint.f, { w: 5 })}${ARR(230, 62, 282, 134, coral.f, { bend: -26, w: 5 })}${ARR(60, 162, 47, 66, sky.f, { bend: -46, w: 5 })}
${DIA(140, 62, 182, 86)}${B(140, 62, "money < 2000", { size: 16, mono: 1 })}${B(140, 82, "成立嗎？", { size: 14, c: SUB })}
${SFX(172, 126, "是", 22, mint.f)}${SFX(292, 72, "否", 22, coral.f, 6)}
${BX(56, 138, 164, 44, mint, { f: mint.f })}${B(138, 166, "做一圈：錢 × 1.1", { size: 17 })}${BX(232, 138, 94, 44, coral, { f: coral.f })}${B(279, 166, "離開迴圈", { size: 17 })}`),

call: DIAG(226, "3　x 收到 7，繼續往下執行", `
${WIN(14, 18, 170, ["def add(a, b):", "    return a + b", "", "x = add(3, 4)", "print(x)"], { hl: 3, size: 15, lh: 26 })}
${ARR(188, 128, 188, 52, amber.f, { bend: 34, w: 5 })}
${BX(222, 24, 104, 62, amber, { f: amber.f })}${B(274, 48, "1 跳進函式", { size: 15.5 })}${B(274, 72, "a=3, b=4", { size: 15, mono: 1 })}
${ARR(274, 92, 274, 112, coral.f)}${BX(222, 118, 104, 62, mint, { f: mint.f })}${B(274, 142, "2 帶結果回來", { size: 15.5, max: 94 })}${B(274, 166, "return 7", { size: 15, mono: 1 })}`),

prob: DIAG(234, "random.random() 會給一個 0～1 的小數", `
${IR(20, 24, 300, 44, "#e6e3ee", 4)}${FR(21, 25, 89, 42, coral.f, 2)}${TONE("M21,25 L110,25 L110,67 L21,67Z", .22)}${L("M110,24 L110,68", INK, 2.4)}${B(65, 53, "30%", { size: 21 })}${B(215, 53, "70%", { size: 21 })}
${[[24, "0"], [110, "0.3"], [316, "1"]].map(([x, s]) => `${L(`M${x},73 L${x},79`, INK, 2.4)}${B(x, 95, s, { size: 15, mono: 1 })}`).join("")}
${B(66, 119, "小於 0.3", { size: 15, c: coral.t })}${SFX(68, 146, "爆擊！", 25, coral.f, -4)}${B(215, 119, "0.3 以上", { size: 15, c: SUB })}${B(215, 143, "普通攻擊", { size: 18 })}
${CS(42, 160, 256, "if random.random() < 0.3:", 15.5, 32)}`),

rps: DIAG(256, "箭頭指向誰，就是打贏誰", `
${ARR(208, 74, 256, 132, amber.f, { bend: -10, w: 5, h: 13 })}${ARR(226, 172, 114, 172, amber.f, { bend: -10, w: 5, h: 13 })}${ARR(84, 132, 132, 74, amber.f, { bend: -10, w: 5, h: 13 })}
${[[170, 50, coral.f, "剪刀"], [270, 174, sky.f, "布"], [70, 174, peach.f, "石頭"]].map(([x, y, c, t], i) => `${IO(x, y, 37, c)}${TONE(`M${x + 37},${y} A37,37 0 0,1 ${x - 20},${y + 31} Q${x + 24},${y + 24} ${x + 37},${y}Z`, .3)}<g transform="translate(${x} ${y - 8})">${(() => { const sk = "#ffdfc2", fg = (d) => L(d, INK, 12) + L(d, sk, 7.6); return i === 0 ? `${fg("M-4,2 L-10,-17")}${fg("M4,2 L10,-17")}${IP("M-13,0 Q0,-6 13,0 L12,13 Q0,19 -12,13Z", sk, { sw: 2 })}${L("M-6,4 q3,4 7,3 M2,3 q3,4 7,2", INK, 1.7)}` : i === 1 ? `${fg("M-10,2 L-15,-9")}${fg("M-4,0 L-6,-18")}${fg("M3,0 L4,-19")}${fg("M9,2 L13,-14")}${IP("M-13,-1 Q0,-5 13,-1 L11,14 Q0,19 -11,14Z", sk, { sw: 2 })}${P("M-11.500,-2 L12,-2 L10,8 L-10,8Z", sk)}${L("M-5,7 Q1,3 7,6", INK, 1.5)}` : `${IP("M-17,2 Q-18,-14 -6,-14 Q8,-18 15,-10 Q20,2 14,11 Q0,18 -13,12Z", sk, { sw: 2 })}${L("M-7,-13 L-7,-1 M1,-15 L1,-1 M9,-13 L9,-1 M-14,3 Q-2,-1 8,4 Q6,9 -4,8", INK, 1.9)}`; })()}</g>${B(x, y + 30, t, { size: 15 })}`).join("")}
${B(252, 92, "剪刀贏布", { size: 15, a: "start", max: 76 })}${B(88, 92, "石頭贏剪刀", { size: 15, a: "end", max: 76 })}${B(170, 152, "布贏石頭", { size: 15 })}`),

battle: SCENE("rose", 256, "你行動 → 敵人行動 → 檢查血量", `
${P("M0,0 L340,0 L340,256 L0,256Z", "#8e7cc9")}${RAYS(190, 96, 74, 54, "#fff", .55)}${P("M0,154 Q170,140 340,154 L340,256 L0,256Z", "#7cc389")}${L("M0,154 Q170,140 340,154", INK, 2.4)}
${MAN(80, 86, { hat: amber.f, shirt: sky.f, R: [28, 14], L: [-22, 30], mood: "talk" })}<g transform="rotate(48 116 100)">${IP("M111,92 L111,40 L116.500,30 L122,40 L122,92Z", "#fff")}${TONE("M116.500,32 L122,40 L122,92 L116.500,92Z", .4)}${IR(103, 92, 27, 7, amber.f, 2, { sw: 1.9 })}${IR(113, 99, 7, 13, "#a86b3c", 2, { sw: 1.9 })}</g>
${BURST(218, 112, 34, 34, amber.f)}${SLIME(268, 124, 1.08)}${SFX(200, 50, "攻擊 7！", 27, coral.f)}
${[[84, "勇者", 21, 30, mint.f], [256, "史萊姆", 6, 15, coral.f]].map(([x, n, a, b, c]) => `${IR(x - 66, 166, 132, 38, "#fff", 4)}${B(x - 56, 182, n, { a: "start", size: 14 })}${B(x + 56, 182, `HP ${a}/${b}`, { a: "end", size: 13, mono: 1 })}${FR(x - 56, 188, 112, 10, "#ded9e8", 3, SK(1.6))}${FR(x - 56, 188, 112 * a / b, 10, c, 3, SK(1.6))}`).join("")}`),

road: DIAG(244, "已經走到 pygame，下一步是自己的作品！", `
${[["Python 基礎", "本站課程", mint.f], ["class", "角色資料", sky.f], ["pygame", "有畫面", peach.f], ["自己的作品", "貪食蛇…", lilac.f]].map(([a, b, c], i) => { const x = 14 + i * 78, h = 44 + i * 28, y = 196 - h; return `${IR(x, y, 78, h, c, 2)}${TONE(`M${x + 78},${y + 28} L${x + 78},196 L${x + 24},196Z`, .24)}${B(x + 39, y + 21, a, { size: 15, max: 72 })}${B(x + 39, 188, b, { size: 13 })}`; }).join("")}
${MAN(208, 38, { s: .88, shirt: coral.f, nogrd: 1, L: [-22, 4], mood: "happy" })}${BUB(92, 18, 86, 32, "我在這裡！", 186, 44, { size: 14 })}
${L("M302,66 L302,20", INK, 4)}${IP("M303,20 L330,29 L303,40Z", coral.f)}${STAR(272, 34, 9, amber.f)}${OK(53, 128, 11)}${OK(131, 100, 11)}`),

dict: DIAG(240, "用「名字」（鍵）找東西，不用記編號", `
${CS(13, 15, 314, 'hero = {"名字": "Seb", "血量": 30, "攻擊": 6}', 14, 31)}
${[['"名字"', '"Seb"', lilac], ['"血量"', "30", mint], ['"攻擊"', "6", peach]].map(([k, v, c], i) => { const x = 14 + i * 106; return `${BX(x, 66, 100, 86, c, { f: "#fff", r: 4 })}${IR(x + 10, 56, 80, 30, c.f, 3)}${B(x + 50, 77, k, { size: 17, mono: 1 })}${B(x + 50, 128, v, { size: 26, mono: 1 })}`; }).join("")}
${CS(78, 166, 184, 'hero["血量"] → 30', 16, 32)}`),

string: DIAG(212, "每個字都有編號（從 0 開始）", `
${CS(16, 16, 146, 'word = "Python"', 15, 27)}
${[..."Python"].map((ch, i) => { const x = 17 + i * 52; return `${BX(x, 54, 46, 50, sky, { f: i < 2 ? amber.f : "#fff", r: 3, plain: 1 })}${B(x + 23, 88, ch, { size: 28, mono: 1 })}${B(x + 23, 123, i, { size: 17, mono: 1, c: coral.t })}`; }).join("")}
${CS(14, 136, 146, 'word[0] → "P"', 15, 30)}${CS(168, 136, 158, 'word[0:2] → "Py"', 15, 30)}`),

tryx: DIAG(242, "出錯就由 except 接住，程式不會當掉", `
${BX(16, 20, 142, 58, sky, { f: sky.f })}${B(87, 44, "try：先試試看", { size: 16 })}${B(87, 67, 'int("abc")', { size: 17, mono: 1 })}
${BURST(258, 46, 70, 34, coral.f)}${B(258, 44, "失敗！", { size: 19 })}${B(258, 61, '"abc" 不是數字', { size: 12 })}
${ARR(152, 86, 168, 122, "#fff", { bend: -10, w: 4 })}
${[32, 300].map(x => IR(x - 5, 134, 11, 66, amber.f, 1)).join("")}${(() => { let v = ""; const top = x => 140 + 26 * Math.sin((x - 36) / 264 * Math.PI); for (let x = 48; x <= 290; x += 17) v += `M${x},${n1(top(x))} L${n1(x - 8.5)},${n1(top(x) + 13)} L${x},${n1(top(x) + 26)} L${n1(x + 8.5)},${n1(top(x) + 13)}Z `; return L(v, INK, 1.4); })()}
${IO(174, 146, 15, coral.f)}${L("M166,143 l5,3 l-5,3 M182,143 l-5,3 l5,3", INK, 2)}${E(174, 154, 2.4, 2.6, INK)}${L("M36,140 Q168,192 300,140", INK, 8)}${L("M36,140 Q168,192 300,140", mint.f, 4.4)}
${SFX(222, 142, "咚！", 24, amber.f, 6)}${NOTE(84, 118, "except：安全網", { f: mint.f, size: 14 })}`),

klass: DIAG(248, "同一張設計圖，可以做出很多個角色", `
${IR(16, 18, 136, 182, "#2f6fae", 3, { dy: 3 })}${L([...Array(6)].map((_, i) => `M${35 + i * 20},20 L${35 + i * 20},198`).join(" ") + [...Array(8)].map((_, i) => ` M18,${38 + i * 20} L150,${38 + i * 20}`).join(""), "#fff", .8, 'opacity=".28"')}
${B(84, 48, "class Player", { size: 16, mono: 1, c: "#fff" })}${L("M30,58 Q84,55 138,59", "#fff", 2)}
${B(34, 88, "資料", { a: "start", size: 16, c: amber.f })}${B(34, 111, "name, hp", { a: "start", size: 17, mono: 1, c: "#fff" })}${B(34, 146, "動作", { a: "start", size: 16, c: amber.f })}${B(34, 169, "attack()", { a: "start", size: 17, mono: 1, c: "#fff" })}
${ARR(158, 88, 184, 68)}${ARR(158, 128, 184, 148)}
${IR(190, 18, 136, 86, "#fff", 4)}${IR(190, 114, 136, 86, "#fff", 4)}${MAN(224, 51, { s: .76, nogrd: 1, shirt: mint.f, mood: "talk" })}${GIRL(224, 147, { s: .76, nogrd: 1, mood: "happy" })}
${[["a", "Seb", 30, 18], ["b", "小美", 25, 114]].map(([v, n, hp, y]) => `${B(256, y + 28, `物件 ${v}`, { a: "start", size: 15, c: sky.t })}${B(256, y + 50, n, { a: "start", size: 16 })}${B(256, y + 72, `hp=${hp}`, { a: "start", size: 15, mono: 1, c: coral.t })}`).join("")}`),

coord: DIAG(248, "跟數學課不一樣：y 越大，位置越「下面」", `
${IR(50, 42, 274, 156, "#fff", 2)}${L([1, 2, 3, 4].map(i => `M${50 + i * 55},43 L${50 + i * 55},197`).join(" ") + [1, 2].map(i => ` M51,${42 + i * 52} L323,${42 + i * 52}`).join(""), "#b9d9ee", 1.4)}
${L("M215,42 L215,146 M50,146 L215,146", INK, 1.8, 'stroke-dasharray="4 6"')}
${ARR(50, 42, 160, 42, sky.f, { w: 6, h: 14 })}${ARR(50, 42, 50, 150, mint.f, { w: 6, h: 14 })}${IO(50, 42, 8, coral.f)}
${B(14, 29, "(0, 0) 左上角", { a: "start", size: 14.5, c: coral.t })}${B(172, 31, "x：往右變大", { a: "start", size: 14.5, c: sky.t })}
${["y", "往", "下", "變", "大"].map((s, i) => B(27, 82 + i * 19, s, { size: 15, c: mint.t })).join("")}
${STAR(215, 146, 17, amber.f)}${NOTE(252, 178, "(165, 104)", { mono: 1, size: 14.5 })}`),

frames: DIAG(238, "每秒跑 60 圈，看起來就像在動", `
${B(170, 34, "遊戲迴圈每跑一圈，就畫一格新畫面", { size: 16, max: 310 })}
${[0, 1, 2, 3].map(i => { const x = 13 + i * 80, up = [0, 16, 16, 0][i], cx = x + 16 + i * 14; return `${IR(x, 46, 73, 74, BG.sky[0], 2)}${FR(x + 1, 106, 71, 13, mint.f)}${L(`M${x},106 L${x + 73},106`, INK, 1.8)}${i ? L(`M${cx - 13},${90 - up} l-7,0 M${cx - 12},${96 - up} l-6,0`, INK, 1.7) : ""}${IO(cx, 95 - up, 10, coral.f, { sw: 2 })}${O(cx - 3, 91.5 - up, 2.4, "#fff")}${B(x + 36, 138, `第 ${i + 1} 格`, { size: 14 })}`; }).join("")}
${[["看按鍵", sky.f], ["改位置", amber.f], ["畫畫面", mint.f]].map(([t, c], i) => `${IR(16 + i * 109, 154, 90, 34, c, 6)}${B(61 + i * 109, 177, `${i + 1} ${t}`, { size: 16 })}${i < 2 ? ARR(109 + i * 109, 171, 122 + i * 109, 171, coral.f, { w: 3, h: 8 }) : ""}`).join("")}`),

collide: DIAG(232, "框有重疊，就是撞到", `
${B(86, 36, "沒撞到", { size: 18 })}${SFX(254, 40, "撞到了！", 24, coral.f, -4)}${L("M170,20 L170,190", INK, 2.2, 'stroke-dasharray="3 8"')}
${BX(20, 56, 58, 58, sky, { f: sky.f, r: 2 })}${B(49, 93, "A", { size: 24 })}${BX(98, 100, 58, 58, peach, { f: peach.f, r: 2 })}${B(127, 137, "B", { size: 24 })}
${BX(194, 56, 68, 68, sky, { f: sky.f, r: 2, plain: 1 })}${BX(234, 92, 68, 68, peach, { f: peach.f, r: 2 })}${FR(234, 92, 28, 32, "#9a6cf0", 0, SK(2.2))}${TONE("M234,92 L262,92 L262,124 L234,124Z", .4)}${B(214, 86, "A", { size: 24 })}${B(280, 146, "B", { size: 24 })}${L("M226,82 l-6,-3 M272,130 l0,0", INK, 0)}
${B(248, 188, "紫色＝重疊的部分", { size: 15, c: lilac.t })}`),

tags: DIAG(214, "兩張名牌，貼在同一個 23 上", `
${CS(18, 16, 146, "x = 23", 17, 31)}${CS(176, 16, 146, "y = x", 17, 31)}
${L("M100,100 Q118,98 136,112 M240,100 Q222,98 204,112", INK, 2.6)}
${GND(174, 168, 44)}${IO(170, 122, 42, amber.f)}${TONE("M212,122 A42,42 0 0,1 142,153 Q196,150 212,122Z", .3)}${L("M140,108 Q146,92 162,88", "#fff", 4)}${B(170, 133, "23", { size: 34, mono: 1 })}
${[[60, "x", coral.f, 1], [280, "y", sky.f, -1]].map(([x, s, c, d]) => `<g transform="rotate(${-5 * d} ${x} 100)">${IP(`M${x - 38 * d},78 L${x + 24 * d},78 L${x + 42 * d},100 L${x + 24 * d},122 L${x - 38 * d},122Z`, c)}${O(x + 28 * d, 100, 4.4, "#fff", SK(1.8))}${B(x - 8 * d, 109, s, { size: 27, mono: 1 })}</g>`).join("")}`),

alias: DIAG(236, "想要真的複製一份，請用 b = a.copy()", `
${CS(13, 16, 104, "a = [1, 2]", 15, 29)}${CS(122, 16, 72, "b = a", 15, 29)}${CS(199, 16, 128, "b.append(3)", 15, 29)}
${L("M76,100 Q90,98 102,104 M264,100 Q250,98 238,104", INK, 2.6)}
${IR(98, 72, 144, 72, sky.f, 5, { dy: 3 })}${[1, 2, 3].map((n, i) => `${IR(107 + i * 43, 84, 40, 47, i === 2 ? amber.f : "#fff", 3, { sw: 1.9 })}${B(127 + i * 43, 116, n, { size: 25, mono: 1 })}`).join("")}${L("M200,64 l-3,-8 M213,62 l0,-9 M226,64 l3,-8", coral.t, 3)}
${[[42, "a", coral.f, 1], [298, "b", mint.f, -1]].map(([x, s, c, d]) => `<g transform="rotate(${-5 * d} ${x} 100)">${IP(`M${x - 27 * d},80 L${x + 18 * d},80 L${x + 33 * d},100 L${x + 18 * d},120 L${x - 27 * d},120Z`, c)}${O(x + 21 * d, 100, 4, "#fff", SK(1.8))}${B(x - 5 * d, 108, s, { size: 24, mono: 1 })}</g>`).join("")}
${IR(44, 162, 252, 32, "#fff", 16)}${B(170, 183, "用 b 加了 3，用 a 看也有 3！", { size: 15.5 })}`),
};
return { ANALOGY_FIG: ANALOGY, BODY_FIG: BODY };
})();
