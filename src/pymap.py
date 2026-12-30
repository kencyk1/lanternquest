"""Pinyin lookup for the Chinese-first mode.
Collects every run of Chinese characters in the game sources and stores its pinyin
(phrase-aware, from pypinyin), plus a per-character fallback. The 500 lesson words
use their own checked pinyin."""
import re
from pypinyin import pinyin, Style
HANR = re.compile(r'[㐀-鿿]+')
FIX = {'波波': 'bō bo', '背包': 'bèi bāo', '提示卷': 'tí shì juàn', '長髮': 'cháng fà', '戒指': 'jiè zhǐ', '娃娃頭': 'wá wa tóu'}
def fix_reading(r, ps):
    """Readings that depend on meaning, so they do not hang on which optional word splitter is installed."""
    a = ps.split(' ')
    for i, c in enumerate(r):
        nx, pv = r[i + 1:i + 2], r[i - 1:i] if i else ''
        if c == '們':
            a[i] = 'men'
        elif c == '得':
            a[i] = 'dé' if (nx == '到' and r[i + 2:i + 3] != '處' and pv not in ('看', '聽', '找', '做', '想')) or not pv and nx in ('', '分') else 'de'
        elif c == '著':
            a[i] = 'zháo' if pv in ('睡', '找') else 'zhe'
        elif c == '還' and nx == '給':
            a[i] = 'huán'
        elif c == '重':
            a[i] = 'chóng' if nx in ('設', '新', '來', '開') else a[i]
        elif c == '相' and nx == '機':
            a[i] = 'xiàng'
        elif c == '樂' and nx == '師':
            a[i] = 'yuè'
        elif c == '彈' and nx == '開':
            a[i] = 'tán'
        elif c == '長' and (nx in ('的', '短', '髮', '度', '長', '矮') or pv in ('大', '越', '很', '最', '變', '好') or (pv in ('畫', '排') )):
            a[i] = 'cháng'
        elif c == '數' and nx == '數':
            a[i] = 'shǔ'
        elif c == '數' and nx == '一':
            a[i] = 'shǔ'
        elif c == '倒' and nx in ('下', '了'):
            a[i] = 'dǎo'
    return ' '.join(a)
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
    for r in list(pm):
        pm[r] = fix_reading(r, pm[r])
    # single characters only need the per-character table
    pm = {k: v for k, v in pm.items() if len(k) > 1}
    return dict(sorted(pm.items())), dict(sorted(ch.items()))
