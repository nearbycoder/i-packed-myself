import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import assert from 'node:assert/strict'
import { lines } from '../src/game/lines.js'
import { fps, frames, seconds } from './film/cuts.mjs'

function probe(file) {
  return JSON.parse(
    execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file])
  )
}
function decode(file) {
  execFileSync('ffmpeg', ['-threads', '3', '-v', 'error', '-xerror', '-i', file, '-f', 'null', '-'])
}
for (const mobile of [false, true]) {
  const movie = 'docs/media/' + (mobile ? 'trailer-720.mp4' : 'trailer.mp4'),
    binary = readFileSync(movie)
  const { streams, format } = probe(movie)
  const [video, sound, cc] = streams
  assert.equal(video.codec_name, 'h264')
  assert.equal(video.pix_fmt, 'yuv420p')
  assert.equal(video.avg_frame_rate, fps + '/1')
  assert.equal(+video.nb_frames, frames)
  assert.equal(+format.duration, seconds)
  assert.equal(video.width, mobile ? 1280 : 1920)
  assert.equal(video.height, mobile ? 720 : 1080)
  assert.equal(sound.codec_name, 'aac')
  assert.equal(sound.channels, 2)
  assert.ok(Math.abs(sound.duration - seconds) < 0.15)
  assert.ok(binary.indexOf('moov') > 0 && binary.indexOf('moov') < binary.indexOf('mdat'))
  assert.equal(cc.codec_name, 'mov_text')
  assert.equal(cc.tags.language, 'eng')
  if (mobile) assert.ok(+format.bit_rate < 2600000)
  decode(movie)
}
let previous = 0
const cues = readFileSync('docs/media/trailer.en.vtt', 'utf8').trim().split(/\n\n/)
assert.equal(cues.shift(), 'WEBVTT')
const stamp = (s) => s.split(':').reduce((sum, n) => 60 * sum + Number(n), 0)
for (const cue of cues) {
  const [line, ...caption] = cue.split('\n')
  const parts = line.split(' ')
  assert.equal(parts[1], '-->')
  const begin = stamp(parts[0]),
    end = stamp(parts[2])
  assert.ok(begin >= previous && end > begin && end <= seconds)
  assert.ok(caption.length && caption.length <= 2)
  previous = end
}
assert.equal(cues.length, 21)
const { clips, fx, tracks } = JSON.parse(readFileSync('src/media/cues.json'))
for (const [section, assets] of Object.entries({ voice: clips, fx, score: tracks })) {
  for (const [name, cue] of Object.entries(assets)) {
    const file = 'docs/audio/' + section + '/' + name + '.mp3'
    const expected = section === 'voice' ? cue.out - cue.in : cue[2] - cue[1]
    assert.ok(Math.abs(probe(file).format.duration - expected) < 0.14, file)
    if (section === 'voice') assert.deepEqual(lines[name], [cue.character, cue.text, +expected.toFixed(2)])
    decode(file)
  }
}
for (const ext of ['wav', 'mp3']) {
  const path = 'docs/media/voice-preview.' + ext
  assert.ok(Math.abs(probe(path).format.duration - 13.78) < 0.095)
  decode(path)
}
assert.match(readFileSync('docs/media/voice-preview.txt', 'utf8'), /visible from space/)
for (const file of [
  'cover.jpg',
  'cover.webp',
  'safety.webp',
  'portrait.webp',
  'final-call.webp',
  'check-in.webp',
  'lost-property.webp',
  'security.webp',
  'air-mail.webp',
  'flight-deck.webp',
  'lip-save.webp',
  'stream.webp',
]) {
  const [image] = probe('docs/media/' + file).streams
  assert.ok(image.width >= 1000 && image.height >= 700)
  if (!['safety.webp', 'portrait.webp'].includes(file)) assert.equal(image.width * 9, image.height * 16)
}
execFileSync('unzip', ['-tq', 'docs/media/stream-kit.zip'])
for (const path of ['docs/index.html', 'docs/play/index.html', 'docs/stream/index.html']) {
  const html = readFileSync(path, 'utf8')
  for (const match of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    const ref = match[1]
    if (ref.startsWith('#') || ref.startsWith('https:')) continue
    const local = ref.split('?')[0].split('#')[0]
    assert.ok(existsSync(resolve(dirname(path), local)), 'Missing ' + ref + ' in ' + path)
  }
}
console.log(
  'Decoded ' +
    seconds +
    's film in 1080p and 720p with ' +
    cues.length +
    ' captions, ' +
    Object.keys(clips).length +
    ' lines, ' +
    Object.keys(fx).length +
    ' effects, ' +
    Object.keys(tracks).length +
    ' music/ambience tracks. Art, voice preview, kit and links verified.'
)
