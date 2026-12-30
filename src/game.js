/* ---------- chapters ---------- */
const META=[
 {name:'Number Bridge',zh:'數字橋',sky:['#c9eef3','#86cfd9'],blob:'#4f9fc4',el:'w',boss:{n:'Muddle Crab',zh:'糊塗蟹',t:'crab',c:'#ff7a59'},
  intro:[['nar','Every night, the Lantern Night Market glows. But {墨墨} the Ink Imp splashed ink everywhere, and the words washed away!','每天晚上，燈籠夜市都很亮。可是墨墨把墨水灑得到處都是，字都不見了！'],['nar','Our first stop is the Number Bridge. Its stepping stones used to shine with numbers.','我們的第一站是數字橋。橋上的石頭以前都會發出數字的光。'],['bao','Look! Little Ink Blobs are hopping all over the bridge. Let’s learn the numbers and chase them off!','你看！小墨點在橋上跳來跳去。我們來學數字，把它們趕走！']],
  bossIntro:[['mon','Click clack! I’m the Muddle Crab. Is this four? Or ten? Nobody crosses MY bridge!','喀喀！我是糊塗蟹。這是四？還是十？誰都不可以過我的橋！'],['bao','That’s the boss of this land, @. Let’s check the Boss Briefing first.','@，那是這裡的魔王。我們先看看魔王情報吧。']],
  win:[['mon','Click clack… {一}, {二}, {三}! I can count again! Thank you!','喀喀……一、二、三！我又會數數了！謝謝你！'],['bao','The big lantern on the bridge is lit! Next stop: Family Village.','橋上的大燈籠亮了！下一站：家人村。']]},
 {name:'Family Village',zh:'家人村',sky:['#ffe0cc','#f7a98b'],blob:'#c98a4b',el:'a',boss:{n:'Name-Nibbler Moth',zh:'吃名蛾',t:'moth',c:'#d9a86c'},
  intro:[['nar','In Family Village, everyone woke up and forgot what to call each other.','在家人村，大家一起床就忘了怎麼叫對方。'],['bao','A little girl is calling for her {媽}, but she can’t remember the word!','一個小女孩想叫媽媽，可是她想不起來那個字！']],
  bossIntro:[['mon','Munch munch! I’m the Name-Nibbler Moth. Names are delicious!','嚼嚼嚼！我是吃名蛾。名字最好吃了！'],['bao','Careful, @. This boss has a timer. Answer before the bar runs out!','小心，@！這個魔王有計時器。要在時間用完以前回答！']],
  win:[['mon','Burp. Sorry! I’ll only eat leaves from now on.','嗝。對不起！我以後只吃葉子。'],['nar','Everyone in the village hugs and calls each other by name again.','村子裡的人都抱在一起，又會叫對方的名字了。']]},
 {name:'Whisper Forest',zh:'森林',sky:['#d7f0c8','#8fcf8a'],blob:'#5a8f5a',el:'e',boss:{n:'Fog Fox',zh:'霧狐狸',t:'fox',c:'#ff9a4d'},
  intro:[['nar','Whisper Forest is full of thick gray fog. You can’t even see the {山} or the {月}.','森林裡都是灰色的大霧，連山和月亮都看不見。'],['bao','If we name everything in the forest, the fog will melt away.','只要我們說出森林裡每個東西的名字，霧就會不見。']],
  bossIntro:[['mon','Hee hee! I’m the Fog Fox. I don’t just wait. I throw ink back at you!','嘻嘻！我是霧狐狸。我不會只等著，我還會丟墨水！'],['bao','The Fox attacks every few turns. More hearts or an Ink Shield would help.','狐狸每過幾回合就會攻擊。多一點心或是墨水盾會有幫助。']],
  win:[['mon','Achoo! The fog is gone. Oh… I didn’t know the {花} were so pretty.','哈啾！霧不見了。哇……原來花這麼漂亮。'],['bao','Three big lanterns lit! You’re getting strong, @.','三個大燈籠亮了！@，你越來越強了。']]},
 {name:'Mirror Lake',zh:'鏡湖',sky:['#cfe6ff','#86b6f0'],blob:'#4a78c9',el:'w',boss:{n:'Copycat Frog',zh:'學人蛙',t:'frog',c:'#5cc27c'},
  intro:[['nar','Mirror Lake shows everything backwards. Up looks down, and big looks small.','鏡湖把東西都變成反的。上看起來像下，大看起來像小。'],['bao','Let’s learn the body words. Then we can see clearly again.','我們來學身體的字，這樣就能再看清楚了。']],
  bossIntro:[['mon','Ribbit! I’m the Copycat Frog. I splash ink on your hints so you can’t peek!','呱呱！我是學人蛙。我會把墨水灑在你的提示上，讓你偷看不到！'],['bao','Without hints you have to remember. The Clear Eyes skill keeps them visible.','沒有提示就要靠記憶。「明眼」技能可以讓提示不被蓋住。']],
  win:[['mon','Ribbit. Okay, okay. {上} is up and {下} is down.','呱。好啦好啦，上就是上，下就是下。'],['bao','Four big lanterns! The lake is sparkling.','四個大燈籠！湖水在閃閃發光。']]},
 {name:'Animal Mountain',zh:'動物山',sky:['#e6dcff','#b39ae6'],blob:'#7a5fc0',el:'e',boss:{n:'Grumble Goat',zh:'生氣羊',t:'goat',c:'#c9b8a6'},
  intro:[['nar','On Animal Mountain, the animals are lost in the ink.','在動物山上，動物都在墨水裡迷路了。'],['bao','I hear a {貓}… and a {狗}… and is that a {龍}?!','我聽到貓……還有狗……那是龍嗎？！']],
  bossIntro:[['mon','Meh-eh-eh! I’m the Grumble Goat. Every wrong answer makes me stronger!','咩咩咩！我是生氣羊。你每答錯一次，我就變強！'],['bao','This boss heals when you miss. Seal the Ink stops that.','你答錯，這個魔王就會補血。「封墨」可以阻止它。']],
  win:[['mon','Meh-eh. Fine. You really know your animals.','咩。好吧，你真的很懂動物。'],['bao','And look, a panda up there! Hi, cousin!','你看，上面有一隻熊貓！嗨，表哥！']]},
 {name:'Color Market',zh:'顏色市場',sky:['#ffd9e8','#f59bbf'],blob:'#c24f86',el:'f',boss:{n:'Paint Monkey',zh:'顏料猴',t:'monkey',c:'#b07642'},
  intro:[['nar','The Night Market is the best place in town, with snacks, books and hot tea.','夜市是鎮上最好玩的地方，有點心、書和熱茶。'],['bao','But the market is splashed with paint! Is that {紅} or {黑}? I can’t tell!','可是市場被灑滿了顏料！那是紅色還是黑色？我看不出來！']],
  bossIntro:[['mon','Ooh ooh! I’m the Paint Monkey! When I get angry, I go FAST!','喔喔！我是顏料猴！我一生氣就會變很快！'],['bao','At half energy the Monkey gets angry: faster timer and more attacks.','猴子的體力剩一半時會生氣：時間變快，攻擊也變多。']],
  win:[['mon','Oops. I’ll paint pictures in a {書} instead.','哎呀。我以後在書上畫畫就好。'],['bao','Six lanterns! Can we get a snack now? Maybe a {包}?','六個燈籠了！我們可以吃點心了嗎？吃個包子好不好？']]},
 {name:'Kindness Gate',zh:'你好門',sky:['#ffd1c4','#f2836b'],blob:'#c8503a',el:'f',boss:{n:'Shy Dragon',zh:'害羞龍',t:'dragon',c:'#36b39a'},
  intro:[['nar','The Kindness Gate only opens for kind and polite travelers.','你好門只為有禮貌的旅人打開。'],['bao','Let’s learn kind words, feelings and school words.','我們來學有禮貌的話、心情和學校的字。']],
  bossIntro:[['mon','…','……'],['bao','The Shy Dragon grows Ink Armor when it gets nervous. Normal hits bounce off!','害羞龍一緊張就會長出墨水盔甲。普通的攻擊會被彈開！'],['bao','A Lantern Flash breaks armor. The Armor Breaker skill and your pet’s attacks chip it too.','燈籠閃光可以打破盔甲。「破甲」技能和寵物的攻擊也可以。']],
  win:[['mon','Hello… thank you… I said it! I said {謝}! The gate is open!','你好……謝謝……我說出來了！我說了謝謝！門開了！'],['nar','Seven big lanterns glow.','七個大燈籠亮了。']]},
 {name:'Clock Tower',zh:'時鐘塔',sky:['#e9e2c9','#c7b27a'],blob:'#8f7a3a',el:'a',boss:{n:'Tick-Tock Owl',zh:'滴答鷹',t:'owl',c:'#9a7b5a'},
  intro:[['nar','The Clock Tower has stopped. Nobody knows if it’s morning or night!','時鐘塔停了。大家都不知道現在是早上還是晚上！'],['bao','Without the time words, everyone is late for everything.','沒有時間的字，大家做什麼都會遲到。']],
  bossIntro:[['mon','Hoo hoo! I’m the Tick-Tock Owl. Tick tock, your time is running out!','咕咕！我是滴答鷹。滴答滴答，你的時間快用完了！']],
  win:[['mon','Hoo… the clock is ticking again. Good morning, everyone!','咕……時鐘又走了。大家早安！'],['bao','Eight lanterns! Only two lands left.','八個燈籠！只剩兩個地方了。']]},
 {name:'Busy Town',zh:'熱鬧小鎮',sky:['#d9dde6','#9aa6bd'],blob:'#4f5d78',el:'e',boss:{n:'Rush Raccoon',zh:'急急浣熊',t:'raccoon',c:'#8d8f99'},
  intro:[['nar','Busy Town is full of cars, boats and trains, and they’re all stuck in an ink jam!','熱鬧小鎮有很多車、船和火車，可是全都被墨水卡住了！'],['bao','Let’s learn the town words and get everyone moving.','我們來學小鎮的字，讓大家再動起來。']],
  bossIntro:[['mon','Hee! I’m the Rush Raccoon. I stole every road sign in town!','嘻！我是急急浣熊。我把鎮上的路牌都偷走了！']],
  win:[['mon','Okay, okay. Here are your signs back. {停} means stop!','好啦好啦，路牌還給你們。「停」就是停下來！'],['bao','Nine lanterns! Only the Ink Tower is left.','九個燈籠！只剩墨墨塔了。']]},
 {name:'Ink Tower',zh:'墨墨塔',sky:['#b9a3c9','#6c4f86'],blob:'#2e2240',el:'w',boss:{n:'Mo Mo, the Ink Imp',zh:'墨墨',t:'imp',c:'#4a3860'},
  intro:[['nar','At last, the Ink Tower. The last words are the little words that hold sentences together.','終於到墨墨塔了。最後的字是把句子連在一起的小字。'],['bao','These are tricky, @, but you’re ready.','@，這些字有點難，可是你準備好了。']],
  bossIntro:[['mon','Ha ha! I’m {墨墨}, the Ink Imp! You’ll never read my ink!','哈哈！我是墨墨！你永遠讀不懂我的墨水！'],['bao','This is the final battle, @. Use every skill you have!','@，這是最後一戰。用上你所有的技能吧！']],
  win:[['mon','Sniff… I only splashed the ink because I wanted someone to play with.','嗚……我灑墨水，只是因為我想要有人陪我玩。'],['hero','You can play with us! That makes you our {朋友}.','你可以跟我們一起玩！這樣你就是我們的朋友了。'],['nar','All ten big lanterns blaze, and the whole Night Market shines again. THE END… for now!','十個大燈籠都亮了，整個夜市又發光了。故事完了……下次見！']]}
];
const TONE={id:'tone',name:'Tone Temple',zh:'聲調廟',sky:['#ffe2a6','#f4b45e'],el:'a',boss:{n:'Echo Bat',zh:'回音蝠',t:'bat',c:'#8f72d6'},
 intro:[['nar','High on a hill stands the Tone Temple. Four bells hang inside, and each one sings a different tone.','山上有一座聲調廟。廟裡有四個鐘，每個鐘唱的聲調都不一樣。'],['bao','In Mandarin, one sound can mean different things. {媽} means mom, but {馬} means horse!','在國語裡，一樣的音可以有不一樣的意思。「媽」是媽媽，「馬」是馬！'],['mon','Eee-eee! I make every sound go flat, flat, flat!','咿咿！我要把每個音都變平平平！']],
 win:[['mon','Eeek! My ears are ringing in four tones. Ding, dong, ding, dong! That’s actually kind of nice.','咿！我的耳朵聽到四個聲調。叮、咚、叮、咚！其實還滿好聽的。']]};
