---
name: brand-kahani
description: Make Urdu brand-story videos in a paper cut-out animation style, with everything needed to do it. Vertical shorts (9:16, 60-110 s) for TikTok/Reels/Shorts, long YouTube videos (16:9, 2-10 min, with chapters and end screen), and thumbnails or covers for both. Includes the "teen raaz" (three secrets) script formula, 21 ready characters, 28 ready objects, ready scenes, word-by-word Nastaliq captions, 22 sound effects and 7 music moods. Use when the user asks for a brand kahani, a brand story, a video or thumbnail in the same style, a new episode about any brand (Zara, Nike, Bata, ...), a longer YouTube version, or only the script, voice text, sounds, characters or thumbnail for one.
---

# Brand Kahani

One pack, five jobs. Read only the reference for the job in hand.

| Job | Read | Start from |
|---|---|---|
| Short video | this file, `references/style-bible.md` | `./new.sh short <brand>` |
| Long YouTube video | this file, `references/long-format.md` | `./new.sh long <brand>` |
| Thumbnail or cover | `references/thumbnails.md` | `thumbnails/*.json` |
| Script only | `references/script-formula.md` | `examples/*/story.json` |
| Voice, music, effects | `references/voice-and-sound.md` | `sounds/` |

Drawing scenes: `references/coding-guide.md`. **Look at the pictures first**, they show the quality to match: `screenshots/nike.jpg`, `screenshots/zara.jpg`, `screenshots/adidas-puma-long.jpg` (every scene, labelled with its name in that episode's scenes.js), `screenshots/characters.jpg`, `screenshots/moods.jpg`, `screenshots/props.jpg`.

If the pack is installed somewhere read-only or managed (a plugin or skills folder), copy it to a working folder first and run everything there.

## Workflow

1. **Research.** 6-10 facts, each with a named source and link in SOURCES.md. Prefer a founder's hardship, a naming accident, a near-failure and a link to the viewer's country. If sources disagree, say "کہتے ہیں" or drop the fact. Never invent a number or quote.
2. **Start.** `./new.sh short|long <brand>` makes `examples/<brand>/` that already runs.
3. **Script.** Put the lines in `story.json` following `references/script-formula.md`. About 125-140 Urdu words for 60 s, about 145 a minute for long.
4. **Scenes.** Edit `scenes.js`. Start from the ready `KIT` scenes, then **draw at least a third of the scenes yourself**, for the moments only this story has (Nike: the waffle machine; Zara: the letters on the sign). An episode made only of KIT scenes looks like a template.
5. **Preview.** `./preview.sh examples/<brand>` checks the files and puts every scene on `preview.jpg`. Look at it. Fix covered faces, clipped or overlapping text, empty scenes. Repeat until clean. `./preview.sh examples/<brand> 4.8,9.2` shows chosen moments.
6. **Voice.** One full take with emotion: the user's own recording or their text-to-speech. Give them the script as plain text, brand names in Urdu spelling, or quote the price before generating. See `references/voice-and-sound.md`.
7. **Build.** `./make.sh examples/<brand> voice.mp3` aligns, mixes, renders and joins `final.mp4`, plus chapters.txt (long) and thumbnails.
8. **Check.** `node scripts/render.mjs examples/<brand> examples/<brand>/timing.json sheet:check.jpg` with the real timing, then length and loudness (-14 LUFS). Say what you could not check, such as how the voice sounds.

## story.json

| Field | Meaning |
|---|---|
| `phrases` | Caption chunks in order, 2-6 words each. **Everything is timed by phrase index, from 0.** |
| `spoken` | Latin word on screen -> Urdu spelling the voice reads. Longer names first |
| `paragraph_after` | Phrase indexes followed by a longer pause |
| `raaz` | Phrase index of secret 1, 2, 3, then the phrase after which the tracker appears |
| `music` | `[[phrase, mood], ...]`, first at 0: mystery, mystery2, bright, sad, tension, upbeat, desi |
| `major_from` | Only without `music`: phrase where the music turns bright |
| `scenes` | `id` (function in scenes.js), `from` (phrase), `trans: "tear"` for a paper wipe, `source` strip text |
| `sfx` | `[phrase, delay in seconds, name]`; names are the files in `sounds/effects/` |
| `fast` | `true` for every long video: camera cuts, quick captions, beat music, see `references/long-format.md` |
| `format`, `chapters`, `hold` | Long videos, see `references/long-format.md` |

Adding or removing a phrase shifts every later index, also in scenes.js. Finish the script before the scenes.

## Requirements

ffmpeg, Node with Playwright and Chromium, Python with numpy and scipy (`requirements.txt`, `package.json`). Fonts are bundled (open licences). Python in a virtual environment: `PYTHON=/path/python ./make.sh ...`.

## Rules

- Use your own series name and number. Do not copy @noirvastories' handle, artwork, voice or script text.
- Real brands: names in plain type. Draw no logo from memory. If the user asks for the real logo or supplies it, put the file in `examples/<brand>/assets/` (Wikimedia Commons has most as SVG; look at it before use, note where it came from in SOURCES.md) and show it with `photo('logo.png', 500)` or, in one flat colour, `logo('logo.png', 300, '#fff')`. Tell the user it is the brand's trademark.
- Real people are shown as generic cartoon characters, not as a likeness.
- Do not imply the brand made or approved the video. Put the source on screen while a claim is spoken.
- Do not clone a real person's voice without their permission.
