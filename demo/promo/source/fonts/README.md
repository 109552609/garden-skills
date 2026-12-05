# fonts

OFL fonts used by the film.

| 文件 | 用途 |
|---|---|
| `instrument-sans-latin-wght-normal.woff2` | 拉丁标题/正文 |
| `jetbrains-mono-latin-400/600-normal.woff2` | 标签、代码 |
| `fraunces-latin-wght-normal.woff2` | 文章小样标题 |
| `noto-sans-sc-subset.woff2` | 中文黑体（400–700 变量） |
| `noto-serif-sc-subset.woff2` | 中文宋体（600，仅文章小样） |

两个中文字体是 Google Fonts 的 `text=` 子集，只包含片中用到的 293 个字符
（各约 80 KB / 55 KB）。改了片中文案后需要重新生成，否则新字会缺字：

```bash
python3 - <<'PY'
import re, urllib.parse, urllib.request
s = open('index.html').read()
text = ''.join(sorted({c for c in s if ord(c) > 127}))
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
for fam, wght, out in [
    ('Noto Sans SC', '400..700', 'noto-sans-sc-subset.woff2'),
    ('Noto Serif SC', '600', 'noto-serif-sc-subset.woff2'),
]:
    css = urllib.request.urlopen(urllib.request.Request(
        f'https://fonts.googleapis.com/css2?family={urllib.parse.quote(fam)}'
        f':wght@{wght}&text={urllib.parse.quote(text)}&display=block',
        headers={'User-Agent': UA})).read().decode()
    url = re.findall(r'url\((https://[^)]+)\)', css)[0]
    open(out, 'wb').write(urllib.request.urlopen(
        urllib.request.Request(url, headers={'User-Agent': UA})).read())
PY
```
