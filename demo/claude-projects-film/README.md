# Claude Projects · 一分钟说明片

把 [Claude Projects 文档](https://code.claude.com/docs/zh-CN/claude-projects) 压成 60 秒：
项目是一个持续对话，Claude 在里面开线程；线程并行跑，你在概览里收结果。

非官方说明片，事实与数字均来自该文档（2026-12 抓取）。画面里的仓库名、PR 号是示例。

- 配音版：`claude-projects-voice.mp4`（60.000 s · 1920×1080 · 30 fps · 云希中文口播）
- 纯音乐版：`claude-projects.mp4`（同画面，无口播）
- 海报：`poster.png`（第 58 秒，字标与文档卡片）
- 源码：`source/`（`index.html`、`timeline.js`、`score.mjs`、`narration/`、`build.sh`、字体）
- 需求单：`brief.md` · 审片记录：`qa/review_log.md`

## 十段

| 时间 | 章节 | 讲什么 | 口播 |
|---|---|---|---|
| 00:00 | 片头 | 一个对话，一队线程；四张线程卡从协调者身上长出来 | 一个对话，一队并行线程。 |
| 00:06 | 它是什么 | 持续对话 + 并行线程；云端线程合上笔记本还在跑 | 共享工作区：接活、派线程、收结果。 |
| 00:12 | 何时用 | 跨仓库目标 / 不断来活的领域 / 大迁移；以及更适合别的方式的三类 | 跨仓库、要调研、要跑几天，才值得开项目。 |
| 00:18 | 结构 | 协调者 → 线程（自己的上下文、自己的分支、PR）→ Overview | 一个协调者，一队线程，一张总览。 |
| 00:24 | 创建 | New project：名字、一行目标、Context；coordinator 保持打开 | 三个字段，一段项目说明，就建好了。 |
| 00:30 | 开局 | 带上仓库与 CLAUDE.md、项目说明、记忆、连接器、云环境；不带 .mcp.json、hooks、权限规则 | 线程自带仓库、说明、记忆和环境。 |
| 00:36 | 一天 | 准备审查 / 等待你 / 工作中 / 已完成；等你的线程会一直等 | 四种状态：等审查、等你、在跑、已完成。 |
| 00:42 | 上下文 | 说明 ≤16,000 字符、MEMORY.md、文件上限、云环境四件事 | 说明管规则，记忆管决定，提交管代码。 |
| 00:48 | 边界 | 只支持 github.com、三个入口没有、不可共享、并行更费 | 只认 GitHub，IDE 里还没有，也还不能共享。 |
| 00:54 | 收束 | 把工作交给对话，回来收 PR；文档地址与计划范围 | 把工作交给对话，回来收 PR。 |

## 配音版怎么做

画面先定稿，口播再对齐章节，而不是重排镜头：

1. 每章一句，逐句合成（edge-tts，`zh-CN-YunxiNeural`，`+0%` 语速），得到真实时长；
2. 每句放在章节开始后 0.45 s，句尾留 ≥0.12 s 再切——`narration/build_voice.py`
   会把十段贴到 0–60 s 的静音底上，写出 `audio/narration.wav` 与 `segments.json`；
3. `narration.mjs mix` 混音：人声不动，配乐 0.5 增益，说话区间下沉 14 dB，
   整体 −14 LUFS / 真峰 −1.5 以下；
4. `ffmpeg -c:v copy` 直接封装进成片，画面一帧没重编。

实测 4.2 字/秒，十句共 189 字，说话占 44.9 秒，其余是配乐和呼吸。

## 重建

```sh
cd source
sh build.sh --subframes 2 --workers 3          # 画面 + 配乐 → out/final.mp4
python3 narration/build_voice.py               # 口播 → audio/narration.wav（需 edge-tts）
node ../skills/motion-showreel/scripts/narration.mjs mix . \
  --bgm audio/music.wav --bgm-source ai --duck-db -14 --bgm-gain 0.5 --duration 60
```

`build.sh` 会合成配乐、跑确定性检查、渲染 1800 帧、做技术验收（时长 / 帧率 / 黑帧 /
响度 / 真峰）。它默认在仓库里找 `skills/motion-showreel`；换目录用
`SKILL=/path/to/motion-showreel sh build.sh`。

字体：Instrument Sans、JetBrains Mono、Noto Sans SC 子集（全片 354 个字符，100 KB），
OFL，自托管在 `source/fonts/`；改中文文案后要重做子集，见 `source/fonts/README.md`。

音色：低音踏板 + 钟表滴答 + 木鱼，120 BPM，切点即小节线；母带 −14 LUFS、真峰 −1.4 dBFS。

## 口播稿的来源

这段口播稿是制作时由 AI 起草的，用户在对话里要求「配一段介绍」，没有逐句改过；
`audio/narration.json` 里 `source.provenance` 记的是 `agent-drafted-at-user-request`，
不是 `user-provided`，所以 `narration.mjs check` 的 `source` 一项会报 FAIL——
这是工具在坚持「TTS 只读用户原稿」，我们按实情保留了这个红灯，其余九项全过。
稿子见 `source/narration/script.txt`，改词重录只要改这个文件再跑一遍。
