/* ===== 在網頁裡執行 pygame（使用 pygame-ce） =====
   瀏覽器不能讓程式一直佔著不放，所以執行前會自動把 clock.tick(60) 換成「讓瀏覽器喘口氣再繼續」。
   使用者寫的程式跟在電腦上完全一樣，不用改。 */
const usesPygame = code => /^\s*(import|from)\s+pygame\b/m.test(code);
const PG_BOOT = `
import ast, asyncio, os
os.environ["SDL_EMSCRIPTEN_KEYBOARD_ELEMENT"] = "#canvas"
os.environ["PYGAME_HIDE_SUPPORT_PROMPT"] = "1"
import pygame

class GameStopped(BaseException):
    pass
GameStopped.__module__ = "builtins"

class _Pg:
    run = 0        # 第幾次執行；換新的一次，舊的就會停
    quit_at = None # 按下「結束」的時間

async def _pg_pause(sec, me):
    _guard.off()
    try:
        await asyncio.sleep(max(0, sec))
    finally:
        if _Pg.run != me:
            raise GameStopped("stopped")
    if _Pg.quit_at and time.perf_counter() - _Pg.quit_at > 1:
        raise GameStopped("stopped")
    _guard.reset()
    _guard.resume()

def _pg_tools(me):
    last = [time.perf_counter()]
    async def tick(clock, fps=0):
        now = time.perf_counter()
        await _pg_pause((1 / fps if fps else 0) - (now - last[0]), me)
        last[0] = time.perf_counter()
        return clock.tick()
    async def wait(ms):
        await _pg_pause(ms / 1000, me)
        return ms
    return tick, wait

class _ToAsync(ast.NodeTransformer):
    """clock.tick() → await；用到它的函式也一起變成 async"""
    def __init__(self, names):
        self.names = names
        self.found = [False]
    def visit_Call(self, node):
        self.generic_visit(node)
        f = node.func
        new = None
        if isinstance(f, ast.Attribute) and f.attr in ("tick", "tick_busy_loop") and not (isinstance(f.value, ast.Name) and f.value.id == "self") and "tick" not in self.names:
            new = ast.Call(ast.Name("_pg_tick_", ast.Load()), [f.value] + node.args, node.keywords)
        elif isinstance(f, ast.Attribute) and f.attr in ("wait", "delay") and ast.unparse(f.value) == "pygame.time":
            new = ast.Call(ast.Name("_pg_wait_", ast.Load()), node.args, node.keywords)
        elif (isinstance(f, ast.Name) and f.id in self.names) or (isinstance(f, ast.Attribute) and f.attr in self.names):
            new = node
        if new is None:
            return node
        self.found[-1] = True
        return ast.Await(new)
    def visit_Lambda(self, node):
        return node
    def visit_FunctionDef(self, node):
        self.found.append(False)
        self.generic_visit(node)
        if self.found.pop():
            self.names.add(node.name)
            return ast.AsyncFunctionDef(**{k: getattr(node, k) for k in node._fields})
        return node

def _pg_ast(src):
    names, size = set(), -1
    while len(names) != size:
        size = len(names)
        tree = ast.parse(src, "<exec>")
        tree = _ToAsync(names).visit(tree)
    for n in ast.walk(tree):
        ast.copy_location(n, n) if hasattr(n, "lineno") else None
    return ast.fix_missing_locations(tree)

def _pg_begin():
    _Pg.run += 1
    _Pg.quit_at = None

async def _pg_run(src):
    from pyodide.code import CodeRunner
    me = _Pg.run
    err = None
    tick, wait = _pg_tools(me)
    try:
        cr = CodeRunner(src, filename="<exec>", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        cr.ast = _pg_ast(src)
        cr.compile()
        _guard.on(5)
        await cr.run_async({"__name__": "__main__", "_pg_tick_": tick, "_pg_wait_": wait})
    except (SystemExit, GameStopped):
        pass
    except BaseException as e:
        _guard.off()
        err = _fmt_err(e)
    finally:
        if _Pg.run == me:
            _guard.off()
            sys.stdout.flush()
            pygame.quit()
    return err

def _pg_ask_quit():
    """按「結束」：像按視窗的叉叉一樣送出 QUIT；一秒內沒停就直接停"""
    _Pg.quit_at = time.perf_counter()
    if pygame.display.get_init():
        pygame.event.post(pygame.event.Event(pygame.QUIT))
`;
let pgReady = null, pgPy = null;
function loadPg() {
  if (!pgReady) pgReady = (async () => {
    const py = await loadPy();
    await py.loadPackage("pygame-ce", { messageCallback: () => {} });
    py.runPython(PG_BOOT, { filename: "<site>" });
    pgPy = py; return py;
  })().catch(e => { pgReady = null; throw e; });
  return pgReady;
}
let pgCanvas = null;
/* 遊戲結束：收起按鈕 */
function pgEndUI(el) {
  if (!el) return;
  $$(".pg-pad, .pg-stop", el).forEach(x => x.remove());
  $(".pg-tip", el).textContent = "遊戲結束了，再按一次「執行」可以重玩。";
}
/* 立刻停掉正在跑的遊戲（執行別的程式、換頁時用） */
function pgStop() { if (pgPy && pgCanvas) { pgPy.globals.get("_pg_begin")(); pgEndUI(pgCanvas.closest(".pg")); pgCanvas = null; try { pgPy.runPython("_guard.off(); pygame.quit()", { filename: "<site>" }); } catch (e) {} } }

