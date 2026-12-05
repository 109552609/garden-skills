# 字体

| 文件 | 用途 | 许可 |
|---|---|---|
| `instrument-sans-latin-wght-normal.woff2` | 拉丁标题与正文（600 / 400） | OFL 1.1 |
| `jetbrains-mono-latin-400-normal.woff2` | 等宽注释 400 | OFL 1.1 |
| `jetbrains-mono-latin-600-normal.woff2` | 等宽标签 600 | OFL 1.1 |
| `noto-sans-sc-subset.woff2` | 中文子集（全片字符） | OFL 1.1 |

中文子集按 `index.html`、`timeline.js`、`score.mjs` 里出现的字符生成，
改文案后重做（否则新字会回落到系统字体）：

```python
import re, urllib.parse, urllib.request
txt = ''.join(open(f, encoding='utf-8').read() for f in ['index.html','timeline.js','score.mjs'])
chars = ''.join(sorted({c for c in txt if ord(c) > 127 and c not in '\n\t'}))
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'
url = ('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400..700'
       f'&text={urllib.parse.quote(chars)}&display=block')
css = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA})).read().decode()
woff = re.findall(r'url\((https://[^)]+)\)', css)[0]
open('fonts/noto-sans-sc-subset.woff2','wb').write(
    urllib.request.urlopen(urllib.request.Request(woff, headers={'User-Agent': UA})).read())
```
