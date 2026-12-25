# Mars · 钢琴探险

为 5 岁半初学者准备的钢琴启蒙音乐房。静态 HTML/CSS/JavaScript，无构建步骤。产品规范见 [PRODUCT.md](PRODUCT.md)，课程与陪练设计见 [LEARNING_DESIGN.md](LEARNING_DESIGN.md)。

2026-12-25，「星球音乐会」已在[正式站点](https://piano.gotomars.me/)上线。版本 `orbit-20261225-1`，发布目录 `0fd23e37c04c`。上一版 `03d10a143f7c` 保留用于回退。

## 学琴第一年

首页由 Mars 和阿奇陪孩子弹琴。点「开始练习」即可从两颗黑键开始。点「第一年课程」可以选主题、试听主课或调整起点。关卡里的小猫米粒负责陪孩子听音和创作。

- 52 个主题按难度排成琴键岛、节奏港、读谱山、音乐厅四站。每站 13 个主题，每个主题 4 组，建议每组约 5–8 分钟。周数按进度走，可以慢下来。
- 每组有热身、听辨或游戏、当次主课。做完一项可以直接进下一项。练完的项目保留，未练完的主课等孩子回来。换天会轮换小练习，完成整组才接下一组。调整起点和试听不会清除原有星星。
- 课程与轮换逻辑在 `first-year.js`，布局在 `first-year.css`，中文读题在 `assets/voice/year-*.m4a`。本机键 `mars-piano-year-one-v1` 和原来的探索记录、星球、键盘设置分开。自由探索不会替课程打勾。
- 屏幕琴键、单音 MIDI 和麦克风只提供练习辅助。真琴手型、手别和长音保持由家长或老师现场观察。

## 本地预览

```bash
python3 deployment/serve.py --bind 127.0.0.1 --port 4187 --directory .
```

访问 [本机预览](http://127.0.0.1:4187)。手机或 iPad 连接电脑局域网的普通 HTTP 地址不满足麦克风安全上下文要求；使用正式 HTTPS 站点或受信任的 HTTPS 预览进行真实设备验收。

## 星球音乐会

首次试玩可直接点「创作星」，任选四格，也可以弹四个音。点「听作品」，再点「开音乐会」，听小猫米粒用高八度接奏。点「回到画布」可以改其中一颗音。更多亲子玩法见[学习设计](LEARNING_DESIGN.md)。

首页保留六个学习入口和三项今日练习。五颗星球均可自由进入，前四颗各有三题，提供语音、重听和提示。遇到难题时保留原题，家长面板给出对应的真琴练习。「今日练习」根据第一年的学习进度选题。

`home-layout.css` 负责首页，`orbit.js` 和 `orbit.css` 负责星球。米粒与星空使用 `assets/lesson-art/orbit-pilot.webp` 和 `orbit-sky.svg`，十条读题语音在 `assets/voice/orbit-*.m4a`。原有模块素材见 [BLUE_ART.md](assets/lesson-art/BLUE_ART.md)。

## 学习内容

- 初遇钢琴：参考巴斯蒂安幼儿启蒙顺序的六个原创小发现，先黑键、高低音与左右手，再到长短音和白键乐句。
- 乐理探险：保留 19 节短课，基础先行，后段明确作为拓展；点课直接进入。
- 曲子识谱：六首简易教学节选，新增《千与千寻》主题曲《永远同在》入门白键版；左/右/双手谱，只按音高顺序推进，可试听全部练习小节。
- 旋律回声：先听再弹，每次两到四颗音，可重听与请求提示。
- 节奏小火车：任意琴键回应原创节奏，感受等拍、长短与休止；不按固定速度倒计时判错。
- 弹音探险：一分钟识谱游戏，局部颜色、礼花和音效反馈，本机记录。

琴键覆盖 C2–C7，使用 Splendid Grand Piano 采样。无数值滑杆调宽、↕ 拖动调高，C 键保持极浅底色；宽高与原游戏记录保留。触屏横移门槛为 12px、方向比为 1.15（`app.js` 中可调），不吞掉首个有效拖动。双手谱优先保证两行完整、等比缩放。

## 配合电钢琴

右上角“连接电钢琴”由家长选择：支持的浏览器可接 USB/MIDI；也可用麦克风听单音。麦克风只在本机分析，不上传、不保存录音。示范期间忽略答案；回首页、后台和关页会停止麦克风，回来后主动重连。MIDI 设备断开后保留重连入口，屏幕琴键一直可用。

麦克风反馈受琴声、环境与设备影响，不支持和弦/双手同步评估，不评手型、力度、最后一音保持时长。新玩法和现有课程共享输入。浏览器支持、连接数据流模拟、合成声音检查与真琴体验分别记录，不互相替代。

## 检查与交付

```bash
node --check app.js
node --check piano-input.js
node --check piano-adventure.js
node --check orbit.js
node --check first-year.js
node scripts/check_learning.js
```

其余 `course-data.js`、`music-data.js`、`lesson-visuals.js` 同样运行语法检查；交互使用 headless WebKit/Chromium，覆盖 1194×834、768×1024、390×844。真实 iPad 触控、真琴 USB/MIDI 与麦克风、亲子听感须单独验收。

`index.html` 依次加载现有三个数据/绘图脚本、`app.js`、`piano-input.js`、`first-year.js`、`piano-adventure.js`、`orbit.js`。`version.json` 与入口版本常量同步，主页 ↻ 可刷新；已有主屏幕入口保持 `/`。图标换新是否立即反映由 iPadOS 决定。

发布、源码同步和回退按 [deployment/README.md](deployment/README.md) 执行。本地及公网验证记录分别位于忽略目录 `.local/orbit-20261225/` 和 `.local/publish-orbit-20261225/`。
