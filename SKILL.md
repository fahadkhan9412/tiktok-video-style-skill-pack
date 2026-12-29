---
name: brand-kahani
description: Make Urdu brand-story videos, either 60-110 second vertical shorts (9:16) or long YouTube videos (16:9, 2-10 minutes, with chapters, end screen and thumbnail), in a paper cut-out animation style with a "teen raaz" (three secrets) script, word-by-word Nastaliq captions, source strips, Urdu voice-over, music and sound effects. Use when the user asks for a brand kahani, brand story, "same style" TikTok/Reel, a long YouTube version, or a new episode about any brand (Zara, Nike, Bata, etc.), or wants only the script, voice settings or storyboard for one.
---

# Brand Kahani

Produces one finished MP4 per brand: 1080x1920 by default, or 1920x1080 for YouTube when story.json has `"format": "long"`. **For long videos read `references/long-format.md` first** and copy `examples/adidas-puma-long/`.

For shorts, `examples/zara/` is a complete working episode: copy it, then replace the story.

## Workflow

1. **Research.** Find 6-10 facts, each backed by a named source. Prefer a founder's hardship, a naming accident, a near-failure and a link to Pakistan. If sources disagree, say "کہتے ہیں" in the script or drop the fact. Never invent a number or quote.
2. **Script.** Follow `references/script-formula.md`. For 60 seconds, write about 125-140 Urdu words.
3. **story.json.** Copy `examples/zara/` to `examples/<brand>/` and fill in the fields below.
4. **scenes.js.** One draw function per scene, using the engine helpers. Follow `references/style-bible.md`.
5. **Preview before paying for voice.**
   `python scripts/draft_timing.py examples/<b>/story.json draft.json`
   `node scripts/render.mjs examples/<b> draft.json still:out/s 1.5,4,7.2`
   Look at every scene. Fix overlaps between headline, tracker, faces and captions.
6. **Voice.** See `references/voice-and-sound.md`. A free offline voice is available: `scripts/free_voice.py` (see `references/long-format.md`). Quote the price first. Generate the whole script as one take.
7. **Align.** `python scripts/align.py examples/<b>/story.json voice.mp3 timing.json`. Check the printed phrase times against the audio's pauses, or transcribe a few windows.
8. **Sound.** `python scripts/sound.py examples/<b>/story.json timing.json voice.mp3 mix.wav`
9. **Render and join.** `node scripts/render.mjs examples/<b> timing.json video.mp4`, then
   `ffmpeg -i video.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`
   Steps 7-9 in one command: `./make.sh examples/<b>`.
10. **Check.** Look at a contact sheet of the final file, its duration, and its loudness (target -14 LUFS).

## story.json

| Field | Meaning |
|---|---|
| `phrases` | Caption chunks in order, 2-6 words each. Everything is timed by phrase index. |
| `spoken` | Latin word on screen -> Urdu spelling the voice reads |
| `paragraph_after` | Phrase indexes followed by a longer pause |
| `raaz` | Phrase index of secret 1, 2, 3, then the phrase after which the tracker appears |
| `major_from` | Optional: phrase index where the music turns major. Default: 4 after the third secret |
| `scenes` | `id` (function in scenes.js), `from` (phrase index), `trans: "tear"` for a paper wipe, `source` strip text |
| `sfx` | `[phrase, delay, name]`: pop, whoosh, stamp, boom, ding, sparkle, buzz, train, roll |

Changing the phrase count shifts every index, including `T(n)` in scenes.js.

## Requirements

ffmpeg, Node with Playwright + Chromium, Python with numpy and scipy. Fonts are bundled (Noto Nastaliq Urdu, Archivo Black, Special Elite; all open licence).

## Rules

- Use your own series name and number. Do not copy @noirvastories' handle, artwork, voice or script text.
- Brand names are set in plain type. Add an official logo only if the user supplies it.
- Do not imply the brand made or approved the video.
