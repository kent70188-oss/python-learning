/* ===== 程式碼健檢：找出新手常見錯誤 ===== */
const FW = { "（": "(", "）": ")", "：": ":", "，": ",", "＂": '"', "＝": "=", "＋": "+", "－": "-", "＊": "*", "／": "/", "［": "[", "］": "]", "｛": "{", "｝": "}", "；": ";", "＃": "#", "　": "空白", "＜": "<", "＞": ">", "．": ".", "＇": "'", "。": "." };
const CAP_WORDS = ["Print", "Input", "If", "Elif", "Else", "For", "While", "Def", "Return", "Int", "Str", "Float", "Len", "Range", "Import", "Break", "In", "And", "Or", "Not"];
const BLOCK_RE = /^\s*(if|elif|else|for|while|def|try|except|finally|with|class)\b/;
const BUILTINS = ["print", "input", "int", "str", "float", "len", "list", "range", "type", "max", "min", "sum", "round"];

/* 把一行裡「字串內容」和「註解」遮掉，回傳 {code, open}；open 表示引號沒關 */
function maskLine(line) {
  let out = "", q = null, i = 0;
  while (i < line.length) {
    const c = line[i];
    if (q) {
      if (c === "\\") { out += "__"; i += 2; continue; }
      if (c === q) { q = null; out += c; } else out += "_";
    } else {
      if (c === "#") break;
      if (c === '"' || c === "'") { q = c; out += c; }
      else out += c;
    }
    i++;
  }
  return { code: out, open: !!q, comment: line.slice(out.length) };
}

/* 整段程式一起遮：看得懂跨行的三引號文字，cont 表示這行是上一行的延續 */
function maskLines(lines) {
  let q3 = null, depth = 0, slash = false;
  return lines.map(line => {
    const cont = !!q3 || depth > 0 || slash, inStr = !!q3;
    let out = "", q = null, i = 0;
    while (i < line.length) {
      const c = line[i];
      if (q3) { if (line.startsWith(q3, i)) { out += '""'; i += 3; q3 = null; } else { out += "_"; i++; } continue; }
      if (q) { if (c === "\\") { out += "__"; i += 2; continue; } if (c === q) { q = null; out += c; } else out += "_"; i++; continue; }
      if (c === "#") break;
      if ((c === '"' || c === "'")) { if (line.startsWith(c.repeat(3), i)) { q3 = c.repeat(3); out += "_"; i += 3; continue; } q = c; }
      else if ("([{".includes(c)) depth++; else if (")]}".includes(c)) depth = Math.max(0, depth - 1);
      out += c; i++;
    }
    slash = !q3 && /\\\s*$/.test(out);
    return { code: out, open: !!q, cont, inStr, more: !!q3 || depth > 0 || slash };
  });
}
/* 這行有沒有「區塊用的冒號」（括號裡的和 := 不算），例如 if x > 1: print(x) */
function hasBlockColon(code) {
  let d = 0;
  for (let i = 0; i < code.length; i++) { const c = code[i]; if ("([{".includes(c)) d++; else if (")]}".includes(c)) d--; else if (c === ":" && d <= 0 && code[i + 1] !== "=" && !/\blambda\b[^:]*$/.test(code.slice(0, i))) return true; }
  return false;
}

