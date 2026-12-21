/* ===== 第 3 批：先猜再跑（PRIMM）、排列程式碼（Parsons）、名牌觀念、Podcast 與社群 ===== */

/* ---------- 排列程式碼題目：lines 是正確順序（縮排寫在字串裡） ---------- */
const PARSONS = {
2: { q: "排出會印出「早安」再印出「晚安」的程式", lines: ['print("早安")', 'print("晚安")'] },
5: { q: "排出最後會印出 15 的程式", lines: ["coins = 10", "coins = coins + 5", "print(coins)"] },
8: { q: "排出「問年紀 → 轉成數字 → 印出明年幾歲」的程式", lines: ['age = int(input("幾歲？"))', "next_year = age + 1", "print(next_year)"] },
10: { q: "排出「滿 18 歲印出可以，否則印出不行」的程式", lines: ["age = 20", "if age >= 18:", '    print("可以")', "else:", '    print("不行")'] },
12: { q: "排出「把 1 加到 5，最後印出 15」的程式", lines: ["total = 0", "for i in range(1, 6):", "    total = total + i", "print(total)"] },
13: { q: "排出「從 3 倒數，最後印出發射」的程式", lines: ["n = 3", "while n > 0:", "    print(n)", "    n = n - 1", 'print("發射")'] },
14: { q: "排出「定義函式再呼叫它」的程式，最後印出 10", lines: ["def double(x):", "    return x * 2", "", "print(double(5))"].filter(Boolean) },
18: { q: "排出「角色被打 5 點後印出血量」的程式", lines: ['hero = {"血量": 30}', 'hero["血量"] = hero["血量"] - 5', 'print(hero["血量"])'] },
20: { q: "排出「輸入不是數字也不會當掉」的程式", lines: ['text = "abc"', "try:", "    n = int(text)", "except ValueError:", '    print("請輸入數字")'] },
21: { q: "排出「做一隻史萊姆並印出名字」的程式", lines: ["class Monster:", "    def __init__(self, name):", "        self.name = name", 'm = Monster("史萊姆")', "print(m.name)"] },
};

