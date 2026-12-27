import { execFileSync } from 'node:child_process'
import { existsSync, renameSync } from 'node:fs'
import { frames, fps, seconds } from './cuts.mjs'
const ff = (...args) =>
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'warning', ...args], { stdio: 'inherit' })
const dir = '.local/film/',
  audio = dir + 'print.wav'
const final = 'docs/media/trailer.mp4'
const stamp = (line, start, end) =>
  "drawtext=fontfile=docs/fonts/barlow-condensed-900-italic.woff2:text='" +
  line +
  "':fontsize=44:fontcolor=0xffc43e:box=1:boxcolor=0x08283c@0.96:boxborderw=14:x=w*0.5-tw/2:y=50:enable='between(n," +
  start +
  ',' +
  end +
  ")'"
if (!existsSync(audio) && !existsSync(final)) throw Error('No mastered trailer sound')
const filters = [
  'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=lanczos',
  'format=yuv420p',
  'hqdn3d=1.25:1.1:1.55:1.5',
  stamp('REWIND', 804, 842),
  stamp('SLOW MOTION', 843, 1110),
  'fade=in:st=0:d=0.24',
  'fade=out:st=51.47:d=0.53',
].join(',')
for (const mobile of [false, true]) {
  if (!mobile && process.argv.includes('--mobile')) continue
  const master = !mobile && existsSync(audio)
  const output = mobile ? 'docs/media/trailer-720.mp4' : final
  const grade = mobile ? filters + ',scale=1280:720:flags=lanczos' : filters
  ff(
    '-framerate',
    String(fps),
    '-i',
    dir + 'f%05d.jpg',
    '-i',
    master ? audio : final,
    '-i',
    'docs/media/trailer.en.vtt',
    '-map',
    '0:v',
    '-map',
    '1:a:0',
    '-map',
    '2:s:0',
    '-vf',
    grade,
    '-frames:v',
    String(frames),
    '-t',
    String(seconds),
    '-c:v',
    'libx264',
    '-threads',
    '8',
    '-profile:v',
    'high',
    '-level:v',
    mobile ? '3.1' : '4.1',
    '-pix_fmt',
    'yuv420p',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-preset',
    'slow',
    '-crf',
    mobile ? '20.5' : '21.5',
    '-maxrate',
    mobile ? '2050k' : '4600k',
    '-bufsize',
    mobile ? '3200k' : '8M',
    '-g',
    '60',
    '-keyint_min',
    '10',
    ...(master ? ['-c:a', 'aac', '-b:a', '176k', '-ar', '48000'] : ['-c:a', 'copy']),
    '-c:s',
    'mov_text',
    '-metadata:s:s:0',
    'language=eng',
    '-metadata:s:a:0',
    'language=eng',
    '-metadata',
    'title=I Packed Myself | Official Launch Trailer',
    '-metadata',
    'artist=nearbycoder',
    '-metadata',
    'comment=Captured from the browser game. Original music, voices and effects.',
    '-movflags',
    '+faststart',
    dir + 'final.mp4'
  )
  renameSync(dir + 'final.mp4', output)
}
