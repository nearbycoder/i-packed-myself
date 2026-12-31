# Credits, provenance and licenses

**I Packed Myself** is a project by nearbycoder, developed with OpenAI Codex. Merlo, Pip, the rabbit, the baggage agent, Encore Air and Elsewhere International are fictional. The scripts, world, character models and effects were created for this game.

## Permissions

- The original program, shaders, tools and web UI are available under the [MIT License](LICENSE).
- To the extent that rights apply, the original art, dialogue, music, recordings, gameplay captures, promotional film and caption text are released under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). For attribution, use “I Packed Myself by nearbycoder”, link to [the game](https://nearbycoder.github.io/i-packed-myself/) and the license, and identify changes.
- You may stream, record, review and monetize your own play, including the in-game music, and use the provided stream graphics. The [stream archive](docs/media/stream-kit.zip) includes the licenses, font notices and notes about its three original scenes. The optional recorder uses a locally generated QR code for the public player.
- Third-party code, fonts and notices remain under their respective licenses.

## How the work was made

The Blood package implements the suitcase, contacts, hinge, vents, motion of every platform, scoring and the ending. The art in the player is rendered live from meshes, procedural materials, applications of elementary geometry, rigging, lights and shaders in [src/game](src/game). The game uses its own characters, locations and narration. The website scanner is a separate Canvas illustration.

[OpenAI ImageGen](reference/ART.md) made the promotional painting, its phone adaptation and the three safety-card drawings. The same document records the prompts and links to the exported artwork. The studio kit includes its own art notes. The website's airport stills are actual frames of the game, including the frame in the streamer layout.

OpenAI Sound generated the original instrumental scores, environment, physical effects and synthetic English voice performances. The baggage agent and Merlo were cast separately. [Dialogue and cue sheet](src/media/cues.json) lists all 52 original lines, effects and the source intervals used in the player. [Sound direction](reference/original-audio.json) records the production prompts. [The mastering script](tools/audio.mjs) produced the game MP3s and preview. No generated session IDs, account data, voice references or signed state files are needed to run or rebuild the game.

The [launch film](docs/media/trailer.mp4) was assembled from recordings of normal browser inputs, a rendered split-flap title, the original cover and an end slate. It contains a real fall followed by a marked rewind and a slower recording of the rescue. It has its own narration and music and uses the game's effects. [Edit list](tools/film/cuts.mjs), [recording tool](tools/film/capture.mjs), [mix recipe](tools/film/mix.mjs), [encoder](tools/film/encode.mjs) and [English captions](docs/media/trailer.en.vtt) are included. The distributed film and mastered audio are source assets for the static release. Private synthesis sessions and outtakes are excluded.

## Distributed dependencies

| Component                                                               | Source and notice                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three.js 0.188.0, RoundedBoxGeometry, BufferGeometryUtils and Reflector | [Three.js](https://github.com/mrdoob/three.js) · [MIT license](docs/licenses/Three.js-MIT.txt)                                                                                                                                                    |
| Blood 0.0.28 runtime and standard library                               | [Blood](https://blood-lang.org/) · [MIT license](docs/licenses/Blood-MIT.txt) · [upstream third-party notices](docs/licenses/Blood-THIRD-PARTY-NOTICES.md) including musl and FDLIBM · [Unicode license](docs/licenses/Blood-UNICODE-LICENSE.txt) |
| Barlow and Barlow Condensed                                             | Barlow Project Authors · [Barlow OFL](docs/fonts/barlow-LICENSE.txt) · [Condensed OFL](docs/fonts/barlow-condensed-LICENSE.txt)                                                                                                                   |
| DM Sans                                                                 | DM Sans Project Authors · [SIL OFL](docs/fonts/dm-sans-LICENSE.txt)                                                                                                                                                                               |
| IBM Plex Mono                                                           | IBM Corp. · [SIL OFL](docs/fonts/ibm-plex-mono-LICENSE.txt)                                                                                                                                                                                       |

[Fontsource](https://fontsource.org/) distributes the local WOFF2 files. Each font ships with its full copyright and SIL Open Font License 1.1 text. All fonts and game media are served from the same static site.

Build and verification tools are separate installations. The lockfile pins esbuild, Playwright, axe-core, Prettier and Fontsource. FFmpeg and FFprobe are used for audio mastering, the trailer and media checks. The site does not load these tools, third-party embeds or external fonts at runtime. No accounts, cookies or player tracking. This website counts visitors, page views and play clicks anonymously.