const PROLOGUE=[['nar','Every night, the Lantern Night Market glows with a thousand lanterns. Inside each lantern lives a word.','每天晚上，燈籠夜市都有一千個燈籠在發光。每個燈籠裡都住著一個字。'],
 ['nar','But tonight, a mischievous Ink Imp named {墨墨} knocked over a giant pot of ink. SPLASH! The words washed away, and the lanterns went dark.','可是今天晚上，調皮的墨墨打翻了一大桶墨水。嘩啦！字都不見了，燈籠也都黑了。'],
 ['bao','Hi! I’m Bao, a panda who loves dumplings. Without words, nobody can read the signs to the dumpling stand!','你好！我是包包，一隻愛吃餃子的熊貓。沒有字，大家都看不懂去餃子店的路牌了！'],
 ['bao','Will you help me relight the lanterns? First, show me who you are!','你可以幫我把燈籠再點亮嗎？先讓我看看你是誰吧！']];
const AFTERCREATE=[['bao','Nice to meet you, @! I have a present for you: a Lantern Egg. Something cute is inside!','很高興認識你，@！我有一個禮物給你：燈籠蛋。裡面有可愛的東西喔！'],['bao','Let’s hatch it in Pets. Then we’ll start at the Number Bridge!','我們先去寵物那裡孵蛋，然後從數字橋出發！']];

