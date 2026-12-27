import { aceCount, timecode } from './manifest.js'

// Local claim ticket. Its decorative tear strip encodes only public run stats.
// There are deliberately no cookies, initials, machine IDs or timestamps.
export function claim(s) {
  const paper = '#fff0c9',
    ink = '#0a293d',
    red = '#b9331b',
    blue = '#007c8f',
    sun = '#ffc13a'
  const w = 1600,
    h = 900,
    c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  const block = (x, y, w, h, color, r = 0) => {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    ctx.fillStyle = color
    ctx.fill()
  }
  const dot = (x, y, r, color) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  }
  const print = (text, x, y, size, color = ink, font = 'head', width = 1500, align = 'left') => {
    const faces = {
      head: 'italic 900 ' + size + 'px "Barlow Condensed", sans-serif',
      plain: '900 ' + size + 'px "Barlow Condensed", sans-serif',
      body: '700 ' + size + 'px "DM Sans", sans-serif',
      mono: '600 ' + size + 'px "IBM Plex Mono", monospace',
      logo: 'italic 900 ' + size + 'px Barlow, sans-serif',
    }
    ctx.font = faces[font]
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    ctx.fillText(text, x, y, width)
  }
  block(0, 0, w, h, blue)
  ctx.save()
  ctx.translate(0, 390)
  ctx.rotate(-0.19)
  ;[ink, paper, sun, '#f45123'].forEach((col, i) => block(-240, i * 79, 2260, 81, col))
  ctx.restore()
  ctx.save()
  ctx.translate(800, 450)
  ctx.rotate(-0.043)
  ctx.translate(-800, -450)
  block(104, 111, 1400, 696, '#071d2c55', 44)
  block(97, 96, 1400, 696, paper, 44)
  ctx.save()
  ctx.clip()
  block(97, 96, 1400, 112, sun)
  block(97, 208, 1400, 12, '#fb5525')
  block(1170, 96, 327, 696, ink)
  for (let i = 0; i < 15; i++) block(99 + 76 * i, 755, 54, 40, sun)
  ctx.restore()
  for (let i = 0; i < 38; i++) block(1168, 112 + i * 18, 4, 10, '#7f9da6')
  dot(1170, 95, 24, blue)
  dot(1170, 795, 24, blue)
  dot(174, 154, 35, ink)
  ctx.save()
  ctx.translate(172, 154)
  ctx.scale(0.69, 0.69)
  ctx.rotate(0.117)
  ctx.fillStyle = sun
  ctx.fill(
    new Path2D(
      'M-41 5l23 -3 -18 -20 12 -1 27 15 27 -4q11 0 14 5 -2 4-12 5l-31 5-23 15h-9l13-13-16 1ZM-6 -8Q-25 -30 -18 -30q9-3 18 20M2 -10Q-5 -35 6 -33q8 3 3 21'
    )
  )
  ctx.restore()
  print('ENCORE AIR', 226, 155, 47, ink, 'logo', 315)
  print(
    s.express ? 'PRIORITY  /  EA 001' : 'BAGGAGE CLAIM  /  EA 001',
    1098,
    157,
    30,
    ink,
    'mono',
    509,
    'right'
  )
  const won = s.show > 0,
    long = s.loss >= 2
  const msg = won
    ? s.stamps === 15
      ? 'FOUR ACES. FULL HOUSE.'
      : 'ONE SOLD-OUT SEAT.'
    : long
      ? 'I FELL ' + s.loss.toFixed(1) + ' M.'
      : s.saves
        ? 'I BIT THE BELT.'
        : 'STILL IN TRANSIT.'
  const note = s.express
    ? 'Skipped security. Kindly do not mention this.'
    : won
      ? 'Contents received in person. All hugs accounted for.'
      : s.loss > 92
        ? 'My bag arrived before the rest of my bag.'
        : s.loss > 40
          ? 'I checked a magician. I received an accordion.'
          : long
            ? 'Please collect your dignity at the oversize counter.'
            : s.saves
              ? 'One small miracle. Weight in kilos pending.'
              : 'One magician. One rabbit. No room for trousers.'
  print(msg, 153, 337, 140, ink, 'head', 942)
  print(note, 162, 449, 39, red, 'body', 935)
  block(160, 506, 939, 3, '#c4a881')
  const stats = [
    ['PEAK', s.peak.toFixed(1) + ' M'],
    ['DROP', s.loss.toFixed(1) + ' M'],
    ['SAVES', s.saves],
    ['ACES', aceCount(s) + '/4'],
  ]
  stats.forEach(([name, value], i) => {
    const x = 160 + i * 238
    print(name, x, 557, 26, blue, 'mono', 202)
    print(String(value), x, 627, 73, ink, 'plain', 204)
  })
  print('I PACKED MYSELF    /    NEARBYCODER.GITHUB.IO/I-PACKED-MYSELF', 164, 708, 24, ink, 'mono', 936)
  const mid = 1334
  print('CLAIM STUB', mid, 166, 28, sun, 'mono', 245, 'center')
  print(won ? 'ARR' : 'BAG', mid, 279, 119, paper, 'head', 246, 'center')
  print(timecode(s.t), mid, 385, 45, paper, 'mono', 248, 'center')
  print(s.pops + (s.pops === 1 ? ' POP' : ' POPS'), mid, 447, 31, sun, 'mono', 248, 'center')
  const bars = String(s.pops * 731 + Math.round(10 * s.peak) + s.stamps * 107).padStart(6, '0')
  block(1218, 514, 230, 175, paper, 6)
  let at = 1234
  for (let i = 0; at < 1426; i++) {
    const width = 2 + 2 * ((+bars[i % bars.length] + i) % 4)
    block(at, 533, width, 98, ink)
    at += width + 3 + (i % 3)
  }
  print('EA ' + bars, mid, 658, 23, ink, 'mono', 195, 'center')
  print('KEEP THIS HALF', mid, 738, 22, paper, 'mono', 228, 'center')
  ctx.restore()
  return c
}
export function downloadTicket(s) {
  const picture = claim(s)
  const link = document.createElement('a')
  link.download = 'i-packed-myself-' + Math.round(s.loss) + 'm-claim.png'
  link.href = picture.toDataURL('image/png')
  document.body.append(link)
  link.click()
  link.remove()
}
