"""把站酷快乐体（OFL 许可）裁成只含游戏用字的小字体： python tools/font.py"""
import glob, re, io, os
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('src/*.js') + ['index.html'])
need = {ord(c) for c in text if ord(c) > 126} | set(range(32, 127)) | {0xD7}
parts = []
for f in sorted(glob.glob('node_modules/@fontsource/zcool-kuaile/files/*.woff2')):
    ft = TTFont(f); have = set(ft.getBestCmap()) & need
    if not have: continue
    need -= have
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(unicodes=have); s.subset(ft); ft.flavor = None
    p = f'node_modules/.ngf{len(parts)}.ttf'; ft.save(p); parts.append(p)
m = Merger().merge(parts); m.flavor = 'woff2'; os.makedirs('assets', exist_ok=True); m.save('assets/title.woff2')
for p in parts: os.remove(p)
print('字体', os.path.getsize('assets/title.woff2') // 1024, 'KB，缺字', ''.join(map(chr, sorted(need)))[:80])