/* ---------- RPG: models, stats, elements, wild pets ---------- */
const PROFS=[
 {zh:'劍士',p:'jiàn shì',en:'Swordsman',type:'armor',w:'sword',acc:'band',m:{hair:4,es:1,ms:4},f:{hair:5,es:0,ms:4},v:[[1,9,0],[0,3,1],[9,1,2],[10,4,3]],st:{vit:3,str:4,tgh:2,spd:1,mag:0},el:{f:8,a:2}},
 {zh:'騎士',p:'qí shì',en:'Knight',type:'armor',w:'spear',acc:'circlet',m:{hair:1,es:0,ms:1},f:{hair:3,es:0,ms:1},v:[[3,3,1],[0,9,0],[1,2,2],[5,5,3]],st:{vit:4,str:3,tgh:3,spd:0,mag:0},el:{e:7,w:3}},
 {zh:'魔法師',p:'mó fǎ shī',en:'Mage',type:'robe',w:'staff',acc:'star',m:{hair:5,es:2,ms:4},f:{hair:3,es:0,ms:0},v:[[10,8,3],[0,4,5],[8,10,1],[1,3,0]],st:{vit:2,str:0,tgh:1,spd:2,mag:5},el:{w:7,f:3}},
 {zh:'賢者',p:'xián zhě',en:'Sage',type:'robe',w:'staff',acc:'',m:{hair:6,es:3,ms:0,x:'beard'},f:{hair:0,es:2,ms:0,x:'glasses'},v:[[6,6,1],[5,5,3],[6,6,2],[5,5,0]],st:{vit:2,str:0,tgh:2,spd:1,mag:5},el:{w:6,e:4}},
 {zh:'弓箭手',p:'gōng jiàn shǒu',en:'Archer',type:'vest',w:'bow',acc:'feather',m:{hair:1,es:1,ms:0},f:{hair:5,es:2,ms:0},v:[[1,2,2],[9,3,4],[0,1,0],[11,11,1]],st:{vit:2,str:3,tgh:1,spd:4,mag:0},el:{a:6,e:4}},
 {zh:'獵人',p:'liè rén',en:'Hunter',type:'vest',w:'axe',acc:'leaf',m:{hair:5,es:0,ms:4,x:'freckles'},f:{hair:2,es:0,ms:4,x:'freckles'},v:[[1,9,2],[9,1,4],[0,0,0],[11,2,3]],st:{vit:3,str:3,tgh:3,spd:1,mag:0},el:{e:8,a:2}},
 {zh:'武術家',p:'wǔ shù jiā',en:'Martial Artist',type:'monk',w:'fist',acc:'band',m:{hair:1,es:1,ms:1},f:{hair:0,es:1,ms:1},v:[[0,0,4],[9,4,0],[1,1,2],[10,9,1]],st:{vit:3,str:3,tgh:1,spd:3,mag:0},el:{e:6,w:4}},
 {zh:'舞者',p:'wǔ zhě',en:'Dancer',type:'qipao',mtype:'monk',w:'fan',acc:'',m:{hair:5,es:3,ms:1},f:{hair:2,es:3,ms:1},v:[[0,0,0],[7,7,5],[3,3,1],[4,4,2]],st:{vit:2,str:2,tgh:1,spd:4,mag:1},el:{f:5,a:5}},
 {zh:'治療師',p:'zhì liáo shī',en:'Healer',type:'robe',w:'wand',acc:'crown',m:{hair:1,es:2,ms:0},f:{hair:1,es:2,ms:3},v:[[3,3,5],[7,7,1],[1,1,2],[4,4,4]],st:{vit:4,str:0,tgh:2,spd:1,mag:3},el:{w:8,e:2}},
 {zh:'書生',p:'shū shēng',en:'Scholar',type:'robe',w:'brush',acc:'pin',m:{hair:0,es:2,ms:0,x:'glasses'},f:{hair:3,es:2,ms:0},v:[[0,0,1],[1,1,2],[5,8,3],[2,2,0]],st:{vit:2,str:1,tgh:1,spd:3,mag:3},el:{w:5,e:5}},
 {zh:'鐵匠',p:'tiě jiàng',en:'Blacksmith',type:'vest',w:'hammer',acc:'goggles',m:{hair:4,es:1,ms:1},f:{hair:5,es:1,ms:1},v:[[2,2,4],[0,9,0],[9,0,2],[10,10,1]],st:{vit:3,str:4,tgh:3,spd:0,mag:0},el:{f:8,w:2}},
 {zh:'樂師',p:'yuè shī',en:'Musician',type:'robe',ftype:'qipao',w:'pipa',acc:'pin',m:{hair:0,es:2,ms:0},f:{hair:2,es:3,ms:0},v:[[0,0,3],[8,8,5],[1,4,1],[3,3,2]],st:{vit:2,str:1,tgh:1,spd:3,mag:3},el:{a:6,f:4}}];
