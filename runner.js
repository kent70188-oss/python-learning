/* ===== 執行器核心：在 Python 裡執行使用者的程式 =====
   - 超過時間自動停止（等待輸入的時間不算），避免無限迴圈讓網頁當掉
   - 按「取消」輸入時停止程式
   - 只回報使用者程式的錯誤位置 */
const RUN_LIMIT = 5; /* 秒 */
const PY_BOOT = `
import sys, time, json, builtins, traceback, js
from pyodide.code import eval_code

class LoopTimeout(BaseException):
    pass
class InputCancelled(BaseException):
    pass
for _c in (LoopTimeout, InputCancelled):
    _c.__module__ = "builtins"

class _Guard:
    """用 sys.monitoring 計時：每執行一小段就看一下有沒有超時"""
    TOOL = 4
    limit = 5.0
    start = 0.0
    waited = 0.0
    slept = 0.0
    n = 0
    def reset(self):
        self.start = time.perf_counter()
        self.waited = 0.0
    def on(self, limit):
        self.limit = limit
        self.slept = 0.0
        self.reset()
        self.resume()
    def resume(self):
        m = sys.monitoring
        m.set_events(self.TOOL, m.events.LINE | m.events.JUMP)
    def off(self):
        sys.monitoring.set_events(self.TOOL, 0)
    def check(self, code, *a):
        if code.co_filename not in ("<exec>", "<trace>"):
            return sys.monitoring.DISABLE
        self.n += 1
        if self.n % 200 == 0 and time.perf_counter() - self.start - self.waited > self.limit:
            raise LoopTimeout("程式跑太久，已自動停止")
_guard = _Guard()
sys.monitoring.use_tool_id(_Guard.TOOL, "pyl-guard")
sys.monitoring.register_callback(_Guard.TOOL, sys.monitoring.events.LINE, _guard.check)
sys.monitoring.register_callback(_Guard.TOOL, sys.monitoring.events.JUMP, _guard.check)

_answers = None   # 自動批改時用的輸入；None 代表真的問使用者

def _zh_input(msg=""):
    msg = str(msg)
    if _answers is not None:
        if not _answers:
            raise EOFError("no more input")
        return _answers.pop(0)
    print(msg, end="")
    sys.stdout.flush()
    t = time.perf_counter()
    try:
        r = js.pyPrompt(msg)
    finally:
        _guard.waited += time.perf_counter() - t
    if r is None:
        print()
        raise InputCancelled("cancelled")
    print(r)
    return str(r)
builtins.input = _zh_input

_real_sleep = time.sleep
def _sleep(sec):
    if _guard.slept + sec > 20:
        raise LoopTimeout("time.sleep 加起來超過 20 秒，已自動停止")
    t = time.perf_counter()
    _real_sleep(sec)
    _guard.slept += sec
    _guard.waited += time.perf_counter() - t
time.sleep = _sleep

def _fmt_err(e):
    te = traceback.TracebackException.from_exception(e)
    te.stack = traceback.StackSummary.from_list([f for f in te.stack if f.filename == "<exec>"][-6:])
    return "".join(te.format()).strip()

def _site_run(src, limit, answers):
    global _answers
    _answers = json.loads(answers) if answers else None
    err = None
    _guard.on(limit)
    try:
        eval_code(src, {"__name__": "__main__"}, filename="<exec>")
    except SystemExit:
        pass
    except BaseException as e:
        _guard.off()
        err = _fmt_err(e)
    finally:
        _guard.off()
        _answers = None
        sys.stdout.flush()
        sys.stderr.flush()
    return err
`;

/* ---------- 彎引號：只換掉「拿來當引號用」的，文字裡面的不動 ---------- */
function fixQuotes(src) {
  if (!/[“”‘’]/.test(src)) return src;
  let out = "", q = null, triple = false, curly = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (q) {
      if (c === "\\" ) { out += c + (src[++i] || ""); continue; }
      if (triple) { if (src.startsWith(q.repeat(3), i)) { out += q.repeat(3); i += 2; q = null; triple = false; } else out += c; continue; }
      const closes = c === q || (curly && (q === '"' ? /[“”]/ : /[‘’]/).test(c));
      if (closes) { out += q; q = null; curly = false; continue; }
      if (c === "\n") { q = null; curly = false; }
      out += c; continue;
    }
    if (c === "#") { const e = src.indexOf("\n", i); const end = e < 0 ? src.length : e; out += src.slice(i, end); i = end - 1; continue; }
    if (c === '"' || c === "'") { q = c; if (src.startsWith(c.repeat(3), i)) { triple = true; out += c.repeat(3); i += 2; } else out += c; continue; }
    if (/[“”]/.test(c)) { q = '"'; curly = true; out += '"'; continue; }
    if (/[‘’]/.test(c)) { q = "'"; curly = true; out += "'"; continue; }
    out += c;
  }
  return out;
}

/* ---------- 輸出收集與輸入視窗 ---------- */
const OUT_MAX = 20000;
let pyOut = "", pyCut = false, pySeen = 0;
function captureOut(py) {
  pyOut = ""; pyCut = false; pySeen = 0;
  const mk = () => { const dec = new TextDecoder(); return { write: b => {
    const s = dec.decode(b, { stream: true });
    if (pyOut.length < OUT_MAX) pyOut += s; else pyCut = true;
    return b.length; } }; };
  py.setStdout(mk()); py.setStderr(mk());
}
/* 輸入視窗跳出來時看不到下面的畫面，所以把剛剛印出的內容一起放進視窗 */
window.pyPrompt = msg => {
  let recent = pyOut.slice(pySeen);
  if (msg && recent.endsWith(msg)) recent = recent.slice(0, -msg.length);
  recent = recent.trim().split("\n").slice(-8).join("\n");
  const r = window.prompt((recent ? recent + "\n\n" : "") + (msg || "請輸入："));
  if (r === null) return undefined; /* undefined 在 Python 裡才是 None */
  pySeen = pyOut.length + r.length + 1;
  return r;
};

/* 執行程式，回傳 { out, err, cut } */
async function runPy(code, opt = {}) {
  const py = await loadPy();
  if (typeof pgStop === "function") pgStop();
  captureOut(py);
  let err;
  try { err = py.globals.get("_site_run")(fixQuotes(code), RUN_LIMIT, opt.inputs ? JSON.stringify(opt.inputs) : "") || null; }
  catch (e) { err = String(e.message || e); }
  return { out: pyOut, err, cut: pyCut };
}
