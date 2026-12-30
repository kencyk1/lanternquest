# Lantern Quest 燈籠歷險

A storybook RPG for kids learning **500 basic traditional Chinese characters** in **Mandarin and Cantonese**, with pinyin basics.
Relight the lanterns of 10 lands by learning words, practice on Ink Blob minions, beat bosses, raise pets, and collect gear.

**Play:** https://kencyk1.github.io/lanternquest/

## Side quest: Pinyin Island 拼音島

Eight bells teach pinyin: tones, vowels, initials, curled and flat tongue sounds, vowel pairs and nose sounds, then a final mix. Players draw tones with a finger, pick the sound they hear, build syllables from tiles and read pinyin to find a picture. Ringing all eight bells wins the parrot 波波 as a pet. The code is in `src/pin.js`.

Building needs `pip install pypinyin jieba`.

## Put it on an iPad home screen

1. Open the link above in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**.
3. Always open the game from that home-screen icon. Progress is saved on the device, and the home-screen app keeps its own save, separate from Safari.

After the first visit it also works offline.

Sounds use the device's built-in Chinese voices: Taiwan Mandarin (zh-TW) for 國語 and Hong Kong Cantonese (zh-HK) for 粵語.
On iPad you can add better voices in **Settings → Accessibility → Spoken Content → Voices → Chinese**.

## What's inside

- **Storybook look**: a painted world map of the 燈籠王國 kingdom and watercolor scenes for every land
- **Walk around each land**: tap to walk (or ◀ ▶ / arrow keys), visit lantern posts, chat with villagers who teach words and ask quizzes, find 3 hidden word scrolls, and catch wild pets
- **Write the characters**: animated stroke order and a tracing mode for every character, in lessons and in the Word Book
- **Practice games**: memory match and lantern catch before each fight
- **Animated battles**: slashes, pet attacks, combos, Lantern Flash and boss attacks on painted backdrops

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
- `src/art.js`: heroes (jointed 3/4-view figures, hair, gear, weapons)
- `src/beasts.js`: pets, monsters and Bao
- `src/sprites2.js`: item weapon icons and shared color helpers
- Figure animation (idle, walk, attack, hurt, win) lives under "figure rig" in `src/story.css`
- `src/items.js`: gear, shop and items
- `src/paint.js`: painted scenes, world map art and battle backdrops
- `src/world.js`: world map and walkable lands (villagers, scrolls, wild pets)
- `src/learn.js`: lessons, stroke order and tracing, practice games
- `src/bfx.js`: battle stage and effects
- `src/cards.js`: command-card battles, the listen-and-block phase, and the Number Bridge card games
- `src/decks.js`: the card games and sentences for lands 2-10 (edit words and sentences here)
- `src/ui.js`: settings panel
- `src/extra.css`, `src/story.css`, `src/body.html`: styles and page markup
- `src/vendor/`: Hanzi Writer (MIT) and stroke data for the 500 characters
- `src/pymap.py`: builds the pinyin table for Chinese-first mode
- `src/base.html`: the base page the build starts from

## Credits

- Stroke order animation: [Hanzi Writer](https://hanziwriter.org) by David Chanin (MIT License, `src/vendor/LICENSE-hanzi-writer`)
- Stroke data: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) via hanzi-writer-data, based on Arphic fonts (Arphic Public License, `src/vendor/ARPHICPL.TXT`). Some characters follow mainland stroke order, which can differ slightly from Taiwan/Hong Kong teaching.