const MODELS=PROFS.flatMap((P,pi)=>[0,1].map(g=>{const G=g?P.f:P.m;return{zh:P.zh,p:P.p,en:P.en,prof:pi,g,hair:G.hair,es:G.es,ms:G.ms,x:G.x||'',acc:P.acc,w:P.w,
 type:g?(P.ftype||P.type):(P.mtype||P.type),ear:'h',v:P.v.map(a=>({hc:a[g],oi:a[2]})),st:P.st,el:P.el}}));
const RACES=[{id:'h',zh:'人類',p:'rén lèi',en:'Human'},{id:'elf',zh:'精靈',p:'jīng líng',en:'Elf'},{id:'cat',zh:'貓族',p:'māo zú',en:'Cat Folk'},{id:'bunny',zh:'兔族',p:'tù zú',en:'Bunny Folk'}];
const ZE=(z,e)=>`<span class="zi" lang="zh-Hant">${z}</span> ${e}`,EYES=[ZE('圓圓','Round'),ZE('帥氣','Sharp'),ZE('溫柔','Gentle'),ZE('開心','Happy'),ZE('閃亮','Sparkle')],MOUTHS=[ZE('微笑','Smile'),ZE('大笑','Grin'),ZE('貓嘴','Cat'),ZE('驚訝','Oh'),ZE('壞笑','Smirk')];
const STATS=[{id:'vit',zh:'體力',p:'tǐ lì',en:'Vitality',d:'+1 heart for every 3 points'},{id:'str',zh:'力量',p:'lì liàng',en:'Strength',d:'5% chance per point for a critical hit (+1)'},{id:'tgh',zh:'強度',p:'qiáng dù',en:'Toughness',d:'5% chance per point to block a boss attack'},{id:'spd',zh:'速度',p:'sù dù',en:'Speed',d:'+1 second on boss timers for every 2 points'},{id:'mag',zh:'魔法',p:'mó fǎ',en:'Magic',d:'1 Magic Hint per battle for every 4 points'}];
const ELEM={e:{zh:'地',en:'Earth',c:'#4f9a45'},w:{zh:'水',en:'Water',c:'#2f7fd8'},f:{zh:'火',en:'Fire',c:'#e0402e'},a:{zh:'風',en:'Wind',c:'#d9a90f'}};
const BEATS={e:'w',w:'f',f:'a',a:'e'};
const PAIRS=[['e','w'],['w','f'],['f','a'],['a','e']];
const PSTATS=[{id:'atk',zh:'攻擊',p:'gōng jí',en:'Attack',d:'5% chance per point for a strong pet attack (+1)'},{id:'def',zh:'防禦',p:'fáng yù',en:'Defense',d:'1 Guard per battle for every 4 points'},{id:'agi',zh:'敏捷',p:'mǐn jié',en:'Agility',d:'Your pet attacks more often'},{id:'mag',zh:'魔法',p:'mó fǎ',en:'Magic',d:'1 Sniff hint per battle for every 4 points'}];
const WILD=[{id:'stone',c:'石寶',p:'shí bǎo',en:'Stone Baby',el:'e',col:'#a39376',bs:{atk:3,def:5,agi:1,mag:1}},{id:'drop',c:'水寶',p:'shuǐ bǎo',en:'Water Baby',el:'w',col:'#5fb4f0',bs:{atk:2,def:2,agi:2,mag:4}},
 {id:'ember',c:'火寶',p:'huǒ bǎo',en:'Fire Baby',el:'f',col:'#ff7a3d',bs:{atk:5,def:1,agi:3,mag:1}},{id:'gust',c:'風寶',p:'fēng bǎo',en:'Wind Baby',el:'a',col:'#b8e06b',bs:{atk:2,def:1,agi:6,mag:1}}];
