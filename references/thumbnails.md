# Thumbnails and covers

`node scripts/thumbnail.mjs examples/<b>/thumbnail.json examples/<b>/thumbnail` writes `thumbnail.jpg` (1280x720, YouTube, under 2 MB) and `thumbnail-cover.jpg` (1080x1920, TikTok/Reels/Shorts). `make.sh` does it by itself when `thumbnail.json` exists. All results: `screenshots/thumbnails/`.

## Choose by the story's strongest question
| Template | Use for | Fields | Picture |
|---|---|---|---|
| `versus` | rivalry | `left`, `right`: `{name, who, o}`; `ca`, `cb` colours | ![](../screenshots/thumbnails/adidas-puma.jpg) |
| `price` | a shocking number | `price`, `prop`, `who`, `bg` | ![](../screenshots/thumbnails/nike.jpg) |
| `secret` | a hidden fact | `prop` (shown as a dark shape), `who` | ![](../screenshots/thumbnails/zara.jpg) |
| `growth` | small to huge | `prop`, `from`, `to` | ![](../screenshots/thumbnails/growth-example.jpg) |
| `place` | link to a city or country | `name`, `prop`, `who`, `who2` | ![](../screenshots/thumbnails/place-example.jpg) |

```json
{"template":"price","episode":2,"prop":"shoe","args":["#d62839"],"price":"$35","who":"student",
 "words":[["صرف",0],["35",1],["ڈالر؟",0]],
 "cover":{"words":[["35",1],["ڈالر؟",0]]}}
```
- `words`: `[text, red?]`. `who` = a CAST name, `prop` = a PROPS name, `args` = its options, `o` = character options.
- `photo`: a picture from the episode's `assets/` in place of `prop`; `pw` its width, `ps` scale.
- `cover` or `wide`: different values for one format. `only`: `"long"` or `"short"`.
- Another design: add a function to `THUMBS` in `engine/thumbs.js`, using the calls in `coding-guide.md`.

## Rules
1. 2-4 words, one or two red. Not the video title again: the title explains, the thumbnail asks.
2. One face with a clear feeling (`mood:'o'` or `'angry'`), eyes towards the object. One object. One number at most.
3. Text at the top. Keep the bottom right corner free on YouTube (the time sits there), and the bottom quarter of the cover free.
4. **Look at it small**: shrink to 168 px wide. If the words or the feeling are gone, use fewer words and a bigger face.
5. It must be true: the number, name or place has to be in the video, with a source.
6. Offer 2-3 different templates, not three colours of one.
