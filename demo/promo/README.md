# Garden Skills — 60 秒宣传片

用 [`motion-showreel`](../../skills/motion-showreel) 技能制作的六技能发布短片：
确定性的 `render(t)` 页面逐帧渲染成 H.264，配乐与音效共用同一条时间轴。
画面文案为简体中文；品牌字标、技能 id、命令和链接保持英文。

- **视频**：`garden-skills-promo.mp4` — 60.000 s · 1920×1080 · 30 fps ·
  H.264 + AAC · −14 LUFS
- **海报**：`poster.png` — 第 57 秒画面
- **创作说明**：`brief.md` — 方向、结构、声音方案与验收记录
- **源码**：`source/` — `index.html`、`timeline.js`、`score.mjs`、`motion.js`、
  `preview.js`、`build.sh`、`fonts/`（OFL 字体，含中文字子集）

## 分镜

| 时间 | 内容 |
|---|---|
| 0–8 s | 种子落地、网格生长、「六种技能。一座花园。」 |
| 8–14 s | 01 motion-showreel |
| 14–20 s | 02 web-video-presentation |
| 20–26 s | 03 web-design-engineer |
| 26–32 s | 04 gpt-image-2 |
| 32–38 s | 05 beautiful-article |
| 38–44 s | 06 kb-retriever |
| 44–50 s | 汇总卡片 + 安装命令 |
| 50–60 s | 字标、仓库地址、六瓣花 |

每个小样都由代码按技能的真实行为绘制，没有虚构数字或截图。

## 重新出片

```bash
cp demo/promo/source/index.html .
cp demo/promo/source/timeline.js .
cp demo/promo/source/score.mjs .
cp demo/promo/source/motion.js .
cp demo/promo/source/preview.js .
cp -r demo/promo/source/fonts .

node scripts/audio.mjs build score.mjs   # 配乐与音效
SKILL=skills/motion-showreel sh build.sh --subframes 2 --workers 3
```

`index.html` 就是整支片子：9 个 1920 px 世界面板、一条贯穿的镜头横移、6 个实时
小样。`timeline.js` 存放 120 BPM 网格、分镜起点与音效点——改文案或节奏后重新
渲染即可。中文使用 Noto Sans SC / Noto Serif SC 子集，覆盖片中用到的全部字符；
新增文案后需重新生成子集（见 `fonts/` 注释）。