const ZBS={hint:{atk:2,def:2,agi:2,mag:4},shield:{atk:2,def:4,agi:2,mag:2},flash:{atk:4,def:2,agi:3,mag:1},heart:{atk:2,def:3,agi:3,mag:2}};
const ZEL={rat:'w',ox:'e',tiger:'a',rabbit:'e',dragon:'w',snake:'f',horse:'f',goat:'e',monkey:'a',rooster:'a',dog:'e',pig:'w'};
const PROMPTZH={mean:'這個字是什麼意思？',char:'哪一個字是這個意思？',lis:'你聽到哪一個字？',py:'這個字怎麼念？',tone:'你聽到第幾聲？'};
const BOSSCFG=[{hp:20},{hp:20},{hp:21},{hp:22,ink:1},{hp:23,ink:1,heal:1},{hp:24,ink:1,heal:1,rage:1},{hp:24,ink:1,heal:1,rage:1,armor:3},{hp:25,ink:1,heal:1,rage:1,armor:3},{hp:26,ink:1,heal:1,rage:1,armor:4},{hp:30,ink:1,heal:1,rage:1,armor:5}];
const REC=[2,4,6,8,10,11,13,14,16,18];
const CH=META.map((m,c)=>({...m,c,stages:RAW[c].map((s,i)=>({id:`c${c}s${i}`,c,i,name:s[0],w:s[1].map(a=>({c:a[0],p:a[1],en:a[2],e:a[3]||'',ex:a[4]||''}))}))}));
const ALL=CH.flatMap(ch=>ch.stages.flatMap(s=>s.w));
const MT=[{c:'媽',p:'mā',e:'mom',d:'1st · high and flat, like singing',k:[5,5]},{c:'麻',p:'má',e:'numb',d:'2nd · goes up, like “huh?”',k:[3,5]},{c:'馬',p:'mǎ',e:'horse',d:'3rd · dips low, then up',k:[2,1,4]},{c:'罵',p:'mà',e:'scold',d:'4th · drops fast, like “No!”',k:[5,1]},{c:'嗎',p:'ma',e:'question word',d:'Light tone · short and soft, no mark',k:[3]}];
const LET=[['x','“sh” with a big smile','小','xiǎo','small'],['q','“ch” as in cheese','七','qī','seven'],['j','“j” as in jeep','雞','jī','chicken'],['zh','“j” with your tongue curled back','中','zhōng','middle'],['ch','“ch” with your tongue curled back','茶','chá','tea'],['sh','“sh” with your tongue curled back','書','shū','book'],['r','between “r” and the “s” in measure','人','rén','person'],['z','“ds” as in kids','字','zì','word'],['c','“ts” as in cats','草','cǎo','grass'],['ü','say “ee” with lips round for “oo”','綠','lǜ','green'],['e','“uh”, from the throat','鵝','é','goose'],['ao','“ow” as in cow','貓','māo','cat']];
const TS=[[['媽','mā','mom'],['麻','má','numb'],['馬','mǎ','horse'],['罵','mà','scold']],[['衣','yī','clothes'],['姨','yí','auntie'],['椅','yǐ','chair'],['意','yì','meaning']],[['湯','tāng','soup'],['糖','táng','candy'],['躺','tǎng','lie down'],['燙','tàng','very hot']],[['呼','hū','breathe out'],['湖','hú','lake'],['虎','hǔ','tiger'],['護','hù','protect']],[['八','bā','eight'],['拔','bá','pull'],['把','bǎ','hold'],['爸','bà','dad']]];
const OUTFIT=[{c:'#c8102e',w:'紅',en:'red'},{c:'#1c64d1',w:'藍',en:'blue'},{c:'#17884a',w:'綠',en:'green'},{c:'#7a3fd0',w:'紫',en:'purple'},{c:'#e8a800',w:'黃',en:'yellow'},{c:'#e2588f',w:'粉紅',en:'pink'}];
const PETS=[{id:'rat',c:'鼠',p:'shǔ',en:'rat',col:'#bcbccc',perk:'hint'},{id:'ox',c:'牛',p:'niú',en:'ox',col:'#a8744f',perk:'shield'},{id:'tiger',c:'虎',p:'hǔ',en:'tiger',col:'#ffa53b',perk:'flash'},{id:'rabbit',c:'兔',p:'tù',en:'rabbit',col:'#f7f1f1',perk:'heart'},
 {id:'dragon',c:'龍',p:'lóng',en:'dragon',col:'#4cc6a0',perk:'flash'},{id:'snake',c:'蛇',p:'shé',en:'snake',col:'#86cf5f',perk:'hint'},{id:'horse',c:'馬',p:'mǎ',en:'horse',col:'#c98f5a',perk:'flash'},{id:'goat',c:'羊',p:'yáng',en:'goat',col:'#efe6d6',perk:'shield'},
 {id:'monkey',c:'猴',p:'hóu',en:'monkey',col:'#b07642',perk:'hint'},{id:'rooster',c:'雞',p:'jī',en:'rooster',col:'#fff1c2',perk:'heart'},{id:'dog',c:'狗',p:'gǒu',en:'dog',col:'#e0b07a',perk:'hint'},{id:'pig',c:'豬',p:'zhū',en:'pig',col:'#ffb3c1',perk:'shield'}];