function parsonsHTML(i) {
  const p = PARSONS[i]; if (!p) return "";
  return `<div class="card sec" id="s-pz"><h2>排列程式碼<small>把打亂的程式排回正確順序</small></h2>
    <p class="label" style="margin-top:0">${p.q}。點下面的程式行，它會依序放進上方的框框；點框框裡的行可以拿回來。縮排已經幫你打好了。</p>
    <div class="pz" data-i="${i}"><div class="pz-ans"><div class="pz-empty">（依序點選下面的程式行）</div></div><div class="pz-pool"></div>
    <div class="row" style="margin-top:8px"><button class="btn green pz-chk">檢查</button><button class="btn gray pz-reset" style="flex:0 0 32%">重來</button></div>
    <div class="out pz-out"></div></div></div>`;
}
function shuffled(a) { const b = a.map((x, k) => [x, k]); do { for (let k = b.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [b[k], b[j]] = [b[j], b[k]]; } } while (b.length > 1 && b.every((x, k) => x[1] === k)); return b; }
function bindParsons() {
  $$(".pz").forEach(el => {
    const p = PARSONS[el.dataset.i]; let ans = [], pool = shuffled(p.lines);
    const ansEl = $(".pz-ans", el), poolEl = $(".pz-pool", el), out = $(".pz-out", el);
    const line = (t) => `<span class="mono" style="white-space:pre">${esc(t)}</span>`;
    const draw = () => {
      ansEl.innerHTML = ans.length ? ans.map(([t], k) => `<button class="pz-line in" data-k="${k}"><span class="pz-n">${k + 1}</span>${line(t)}</button>`).join("") : `<div class="pz-empty">（依序點選下面的程式行）</div>`;
      poolEl.innerHTML = pool.map(([t], k) => `<button class="pz-line" data-k="${k}">${line(t)}</button>`).join("");
      $$(".pz-line.in", ansEl).forEach(b => b.onclick = () => { pool.push(ans.splice(+b.dataset.k, 1)[0]); out.className = "out pz-out"; draw(); });
      $$(".pz-line", poolEl).forEach(b => b.onclick = () => { ans.push(pool.splice(+b.dataset.k, 1)[0]); out.className = "out pz-out"; draw(); });
    };
    $(".pz-reset", el).onclick = () => { ans = []; pool = shuffled(p.lines); out.className = "out pz-out"; draw(); };
    $(".pz-chk", el).onclick = async () => {
      out.className = "out pz-out show";
      if (pool.length) { out.innerHTML = `<div class="chk sum">還有 ${pool.length} 行沒有排進去。</div>`; return; }
      const firstWrong = ans.findIndex(([, k], idx) => p.lines[idx] !== p.lines[k]);
      if (firstWrong === -1) {
        logAct("r");
        let res = ""; if (!/input\s*\(/.test(p.lines.join("\n"))) { try { const r = await runCapture(p.lines.join("\n")); res = r.err ? "" : r.out; } catch (e) {} }
        out.innerHTML = `<div class="chk ok"><b>排對了！</b>${res ? `<br>執行結果：<div class="mono src" style="white-space:pre">${esc(res.trim())}</div>` : ""}</div>`;
        el.closest(".card").classList.add("solved");
      } else out.innerHTML = `<div class="chk err"><b>第 ${firstWrong + 1} 行開始順序不對。</b><br>想一想：電腦是由上往下執行，哪一行一定要先做？冒號下面縮排的行，要緊接在它的 if、for、while、def 後面。</div>`;
    };
    draw();
  });
}

/* ---------- 先猜再跑 ---------- */
function predictHTML(i) {
  const x = EXTRA[i]; if (!x || !x.trace || /input\s*\(|random/.test(x.trace)) return "";
  return `<div class="card sec" id="s-pred"><h2>先猜猜看<small>先猜，再執行對答案</small></h2>
    <p class="label" style="margin-top:0">研究發現，先自己預測結果再執行，比直接看答案記得更牢。不用怕猜錯，猜錯才是學到東西的時候。</p>
    <div class="runbox">${RBHEAD("guess.py")}${PRE(x.trace)}</div>
    <div class="label">你覺得畫面會印出什麼？（每一行印出的東西寫一行）</div>
    <textarea class="editor small pd-in" data-i="${i}" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="在這裡寫你的猜測…"></textarea>
    <button class="btn pd-go" data-i="${i}">對答案</button><div class="out pd-out"></div></div>`;
}
function bindPredict() {
  $$(".pd-go").forEach(b => b.onclick = async () => {
    const i = b.dataset.i, card = b.closest(".card"), out = $(".pd-out", card), guess = $(".pd-in", card).value;
    out.className = "out pd-out show"; out.innerHTML = `<span class="dim">執行中…</span>`;
    let r; try { r = await runCapture(EXTRA[i].trace); } catch (e) { out.innerHTML = `<span class="e">執行器載入失敗。</span>`; return; }
    const real = normOut(r.out), g = normOut(guess);
    const same = real.replace(/\s+/g, " ") === g.replace(/\s+/g, " ");
    out.innerHTML = `<div class="chk ${same ? "ok" : "sum"}"><b>${same ? "猜對了！" : g ? "跟你猜的不一樣，沒關係！" : "這是實際結果："}</b>
      <div style="margin-top:4px">實際印出：</div><div class="mono src" style="white-space:pre">${esc(real) || "（沒有輸出）"}</div>
      ${!same && g ? `<div>你的猜測：</div><div class="mono src" style="white-space:pre">${esc(g)}</div><div>按上面「一步一步看」的「開始逐步執行」，看看是哪一行跟你想的不一樣。</div>` : ""}</div>`;
    logAct("r");
  });
}

/* ---------- 名牌觀念（第 5、11 課補充） ---------- */
Object.assign(BODY_FIG, {
tags: SVGB(`${T(170, 24, "x = 23　　y = x", { mono: true, size: 15, bold: true })}
${CI(170, 110, 38, C.ly, { s: C.y, sh: 1 })}${T(170, 118, "23", { mono: true, size: 22, bold: true })}
${RR(28, 62, 70, 30, C.fr, { r: 8 })}${T(63, 82, "x", { mono: true, bold: true, size: 16 })}${AR(98, 80, 134, 98, C.r)}
${RR(242, 62, 70, 30, C.fb, { r: 8 })}${T(277, 82, "y", { mono: true, bold: true, size: 16 })}${AR(242, 80, 206, 98, C.b)}
${T(170, 172, "兩個名牌，貼在同一個東西上（沒有複製成兩個 23）", { size: 12, fill: C.dim })}`, 188),
alias: SVGB(`${T(170, 24, "a = [1, 2]　b = a　b.append(3)", { mono: true, size: 13, bold: true })}
${RR(110, 70, 120, 50, C.lb, { r: 10, s: C.b })}${T(170, 101, "[1, 2, 3]", { mono: true, size: 17, bold: true })}
${RR(20, 52, 56, 28, C.fr, { r: 8 })}${T(48, 71, "a", { mono: true, bold: true })}${AR(76, 70, 108, 86, C.r)}
${RR(264, 52, 56, 28, C.fb, { r: 8 })}${T(292, 71, "b", { mono: true, bold: true })}${AR(264, 70, 232, 86, C.b)}
${T(170, 150, "透過 b 加了 3，用 a 看也會看到 3", { size: 12, fill: C.r, bold: true })}${T(170, 174, "要真的複製一份：b = a.copy()", { size: 12, fill: C.g, bold: true })}`, 190),
});
const TAG_CARD = {
5: `<div class="card"><h2>進階補充：變數其實更像「名牌」</h2>
  <p>盒子的比喻很好入門，但更精確的說法是：<b>變數是貼在資料上的名牌</b>。<span class="k">x = 23</span> 是把「x」這張名牌貼在 23 上。</p>
  ${FIG(BODY_FIG.tags, "圖解：兩個名牌可以貼在同一個東西上")}
  <p><span class="k">y = x</span> 不是把 23 複製一份放進 y，而是<b>再拿一張名牌 y，貼在同一個 23 上</b>。</p>
  <p>現在先記住盒子比喻也沒關係。等學到第 11 課串列時，這個觀念會幫你避開一個很常見的陷阱。</p></div>`,
11: `<div class="card"><h2>常見陷阱：兩個名字，同一個串列</h2>
  <p>還記得第 5 課的「名牌」嗎？<span class="k">b = a</span> 只是多貼一張名牌，<b>不會複製串列</b>：</p>
  ${FIG(BODY_FIG.alias, "圖解：a 和 b 是貼在同一個串列上的兩張名牌")}
  ${R(`a = [1, 2]
b = a
b.append(3)
print(a)
c = a.copy()
c.append(99)
print(a)
print(c)`)}
  <p>做遊戲時很容易遇到：想複製一份敵人清單，結果改了副本，原本的也跟著變。要真的複製，用 <span class="k">.copy()</span>。</p></div>`,
};

/* ---------- 學習方法（放在最後一課） ---------- */
const STUDY_CARD = `<div class="card"><h2>學習方法：怎麼學得久、學得好</h2>
  ${S(1, "<b>做自己想玩的東西。</b>動力最大的來源是「我想做出這個」。從很小的遊戲開始，例如猜數字、文字冒險，做完一個再做下一個。")}
  ${S(2, "<b>不要卡在工具上。</b>用哪個編輯器、哪台電腦都不是重點。先能寫、能執行就好，工具以後再換。")}
  ${S(3, "<b>每天一點點，比一次很多有用。</b>一天 20 分鐘，比週末一次 3 小時更容易記住。")}
  ${S(4, "<b>先猜再跑。</b>看到範例先猜結果，再執行對答案。猜錯的地方就是你該學的地方。")}
  ${S(5, "<b>會問問題。</b>卡住超過 20 分鐘就去問。好的問題要包含：① 你想做什麼 ② 你的程式碼 ③ 完整的錯誤訊息 ④ 你已經試過什麼。")}
  ${S(6, "<b>AI 當老師，不當代寫。</b>可以請 AI 解釋錯誤、解釋概念，但先自己寫一次。只複製答案的話，下次遇到一樣的問題還是不會。")}
  ${N("guess", "說明", "以上是我整理多個 Podcast、教學研究和社群討論後，用自己的話寫的建議。")}
</div>
<div class="card"><h2>可以加入的社群與活動</h2>
  <ul>
  <li><b>PyCon Taiwan</b>：台灣每年一次的 Python 年會，有演講和交流，也有中文 Podcast「PyCast」。</li>
  <li><b>各地 Python 社群</b>：台北 Taipei.py、新竹 PyHUG、台中 Taichung.py、高雄 Kaohsiung.py，會不定期舉辦聚會；還有 PyLadies Taiwan（女性 Python 社群）。</li>
  <li><b>PyWeek</b>：國際 Python 遊戲比賽，規則是<b>一週內從零做出一款遊戲</b>，可以個人或組隊。很多人在這裡做出生平第一款完成的遊戲，很適合當作你的目標。</li>
  <li><b>Python Discord</b>：國際 Python 社群聊天室（英文），有新手提問區，PyWeek 參賽者也在這裡交流。</li>
  </ul>
  <p class="label" style="margin-bottom:0">網址都在右下角「設定」→「推薦學習資源」。</p>
</div>`;

/* 把新內容掛進課程頁 */
const _extraBottomOld = extraBottom;
extraBottom = function (i) {
  return (TAG_CARD[i] || "") + predictHTML(i) + _extraBottomOld(i) + parsonsHTML(i) + (i === LESSONS.length - 1 ? STUDY_CARD : "");
};
const _bindExtrasOld = bindExtras;
bindExtras = function () { _bindExtrasOld(); bindParsons(); bindPredict(); };

/* Podcast 與社群資源 */
RESOURCES.push(
 { cat: "Podcast（用聽的）", items: [
  { n: "PyCast（PyCon Taiwan 的 Podcast）", u: "https://podcasts.apple.com/tw/podcast/pycast/id1615508421", lang: "中文．免費", d: "台灣 Python 年會的志工和社群成員製作，邀請開源社群的人聊他們的經驗。可以通勤時聽，認識台灣的 Python 圈子。" },
  { n: "The Real Python Podcast", u: "https://realpython.com/podcast", lang: "英文．免費", d: "每週一集，有訪談和寫程式的小技巧。其中有幾集專門在講「初學者怎麼開始學 Python」：怎麼找動力、做專案、不要糾結選編輯器、怎麼問好問題。" },
  { n: "Talk Python To Me", u: "https://talkpython.fm/", lang: "英文．免費", d: "每週訪問 Python 開發者，主題從入門到進階都有。英文聽力夠的話，可以了解業界在用 Python 做什麼。" },
 ]},
 { cat: "社群與活動", items: [
  { n: "PyCon Taiwan（台灣 Python 年會）", u: "https://tw.pycon.org/", lang: "中文．實體活動", d: "每年舉辦的 Python 研討會，由各地社群一起推動，歡迎所有對 Python 有興趣的人參加、交流。", tag: "推薦" },
  { n: "台灣各地 Python 社群", u: "https://tw.pycon.org/en-us/about/community", lang: "中文．聚會", d: "台北 Taipei.py、新竹 PyHUG、台中 Taichung.py、高雄 Kaohsiung.py、PyLadies Taiwan 等，會辦聚會和讀書會。" },
  { n: "PyWeek：Python 遊戲比賽", u: "https://pyweek.org/", lang: "英文．線上．免費", d: "一週內從零用 Python 做出一款遊戲，可以個人或組隊參加。可以先去看別人做的作品，了解用 Python 能做出什麼遊戲。", tag: "遊戲" },
  { n: "Python Discord", u: "https://pythondiscord.com/", lang: "英文．線上聊天室", d: "國際 Python 社群，有新手提問的頻道，PyWeek 也在這裡交流。用英文問問題時，記得附上程式碼和錯誤訊息。" },
 ]},
);
OTHER_SOURCES.push(
  { n: "PRIMM 教學法（先猜再跑的研究依據）", u: "https://static.raspberrypi.org/files/curriculum/quickreads/11-Pedagogy_Summary_PRIMM_V4_2023.pdf" },
  { n: "Parsons 題型（排列程式碼的研究）", u: "https://arxiv.org/html/2311.18115v1" },
  { n: "Python 的名字與值（名牌觀念的參考演講）", u: "https://nedbatchelder.com/text/names1.html" },
  { n: "Real Python Podcast：初學者學習建議那一集", u: "https://realpython.com/podcasts/rpp/268/" },
);

render();
