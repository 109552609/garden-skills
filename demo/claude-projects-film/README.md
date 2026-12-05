# Claude Projects · 一分钟说明片

把 [Claude Projects 文档](https://code.claude.com/docs/zh-CN/claude-projects) 压成 60 秒：
项目是一个持续对话，Claude 在里面开线程；线程并行跑，你在概览里收结果。

非官方说明片，事实与数字均来自该文档（2026-12 抓取）。画面里的仓库名、PR 号是示例。

- 视频：`claude-projects.mp4`（60.000 s · 1920×1080 · 30 fps · H.264 + AAC）
- 海报：`poster.png`（第 57 秒，字标与文档卡片）
- 源码：`source/`（`index.html`、`timeline.js`、`score.mjs`、`build.sh`、字体）
- 需求单：`brief.md` · 审片记录：`qa/review_log.md`

## 十段

| 时间 | 章节 | 讲什么 |
|---|---|---|
| 00:00 | 片头 | 一个对话，一队线程；四张线程卡从协调者身上长出来 |
| 00:06 | 它是什么 | 持续对话 + 并行线程；云端线程合上笔记本还在跑 |
| 00:12 | 何时用 | 跨仓库目标 / 不断来活的领域 / 大迁移；以及更适合别的方式的三类 |
| 00:18 | 结构 | 协调者 → 线程（自己的上下文、自己的分支、PR）→ Overview |
| 00:24 | 创建 | New project：名字、一行目标、Context；coordinator 保持打开 |
| 00:30 | 开局 | 带上仓库与 CLAUDE.md、项目说明、记忆、连接器、云环境；不带 .mcp.json、hooks、权限规则 |
| 00:36 | 一天 | 准备审查 / 等待你 / 工作中 / 已完成；等你的线程会一直等 |
| 00:42 | 上下文 | 说明 ≤16,000 字符、MEMORY.md、文件上限、云环境四件事 |
| 00:48 | 边界 | 只支持 github.com、三个入口没有、不可共享、并行更费 |
| 00:54 | 收束 | 把工作交给对话，回来收 PR；文档地址与计划范围 |

## 重建

```sh
cd source
sh build.sh --subframes 2 --workers 3
```

`build.sh` 会合成配乐、跑确定性检查、渲染 1800 帧、做技术验收（时长 / 帧率 / 黑帧 /
响度 / 真峰）。它默认在仓库里找 `skills/motion-showreel`；换目录用
`SKILL=/path/to/motion-showreel sh build.sh`。

字体：Instrument Sans、JetBrains Mono、Noto Sans SC 子集（全片 351 个字符，100 KB），
OFL，自托管在 `source/fonts/`；改中文文案后要重做子集，见 `source/fonts/README.md`。

音色：低音踏板 + 钟表滴答 + 木鱼，120 BPM，切点即小节线；母带 −14 LUFS、真峰 −1.4 dBFS。