const PERK={hint:['Sniffer','+1 Sniff hint in every battle.'],shield:['Brave','+1 Guard in every battle.'],flash:['Speedy','Lantern Flash after 3 right in a row.'],heart:['Cuddly','+1 heart in every battle.']};
const GEN=[{c:'男孩',p:'nán hái',en:'boy'},{c:'女孩',p:'nǚ hái',en:'girl'}];
const EXTRA=[{c:'朋友',p:'péng you',en:'friend'},{c:'墨墨',p:'mò mò',en:'Mo Mo, the Ink Imp'},{c:'粉紅',p:'fěn hóng',en:'pink'},...GEN,...TS.flat().map(a=>({c:a[0],p:a[1],en:a[2]}))];
const LOOK={};[...ALL,...EXTRA,...PETS,...WILD,...PROFS.map(m=>({c:m.zh,p:m.p,en:m.en})),...RACES.map(m=>({c:m.zh,p:m.p,en:m.en})),...STATS.map(x=>({c:x.zh,p:x.p,en:x.en})),...PSTATS.map(x=>({c:x.zh,p:x.p,en:x.en}))].forEach(w=>{if(!LOOK[w.c])LOOK[w.c]={e:'',ex:'',...w}});
const SKIN=['#ffe0c4','#f5c9a0','#d9a074','#a86b45','#6e4429'],HAIRC=['#2b1d1d','#6b4226','#a84a22','#e0b04a','#e2588f','#c9ced9','#f1eee6','#6fc8a8','#9c7fe0','#ee8a3a','#3f73cf','#5a9a4e'],HAIRS=['Bun','Short','Pigtails','Long','Spiky'],HSTY=[{zh:'丸子頭',p:'wán zi tóu',en:'Top Bun'},{zh:'短髮',p:'duǎn fà',en:'Short'},{zh:'雙馬尾',p:'shuāng mǎ wěi',en:'Pigtails'},{zh:'長髮',p:'cháng fà',en:'Long'},{zh:'刺蝟頭',p:'cì wèi tóu',en:'Spiky'},{zh:'馬尾',p:'mǎ wěi',en:'Ponytail'},{zh:'光頭',p:'guāng tóu',en:'Shaved'},{zh:'雙髻',p:'shuāng jì',en:'Two Buns'},{zh:'娃娃頭',p:'wá wa tóu',en:'Bob'},{zh:'辮子',p:'biàn zi',en:'Braid'},{zh:'捲髮',p:'juǎn fà',en:'Curly'}],
 HCN=[['黑','hēi','Black'],['棕','zōng','Brown'],['紅','hóng','Red'],['金','jīn','Gold'],['粉紅','fěn hóng','Pink'],['銀','yín','Silver'],['白','bái','White'],['青','qīng','Teal'],['紫','zǐ','Purple'],['橘','jú','Orange'],['藍','lán','Blue'],['綠','lǜ','Green']],EYEC=['#6b3f1f','#2b2b3a','#2f6fd0','#2f9e6b','#c77a12','#8a4fd8'];
HSTY.forEach(x=>{if(!LOOK[x.zh])LOOK[x.zh]={e:'',ex:'',c:x.zh,p:x.p,en:x.en+' hair'}});
const LANCOST=[0,15,15,15,20,20];
const HATS=[{n:'No hat'},{n:'Flower clip'},{n:'Panda hat',lv:3},{n:'Bunny ears',cost:25},{n:'Dragon horns',cost:50},{n:'Crown',boss:9}];
const SKILLS=[
 {n:'Lantern',zh:'燈籠',d:'攻擊 Attack',items:[
  {id:'L1',zh:'快火花',n:'Quick Spark',max:1,d:()=>'Lantern Flash after 3 right in a row instead of 4.'},
  {id:'L2',zh:'大火光',n:'Blazing Flash',max:2,d:r=>`Lantern Flash hits for ${2+Math.max(1,r)} instead of 2.`},
  {id:'L3',zh:'破甲',n:'Armor Breaker',max:2,d:r=>`Normal hits chip away ${Math.max(1,r)} Ink Armor.`},
  {id:'L4',zh:'先手',n:'First Strike',max:1,d:()=>'Your first right answer in a battle hits for 3.'}]},
 {n:'Guardian',zh:'守護',d:'防禦 Defense',items:[
  {id:'G1',zh:'強心',n:'Tough Heart',max:3,d:()=>'+1 heart in every battle for each level.'},
  {id:'G2',zh:'包子點心',n:'Dumpling Snack',max:2,d:r=>`Get 1 heart back after ${r>=2?4:5} right in a row.`},
  {id:'G3',zh:'墨水盾',n:'Ink Shield',max:2,d:r=>`Blocks the first ${Math.max(1,r)} boss ink attack${r>=2?'s':''} each battle.`},
  {id:'G4',zh:'再起',n:'Second Wind',max:1,d:()=>'Once per battle, get back up with 2 hearts.'}]},
 {n:'Scholar',zh:'學者',d:'智慧 Wisdom',items:[
  {id:'S1',zh:'冷靜',n:'Calm Mind',max:3,d:()=>'+3 seconds on boss timers for each level.'},
  {id:'S2',zh:'明眼',n:'Clear Eyes',max:1,d:()=>'Ink Splash can’t hide your pinyin hints.'},
  {id:'S3',zh:'智慧',n:'Wise Owl',max:2,d:r=>`Remove 2 wrong answers, ${Math.max(1,r)} time${r>=2?'s':''} per battle.`},
  {id:'S4',zh:'封墨',n:'Seal the Ink',max:1,d:()=>'Bosses can’t heal, and angry bosses don’t speed up the timer.'}]}];
