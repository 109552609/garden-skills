# 字体

| 文件 | 用途 | 许可 |
|---|---|---|
| `instrument-sans-latin-wght-normal.woff2` | 拉丁标题与正文 | OFL 1.1 |
| `jetbrains-mono-latin-400-normal.woff2` / `-600-` | 时间码、标注、代码 | OFL 1.1 |
| `noto-sans-sc-subset.woff2` | 中文（按本片 268 个字做的子集，79 KB） | OFL 1.1 |

全部自托管，离线可渲染；`index.html` 里用 `@font-face` 直接引用。

## 改了中文文案之后

子集里没有新字就会变成方块。用 Google Fonts 的 `text=` 参数按需重做：

```sh
python3 - <<'PY'
import re, urllib.parse, urllib.request
txt = ''.join(open(f).read() for f in ['index.html', 'timeline.js', 'score.mjs'])
chars = ''.join(sorted({c for c in txt if ord(c) > 127 and c not in '\n\t'}))
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
url = ('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400..700'
       f'&text={urllib.parse.quote(chars)}&display=block')
css = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA})).read().decode()
woff = re.findall(r'url\((https://[^)]+)\)', css)[0]
open('fonts/noto-sans-sc-subset.woff2', 'wb').write(
    urllib.request.urlopen(urllib.request.Request(woff, headers={'User-Agent': UA})).read())
print(len(chars), 'chars')
PY
```

再加一条 `document.fonts.load()`（见 `index.html` 末尾）即可。
