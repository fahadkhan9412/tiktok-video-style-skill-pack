# For any AI agent working in this folder

Read `SKILL.md` first: it is the full workflow and points to one reference per job. Then look at the pictures in `screenshots/`: they are the quality to match.

Setup: `pip install -r requirements.txt`, `npm install`, `npx playwright install chromium`, and ffmpeg.
Test: `./preview.sh templates/short` must write `templates/short/preview.jpg`, looking like `screenshots/template-short.jpg`.

    ./new.sh short|long <brand>            start an episode that already runs
    ./preview.sh examples/<brand>          check the files, put every scene on one picture
    ./make.sh examples/<brand> voice.mp3   finished video, chapters and thumbnails
    node scripts/thumbnail.mjs a.json out  thumbnail and cover only
    python scripts/export_sounds.py        write the sound library again
    node scripts/catalog.mjs               redraw the character and object sheets
    ./pack.sh                              one zip to upload as a Claude skill

You need to be able to run commands and view images. Without that you can still write the script, story.json and scenes.js, but say that nothing was rendered or checked.