const PSK=[{id:'sniff',n:'Sniff',max:2,d:r=>`Remove 2 wrong answers, ${Math.max(1,r)} time${r>=2?'s':''} per battle.`},
 {id:'guard',n:'Guard',max:2,d:r=>`Block ${Math.max(1,r)} wrong answer${r>=2?'s':''} per battle so you keep your heart.`},
 {id:'pounce',n:'Pounce',max:2,d:r=>`Your pet attacks for 1 after every ${r>=2?3:5} right answers. Chips armor too.`},
 {id:'lucky',n:'Lucky Paw',max:1,d:()=>'+5 dumplings every time you win.'}];
const TITLES=['Lantern Apprentice','Spark Seeker','Word Finder','Brush Scout','Tone Tamer','Lantern Keeper','Ink Breaker','Word Hero','Lantern Knight','Story Weaver','Ink Master','Grand Lantern Master'];
const KEY='lanternQuest.v2',PETMAX=10;

/* ---------- state ---------- */
const LOOK0={model:0,variant:0,skin:1,eye:0,lantern:0,hat:0,es:null,ms:null,race:0,v2:1,hs:null,hcol:null,hideHead:false};
let S={name:'',xp:0,cleared:{},mode:'both',hint:true,view:'map',bookSel:'',look:{...LOOK0},bought:[],dump:0,pets:{},activePet:'',eggs:0,petsInit:false,skills:{},miss:{},mapCh:0,seen:{},stats:null,elem:null,sub:true,items:{},equip:{},gearInit:false};
let migrated=false;
try{const v2=localStorage.getItem(KEY);
 if(v2)Object.assign(S,JSON.parse(v2));
 else{const v1=JSON.parse(localStorage.getItem('lanternQuest.v1')||'null');
  if(v1&&v1.name){['name','xp','mode','hint','look','bought','dump','pets','activePet','eggs','petsInit'].forEach(k=>{if(k in v1)S[k]=v1[k]});migrated=true}}}catch(e){}
if(S.look&&S.look.model==null&&S.name){const g=S.look.g||0;S.look.model=g?5:0;S.look.variant=0}
if(S.look&&S.look.model!=null&&!S.look.v2){const MAP=[[0,0,0],[2,1,0],[4,1,0],[6,0,0],[9,0,0],[7,1,0],[5,0,0],[8,1,0],[2,1,1],[6,0,2],[3,0,0],[1,1,0],[7,1,3],[10,0,0]],mm=MAP[S.look.model]||[0,0,0];S.look.model=mm[0]*2+mm[1];S.look.race=mm[2];S.look.v2=1;S.look.es=null;S.look.ms=null}
S.look={...LOOK0,...(S.look||{})};
if(S.elem&&!S.el){S.el={e:0,w:0,f:0,a:0};S.el[S.elem.a]=S.elem.n;S.el[S.elem.b]=10-S.elem.n}
if(!S.stats){const M=MODELS[S.look.model];S.stats={...M.st}}
if(!S.el){S.el={e:0,w:0,f:0,a:0,...MODELS[S.look.model].el}}
Object.values(S.pets).forEach(p=>{delete p.sk;p.pts=p.pts||{atk:0,def:0,agi:0,mag:0};p.lv=Math.min(p.lv||1,PETMAX);p.bond=p.bond||0});
const save=()=>{try{const{view,bookSel,...rest}=S;localStorage.setItem(KEY,JSON.stringify(rest))}catch(e){}};
if(migrated)save();
let SC=null,B=null,HATCH=null,buyArmed='',tick=null;
function lvInfo(){let x=S.xp,l=1,need=100;while(x>=need&&l<40){x-=need;l++;need=100+50*(l-1)}return{l,into:x,need}}
const level=()=>lvInfo().l;
const title=l=>TITLES[Math.min(Math.floor((l-1)/2),TITLES.length-1)];
const rk=id=>S.skills[id]||0;
const spent=()=>Object.values(S.skills).reduce((a,b)=>a+b,0);
const points=()=>Math.max(0,level()-1-spent());
const QPET={id:'parrot',c:'波波',p:'bō bo',en:'Bobo',el:'a',col:'#4fae6a',kind:'quest',bs:{atk:2,def:2,agi:4,mag:3}};
function petDef(id){const gold=id.endsWith('_g'),base=id.replace(/_g$/,'');const z=PETS.find(x=>x.id===base);
 if(z)return{...z,el:ZEL[z.id],bs:ZBS[z.perk],kind:'zodiac'};if(id===QPET.id)return{...QPET};const w=WILD.find(x=>x.id===base);if(!w)return null;
 return gold?{...w,id,c:'金'+w.c,p:'jīn '+w.p,en:'Golden '+w.en,col:'#f2c14e',bs:Object.fromEntries(Object.entries(w.bs).map(([k,v])=>[k,v+2])),kind:'wild',gold:1}:{...w,kind:'wild'}}
