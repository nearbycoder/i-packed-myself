# Encore Air flight recorder

Open `/stream/` on the same site as the game. Capture the browser window and its audio. Click in the game to play with your usual controls.

The recorder draws your altitude in metres for the last minute of active play. Red shows a fast descent, yellow dots mark emergency saves and the dark dot marks your current altitude. The largest drop and highest point come from the game, even if they happened earlier. Resuming a saved game brings those records back. The line begins when you open the recorder.

## Make a show of it

- Leave the boarding pass visible so viewers can scan to play. It also fits a 16∶9 camera source. Open **Stream setup** to see its current size in CSS pixels. At 1920 × 1080 it measures about 324 × 182.
- In setup, move the recorder to the other side or switch off the commentary. Narrow windows keep a compact altitude strip. Open **Plain player** to play without it.
- After a big fall, pause and choose **Save chart** for a 1600 × 900 PNG. On small displays the same button is in setup. The recorder freezes the line during replays and breaks.
- Download the **Stream kit** for the three 1080p scenes and the offline countdown. Pause the game before changing scenes.

The recorder never requests camera or microphone access. It holds the recent graph in memory, remembers the two display preferences in local browser storage where permitted and does not change game saves.

## Implementation

The embedded player at `../play/?broadcast=1` sends one-way messages to a parent on the same origin. The recorder checks the origin, sending frame, schema, mode and numeric fields. It sends no commands to the player.

```js
{
  type: 'ipm:flight',
  v: 1,
  mode: 'game',
  height: 42.4,
  peak: 56.8,
  loss: 14.4,
  saves: 1,
  zone: '03 / LOST PROPERTY'
}
```

Modes include `menu`, `game`, `paused`, `replay` and `end`. The game sends updates about five times per second and at mode changes.

The code printed on the boarding pass and shared graph points to the original public game. When publishing your own fork, regenerate it from this directory with your own player address.

```sh
qrencode -t PNG -l M -s 10 -m 4 --foreground=08283c --background=fff1cf -o boarding.png https://nearbycoder.github.io/i-packed-myself/play/
```

The page uses the fonts bundled with the game. The recorder and print view use the Canvas API and need no third-party libraries.
