/* ===== 第 4 批：第 8、15、16、17 課的練習題，加上「先停一下」的學習提醒 =====
   練習題除了 expect，還可以用：
   tests: [{ in: [自動輸入的內容], expect }]   多組輸入都要對
   check: 輸出 => true 或 "哪裡不對"           答案不固定時（亂數）
   must: [[正規表示式, "沒用到時的提醒"]]       一定要用到的寫法 */
const _nums = s => s.split("\n").map(x => x.trim());
Object.assign(EXTRA[8], { practice: [
  { q: "問使用者一個整數，印出它的 <b>2 倍</b>（輸入 5 要印出 10）", starter: 'n = input("數字：")\nprint(n * 2)', tests: [{ in: ["5"], expect: "10" }, { in: ["12"], expect: "24" }],
    hint: "input 拿到的是文字，文字 * 2 會變成 55。要用 int( ) 包起來。", ans: 'n = int(input("數字："))\nprint(n * 2)' },
  { q: "先問名字、再問年紀，印出明年幾歲。輸入 小明、20 要印出 <span class='k'>小明 明年 21 歲</span>", starter: 'name = input("名字：")\nage = \nprint()', tests: [{ in: ["小明", "20"], expect: "小明 明年 21 歲" }, { in: ["小華", "35"], expect: "小華 明年 36 歲" }],
    hint: '年紀要轉成整數；print(name, "明年", age + 1, "歲")，逗號會自動變成空格。', ans: 'name = input("名字：")\nage = int(input("年紀："))\nprint(name, "明年", age + 1, "歲")' },
  { q: "先問單價（可能有小數）、再問數量，印出總價。輸入 9.5、2 要印出 <span class='k'>19.0</span>", starter: "", tests: [{ in: ["9.5", "2"], expect: "19.0" }, { in: ["0.5", "3"], expect: "1.5" }],
    hint: "單價用 float(input(...))，數量用 int(input(...))，再相乘。", ans: 'price = float(input("單價："))\nn = int(input("數量："))\nprint(price * n)' },
] });
Object.assign(EXTRA[15], { practice: [
  { q: "擲骰子 10 次，每次印出一個 1～6 的數字（每行一個）", starter: "import random\n\nfor i in range(10):\n    ", must: [[/random\s*\.\s*(randint|choice|randrange)|\brandint\b/, "要用 random 產生數字喔。"]],
    check: out => { const a = _nums(out); return a.length !== 10 ? `應該要有 10 行，你印了 ${out ? a.length : 0} 行。` : a.every(x => /^[1-6]$/.test(x)) ? true : "每一行都只能是 1～6 的一個數字。"; },
    hint: "迴圈裡寫 print(random.randint(1, 6))", ans: "import random\n\nfor i in range(10):\n    print(random.randint(1, 6))" },
  { q: "從串列隨機抽一隻怪物，印出 <span class='k'>出現了：史萊姆</span> 這樣的句子（怪物要隨機）", starter: 'import random\n\nmonsters = ["史萊姆", "哥布林", "巨龍"]\n', must: [[/random\s*\.\s*\w+|\bchoice\b/, "要用 random 隨機挑，不能直接寫死。"]],
    check: out => /^出現了：(史萊姆|哥布林|巨龍)$/.test(out) || "格式要像「出現了：史萊姆」，冒號後面沒有空格。",
    hint: 'm = random.choice(monsters)，再用 f 字串 print(f"出現了：{m}")', ans: 'import random\n\nmonsters = ["史萊姆", "哥布林", "巨龍"]\nm = random.choice(monsters)\nprint(f"出現了：{m}")' },
  { q: "模擬攻擊 1000 次，每次有 30% 機率爆擊，最後印出<b>爆擊幾次</b>（大約 300）", starter: "import random\n\ncount = 0\nfor i in range(1000):\n    \nprint(count)", must: [[/random/, "要用 random 來決定有沒有爆擊。"]],
    check: out => /^\d+$/.test(out) ? (+out >= 230 && +out <= 370 ? true : "30% 的話，次數應該在 300 上下。檢查機率的寫法。") : "只要印出一個數字（爆擊的次數）。",
    hint: "迴圈裡寫 if random.random() < 0.3:，下一行縮排 count = count + 1", ans: "import random\n\ncount = 0\nfor i in range(1000):\n    if random.random() < 0.3:\n        count = count + 1\nprint(count)" },
] });
Object.assign(EXTRA[16], { practice: [
  { q: "計分：走過結果串列，算出贏和輸的次數，印出 <span class='k'>贏 2 輸 1</span>", starter: 'results = ["贏", "輸", "贏", "平手"]\nwin = 0\nlose = 0\nfor r in results:\n    \nprint("贏", win, "輸", lose)', expect: "贏 2 輸 1",
    hint: '迴圈裡：if r == "贏": win = win + 1，再用 elif 處理輸。', ans: 'results = ["贏", "輸", "贏", "平手"]\nwin = 0\nlose = 0\nfor r in results:\n    if r == "贏":\n        win = win + 1\n    elif r == "輸":\n        lose = lose + 1\nprint("贏", win, "輸", lose)' },
  { q: "完成判斷勝負的函式：回傳 贏、輸 或 平手", starter: 'def judge(me, pc):\n    if me == pc:\n        return "平手"\n    \n\nprint(judge("剪刀", "布"))\nprint(judge("石頭", "布"))\nprint(judge("布", "布"))\nprint(judge("布", "石頭"))\nprint(judge("石頭", "剪刀"))\nprint(judge("剪刀", "石頭"))', expect: "贏\n輸\n平手\n贏\n贏\n輸",
    hint: "把三種「贏」的情況用 if 寫出來 return \"贏\"，剩下的最後 return \"輸\"。", ans: 'def judge(me, pc):\n    if me == pc:\n        return "平手"\n    if me == "剪刀" and pc == "布":\n        return "贏"\n    if me == "石頭" and pc == "剪刀":\n        return "贏"\n    if me == "布" and pc == "石頭":\n        return "贏"\n    return "輸"\n\nprint(judge("剪刀", "布"))\nprint(judge("石頭", "布"))\nprint(judge("布", "布"))\nprint(judge("布", "石頭"))\nprint(judge("石頭", "剪刀"))\nprint(judge("剪刀", "石頭"))' },
  { q: "檢查輸入：不是 剪刀／石頭／布 就印 <span class='k'>請重新輸入</span> 再問一次，輸入正確就印 <span class='k'>你出 石頭</span> 並結束", starter: 'choices = ["剪刀", "石頭", "布"]\nwhile True:\n    me = input("出拳：")\n    ', tests: [{ in: ["香蕉", "石頭"], expect: "請重新輸入\n你出 石頭" }, { in: ["布"], expect: "你出 布" }],
    hint: 'if me in choices: 印出 "你出" 和 me，再 break；否則印「請重新輸入」。', ans: 'choices = ["剪刀", "石頭", "布"]\nwhile True:\n    me = input("出拳：")\n    if me in choices:\n        print("你出", me)\n        break\n    print("請重新輸入")' },
] });
Object.assign(EXTRA[17], { practice: [
  { q: "喝藥水：回復 10 HP，但<b>最多只能到 30</b>。完成函式，印出 20 和 30", starter: "def heal(hp):\n    hp = hp + 10\n    \n    return hp\n\nprint(heal(10))\nprint(heal(25))", expect: "20\n30",
    hint: "加完之後檢查：if hp > 30: 就把 hp 設為 30。", ans: "def heal(hp):\n    hp = hp + 10\n    if hp > 30:\n        hp = 30\n    return hp\n\nprint(heal(10))\nprint(heal(25))" },
  { q: "怪物 HP 20，每回合扣 8。每回合印出剩下的 HP（<b>不可以變負數</b>），倒下後印「打倒了」", starter: 'hp = 20\nwhile hp > 0:\n    hp = hp - 8\n    \n    print(hp)\nprint("打倒了")', expect: "12\n4\n0\n打倒了", must: [[/\bwhile\b/, "請用 while 迴圈來做。"]],
    hint: "扣完血之後加上 if hp < 0: hp = 0（分兩行寫、記得縮排）。", ans: 'hp = 20\nwhile hp > 0:\n    hp = hp - 8\n    if hp < 0:\n        hp = 0\n    print(hp)\nprint("打倒了")' },
  { q: "加入防禦：防禦時傷害減半（用 // ）。完成函式，印出 10 和 5", starter: "def damage(atk, defend):\n    \n\nprint(damage(10, False))\nprint(damage(10, True))", expect: "10\n5",
    hint: "if defend: return atk // 2，否則 return atk。", ans: "def damage(atk, defend):\n    if defend:\n        return atk // 2\n    return atk\n\nprint(damage(10, False))\nprint(damage(10, True))" },
] });
/* 避免直接印答案就過關 */
EXTRA[12].practice[0].must = EXTRA[12].practice[1].must = EXTRA[12].practice[2].must = [[/\bfor\b/, "答案對了，但這題要練習 for 迴圈，請用 for 寫寫看。"]];
EXTRA[13].practice[0].must = [[/\bwhile\b/, "答案對了，但這題要練習 while 迴圈，請用 while 寫寫看。"]];

