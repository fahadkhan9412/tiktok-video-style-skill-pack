# Voice and sound

Measured by signal analysis and speech recognition, not by a human ear.

| | #56 NDURE | #62 Stylo | #38 LAMA |
|---|---|---|---|
| Words per minute, whole video (recogniser word counts, so slightly low) | about 120 | about 132 | about 129 |
| Words per minute while speaking | about 141 | about 154 | about 136 |
| Median pitch (music included) | 130 Hz | 147 Hz | 154 Hz |
| Loudness | -13.7 LUFS | -17.1 LUFS | -12.3 LUFS |

Pauses are mostly 0.3-0.7 s, and up to 0.9 s around reveals. #56 has one 2 s pause after "پہچان چھپی رہے".

## Voice
- Male, warm, storytelling; rises on questions, slows before a reveal.
- Used for Zara: Higgsfield `elevenlabs_v4`, preset "Mark" (`27c04473-84a9-4b60-a41f-c8e8458bd4f1`). Cost 4.14 credits for a 70 s take, trimmed to 62.6 s. It speaks faster than the reference (about 187 wpm while speaking), so for a calmer read write fewer words.
- Used for the Adidas/Puma long episode: ElevenLabs "Aryaveer - Cinematic Urdu Documentary" (Eleven v4), made by the user in their own account from `recording-script.txt`. 120 s for the full script, used uncut.
- Whenever the user has their own ElevenLabs account, hand them the script as plain text and let them send back the mp3.
- Write brand names in Urdu script for the voice. Blank line = longer pause; "..." = suspense.
- Do not clone the creator's voice.

## Music and effects (made in code by `scripts/soundkit.py`: no samples, no licence needed)
The whole library is in `sounds/` as mp3, to listen to or use in any editor. The scripts make the sounds themselves, so `sounds/` is not needed to build a video. After changing soundkit.py: `python scripts/export_sounds.py`.

| Effect | When |
|---|---|
| pop, click | an object appears / a small detail |
| whoosh, swoosh_up | something flies in (hard cuts get a whoosh by themselves) |
| tear, paper | paper wipe (automatic) / newspaper, letter, document |
| stamp, buzz, fail | "closed", "no" / mistake / sad ending |
| boom, heartbeat | year or big number / before a hard moment |
| roll, riser, clock | suspense before a reveal / waiting, time passing |
| ding, sparkle, win, cheer | good reveal / envelope opens / success / crowd |
| cash, camera, typewriter, train | money / fame / a name or letter being written / travel |

| Music mood | When |
|---|---|
| mystery, mystery2 | default; mystery2 for a change of chapter |
| sad | loss, closing, hunger |
| tension | fight, risk, just before the third secret |
| upbeat | growth, travel, success |
| desi | Pakistan or South Asia parts |
| bright | the payoff and the ending |

`"music":[[0,"mystery"],[11,"sad"],[23,"upbeat"],[31,"bright"]]`. Change mood 3-6 times in a short, at a scene start. All moods are 88 bpm and change cleanly.

- One effect per action, always quieter than the voice; music dips while the voice speaks. Master at -14 LUFS.
- A new effect: add `S['name']=...` in `soundkit.py`. A new mood: four bars of `(bass note, chord)` in `MOODS`.
- Popular songs are not included and must not be added without a licence.
