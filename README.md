# Football Word Kit

Upload every file and folder here to the root of the GitHub repository (replacing the old index.html). GitHub Pages then serves it with offline install.

## Adding your own voice recordings
1. Record each line in "Recording list.csv" and save it with the file name from the first column.
2. Put male recordings in `audio/m/` and female recordings in `audio/f/`.
3. Add each file name, without `.mp3`, to the `AUD` lists at the bottom of `data.js`, for example `const AUD={m:["nice-to-meet-you"],f:[]};`
4. Change `fwk-v19` in `sw.js` to `fwk-v20` so phones download the new files.

Lines without a recording use the phone's built-in voice.

## What needs a Claude sign-in
Live conversation, the weekly league, squads, account saving and owner insights only work in the Claude version. On GitHub Pages they stay hidden, and everything else works.

The Game tab is a 3D penalty shoot-out built with three.js (MIT licence, see game3d/THREE-LICENSE.txt). On devices without 3D graphics it falls back to a simple 2D version. On GitHub Pages a real game controller plugged into the computer also works, using the browser's Gamepad API.

Voice: every word and sentence is recorded with an energetic American voice from ElevenLabs (audio/voice). The match commentary uses a sports commentator voice and the demo dialogues use a different voice for each speaker. The device voice is used only for anything without a recording.

The Game tab plays short penalty video clips made with ElevenLabs (game3d/clips): answer in time and you score, or the other team misses.