/* 學習提醒卡 */
Object.assign(TAG_CARD, {
14: `<div class="card"><h2>這一課值得多花時間</h2><p>函式是後面做遊戲的基礎。繼續往下之前，先確定你能回答這三題：</p>
  <ul><li>def 寫好之後，什麼時候才會真的執行？</li><li>參數和 return 各負責什麼？</li><li>return 和 print 有什麼不同？</li></ul><p>答不出來沒關係，用下面的「逐步看」再看一次跳進、跳出函式的過程。</p></div>`,
17: `<div class="card"><h2>先停一下：不看答案，自己寫一次</h2><p>看得懂別人的程式，和自己寫得出來，是兩回事。進入第 18 課之前，建議先做這三步：</p>
  ${S(1, "到 <b>練習</b> 頁按「清空」，<b>不看範例</b>重寫一次剪刀石頭布。卡住時先想 5 分鐘，再回去看「那一小段」就好。")}
  ${S(2, "從上面 RPG 的「挑戰改造」<b>挑一個</b>做出來，不用四個都做。")}
  ${S(3, "用「我的程式」把成品存起來。這就是你的第一個作品。")}
  <button class="btn gray" onclick="go('play')">去練習頁</button></div>`,
21: `<div class="card"><h2>這一課值得多花時間</h2><p>class 是新手最容易卡住的地方，看一次不懂很正常。建議自己寫一個 <span class="k">Player</span>，至少有名字、血量，和 <span class="k">hurt</span>、<span class="k">heal</span> 兩個方法，做出兩個角色互相攻擊。寫得出來再往下。</p></div>`,
});