const activePet=()=>{const st=S.pets[S.activePet],def=st&&petDef(S.activePet);return def?{def,lv:st.lv,st}:null};
const pstat=(a,k)=>a?(a.def.bs[k]||0)+(a.st.pts[k]||0):0;
const ppoints=a=>(a.lv-1)*2-Object.values(a.st.pts).reduce((x,y)=>x+y,0);
const statTotal=()=>10+2*(level()-1);
const statLeft=()=>statTotal()-Object.values(S.stats).reduce((a,b)=>a+b,0);
const svBase=k=>S.stats[k]||0;
const sv=k=>svBase(k)+(gearFx().st[k]||0);
const elemPts=x=>S.el[x]||0;
const elemTotal=()=>['e','w','f','a'].reduce((t,k)=>t+elemPts(k),0);
const adjEl=(x,y)=>PAIRS.some(([p,q])=>(p===x&&q===y)||(p===y&&q===x));
function canAddEl(x){if(elemTotal()>=10)return false;const nz=['e','w','f','a'].filter(k=>elemPts(k)>0);return elemPts(x)>0||nz.length===0||(nz.length===1&&adjEl(x,nz[0]))}
const hsOf=()=>S.look.hs!=null&&HSTY[S.look.hs]?S.look.hs:MODELS[S.look.model].hair,hcOf=()=>S.look.hcol!=null&&HAIRC[S.look.hcol]?S.look.hcol:MODELS[S.look.model].v[S.look.variant].hc;
const esOf=()=>S.look.es!=null?S.look.es:MODELS[S.look.model].es,msOf=()=>S.look.ms!=null?S.look.ms:MODELS[S.look.model].ms;
const beaterOf=el=>Object.keys(BEATS).find(k=>BEATS[k]===el);
const ALLPETS=()=>[...PETS.map(x=>x.id),...WILD.flatMap(w=>[w.id,w.id+'_g']),QPET.id];
const chOpen=c=>c===0||!!S.cleared[`c${c-1}b`];
function nodes(c){const ch=CH[c],n=ch.stages.map(s=>({type:'learn',id:s.id,st:s,name:s.name}));if(c===0)n.splice(1,0,{type:'tone',id:'tone',name:'Tone Temple'});n.push({type:'boss',id:`c${c}b`,name:ch.boss.n});return n}
const nodeOpen=(c,k)=>chOpen(c)&&(k===0||!!S.cleared[nodes(c)[k-1].id]);
function learned(){const s=new Set();CH.forEach(ch=>ch.stages.forEach(st=>{if(S.cleared[st.id])st.w.forEach(w=>s.add(w.c))}));return s}

/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TM=[[1,/[āēīōūǖ]/],[2,/[áéíóúǘ]/],[3,/[ǎěǐǒǔǚ]/],[4,/[àèìòùǜ]/]];
const toneOf=s=>{for(const[t,r]of TM)if(r.test(s))return t;return 5};
const py=p=>p.split(' ').map(s=>`<span class="t${toneOf(s)}">${s}</span>`).join('');
const romFor=w=>S.mode==='yue'?'':py(w.p);
const MARKS={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',ü:'ǖǘǚǜ'};
function plain(s){let base='',t=5;for(const ch of s){let f=false;for(const v in MARKS){const k=MARKS[v].indexOf(ch);if(k>=0){base+=v;t=k+1;f=true;break}}if(!f)base+=ch}return[base,t]}
function mark(base,t){if(t===5)return base;let idx=-1;const a=base.indexOf('a'),e=base.indexOf('e'),ou=base.indexOf('ou');
 if(a>=0)idx=a;else if(e>=0)idx=e;else if(ou>=0)idx=ou;else for(let i=base.length-1;i>=0;i--)if(MARKS[base[i]]){idx=i;break}
 if(idx<0)return base;return base.slice(0,idx)+MARKS[base[idx]][t-1]+base.slice(idx+1)}
const toneVariants=p=>{const[b,t]=plain(p);return[1,2,3,4].filter(x=>x!==t).map(x=>mark(b,x))};
const GRID='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></svg>';
const tiles=c=>`<div class="tiles">${[...c].map(ch=>`<div class="box">${GRID}<span lang="zh-Hant">${ch}</span></div>`).join('')}</div>`;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const HEART=f=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.3 5.3 3.1 1.6-1.8 3.1-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="${f?'#e8394f':'rgba(255,255,255,.55)'}" stroke="#fff" stroke-width="1.5"/></svg>`;
function contour(k){const y=l=>45-(l-1)*10,g=[1,2,3,4,5].map(l=>`<line x1="4" x2="56" y1="${y(l)}" y2="${y(l)}"/>`).join('');
 if(k.length===1)return `<svg class="ct" viewBox="0 0 60 50" aria-hidden="true">${g}<circle cx="30" cy="${y(k[0])}" r="5"/></svg>`;
 const pts=k.map((l,i)=>`${8+i*44/(k.length-1)},${y(l)}`),last=pts[pts.length-1].split(',');
 return `<svg class="ct" viewBox="0 0 60 50" aria-hidden="true">${g}<polyline points="${pts.join(' ')}"/><circle cx="${last[0]}" cy="${last[1]}" r="4.5"/></svg>`}
