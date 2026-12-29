# tiktok-video-style-skill-pack

## Brand Kahani: poora skill pack

Kisi bhi brand ki Urdu kahani, paper cut-out animation mein: **short video, long YouTube video, thumbnail, script aur sounds.**

![Nike short ke tamam scenes](screenshots/nike.jpg)

| Thumbnails | | |
|---|---|---|
| ![](screenshots/thumbnails/zara.jpg) | ![](screenshots/thumbnails/nike.jpg) | ![](screenshots/thumbnails/adidas-puma.jpg) |

## Install

**Claude app:** `brand-kahani.zip` ko Claude ki settings mein skill ke taur par upload karein (zip `./pack.sh` se banti hai). Phir likhein: "Bata ki brand kahani banao".

**Claude Code:**

    /plugin marketplace add fahadkhan9412/tiktok-video-style-skill-pack
    /plugin install brand-kahani@brand-kahani-pack

**Koi aur AI (Codex, Cursor waghera):** repo ka folder kholein aur likhein: "AGENTS.md parho aur Bata ki short video banao". AI ko commands chalane aur tasveer dekhne ki ijazat honi chahiye.

**Khud chalana ho:** ffmpeg, Node aur Python chahiye.

    pip install -r requirements.txt
    npm install && npx playwright install chromium
    ./new.sh short bata
    ./preview.sh examples/bata
    ./make.sh examples/bata voice.mp3

## Pack mein kya hai

| Cheez | Kahan |
|---|---|
| Poora tareeqa | `SKILL.md` |
| Alag alag skills: short, long, thumbnail, script, sound | `skills/` |
| Script ka formula | `references/script-formula.md` |
| Style, rang, layout | `references/style-bible.md` |
| Coding guide, screenshots ke saath | `references/coding-guide.md` |
| Thumbnail guide, 5 designs | `references/thumbnails.md` |
| Long video guide | `references/long-format.md` |
| Awaaz, music, effects guide | `references/voice-and-sound.md` |
| 21 characters | `engine/cast.js`, [tasveer](screenshots/characters.jpg) |
| 28 objects | `engine/props.js`, [tasveer](screenshots/props.jpg) |
| Tayyar scenes | `engine/kit.js` |
| 22 sound effects, 7 background music | `sounds/` |
| Khali templates (short, long) | `templates/` |
| Sample videos ka poora code aur awaaz | `examples/zara`, `examples/nike`, `examples/adidas-puma-long`, `examples/louis-vuitton-long` (10 minute, English) |

**Awaaz:** emotion wali awaaz ke liye apni recording ya ElevenLabs jaisi service ka mp3 dein. `scripts/free_voice.py` ki muft awaaz sirf draft ke liye hai.

**Logo:** brand ka logo ya photo lagani ho to `examples/<brand>/assets/` mein rakhein (logo brand ka trademark hota hai).