/* 第 22、23 課：可以在網頁裡執行的 pygame */
const PG_MOVE = `import pygame
pygame.init()
screen = pygame.display.set_mode((400, 300))   # 開一個 400×300 的視窗
clock = pygame.time.Clock()
x = 50
running = True

while running:                                 # 遊戲迴圈
    for event in pygame.event.get():           # ① 看事件
        if event.type == pygame.QUIT:          #    按了視窗叉叉
            running = False

    keys = pygame.key.get_pressed()
    if keys[pygame.K_RIGHT]:                   # ② 按住右鍵就往右
        x = x + 3

    screen.fill("white")                       # ③ 先塗白清掉舊畫面
    pygame.draw.circle(screen, "orange", (x, 150), 20)   # 再畫圓形
    pygame.display.flip()                      #    把畫好的顯示出來
    clock.tick(60)                             # 每秒最多 60 圈

pygame.quit()`;
const PG_CATCH = `import pygame
import random

pygame.init()
screen = pygame.display.set_mode((400, 300))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 32)

player = pygame.Rect(170, 270, 60, 15)     # 接東西的板子：x, y, 寬, 高
star = pygame.Rect(200, 0, 20, 20)         # 掉下來的星星
speed = 3
score = 0
lives = 3
running = True

while running and lives > 0:
    # ① 看玩家做了什麼
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT] and player.left > 0:
        player.x = player.x - 6
    if keys[pygame.K_RIGHT] and player.right < 400:
        player.x = player.x + 6

    # ② 更新：星星往下掉
    star.y = star.y + speed
    if player.colliderect(star):           # 接到了
        score = score + 1
        speed = speed + 0.2                # 越來越快
        star.x = random.randint(0, 380)
        star.y = 0
    elif star.y > 300:                     # 漏接了
        lives = lives - 1
        star.x = random.randint(0, 380)
        star.y = 0

    # ③ 重畫
    screen.fill("navy")
    pygame.draw.rect(screen, "white", player)
    pygame.draw.ellipse(screen, "yellow", star)
    text = font.render(f"Score {score}   Lives {lives}", True, "white")
    screen.blit(text, (10, 10))
    pygame.display.flip()
    clock.tick(60)

print("遊戲結束，你接到", score, "個")
pygame.quit()`;
{
  const L22 = LESSONS[22], L23 = LESSONS[23];
  /* 第 22 課：把「只能看」的範例換成可以執行的 */
  const a = L22.body.indexOf('<div class="runbox static">'), b = L22.body.indexOf("<h3>你已經看得懂的部分</h3>");
  if (a > 0 && b > a) L22.body = L22.body.slice(0, a) + PG(PG_MOVE, "move.py") +
    `<p>按 <b>執行</b>，再按住 <b>→</b> 看看。然後按「改改看」試著加上：按左鍵往左、按上鍵往上。</p>` + L22.body.slice(b);
  L22.body = L22.body.replace("一個最小的 pygame 程式（先看懂）", "一個最小的 pygame 程式");
  L23.body += `<div class="card"><h2>你的第一款有畫面的遊戲：接星星</h2>
  <p>把前面學的全部放在一起：變數、if、while、亂數、碰撞。用 <b>←</b> <b>→</b> 移動板子接住星星，漏接 3 次就結束。</p>
  ${PG(PG_CATCH, "catch_star.py")}
  <h3>改改看，變成你自己的遊戲</h3>
  <ol><li><b>簡單</b>：改顏色、板子寬度、掉落速度。</li><li><b>中等</b>：加上第二顆星星；或每 10 分多一條命。</li><li><b>挑戰</b>：加上紅色炸彈，碰到就扣一條命；再用第 21 課的 class 把星星和炸彈都做成物件。</li></ol>
  ${N("tip", "畫面上的字", "pygame 內建字型沒有中文，所以範例的分數用英文。在自己電腦上可以另外載入中文字型。")}</div>`;
}
