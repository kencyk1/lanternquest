"""Pinyin lookup for the Chinese-first mode.
Collects every run of Chinese characters in the game sources and stores its pinyin
(phrase-aware, from pypinyin), plus a per-character fallback. The 500 lesson words
use their own checked pinyin."""
import re
from pypinyin import pinyin, Style
HANR = re.compile(r'[㐀-鿿]+')
FIX = {'背包': 'bèi bāo', '提示卷': 'tí shì juàn', '長髮': 'cháng fà', '戒指': 'jiè zhǐ', '娃娃頭': 'wá wa tóu'}
def build(texts, words):
    runs = set()
    for t in texts:
        runs.update(HANR.findall(t))
    pm, ch = {}, {}
    for r in sorted(runs):
        ps = [x[0] for x in pinyin(r, style=Style.TONE, heteronym=False)]
        if len(ps) == len(r):
            pm[r] = ' '.join(ps)
        for c, p in zip(r, ps):
            ch.setdefault(c, p)
    for c, p in words:
        if len(c) == 1:
            ch[c] = p
            if c in pm:
                pm[c] = p
    for k, v in FIX.items():
        for r in list(pm):
            i = r.find(k)
            if i >= 0:
                a = pm[r].split(' ')
                a[i:i + len(k)] = v.split(' ')
                pm[r] = ' '.join(a)
    # single characters only need the per-character table
    pm = {k: v for k, v in pm.items() if len(k) > 1}
    return dict(sorted(pm.items())), dict(sorted(ch.items()))
