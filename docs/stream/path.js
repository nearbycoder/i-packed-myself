// Same painter for the live instrument and the souvenir chart. The
// recorder holds one minute of samples. Pauses take no space on paper.
const navy = '#09283c',
  teal = '#007080',
  red = '#bf391e',
  cream = '#fff1cf',
  gold = '#ffbd33'
const mono = '"IBM Plex Mono",monospace'
const face = '"Barlow Condensed",sans-serif'

function line(c, x, y, u, v, color, size) {
  c.strokeStyle = color
  c.lineWidth = size
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(u, v)
  c.stroke()
}

export function chart(c, w, h, points, print = false) {
  c.save()
  c.fillStyle = cream
  c.fillRect(0, 0, w, h)
  const measured = print || (w >= 177 && h >= 81)
  const size = print ? 23 : Math.min(18, Math.max(10, w * 0.043))
  const margin = measured ? size * 1.05 : 4
  const left = measured ? size * 3.05 : 5,
    right = w - margin,
    top = margin,
    bottom = h - margin
  const width = right - left,
    height = bottom - top
  const t0 = (points.at(-1)?.t ?? 0) - 60
  const X = (p) => left + (width * (p.t - t0)) / 60
  const Y = (p) => bottom - Math.max(0, Math.min(1, p.h / 140)) * height
  const sw = print ? 1.7 : 1
  c.lineCap = 'round'
  c.lineJoin = 'round'
  for (let col = 0; col <= 12; col++) {
    const x = left + (col * width) / 12
    line(c, x, top, x, bottom, col % 3 ? '#18444119' : '#18444138', sw)
  }
  c.textAlign = 'right'
  c.textBaseline = 'middle'
  c.font = '600 ' + size + 'px ' + mono
  for (let k = 0; k <= 140; k += 10) {
    const y = Y({ h: k })
    const major = k === 0 || k === 130
    line(c, left, y, right, y, major ? '#1a473d55' : '#1a473d1d', sw)
  }
  if (measured) line(c, left, Y({ h: 65 }), right, Y({ h: 65 }), '#1a473d55', sw)
  if (measured)
    for (const h of [0, 65, 130]) {
      c.fillStyle = '#36594f'
      c.fillText(String(h), left - 0.64 * size, Y({ h }))
    }
  if (points.length) {
    c.save()
    c.beginPath()
    c.rect(left - 1, top - 1, width + 2, height + 2)
    c.clip()
    const fill = c.createLinearGradient(0, top, 0, bottom)
    fill.addColorStop(0, '#0b9c9448')
    fill.addColorStop(1, '#008b8305')
    c.fillStyle = fill
    c.beginPath()
    c.moveTo(X(points[0]), bottom)
    for (const p of points) c.lineTo(X(p), Y(p))
    c.lineTo(X(points.at(-1)), bottom)
    c.closePath()
    c.fill()
    const weight = Math.max(1.6, Math.min(6, w * 0.009))
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const falling = b.h - a.h < -Math.max(0.35, 4 * (b.t - a.t))
      line(c, X(a), Y(a), X(b), Y(b), falling ? red : teal, weight)
    }
    c.restore()
    const dot = (p, r, ink) => {
      c.beginPath()
      c.arc(X(p), Y(p), r, 0, Math.PI * 2)
      c.fillStyle = ink
      c.fill()
      c.lineWidth = weight * 0.56
      c.strokeStyle = navy
      c.stroke()
    }
    for (const p of points) if (p.save && X(p) >= left) dot(p, weight * 1.52, gold)
    dot(points.at(-1), Math.min(margin * 0.7, weight * 1.95), navy)
  }
  c.restore()
}

async function fonts() {
  const names = ['900 100px ' + face, 'italic 900 100px ' + face, '600 24px ' + mono]
  await Promise.all(names.map((font) => document.fonts.load(font)))
}

function recordTitle(c, x, y, ink, title, size, max) {
  c.fillStyle = ink
  c.font = '600 ' + size + 'px ' + mono
  c.fillText(title, x, y, max)
}
function stat(c, x, title, n, color) {
  recordTitle(c, x, 793, navy, title, 23, 275)
  c.fillStyle = color
  c.font = '900 67px ' + face
  c.fillText(n, x, 862, 275)
}

export async function souvenir(flight, points, remark) {
  await fonts()
  const code = document.querySelector('#camera img')
  await code.decode()
  const paper = document.createElement('canvas')
  paper.width = 1600
  paper.height = 900
  const c = paper.getContext('2d')
  c.fillStyle = navy
  c.fillRect(0, 0, 1600, 900)
  c.fillStyle = cream
  c.fillRect(16, 16, 1568, 868)
  c.fillStyle = navy
  c.fillRect(16, 16, 1568, 185)
  c.textAlign = 'left'
  c.textBaseline = 'alphabetic'
  recordTitle(c, 56, 56, gold, 'ENCORE AIR     /     FLIGHT RECORDER     /     EA 001', 24)
  c.font = 'italic 900 110px ' + face
  c.fillStyle = cream
  c.fillText('I PACKED MYSELF', 50, 163)
  c.fillStyle = gold
  c.font = '900 80px ' + face
  c.textAlign = 'right'
  c.fillText(flight.height.toFixed(1) + ' m', 1542, 129)
  recordTitle(c, 1540, 167, cream, 'ALTITUDE', 21)
  c.textAlign = 'left'
  recordTitle(c, 55, 258, teal, flight.zone.toUpperCase(), 25, 555)
  c.textAlign = 'right'
  recordTitle(c, 1101, 258, teal, 'LAST 60 S   /   METRES', 23)
  c.textAlign = 'left'
  c.save()
  c.translate(28, 272)
  chart(c, 1092, 383, points, true)
  c.restore()
  recordTitle(c, 101, 698, navy, '−60 s', 22)
  recordTitle(c, 585, 698, navy, '−30', 22)
  recordTitle(c, 1042, 698, navy, 'NOW', 22)
  line(c, 56, 735, 1100, 735, navy, 3)
  stat(c, 56, 'PEAK', flight.peak.toFixed(1) + ' m', navy)
  stat(c, 413, 'BIGGEST DROP', flight.loss.toFixed(1) + ' m', red)
  stat(c, 819, 'SAVES', String(flight.saves).padStart(2, '0'), teal)
  c.setLineDash([11, 10])
  line(c, 1142, 221, 1142, 859, '#38606b', 3)
  c.setLineDash([])
  c.textAlign = 'center'
  recordTitle(c, 1363, 266, red, 'BAGGAGE REPORT', 25)
  c.fillStyle = navy
  c.font = 'italic 900 48px ' + face
  const parts = remark.split(' ')
  const rows = ['']
  for (const word of parts) {
    const proposal = (rows.at(-1) + ' ' + word).trim()
    if (c.measureText(proposal).width <= 377) rows[rows.length - 1] = proposal
    else rows.push(word)
  }
  const center = 362
  rows.forEach((row, k) => c.fillText(row, 1363, center + (k - (rows.length - 1) / 2) * 47, 384))
  c.imageSmoothingEnabled = false
  c.drawImage(code, 1199, 448, 328, 328)
  c.fillStyle = navy
  c.font = 'italic 900 49px ' + face
  c.fillText('SCAN TO PLAY', 1363, 818)
  recordTitle(c, 1363, 854, teal, 'NEARBYCODER', 20)
  return new Promise((resolve, reject) =>
    paper.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG unavailable'))), 'image/png'),
  )
}
