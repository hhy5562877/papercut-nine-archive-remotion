"""生成字体子集：扫描 src 下所有源码中用到的字符，从系统 Noto Sans SC 变体字体裁剪成 WOFF2。"""
import glob
import os
import sys

from fontTools import subset

SRC = os.path.join(os.path.dirname(__file__), '..', 'src')
FONT_SRC = 'C:/Windows/Fonts/NotoSansSC-VF.ttf'
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'fonts', 'heiti-subset.woff2')

chars = set()
for path in glob.glob(os.path.join(SRC, '**', '*.ts*'), recursive=True):
    with open(path, encoding='utf-8') as fh:
        chars.update(fh.read())

# ASCII 可打印 + 常用符号，保证数字、拉丁字母、比较符都有字。
for code in range(0x20, 0x7F):
    chars.add(chr(code))
for extra in '–—·≤≥±×→←“”‘’…':
    chars.add(extra)

text = ''.join(sorted(chars))

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.name_IDs = ['*']
options.name_legacy = True
options.notdef_outline = True
options.recalc_bounds = True
options.drop_tables += ['DSIG']
options.desubroutinize = False

font = subset.load_font(FONT_SRC, options)
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
subset.save_font(font, OUT, options)
print(f'chars={len(text)} size={os.path.getsize(OUT)} bytes -> {OUT}')
