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

## Music and effects (made by `scripts/sound.py`, no licence needed)
- Plucked strings in a minor key, 88 bpm, turning major at the last reveal. Dips while the voice speaks.
- pop = object appears; whoosh = hard cut; tear = paper wipe; stamp = "no" or "closed"; boom = year or number; sparkle = envelope opens; ding = good reveal; roll = suspense.
- One effect per action, always quieter than the voice. Master at -14 LUFS.
