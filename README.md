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
| `references/long-format.md` | Long YouTube videos (16:9) ka tareeqa |
| `examples/adidas-puma-long/` | Long format ki 2 minute ki misaal: `./make.sh examples/adidas-puma-long` |
| `examples/nike/` | Nike short |
| `examples/zara/` | Poori misaal: script, scenes, awaaz, sources (`final.mp4` `make.sh` se banti hai) |

**Awaaz:** draft ke liye muft Urdu awaaz (final video ke liye nahi) `scripts/free_voice.py` se ban jati hai (model alag se download hota hai, dekhein `references/long-format.md`). Behtar awaaz ke liye text-to-speech service ya apni recording use karein: `./make.sh examples/<brand> voice.mp3`
