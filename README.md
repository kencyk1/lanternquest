# Lantern Quest 燈籠歷險

A storybook RPG for kids learning **500 basic traditional Chinese characters** in **Mandarin and Cantonese**, with pinyin basics.
Relight the lanterns of 10 lands by learning words, practice on Ink Blob minions, beat bosses, raise pets, and collect gear.

**Play:** https://kencyk1.github.io/lanternquest/

## Put it on an iPad home screen

1. Open the link above in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**.
3. Always open the game from that home-screen icon. Progress is saved on the device, and the home-screen app keeps its own save, separate from Safari.

After the first visit it also works offline.

Sounds use the device's built-in Chinese voices: Taiwan Mandarin (zh-TW) for 國語 and Hong Kong Cantonese (zh-HK) for 粵語.
On iPad you can add better voices in **Settings → Accessibility → Spoken Content → Voices → Chinese**.

## What's inside

- 500 characters across 10 lands × 5 stages, plus a Tone Temple for the four Mandarin tones
- Learn → practice on minions → boss fights that need more skills as you go
- 魔力寶貝-style character creation: 12 jobs × boy/girl, hairstyles, hair color, face, race, elements, stats
- Hero and pet skill trees, zodiac and wild pets
- Gear: weapons, helmets, armor, boots, accessories, battle items, a shop and boss loot
- Chinese subtitles under the story and battle text
- **中文 Chinese-first mode** (button at the top): pinyin over every Chinese character, English hidden behind small EN tags you tap to review

## Editing

`index.html` is built from the files in `src/`. To rebuild after changing them:

```
pip install pypinyin
python3 src/build.py
```

- `src/chars.py`: the 500 characters, pinyin, meanings and examples
- `src/game.js`: game data and state
- `src/game2.js`: screens, battles and controls
- `src/art.js`, `src/sprites2.js`: character, pet and weapon art
- `src/items.js`: gear, shop and items
- `src/extra.css`, `src/body.html`: styles and page markup
- `src/pymap.py`: builds the pinyin table for Chinese-first mode
- `src/base.html`: the base page the build starts from
