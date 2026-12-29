# Long format (YouTube, 16:9)

Set `"format": "long"` in story.json. Same paper cut-out look, captions, secrets, voice and sound as the short format, on a 1920x1080 canvas. Start with `./new.sh long <brand>`. Finished example: `examples/adidas-puma-long/` (2 min 7 s), every scene in `screenshots/adidas-puma-long.jpg`.

## Structure
| Part | 2 min sample | 8-10 min video |
|---|---|---|
| Cold open: the conflict in one breath | 0-10 s | 0-20 s |
| Promise: three secrets, the third is about the viewer | 10-17 s | 20-40 s |
| Chapters, each with a title card | 4 | 6-8, 60-90 s each |
| Secrets | one in chapters 2, 2 and 4 | at about 25%, 55% and 85% |
| Payoff, then a question for the comments | last 15 s | last 30 s |
| End screen (`hold`) | 7 s | 10-20 s |

- Words: about 145 a minute (both the Aryaveer voice and the free draft voice at pace 1.2). 8 minutes is about 1,150 words.
- Change the scene every 4-9 seconds, and the picture inside it on every phrase or two.
- End each chapter on an open question. Do not pad: more length needs more facts and sources (about 4 a minute).
- Build it chapter by chapter: preview stills for one chapter before writing the next scenes.

## Extra story.json fields
| Field | Meaning |
|---|---|
| `format` | `"long"` |
| `chapters` | `from` (phrase index of the card), `title` (Urdu, on screen), `en` (Roman text for the YouTube description) |
| `hold` | Silent seconds at the end for YouTube's end screen elements |
| `pace`, `gap`, `gap_paragraph` | Free voice only: slowness, pause after a sentence, pause after a paragraph |
| `say` | Free voice only: phrase index -> respelling, when a word is mispronounced |
| scene `nochip` | Hides the chapter tag in that scene |

`chapterCard(n, title, background, phraseIndex)` draws a title card. Thumbnail: `thumbnail.json`, see `thumbnails.md` (the sample uses the older `THUMB()` in scenes.js).

## English videos and script.txt (10 minute example: `examples/louis-vuitton-long/`)
`"lang": "en"` switches text to left-to-right, English fonts and an English chapter tag. For long videos write the story in one readable file instead of story.json:
- `script.txt`: `## Chapter | #colour | tear`, `[sceneId | source | tear]`, `! 0:WORD 0:*RED*` (headline words, with the phrase that pops them), then one phrase per line with sounds after `^` (`^pop,pop@.5`). A blank line is a longer pause.
- `meta.json`: title, lang, episode, hold, secrets and music by scene id.
- `scenes.src.js`: `const SCENES={...}`. Write `@scene.2` for phrase 2 of that scene, so adding lines never breaks the timing. Chapter cards are made for you.
- `python3 scripts/build_script.py examples/<brand>` writes story.json and scenes.js and lists scenes without a drawing. Never edit those two by hand.

English draft voice (timing only): `pip install sherpa-onnx==1.10.46` and the model folder `kokoro-multi-lang-v1_0` as the voice path of `free_voice.py`. 1,350 words came to 9 min 50 s at pace 1.09.

## Fast mode: always use it for long videos (`"fast": true` in story.json or meta.json)
The user found the first long version slow and boring next to the shorts. Measured: a scene lasted 6.8 s against 3.0 s in the Zara short, and 29% of the time the picture hardly moved, against 4%. Fast mode fixes this in the engine:
- The camera finds what is new in each phrase and jumps to it, then back to the wide shot: a new framing about every 2 s. Mark a scene `wide` when its art fills the screen (a vote, a row of things).
- Whip, slide and flash cuts between scenes, captions of 2 to 5 words, everything bounces on the beat.
- Music at 118 bpm with drums, bass and a tune, a break before each part, more and louder effects.

Still your job: scenes of 3 to 6 s, a new picture inside each, a game for the viewer (spot the fake, yes or no) and a 6 s recap in the middle, voice at about 160 words a minute, short gaps (`gap` .14, `gap_paragraph` .32).

## Layout (1920x1080)
- Floor line y=850. Headline Urdu y=104 size 104, years y=70 size 190. Caption y=934, source y=1036.
- Keep art between y=260 and y=850. Badge and chapter tag top left, tracker top right: headlines stay between x=450 and x=1500.
- Puppets: scale 0.7-0.76 for main people, 0.4-0.5 for crowds. Use the width: two sides, not one centre.

## Voice
- **Final videos, short or long: use the same emotional voice as the shorts** (elevenlabs_v4, preset "Mark", see `voice-and-sound.md`) or the user's own recording. Then `./make.sh examples/<b> voice.mp3`.
- Quote the price on the full script before building scenes. Seen: 3.68 credits for the Nike short, 6.9 for the 2 min sample. If the balance is short, say so and ask; do not quietly swap in the free voice.
- **Free voice: drafts only.** Piper `ur_PK-fasih-medium` (MIT licence) is offline and gives exact timing, but the user found it fake and without emotion. Use it to time and preview scenes. Respell weak words with `say`.
  `FREE_VOICE=/path/ur_PK-fasih-medium.onnx ./make.sh examples/<b>`
  Model: https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ur_PK-fasih-medium.tar.bz2

## Output
`final.mp4`, `chapters.txt` (paste into the YouTube description; starts at 00:00, each chapter 10 s or longer) and `thumbnail.jpg` (1280x720).