function checkCode(src) {
  const issues = [];
  const add = (ln, lvl, msg, fix) => issues.push({ ln, lvl, msg, fix });
  const lines = src.replace(/\r/g, "").split("\n");
  const masked = maskLines(lines);
  const stack = [];
  const allCode = masked.map(m => m.code).join("\n");
  const hasBreak = /\b(break|return|raise|exit|quit)\b/.test(allCode);

  lines.forEach((raw, idx) => {
    const ln = idx + 1, m = masked[idx], code = m.code, t = code.trim();
    if (!raw.trim() || (m.inStr && m.more && !/[^_]/.test(code.trim()))) return;

    // 彎引號
    if (!m.inStr && fixQuotes(raw) !== raw) add(ln, "err", "用了「彎引號」“ ” 或 ‘ ’，Python 看不懂。", '改成直的引號 " 。iPhone 請到「設定」→「一般」→「鍵盤」關掉「智慧型標點符號」。');
    // 全形符號（字串和註解外）
    const fws = [...new Set([...code].filter(c => FW[c]))];
    if (fws.length) add(ln, "err", `在引號外面用了全形符號：${fws.map(c => c === "　" ? "（全形空白）" : "「" + c + "」").join("、")}`, `請切換英文鍵盤重打，改成半形：${fws.map(c => FW[c] === "空白" ? "一般空格" : FW[c]).join("  ")}`);
    // 引號沒關
    if (m.open) add(ln, "err", "引號沒有成對，文字的結尾少了引號。", "在文字最後補上同樣的引號（開頭用 \" 結尾也要 \"）。");
    // 大寫指令
    const cw = CAP_WORDS.filter(w => new RegExp("(^|[^\\w.])" + w + "\\b").test(code));
    if (cw.length) add(ln, "err", `${cw.join("、")} 的第一個字母是大寫。Python 的指令都是小寫，大小寫不同就是不同的字。`, `改成 ${cw.map(w => w.toLowerCase()).join("、")}。`);
    // true/false/none 小寫
    const tf = ["true", "false", "none"].filter(w => new RegExp("(^|[^\\w.])" + w + "\\b").test(code));
    if (tf.length) add(ln, "err", `${tf.join("、")} 要第一個字母大寫。`, `改成 ${tf.map(w => w[0].toUpperCase() + w.slice(1)).join("、")}。`);
    // 區塊行缺冒號
    if (BLOCK_RE.test(code) && !m.cont && !m.more && !hasBlockColon(code)) add(ln, "err", `「${t.split(/\s|\(/)[0]}」這一行結尾少了冒號 :`, "在這行最後加上半形冒號 :");
    // if/while 裡用 =
    if (/^\s*(if|elif|while)\b/.test(code)) {
      let cond = code.replace(/[=!<>:]=/g, ""), prev;
      do { prev = cond; cond = cond.replace(/(\w)\s*\([^()]*\)/g, "$1"); } while (cond !== prev); /* 函式的 f(a=1) 不算 */
      cond = cond.split(/:(?=\s*\S)/)[0]; /* if x: y = 1 只看冒號前面 */
      if (/=/.test(cond)) add(ln, "err", "判斷條件裡用了一個等號 = 。一個 = 是「放進盒子」，比較相等要用兩個 ==。", "把 = 改成 ==。");
    }
    // 縮排：Tab、非 4 的倍數
    const lead = raw.match(/^[ \t]*/)[0];
    if (m.cont || !t) { /* 接續上一行或只有註解，不檢查縮排 */ }
    else if (lead.includes("\t") && lead.includes(" ")) add(ln, "err", "這行開頭同時混用了 Tab 和空格。看起來一樣，但 Python 會當成不同的縮排。", "全部改用空格，每一層 4 個。");
    else if (!lead.includes("\t") && lead.length % 4 !== 0) add(ln, "warn", `這行前面有 ${lead.length} 個空格，不是 4 的倍數，縮排可能沒對齊。`, "每一層縮排用 4 個空格，同一組的行要對齊。");
    // 冒號下一行要縮排
    if (t.endsWith(":") && BLOCK_RE.test(code) && !m.cont && !m.more) {
      let j = idx + 1; while (j < lines.length && !masked[j].code.trim()) j++;
      if (j >= lines.length) add(ln, "err", "冒號後面沒有任何內容。", "在下一行縮排 4 格寫要做的事。");
      else if (lines[j].match(/^[ \t]*/)[0].length <= lead.length) add(j + 1, "err", `第 ${ln} 行結尾有冒號，但這一行沒有縮排。`, "在這行前面加 4 個空格。");
    }
    // 括號配對
    for (let k = 0; k < code.length; k++) {
      const c = code[k];
      if ("([{".includes(c)) stack.push({ c, ln });
      else if (")]}".includes(c)) {
        const want = { ")": "(", "]": "[", "}": "{" }[c];
        if (!stack.length) add(ln, "err", `多了一個右括號「${c}」，找不到對應的左括號。`, "刪掉多的那個，或補上左括號。");
        else if (stack[stack.length - 1].c !== want) { add(ln, "err", `括號種類對不起來：前面是「${stack[stack.length - 1].c}」，這裡卻用「${c}」關。`, "小括號 ( ) 、方括號 [ ] 、大括號 { } 要各自成對。"); stack.pop(); }
        else stack.pop();
      }
    }
    // 有 {變數} 卻沒 f
    const strs = raw.match(/(^|[^fF\w])(["'])[^"']*\{[a-zA-Z_]\w*[^}]*\}[^"']*\2/);
    if (strs && !/\.format\(/.test(raw)) add(ln, "warn", "文字裡有 {變數}，但引號前面沒有 f，大括號會被原樣印出來。", "在引號前面加 f，例如 f\"你好 {name}\"。");
    // x 當乘號、^ 當次方
    if (/\d\s*[x×]\s*\d/.test(code)) add(ln, "err", "用了 x 或 × 當乘號。", "Python 的乘號是 * 。");
    if (/\w\s*\^\s*\w/.test(code)) add(ln, "warn", "用了 ^ 。在 Python 裡 ^ 不是次方。", "次方請用 ** ，例如 2 ** 3。");
    // 覆蓋內建函式
    const bi = BUILTINS.find(b => new RegExp("^\\s*" + b + "\\s*=[^=]").test(code));
    if (bi) add(ln, "warn", `把變數取名為「${bi}」，會蓋掉 Python 內建的 ${bi}() 功能，之後再用就會出錯。`, `換個名字，例如 my_${bi}。`);
    // 變數名稱以數字開頭或有減號
    const asg = code.match(/^\s*([^=\s][^=]*?)\s*(?:\*\*|\/\/|<<|>>|[-+*/%&|^@])?=[^=]/);
    if (asg && !m.cont && !/[\[\].(,:<>!]/.test(asg[1])) {
      const name = asg[1].trim();
      if (/^\d/.test(name)) add(ln, "err", `變數名稱「${name}」不能用數字開頭。`, "例如把 1day 改成 day1。");
      else if (/-/.test(name)) add(ln, "err", `變數名稱「${name}」裡有減號 - ，Python 會當成減法。`, "改用底線 _ 連接，例如 buy_price。");
      else if (/\s/.test(name) && !/^(if|elif|while|for|return)\b/.test(name)) add(ln, "err", `變數名稱「${name}」中間有空格。`, "用底線 _ 代替空格。");
    }
  });
  stack.forEach(s => add(s.ln, "err", `左括號「${s.c}」沒有關起來。`, `在適當位置補上對應的右括號 ${{ "(": ")", "[": "]", "{": "}" }[s.c]}。`));

  // input 沒轉數字就拿去算
  masked.forEach(({ code }, i) => {
    const mm = code.match(/^\s*(\w+)\s*=\s*input\s*\(/); if (!mm) return;
    const v = mm[1], ln = i + 1;
    const bad = new RegExp(`(\\b${v}\\s*[-/%]|[-/%]\\s*${v}\\b|\\b${v}\\s*\\+\\s*\\d|\\d\\s*\\+\\s*${v}\\b|\\b${v}\\s*[<>]=?\\s*\\d)`);
    const mul = new RegExp(`(\\b${v}\\s*\\*|\\*\\s*${v}\\b)`), set = new RegExp(`^\\s*${v}\\s*=[^=]`);
    const fix = `第 ${ln} 行改成 ${v} = int(input(...))（整數）或 float(input(...))（小數）。`;
    for (let k = i + 1; k < lines.length; k++) {
      const c = masked[k].code;
      if (bad.test(c)) add(k + 1, "err", `變數 ${v} 是從 input() 拿到的「文字」，這裡卻拿去跟數字計算或比較。`, fix);
      else if (mul.test(c)) add(k + 1, "warn", `變數 ${v} 是從 input() 拿到的「文字」，文字乘數字會變成「重複好幾次」，不是相乘。`, `如果是要算數字：${fix}`);
      if (set.test(c)) break; /* 之後 v 已經換成別的東西（例如 v = int(v)） */
    }
  });
  // while True 沒 break
  if (/while\s+True\s*:/.test(allCode) && !hasBreak) add(lines.findIndex(l => /while\s+True\s*:/.test(l)) + 1, "warn", "while True 會永遠重複，但整個程式沒有 break，會變成無限迴圈。", "在迴圈裡加上 if 條件 + break 來離開。");

  // 同一行同一訊息只留一個
  const seen = new Set();
  return issues.filter(x => { const k = x.ln + x.msg; if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => a.ln - b.ln);
}

/* 用真正的 Python 檢查語法（不執行） */
async function pySyntaxCheck(src) {
  try {
    const py = await loadPy();
    py.globals.set("_src", fixQuotes(src));
    const r = py.runPython(`
_r = None
try:
    compile(_src, "<exec>", "exec")
except SyntaxError as e:
    _r = [e.lineno or 0, type(e).__name__ + ": " + str(e.msg)]
_r`, { filename: "<site>" });
    if (!r) return null;
    const a = r.toJs(); r.destroy && r.destroy();
    return { ln: a[0], text: a[1] };
  } catch (e) { return { failed: true }; }
}

async function runCheck(src, out) {
  out.className = "out show";
  if (!src.trim()) { out.innerHTML = `<span class="dim">沒有程式碼可以檢查。請先貼上或輸入程式。</span>`; return; }
  out.innerHTML = `<span class="dim">檢查中…（第一次需要下載 Python 執行器）</span>`;
  const issues = checkCode(src);
  if (typeof logAct === "function") { logAct("c"); issues.forEach(i => logWeak(i.msg)); }
  const py = await pySyntaxCheck(src);
  const lines = src.replace(/\r/g, "").split("\n");
  const bad = new Set(issues.filter(i => i.lvl === "err").map(i => i.ln));
  if (py && !py.failed) bad.add(py.ln);
  let h = "";
  const errs = issues.filter(i => i.lvl === "err").length, warns = issues.length - errs;
  if (!issues.length && !py) h += `<div class="chk ok">沒有發現常見錯誤，Python 也確認語法正確。<br><span class="dim">提醒：檢查器只能抓「寫法」錯誤。程式「算錯」或「邏輯不對」要靠執行看結果。</span></div>`;
  else h += `<div class="chk sum">發現 <b style="color:#ff8fa3">${errs + (py && !py.failed && !issues.some(i => i.ln === py.ln) ? 1 : 0)}</b> 個錯誤、<b style="color:#ffd479">${warns}</b> 個提醒</div>`;
  if (py && !py.failed) h += `<div class="chk err"><b>Python 官方語法檢查：第 ${py.ln} 行</b><div class="mono" style="font-size:14px;color:#ff8fa3">${esc(py.text)}</div><div>${translateError(py.text)}</div></div>`;
  if (py && py.failed) h += `<div class="chk warn">Python 執行器載入失敗，只做了基本檢查。</div>`;
  issues.forEach(i => h += `<div class="chk ${i.lvl}"><b>${i.lvl === "err" ? "錯誤" : "提醒"}：第 ${i.ln} 行</b><div class="mono src">${esc(lines[i.ln - 1] || "")}</div><div>${i.msg}</div><div class="fix">${i.fix}</div></div>`);
  h += `<details style="margin-top:10px"><summary>看加上行號的程式碼</summary><div class="mono" style="font-size:14px;white-space:pre;overflow-x:auto">${lines.map((l, i) => `<span style="${bad.has(i + 1) ? "background:#4a1520;" : ""}display:block"><span class="dim">${String(i + 1).padStart(3)} │ </span>${esc(l)}</span>`).join("")}</div></details>`;
  out.innerHTML = h;
}
