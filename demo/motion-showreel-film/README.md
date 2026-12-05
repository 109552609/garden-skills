# motion-showreel · 一分钟技能短片

一支 60 秒的自述片，讲 `motion-showreel` 这个技能怎么工作：一个网页暴露确定性的
`render(t)`，无头浏览器逐帧截图，ffmpeg 合成 MP4；画面和声音共用一条时间轴；
交付的不是成片，是能重建的源码。

- 视频：`motion-showreel-film.mp4`（60.000 s · 1920×1080 · 30 fps · H.264 + AAC）
- 海报：`poster.png`（第 58 秒，字标与 MP4 卡片）
- 源码：`source/`（`index.html`、`timeline.js`、`score.mjs`、`build.sh`、字体）
- 需求与分镜：`brief.md`

## 片子怎么排

片子本身就是一条 60 秒时间轴：左上角时间码、底部标尺和播放头全程在场，
每 6 秒一章，章号就是时间码，硬切落在 120 BPM 的小节线上。

| 时间 | 章节 | 讲什么 |
|---|---|---|
| 00:00 | 片头 | 黑场 slate、跳帧时间码、四格胶片条 |
| 00:06 | 原理 | `t → render(t) → 一帧`；同一 t 两次渲染，Δ = 0.000 |
| 00:12 | 时间轴 | 画面 / 配乐 / 音效三轨、120 BPM 网格、播放头扫过 |
| 00:18 | 逐帧 | 缩略帧填满、1800 计数、子帧运动模糊、渲染命令 |
| 00:24 | 验收 | 五项检查逐条打勾、确定性哈希、06 / 06 |
| 00:30 | 画幅 | 16:9 / 9:16 / 1:1 并置，5 s–20 min 时长标尺 |
| 00:36 | 声音 | 全宽波形、三条分轨、−14 LUFS、cut @ 44.00 s |
| 00:42 | 源码 | `render(t)` 代码、文件树、`sh build.sh`、片段重渲 |
| 00:48 | 风格 | 风格瓦片、43 种 / 8 组、swiss-editorial 高亮 |
| 00:54 | 收束 | 字标、安装命令、MP4 卡片、标尺走满 |

## 重建

```sh
cd source
sh build.sh --subframes 2 --workers 3
```

`build.sh` 会自己合成 `audio/music.wav`、跑确定性检查、渲染、做技术验收。
它默认在仓库里找 `skills/motion-showreel` 的脚本；目录不同就用
`SKILL=/path/to/motion-showreel sh build.sh`。

`source/` 里的 `index.html` 是一个只依赖 `render(t)` 的页面，没有任何随机数、
计时器或 CSS 动画；`timeline.js` 同时被画面和配乐 `import`。改文案改
`index.html`，改节奏改 `timeline.js`，改声音改 `score.mjs`。

字体：Instrument Sans、JetBrains Mono、Noto Sans SC（按全片 268 个汉字做的子集，
79 KB），均为 OFL，自托管在 `source/fonts/`。新增中文文案后需要重做子集，
做法见 `source/fonts/README.md`。

## 边界

片中的数字都来自仓库本身：`SKILL.md` / `README.md` / `manifest.json`（v0.2.1）
以及 `scripts/` 的实际能力——20 分钟上限、30 fps、1800 帧、−14 LUFS、五项技术检查、
43 种风格、`--subframes` / `--dpr` / `--grain` 等渲染参数。没有虚构的客户、
性能数字或评价。

这支片子由 `motion-showreel` 自己制作；`source/` 就是它的可编辑源码。
