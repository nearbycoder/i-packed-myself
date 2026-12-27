// Edit the dry studio takes into a single final announcement, then mix the
// original score and sync spring, roller, catch and impact Foley to the cut.
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { seconds } from './cuts.mjs'
const ff = (...args) => execFileSync('ffmpeg', ['-y', '-v', 'error', '-threads', '3', ...args])
mkdirSync('.local/film', { recursive: true })
const args = [],
  filters = [],
  streams = []
const dry = '.local/sound/'
let id = 0
function stem(path, at, filter = '', start = 0, end = 0) {
  const name = 'a' + id
  args.push('-i', path)
  const trim = end ? 'atrim=start=' + start + ':end=' + end + ',asetpts=PTS-STARTPTS,' : ''
  const offset = Math.round(at * 1000)
  filters.push(
    '[' +
      id +
      ':a]' +
      trim +
      filter +
      ',aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,adelay=' +
      offset +
      ':all=1[' +
      name +
      ']'
  )
  streams.push('[' + name + ']')
  id++
}
function pa(path, at, start, end) {
  const dur = (end - start).toFixed(2)
  stem(
    dry + path + '.wav',
    at,
    'highpass=f=208,lowpass=f=7200,equalizer=f=2300:width_type=o:width=1.4:g=1.5,loudnorm=I=-17.2:LRA=8:TP=-2,afade=in:d=0.018,afade=out:st=' +
      (dur - 0.04).toFixed(2) +
      ':d=0.04',
    start,
    end
  )
}
pa('trailerVO', 0.44, 0.15, 3.78)
pa('trailerVO', 4.09, 4.06, 10.99)
pa('departure', 10.94, 5.07, 9.88)
pa('departure', 15.52, 10.24, 14.88)
pa('departure', 24.02, 15.92, 18.87)
pa('trailerVO', 27.52, 25.18, 31.53)
pa('trailerVO', 34.24, 32.25, 36.76)
pa('trailerVO', 38.83, 37.37, 42.07)
pa('departure', 43.96, 0.16, 4.14)
const musicFx =
  "loudnorm=I=-20:LRA=12:TP=-2,volume='if(lt(t,19.9),0.6,if(lt(t,27.52),1,if(lt(t,47.69),.5,1.18)))':eval=frame,afade=out:st=51.15:d=0.85"
stem(dry + 'trailerScore.wav', 0, musicFx)
function cue(name, at, gain, rate = 1, fx = 'anull') {
  stem(
    'docs/audio/fx/' + name + '.mp3',
    at,
    fx + ',asetrate=' + Math.round(32000 * rate) + ',volume=' + gain
  )
}
cue('flap', 0.13, 0.21, 1.72)
cue('ding', 0.05, 0.21, 1.06)
cue('spring', 3.91, 0.24, 1.78)
cue('pop', 4.5, 0.43, 1.13)
cue('cards', 4.69, 0.16, 1.36)
cue('thud', 5.68, 0.42, 1.12)
cue('latch', 6.15, 0.17, 1.25)
cue('pop', 6.42, 0.25, 1.29)
cue('gear', 7.17, 0.16, 1.37)
cue('crack', 7.7, 0.27, 0.88)
cue('thud', 8.82, 0.44, 0.94)
cue('ding', 9.28, 0.16, 1.39)
cue('swish', 9.91, 0.22, 1.43)
cue('wind', 11.43, 0.19, 1.09)
cue('pop', 12.15, 0.29, 1.04)
cue('jet', 13.19, 0.23, 1.14)
cue('spring', 15.35, 0.16, 1.68)
cue('thud', 16.78, 0.28, 0.92)
cue('roll', 17.47, 0.39, 1.16)
cue('squeak', 18.23, 0.29, 1.15)
cue('puff', 18.66, 0.35, 1.08)
cue('wind', 19.44, 0.14, 0.63)
cue('fall', 21.1, 0.42, 0.86)
cue('bang', 23.455, 0.93, 0.77)
cue('cards', 23.49, 0.46, 1.35)
cue('metal', 23.54, 0.31, 1.11)
cue('squeak', 24.06, 0.14, 1.25)
cue('swish', 26.73, 0.39, 1.31, 'areverse')
cue('flap', 26.8, 0.17, 2.5, 'areverse')
cue('roll', 28.93, 0.27, 0.91)
cue('snap', 30.84, 0.58, 0.89)
cue('bite', 30.86, 0.52, 0.86)
cue('ding', 31.04, 0.52, 1.37)
cue('spring', 32.16, 0.22, 0.91)
cue('pop', 34.05, 0.47, 0.89)
cue('clap', 34.05, 0.35, 1.14, 'afade=out:st=2.5:d=1.4')
cue('thud', 35.89, 0.44, 0.88)
cue('pop', 37.59, 0.3, 1.08)
cue('ding', 39.85, 0.24, 0.81)
cue('latch', 42.02, 0.24, 1.02)
cue('spring', 42.85, 0.16, 1.39)
cue('magic', 43.55, 0.39, 1.06)
cue('flap', 45.71, 0.19, 2.04)
filters.push(
  streams.join('') +
    'amix=inputs=' +
    streams.length +
    ':normalize=0:dropout_transition=0,alimiter=limit=0.93:attack=5:release=90:level=0:latency=1,atrim=duration=' +
    seconds +
    '[bus]'
)
ff(
  ...args,
  '-filter_complex_threads',
  '4',
  '-filter_complex',
  filters.join(';'),
  '-map',
  '[bus]',
  '-ar',
  '48000',
  '-c:a',
  'pcm_s24le',
  '.local/film/mixed.wav'
)
ff(
  '-i',
  '.local/film/mixed.wav',
  '-af',
  'loudnorm=I=-15.2:LRA=11:TP=-1.3',
  '-ar',
  '48000',
  '-c:a',
  'pcm_s24le',
  '.local/film/print.wav'
)
