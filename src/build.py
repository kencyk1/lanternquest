import json,re,sys,os
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
os.chdir(HERE)
from chars import CHAPTERS
old=open('base.html').read()
# data
data=[]
for cn,stages in CHAPTERS:
    ch=[]
    for sn,blob in stages:
        ws=[]
        for l in blob.strip().split('\n'):
            parts=l.split('|'); c,p=parts[0].split(' ')
            en=parts[1]; e=parts[2] if len(parts)>2 else ''; ex=parts[3] if len(parts)>3 else ''
            ws.append([c,p,en,e,ex] if ex else ([c,p,en,e] if e else [c,p,en]))
        ch.append([sn,ws])
    data.append(ch)
head=old[:old.index('</style>')]
sprites=old[old.index('/* ---------- sprites ---------- */'):old.index('/* ---------- speech ---------- */')]
sprites,nh=re.subn(r"const HERO=L=>\{.*?</svg>`\};\n","",sprites,count=1,flags=re.S)
assert nh==1
def drop(s,a,z):
    i=s.index(a);j=s.index(z,i);return s[:i]+s[j:]
sprites=drop(sprites,"const HATSVG=","const BAO=") if sprites.index("const HATSVG=")<sprites.index("const BAO=") else sprites
_nar=sprites[sprites.index("const NAR="):sprites.index("const FEAT=")]
sprites=drop(sprites,"const BAO=","const EGG=")+_nar
sprites+=open('sprites2.js').read().replace('@@ART@@',open('art.js').read())+'\n'+open('beasts.js').read()
speech=old[old.index('/* ---------- speech ---------- */'):old.index('/* ---------- shared blocks ---------- */')]
speech=re.sub(r"const sayWord=.*?\n","",speech)
css=open('extra.css').read()+'\n'+open('story.css').read()
body=open('body.html').read()
g1=open('game.js').read(); g2=open('game2.js').read()
from pymap import build as pybuild
_pm,_ch=pybuild([g1,g2,open('items.js').read(),open('chars.py').read(),body,open('world.js').read(),open('learn.js').read(),open('bfx.js').read(),open('cards.js').read(),open('ui.js').read(),open('decks.js').read(),open('i18n.js').read(),open('frame.js').read(),open('pin.js').read()],[(w[0],w[1]) for ch in data for st in ch for w in st[1]])
# stroke-order data (Make Me a Hanzi / hanzi-writer-data, Arphic Public License) for the 500 characters
SJ=os.path.join(HERE,'vendor','strokes.json')
if os.path.exists(SJ):
    strokes=json.load(open(SJ))
else:
    HWD=os.environ.get('HWDATA','node_modules/hanzi-writer-data')
    strokes={}
    for ch in data:
        for st in ch:
            for w in st[1]:
                for c in w[0]:
                    f=os.path.join(HWD,c+'.json')
                    if c not in strokes and os.path.exists(f):
                        j=json.load(open(f));strokes[c]={'strokes':j['strokes'],'medians':j['medians']}
    json.dump(strokes,open(SJ,'w'),ensure_ascii=False,separators=(',',':'),sort_keys=True)
hwlib=open(os.path.join(HERE,'vendor','hanzi-writer.min.js')).read()
html=head+css+'</style>\n</head>\n'+body+'<script>'+hwlib+'</script>\n<script>\n{\nconst STROKES='+json.dumps(strokes,separators=(',',':'))+';\nconst RAW='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\nconst PYMAP='+json.dumps(_pm,ensure_ascii=False,separators=(',',':'))+',CHPY='+json.dumps(_ch,ensure_ascii=False,separators=(',',':'))+';\n'+g1+'\n'+sprites+'\n'+open('items.js').read()+'\n'+speech+'\n'+open('paint.js').read()+'\ndocument.querySelector("svg defs").insertAdjacentHTML("beforeend",PAINT_DEFS+SKYDEFS()+FIGDEFS);\n'+open('world.js').read()+'\n'+open('learn.js').read()+'\n'+open('bfx.js').read()+'\n'+open('ui.js').read()+'\n'+open('i18n.js').read()+'\n'+open('frame.js').read()+'\n'+open('cards.js').read()+'\n'+open('pin.js').read()+'\n'+open('decks.js').read()+'\n'+g2+'\n}\n</script>\n</body>\n</html>\n'
# web app (home screen) extras
pwa='''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<meta name="theme-color" content="#c8102e">
'''
html=html.replace('<title>Lantern Quest 燈籠歷險</title>','<title>Lantern Quest 燈籠歷險</title>\n'+pwa.rstrip('\n'),1)
sw='''<script>if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>\n'''
html=html.replace('</body>\n</html>\n',sw+'</body>\n</html>\n')
open(os.environ.get('OUT',os.path.join(HERE,'..','index.html')),'w').write(html)
print(len(html))
