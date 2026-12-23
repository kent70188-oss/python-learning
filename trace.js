/* ===== 逐行執行動畫（逐步看） ===== */
const TRACE_PY = `
import sys, json
class TraceLimit(BaseException):
    pass
TraceLimit.__module__ = "builtins"

def _show(v, deep=0):
    """把資料變成看得懂的文字；自己做的物件顯示成 Player(name='Seb', hp=30)"""
    t = type(v)
    if deep < 3:
        if t.__module__ == "__main__" and t.__repr__ is object.__repr__ and hasattr(v, "__dict__"):
            return t.__name__ + "(" + ", ".join(k + "=" + _show(x, deep + 1) for k, x in list(vars(v).items())[:8]) + ")"
        if t is list:
            return "[" + ", ".join(_show(x, deep + 1) for x in v[:20]) + (", ..." if len(v) > 20 else "") + "]"
        if t is dict:
            return "{" + ", ".join(repr(k) + ": " + _show(x, deep + 1) for k, x in list(v.items())[:20]) + "}"
    return repr(v)

def _snap_vars(d):
    r = {}
    for k, v in list(d.items()):
        if k.startswith("_") or k in ("builtins", "js"):
            continue
        tn = type(v).__name__
        if tn == "module":
            continue
        if tn == "function":
            r[k] = ["function", "def " + k + "(...)"]
            continue
        if isinstance(v, type):
            r[k] = ["class", "class " + k]
            continue
        if callable(v):
            continue
        s = _show(v)
        if len(s) > 100:
            s = s[:97] + "..."
        r[k] = [tn, s]
    return r

def _run_trace(src):
    steps = []
    out = []
    frames = {}
    class _W:
        def write(self, s):
            out.append(s)
        def flush(self):
            pass
    ns = {"__name__": "__main__"}
    def tr(frame, ev, arg):
        code = frame.f_code
        if code.co_filename != "<trace>":
            return None
        fn = code.co_name
        # class 本體、推導式和 lambda 不逐行看，只看使用者寫的函式
        if fn != "<module>" and (fn.startswith("<") or not code.co_flags & 1):
            return None
        if ev == "line" or (ev == "return" and fn != "<module>"):
            if len(steps) >= 400:
                raise TraceLimit("steps")
            f = frames.setdefault(frame, len(frames))
            loc = _snap_vars(frame.f_locals) if fn != "<module>" else None
            steps.append({"line": frame.f_lineno, "ev": ev, "fn": fn, "f": f, "g": _snap_vars(frame.f_globals), "l": loc, "out": "".join(out), "ret": _show(arg) if ev == "return" else None})
        return tr
    old = sys.stdout
    sys.stdout = _W()
    err = None
    limited = False
    try:
        code = compile(src, "<trace>", "exec")
        _guard.on(5)
        sys.settrace(tr)
        exec(code, ns)
    except SystemExit:
        pass
    except TraceLimit:
        limited = True
    except BaseException as e:
        err = type(e).__name__ + ": " + str(e)
    finally:
        sys.settrace(None)
        _guard.off()
        sys.stdout = old
    steps.append({"line": 0, "ev": "end", "fn": "<module>", "f": 0, "g": _snap_vars(ns), "l": None, "out": "".join(out), "ret": None})
    return json.dumps({"steps": steps, "err": err, "limited": limited}, ensure_ascii=False)
`;
const TYPE_ZH = { str: "文字", int: "整數", float: "小數", bool: "真假", list: "串列", dict: "字典", tuple: "多個值", NoneType: "空", function: "函式", set: "集合", range: "範圍", class: "設計圖" };

let traceReady = false;
async function getTrace(code) {
  const py = await loadPy();
  if (!traceReady) { py.runPython(TRACE_PY, { filename: "<site>" }); traceReady = true; }
  code = fixQuotes(code);
  if (typeof pgStop === "function") pgStop();
  captureOut(py);
  py.globals.set("_tsrc", code);
  return JSON.parse(py.runPython("_run_trace(_tsrc)"));
}

const indentOf = s => (s.match(/^\s*/) || [""])[0].length;
function varsAt(st) { return st.fn !== "<module>" && st.l ? st.l : st.g; }

