# I Packed Myself

[![The rabbit, the suitcase and the worst connection in aviation](docs/media/cover.webp)](https://nearbycoder.github.io/i-packed-myself/play/)

[**Play in your browser**](https://nearbycoder.github.io/i-packed-myself/play/) · [Visit the terminal](https://nearbycoder.github.io/i-packed-myself/) · [Watch the 52-second trailer](https://nearbycoder.github.io/i-packed-myself/#cinema) · [Open the flight recorder](https://nearbycoder.github.io/i-packed-myself/stream/)

The Great Merlo tried to disappear at check-in. His top half did. His bottom half is still arguing with the zip.

Your matinee is 130 metres upstairs. Rock onto one corner, wind the hinge and let the lid hit the ground. Aim for the next belt. If you miss it, try to bite the brass end before you plummet back to Lost Property. The baggage agent is taking notes.

## Your first flight

Choose **Check in**. Hold **Space + D** together for about 0.7 seconds. Release both at **FULL**. On the first belt, try a slightly shorter wind to the right. On the second, reverse course.

| Action                         | Keyboard            | Mouse                                   | Touch                                    | Standard gamepad    |
| ------------------------------ | ------------------- | --------------------------------------- | ---------------------------------------- | ------------------- |
| Lean, roll or rotate in flight | A / D or ← / →      | Middle-drag to either side              | ◀ / ▶                                    | Left stick or D-pad |
| Wind and spring                | Hold Space, release | Hold left, aim beside the case, release | Hold Wind with a direction, release both | Hold A, release     |
| Bite an edge or brake          | Shift or S          | Right button                            | Snap                                     | B                   |
| Pause                          | Esc or P            | Pause icon                              | Pause icon                               | Start               |

The dots show where you'll go if you let go **now** and don't steer. The glove can turn the case in midair. A fresh snap gives you just over half a second to catch a brass end. Once you're hanging, hold the brake or wind again before you slip. A green vent light means more lift. At arrivals, pick a card with the same left and right controls, wind past the mark and release.

- **Four-ace act.** Land on the four side shelves with playing cards. Aces survive falls.
- **Priority baggage.** There's an express connection out of Security. It takes an extraordinary catch to earn that sticker.
- **Encore.** Try a different card at the barrier without repeating the climb.

[![A last-second catch on tray 37](docs/media/lip-save.webp)](https://nearbycoder.github.io/i-packed-myself/play/)

## Lose altitude with dignity

The departure board shows your current height, biggest drop between landings and number of lip saves. Pause for your claim tag, course records and instant replay. Replays cover up to the last ten seconds and can retain a big fall or a recent catch. Scrub the film or switch between 0.35×, 0.65× and full speed. It's silent. Your live case stays put.

Open the [flight recorder](https://nearbycoder.github.io/i-packed-myself/stream/) for a one-minute altitude chart and a printable summary alongside the player. See the [stream setup guide](docs/stream/README.md) and [download the scene kit](https://nearbycoder.github.io/i-packed-myself/media/stream-kit.zip) for the offline countdown, intermission and end screens.

## Saves, access and privacy

The player needs WebGL 2, WebAssembly and a recent browser. The signed-in passenger count is always zero. No microphone, camera or game server. No accounts, cookies or player tracking. This website counts visitors, page views and play clicks anonymously.

- A single local run saves during play and when you pause or leave. The save contains the actual motion, location, catches, declarations and ending state. Held controls disarm on pause. You can resume in free fall. There are no checkpoint teleports.
- The player reports when it can't write to browser storage. In that case keep the tab open. Clearing site data removes the save. Replays stay in memory for the current flight.
- English captions and handling tips start on. Settings offer larger captions, reduced motion, a switch for the flight guide, three graphics choices and independent music, voice and effects levels. The default motion setting follows your device on first use.
- The recorder gets read-only flight data from its own embedded player. All fonts, models, scripts, audio and images are local to the site, except the counter on its front page. The optional source and coffee links open external sites.

## Run or build locally

The checked-in [docs](docs/) directory is the complete static site, including the compiled [WebAssembly module](docs/play/packed.wasm). From the root of a checkout, run `npm run serve` and open [the local terminal](http://127.0.0.1:4776/) or [the player](http://127.0.0.1:4776/play/). This uses only Node's built-in HTTP server. A `file://` URL won't load the modules. Override the port with `PORT`.

For a source build use a Bash shell, Node.js with npm and [Blood 0.0.28](https://blood-lang.org/). The original release was built on Linux with Node 26.11.1. [The compiler wrapper](tools/blood.sh) looks in `~/.blood/toolchains/v0.0.28`, then `~/.blood/bin` and your PATH.

```sh
npm ci
npm run build
npm run serve
```

`npm run wasm` compiles the Blood package as a standalone release library for `wasm32-unknown-unknown` without SIMD. `npm run web` generates the memory layout and cue table, copies the pinned fonts and bundles the player and terminal with esbuild. The finished film, mastered audio, graphics and photos are versioned inputs. Rebuilding the game needs no model access, credentials or media generation.

GitHub Pages serves `main` from `/docs`. Other static hosts can serve the contents of that directory at any path with a trailing slash. Use the MIME types `application/wasm` and `text/vtt` and support HTTP byte ranges for the MP4s. For a fork, replace the public address in the metadata, claim tag, stream QR code and film end slate.

## Where the game lives

| Source                                  | Responsibility                                                                                                                                     |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [lib.blood](src/sim/lib.blood)          | Fixed 120 Hz integration, oriented hull and corner contacts, hinge impulse, traction, braking, grip, falling, progress and the playable card trick |
| [airport.blood](src/sim/airport.blood)  | The floor, 39 numbered landings, four side shelves and the service vent. Platform and fan phases depend on flight time.                            |
| [pockets.blood](src/sim/pockets.blood)  | Secondary physics for the contents of the suitcase                                                                                                 |
| [simulation.js](src/game/simulation.js) | Memory views over the Blood records, input calls and validation of serialized state                                                                |
| [Game presentation](src/game/)          | Three.js geometry, materials, rigging, lighting, camera, controls, PA direction, UI, saves and replays                                             |
| [Terminal](src/site/)                   | The departure board, inspection belt, media player and gallery                                                                                     |
| [Flight recorder](docs/stream/)         | Optional stream layout, local altitude history and chart export                                                                                    |

The action follows a curved path inside a 3D terminal. The two simulation axes are distance along that path and height. The camera follows the tangent, so left and right keep their meaning around the bend. The trajectory display asks Blood to release a copy of the case and simulate its future flight.

## Verify

```sh
npm run check
npm test
bash tools/blood.sh test --engine native
npx playwright install chromium
npm run verify
```

The full suite also needs the Chromium system dependencies, FFmpeg, FFprobe and unzip. For additional engines install the Playwright Firefox and WebKit browsers and their dependencies, then run `node tools/browser-check.mjs firefox webkit`. On a machine without accelerated WebGL, try `SOFTWARE_RENDERING=1` for the Chromium tests. Test servers bind only to the loopback interface and stop when the checks end.

- `npm test` runs the Blood tests and the Node simulation, save, replay, caption and timing checks.
- `npm run test:media` decodes both versions of the film, the standalone preview and every in-game cue. It also checks captions, art, the stream ZIP and relative page links.
- `npm run test:browser` checks the site and player at desktop, portrait and landscape sizes, including real-time controls, audio, seeking, captions, accessibility scans, downloads and failure recovery.
- `npm run test:routes` plays the standard climb and four-ace act with keyboard, pointer, emulated two-touch input and a simulated standard gamepad. The other runs cover the express connection, a 124-metre fall and the last-second save that prevents it.
- To test a deployed build, set `BASE_URL` to its public site root, including the final slash, for the two browser commands.

The [input recordings](tests/runs/) contain only `[duration in ticks, direction, wind, snap]`. The route driver advances a controlled browser frame clock and dispatches the buttons. It checks every landing against a second instance of the compiled module and compares the final save. The route driver never supplies positions, checkpoint resets or forces to the player.

## Film, art and audio

[1080p MP4](https://nearbycoder.github.io/i-packed-myself/media/trailer.mp4) · [720p MP4](https://nearbycoder.github.io/i-packed-myself/media/trailer-720.mp4) · [English VTT](docs/media/trailer.en.vtt) · [Cover](docs/media/cover.jpg) · [PA preview](https://nearbycoder.github.io/i-packed-myself/media/voice-preview.mp3) · [Transcript](docs/media/voice-preview.txt)

The trailer uses actual browser runs. The [edit list](tools/film/cuts.mjs) names the source tape and frame timing for each cut, including the rewind and the slow-motion save. Optional `npm run capture` records 1,560 frames to `.local/film/` with Chromium. Allow about 1 GB of free space. Set `FORCE=1` to recapture existing frames. `npm run film` then encodes both MP4s with FFmpeg, libx264 and the drawtext filter. It reuses the embedded sound mix when the original production WAV is absent. GPU output, codecs and fonts can affect frame-level reproduction.

See [credits, provenance and third-party notices](NOTICE.md), [art prompts](reference/ART.md) and [sound direction](reference/original-audio.json). The original code is [MIT licensed](LICENSE). Original media is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) where rights apply. You can stream your run with the game music on.
