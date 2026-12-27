// Optional mastering recipe for the private original Sound sessions.
// The shipped MP3s are build inputs. The game build makes no service calls.
import { readFileSync, mkdirSync } from 'node:fs'
import './lines.mjs'
import { execFileSync } from 'node:child_process'
const { clips, fx, tracks } = JSON.parse(readFileSync('src/media/cues.json'))
const out = 'docs/audio/'
for (const dir of ['voice', 'fx', 'score']) mkdirSync(out + dir, { recursive: true })
const ff = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args])
function master(src, start, end, path, filters, rate = 32000, channels = 1, bitrate = '72k') {
  const dur = end - start,
    fade = channels === 2 ? 0.25 : 0.023
  ff([
    '-ss',
    String(start),
    '-t',
    dur.toFixed(4),
    '-i',
    '.local/sound/' + src + '.wav',
    '-af',
    filters +
      ',afade=t=in:d=' +
      Math.min(0.008, fade) +
      ',afade=t=out:d=' +
      fade +
      ':st=' +
      (dur - fade).toFixed(4),
    '-ar',
    String(rate),
    '-ac',
    String(channels),
    ...(path.endsWith('.wav') ? [] : ['-c:a', 'libmp3lame', '-b:a', bitrate]),
    path,
  ])
}
const dialog = 'highpass=f=105,loudnorm=I=-17:LRA=7:TP=-1.8'
for (const [name, cue] of Object.entries(clips)) {
  master(cue.file, cue.in, cue.out, out + 'voice/' + name + '.mp3', dialog)
}
for (const [name, [src, start, end]] of Object.entries(fx)) {
  // Peak normalization retains the transient of a very short click.
  const dur = end - start
  const bytes = execFileSync(
    'ffmpeg',
    [
      '-v',
      'error',
      '-ss',
      String(start),
      '-t',
      dur.toFixed(4),
      '-i',
      '.local/sound/' + src + '.wav',
      '-ac',
      '1',
      '-ar',
      '32000',
      '-f',
      's16le',
      '-',
    ],
    { maxBuffer: 6e6 }
  )
  let peak = 1
  for (let i = 0; i < bytes.length; i += 2) peak = Math.max(peak, Math.abs(bytes.readInt16LE(i)))
  master(
    src,
    start,
    end,
    out + 'fx/' + name + '.mp3',
    'volume=' + (26000 / peak).toFixed(4),
    32000,
    1,
    '96k'
  )
}
for (const [name, [src, start, end]] of Object.entries(tracks)) {
  master(
    src,
    start,
    end,
    out + 'score/' + name + '.mp3',
    'loudnorm=I=-18:LRA=11:TP=-2',
    44100,
    2,
    name === 'hall' ? '96k' : '144k'
  )
}
master('desk', 0.14, 13.92, 'docs/media/voice-preview.wav', dialog, 44100, 1)
ff([
  '-i',
  'docs/media/voice-preview.wav',
  '-c:a',
  'libmp3lame',
  '-q:a',
  '2',
  'docs/media/voice-preview.mp3',
])