/* 產生這一步的中文說明（說明「黃色那一行」會做什麼） */
function explainStep(steps, i, lines) {
  const st = steps[i];
  if (st.ev === "end") return steps.limited ? "步驟太多，只看到這裡。想看後面的話，把迴圈次數改少一點再試。" : steps.err ? "程式因為錯誤停在這裡。" : "程式全部執行完畢。";
  if (st.ev === "return") return st.ret === "None" ? `函式 <b>${st.fn}</b> 做完了，回到呼叫它的地方。` : `函式 <b>${st.fn}</b> 做完了，把結果 <b>${esc(st.ret)}</b> 交回給呼叫它的地方。`;
  const raw = lines[st.line - 1] || "", t = raw.slice(0, maskLine(raw).code.length).trim() /* 去掉行尾註解 */, ind = indentOf(raw);
  const nx = steps[i + 1];
  // 找「這一行做完之後」的狀態：同一層函式的下一步
  let after = nx;
  for (let k = i + 1; k < steps.length; k++) { if (steps[k].f === st.f || steps[k].ev === "end") { after = steps[k]; break; } }
  const intoFunc = nx && nx.f > st.f && nx.ev === "line";
  const printed = after ? after.out.slice(st.out.length) : "";
  const goesIn = nx && nx.ev !== "end" && nx.line > st.line && indentOf(lines[nx.line - 1] || "") > ind && nx.f === st.f;
  const caught = nx && nx.f === st.f && /^except\b/.test((lines[nx.line - 1] || "").trim());  /* 這一行出錯，被 except 接住 */
  const round = steps.slice(0, i + 1).filter(s => s.line === st.line && s.f === st.f && s.ev === "line").length;
  let m, parts = [];

  if (m = t.match(/^def\s+(\w+)/)) return `定義一個叫 <b>${m[1]}</b> 的函式。這一行只是「把機器做好」，裡面的程式現在<b>不會</b>執行，要等到被呼叫時才會跑。`;
  if (m = t.match(/^class\s+(\w+)/)) return `畫好一張叫 <b>${m[1]}</b> 的設計圖（class）。現在還沒有做出任何物件。`;
  if (/^try\s*:/.test(t)) return "開始「試試看」：下面縮排的程式照常執行，萬一出錯就會跳到 except。";
  if (m = t.match(/^except\b\s*([^:]*):/)) return `上面的 try 出錯了，跳到這裡。${m[1] ? `檢查錯誤種類是不是 <b>${esc(m[1])}</b> → ` : ""}${goesIn ? "<b style=\"color:var(--green)\">是</b>，執行下面縮排的程式。" : "<b style=\"color:var(--pink)\">不是</b>，這裡接不住。"}`;
  if (caught) return `執行 <span class="k">${esc(t)}</span> 時<b style="color:var(--pink)">出錯了</b>！所以跳過 try 裡剩下的程式，直接跳到 except。`;
  if (m = t.match(/^import\s+(\w+)/)) return `把 <b>${m[1]}</b> 工具箱拿進來，後面就能用 ${m[1]}.xxx 的功能。`;
  if (m = t.match(/^(if|elif)\s+(.+):\s*$/)) return `檢查條件 <span class="k">${esc(m[2])}</span> → ${goesIn ? `<b style="color:var(--green)">成立（True）</b>，所以進去執行下面縮排的程式。` : `<b style="color:var(--pink)">不成立（False）</b>，所以跳過下面縮排的程式。`}`;
  if (/^else\s*:/.test(t)) return "上面的條件都不成立，所以執行 else 底下的程式。";
  if (m = t.match(/^for\s+(\w+)\s+in\s+(.+):\s*$/)) {
    if (goesIn) { const v = varsAt(nx)[m[1]]; return `for 迴圈<b>第 ${round} 圈</b>：從 <span class="k">${esc(m[2])}</span> 裡拿出下一個東西放進 <b>${m[1]}</b>，現在 ${m[1]} = <b>${v ? esc(v[1]) : "?"}</b>。`; }
    return `<span class="k">${esc(m[2])}</span> 裡的東西都拿完了，<b>離開迴圈</b>，往下執行沒有縮排的程式。`;
  }
  if (m = t.match(/^while\s+(.+):\s*$/)) return `while 檢查條件 <span class="k">${esc(m[1])}</span>（第 ${round} 次檢查）→ ${goesIn ? `<b style="color:var(--green)">成立</b>，再跑一圈。` : `<b style="color:var(--pink)">不成立</b>，離開迴圈。`}`;
  if (/^break\b/.test(t)) return "遇到 break：<b>立刻跳出</b>整個迴圈。";
  if (/^continue\b/.test(t)) return "遇到 continue：跳過這一圈剩下的部分，<b>回到迴圈開頭</b>。";
  if (m = t.match(/^return\s+(.+)/)) return `準備把 <span class="k">${esc(m[1])}</span> 算出來，當作函式的結果交回去。`;

  if (intoFunc && nx.fn === "__init__") parts.push(`照著設計圖 <b>${nx.l && nx.l.self ? esc(nx.l.self[0]) : ""}</b> 做出一個新物件：先<b>跳進</b> __init__ 設定它的資料。`);
  else if (intoFunc) parts.push(`呼叫函式 <b>${nx.fn}</b>：程式先<b>跳進</b>函式裡面執行，做完再回來。`);
  if (/input\s*\(/.test(t)) parts.push("程式會<b>停下來等你輸入</b>。");
  if (m = t.match(/^([A-Za-z_]\w*)\s*([+\-*/]?=)(?!=)\s*(.+)$/)) {
    const name = m[1], before = varsAt(st)[name], aft = after && varsAt(after)[name];
    if (!intoFunc) {
      if (m[2] === "=") parts.push(`先算等號右邊 <span class="k">${esc(m[3])}</span>，${aft ? `得到 <b>${esc(aft[1])}</b>` : "但是出錯了，沒有成功"}，再放進變數 <b>${name}</b>${before ? `（原本是 ${esc(before[1])}，會被換掉）` : "（這是新的變數盒子）"}。`);
      else parts.push(`把 ${name} 原本的值 ${before ? esc(before[1]) : "?"} ${m[2][0]} ${esc(m[3])}，結果 <b>${aft ? esc(aft[1]) : "?"}</b> 再放回 ${name}。`);
      if (!aft) { parts.pop(); parts.push(`執行這一行時<b style="color:var(--pink)">出錯了</b>，沒有把結果放進 <b>${name}</b>。`); }
    } else parts.push(nx.fn === "__init__" ? `做好之後，貼上名牌 <b>${name}</b>。` : `函式做完後，結果會放進變數 <b>${name}</b>。`);
  } else if (!intoFunc && (m = t.match(/^([A-Za-z_]\w*)((?:\.\w+|\[[^\]]+\])+)\s*([+\-*/]?=)(?!=)\s*(.+)$/))) {
    const now = after && varsAt(after)[m[1]];
    parts.push(`先算等號右邊 <span class="k">${esc(m[4])}</span>，再存到 <b>${esc(m[1] + m[2])}</b>。${now ? `現在 ${m[1]} 是 <span class="k">${esc(now[1])}</span>` : ""}`);
  }
  if (printed && /print\s*\(/.test(t)) parts.push(`在畫面印出：<span class="k">${esc(printed.replace(/\n$/, "")).replace(/\n/g, "↵")}</span>`);
  else if (printed && !intoFunc) parts.push(`畫面出現：<span class="k">${esc(printed.replace(/\n$/, "")).replace(/\n/g, "↵")}</span>`);
  if (m = t.match(/^(\w+)\.(append|shuffle)\(/)) parts.push(`對串列 <b>${m[1]}</b> 做 ${m[2] === "append" ? "「加到最後面」" : "「打亂順序」"}。`);
  if (!parts.length) parts.push("執行這一行。");
  return parts.join("<br>");
}

/* 介面 */
function traceUI(box, code) {
  let panel = box.querySelector(".trace");
  if (panel) { const same = panel.srcCode === code; panel.remove(); if (same) return; } /* 同一段程式：收起來；改過了：重新看 */
  panel = document.createElement("div");
  panel.className = "trace"; panel.srcCode = code;
  panel.innerHTML = `<div class="dim" style="padding:12px">準備中…（第一次需要下載 Python 執行器，約 10～30 秒）</div>`;
  box.appendChild(panel);
  if (!maskLines(code.split("\n")).some(m => m.code.trim())) { panel.innerHTML = `<div class="dim" style="padding:12px">還沒有可以執行的程式。請先輸入或貼上程式。</div>`; return; }
  if (typeof usesPygame === "function" && usesPygame(code)) { panel.innerHTML = `<div class="dim" style="padding:12px">pygame 程式每秒會跑幾十圈，沒辦法逐步看。請直接按「執行」。</div>`; return; }
  logAct("r");
  getTrace(code).then(res => {
    const steps = Object.assign(res.steps, { limited: res.limited, err: res.err }), lines = code.replace(/\r/g, "").split("\n");
    let i = 0, timer = null;
    const draw = () => {
      const st = steps[i], prev = steps[i - 1];
      const vars = st.g, pv = prev ? prev.g : {};
      const row = (k, v, old) => `<tr class="${!old || old[1] !== v[1] ? "chg" : ""}"><td class="mono">${esc(k)}</td><td class="mono">${esc(v[1])}</td><td>${TYPE_ZH[v[0]] || v[0]}</td></tr>`;
      const gRows = Object.entries(vars).map(([k, v]) => row(k, v, pv[k])).join("");
      const lRows = st.l ? Object.entries(st.l).map(([k, v]) => row(k, v, prev && prev.l ? prev.l[k] : null)).join("") : "";
      panel.innerHTML = `
        <div class="tr-head"><b>逐步執行</b><span class="dim">第 ${i + 1} / ${steps.length} 步${res.limited ? "（步驟太多，只看前 400 步）" : ""}</span></div>
        <div class="tr-code">${lines.map((l, k) => `<div class="${st.line === k + 1 ? "cur" : ""}"><span class="ln">${k + 1}</span>${esc(l) || " "}</div>`).join("")}</div>
        <div class="tr-say"><div class="dim" style="font-size:13px">${st.ev === "end" ? "結果" : st.ev === "return" ? "函式結束" : `電腦正要執行第 ${st.line} 行（黃色那行），這一行會：`}</div>${explainStep(steps, i, lines)}${st.ev === "end" && res.err ? `<div style="color:var(--pink);margin-top:6px">${esc(res.err)}<br><span style="color:#ffd479">${translateError(res.err)}</span></div>` : ""}</div>
        <div class="tr-grid">
          <div><div class="dim tr-lab">變數盒子（現在）</div>${gRows || lRows ? `<table class="t tr-v"><tr><th>名稱</th><th>裡面裝的</th><th>種類</th></tr>${gRows}</table>` : `<div class="dim" style="font-size:14px">還沒有任何變數</div>`}
          ${st.l ? `<div class="dim tr-lab">函式 ${st.fn} 裡面的變數</div><table class="t tr-v">${lRows || `<tr><td class="dim">（沒有）</td></tr>`}</table>` : ""}</div>
          <div><div class="dim tr-lab">畫面輸出（到目前為止）</div><div class="tr-out">${esc(st.out) || '<span class="dim">（還沒有）</span>'}</div></div>
        </div>
        <div class="tr-btns">
          <button class="btn gray" data-a="first">從頭</button>
          <button class="btn gray" data-a="prev">‹ 上一步</button>
          <button class="btn" data-a="next">下一步 ›</button>
        </div>
        <button class="btn gray" data-a="play" style="margin-top:8px">${timer ? "暫停" : "自動播放（每 1.5 秒一步）"}</button>`;
      panel.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
        const a = b.dataset.a;
        if (a === "first") i = 0;
        if (a === "prev") i = Math.max(0, i - 1);
        if (a === "next") i = Math.min(steps.length - 1, i + 1);
        if (a === "play") {
          if (timer) { clearInterval(timer); timer = null; }
          else timer = setInterval(() => { if (i >= steps.length - 1 || !document.body.contains(panel)) { clearInterval(timer); timer = null; draw(); return; } i++; draw(); }, 1500);
        } else if (timer && a !== "play") { clearInterval(timer); timer = null; }
        draw();
      });
    };
    draw();
  }).catch(e => { panel.innerHTML = `<div style="color:var(--pink);padding:12px">執行器載入失敗，請確認網路後重新整理再試。</div>`; });
}