const PG_KEYS = [["←", "ArrowLeft", 37], ["→", "ArrowRight", 39], ["↑", "ArrowUp", 38], ["↓", "ArrowDown", 40], ["空白鍵", "Space", 32]];
async function pgRun(code, out, note = "") {
  out.className = "out show";
  out.innerHTML = `<span class="dim">pygame 準備中，請稍候…（第一次要多等幾秒）</span>`;
  let py;
  try { py = await loadPg(); }
  catch (e) { out.innerHTML = `<span class="e">pygame 載入失敗。第一次使用需要網路，請確認網路後重新整理再試一次。</span>`; return; }
  pgStop();
  if (!document.body.contains(out)) return;
  $$("#canvas").forEach(c => c.closest(".pg").remove());
  out.innerHTML = `${note}<div class="pg"><canvas id="canvas" tabindex="0" width="400" height="300"></canvas>
    <div class="pg-pad">${PG_KEYS.map(([t], k) => `<button data-k="${k}">${t}</button>`).join("")}</div>
    <button class="btn gray pg-stop">結束遊戲</button>
    <div class="dim pg-tip">電腦：點一下畫面後用鍵盤操作。手機：用上面的按鈕。</div></div><div class="pg-out"></div>`;
  const cv = $("#canvas", out), res = $(".pg-out", out);
  pgCanvas = cv;
  py.canvas.setCanvas2D(cv);
  const key = (type, [, c, n]) => {
    const e = new KeyboardEvent(type, { key: c === "Space" ? " " : c, code: c, keyCode: n, which: n, bubbles: true, cancelable: true });
    cv.dispatchEvent(e);
  };
  $$(".pg-pad button", out).forEach(b => {
    const k = PG_KEYS[b.dataset.k]; let down = false;
    const up = () => { if (down) { down = false; b.classList.remove("on"); key("keyup", k); } };
    b.onpointerdown = e => { e.preventDefault(); down = true; b.classList.add("on"); key("keydown", k); };
    b.onpointerup = b.onpointercancel = b.onpointerleave = up; b.oncontextmenu = e => e.preventDefault();
  });
  cv.addEventListener("pointerdown", () => cv.focus({ preventScroll: true }));
  $(".pg-stop", out).onclick = () => py.globals.get("_pg_ask_quit")();
  cv.focus({ preventScroll: true });
  captureOut(py);
  py.globals.get("_pg_begin")();
  let err;
  try { err = await py.globals.get("_pg_run")(fixQuotes(code)); }
  catch (e) { err = String(e.message || e); }
  if (pgCanvas !== cv) return; /* 已經被別的程式取代 */
  pgCanvas = null;
  pgEndUI($(".pg", out));
  if (err || pyOut) showResult(res, "", { out: pyOut, err: err || null, cut: pyCut });
  if (err && /LoopTimeout/.test(err)) res.insertAdjacentHTML("beforeend", `<span class="zh">pygame 的遊戲迴圈裡一定要有 <b>clock.tick(60)</b>，沒有的話畫面會卡住。</span>`);
}
window.addEventListener("hashchange", () => pgStop());

/* 可以在網頁玩的 pygame 程式框 */
function PG(code, cap) {
  code = code.replace(/^\n/, "").replace(/\s+$/, "");
  return `<div class="runbox" data-code="${encodeURIComponent(code)}">${RBHEAD(cap || "game.py")}${PRE(code)}
    <div class="acts"><button class="b-run">執行</button><button class="b-edit">改改看</button></div><div class="out"></div></div>`;
}
