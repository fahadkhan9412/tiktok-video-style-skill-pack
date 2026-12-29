# tiktok-video-style-skill-pack

## Brand Kahani: all-in-one pack

**Claude ke saath:** is repo ki zip Claude mein skill ke taur par upload karein, phir likhein: "Nike ki brand kahani banao".

**Khud chalana ho:** ffmpeg, Node aur Python chahiye.

    pip install -r requirements.txt
    npm install && npx playwright install chromium
    ./make.sh examples/zara

| File | Kaam |
|---|---|
| `SKILL.md` | Poora tareeqa, step by step |
| `references/script-formula.md` | Script likhne ka formula |
| `references/style-bible.md` | Animation, rang, layout |
| `references/voice-and-sound.md` | Awaaz, raftaar, music, effects |
| `references/account-analysis.md` | @noirvastories ka analysis |
| `engine/` | Animation engine aur fonts |
| `scripts/` | Timing, sound aur render |
| `examples/zara/` | Poori misaal: script, scenes, awaaz, sources (`final.mp4` `make.sh` se banti hai) |

Nayi awaaz ke liye text-to-speech service chahiye; is pack mein awaaz banane wala tool nahi hai.
