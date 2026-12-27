import {
  T,
  PI,
  TAU,
  box,
  cyl,
  disc,
  orb,
  mesh,
  pipe,
  ring,
  beam,
  group,
  plane,
  printed,
  bake,
  place,
  ink,
  orange,
  aqua,
  blue,
  honey,
  butter,
  enamel,
  brass,
  chrome,
  rubber,
  bulb,
  black,
  wool,
  violet,
  pigment,
  flat,
  clamp,
  lerp,
  ease,
  mix,
  lettering,
  rng,
  sign,
  imageTexture,
  world,
  shadow,
  hide,
} from './atelier.js'
import { logo, jet, palm, tower, bag, board } from './terminal.js'
import { topHat } from './case.js'

const steel = '#667b7e',
  bronze = '#ae703d',
  buff = '#f5d492',
  faded = '#bed6c9',
  coral = '#f06543'
const neon = flat('#86ffff'),
  glass = pigment('#296078', 0.24, 0.24),
  porcelain = pigment('#f6e1bf', 0.32, 0.13)
const baggage = [coral, aqua, '#b57955', honey, ink, '#973856', butter, blue]
const palette = [
  // altitude, sky, horizon, below, aerial haze, haze density, sun, sky intensity
  [0, '#218cbd', '#bee8e6', '#ffddb1', '#ffe4be', 0.017, '#ffe6c3', 0.85],
  [9, '#1b87bd', '#b8f2ef', '#ffc582', '#ffdfb3', 0.018, '#ffe9c2', 0.9],
  [16, '#066792', '#b8edef', '#f1b07e', '#fbcf9b', 0.029, '#ffe5b6', 0.8],
  [25, '#2385af', '#e4deda', '#ffd0a4', '#ffe2aa', 0.024, '#ffdbb2', 0.72],
  [33, '#ef8660', '#ffdfa6', '#ed7631', '#ffd6a7', 0.023, '#ffd19f', 0.72],
  [40, '#8666a9', '#fe9c69', '#a94348', '#e8a987', 0.027, '#ffd3c2', 0.71],
  [45, '#01506a', '#226977', '#102e4c', '#244361', 0.033, '#bcffff', 0.71],
  [54, '#07355c', '#126f97', '#0e4255', '#153c5e', 0.028, '#a6e1ff', 0.66],
  [61, '#149abd', '#8cdeec', '#f3d4a2', '#c6eff6', 0.021, '#ffffef', 1],
  [76, '#177dbe', '#80dbea', '#eff5e4', '#c5efef', 0.019, '#efefff', 0.91],
  [83, '#0d839a', '#87c4bc', '#ebb97b', '#e8b692', 0.026, '#ffe6bc', 0.91],
  [93, '#317aa0', '#fdc873', '#f49342', '#f8bc8a', 0.026, '#ffc286', 0.84],
  [99, '#087aba', '#98d9ee', '#ffe5c8', '#c9edf8', 0.015, '#f8f1ea', 0.87],
  [108, '#2c79ba', '#eececb', '#ffbc83', '#e9d9c1', 0.016, '#ffddad', 0.86],
  [117, '#64478f', '#feb480', '#f06e48', '#efa979', 0.019, '#ffb28c', 0.77],
  [126, '#76447e', '#ffae6f', '#da516e', '#ffad6b', 0.019, '#ffc493', 0.86],
  [130, '#3e8dbc', '#ffd593', '#fff1bf', '#fff0ca', 0.02, '#ffe3be', 0.92],
].map((row) => row.map((v) => (typeof v === 'string' ? new T.Color(v) : v)))

// Project a section of annular concrete or steel ribbon swept around a
// vertical axis. Each part has an actual underside and a rolled outer edge.
function arc(g, x, y, z, r, width, height, from, to, mat, n = 36) {
  const shape = new T.Shape()
  shape.absarc(0, 0, r + width * 0.5, from, to, false)
  const b = r - width * 0.5
  shape.lineTo(b * Math.cos(to), b * Math.sin(to))
  shape.absarc(0, 0, b, to, from, true)
  shape.closePath()
  const geometry = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: n })
  const o = mesh(g, geometry, mat, x, y - height / 2, z)
  o.rotation.x = -PI / 2
  return o
}
function lightstrip(g, x, y, z, w = 3.3, d = 0.22) {
  box(g, w, 0.144, d, steel, x, y, z)
  box(g, w - 0.17, 0.076, d + 0.024, bulb, x, y - 0.053, z)
}
function clock(g, x, y, z, r, color) {
  const root = group(g, x, y, z)
  disc(root, r, 0.24, color)
  disc(root, 0.912 * r, 0.26, enamel)
  for (let i = 0; i < 12; i++) {
    const tick = group(root)
    tick.rotation.z = (i * PI) / 6
    box(tick, r * 0.036, r * (i % 3 ? 0.122 : 0.214), 0.052, ink, 0, r * 0.73, 0.143)
  }
  for (const [a, l, col] of [
    [-PI * 0.58, 0.51, ink],
    [PI * 0.23, 0.748, orange],
  ]) {
    const hand = group(root)
    hand.rotation.z = a
    box(hand, r * 0.07, r * l, 0.065, col, 0, r * l * 0.44, 0.181)
  }
  disc(root, 0.082 * r, 0.054, brass, 0, 0, 0.23)
  return bake(root, false)
}
function tread(g, width, x, y, z, angle, paint, items) {
  const root = group(g, x, y, z)
  root.rotation.z = angle
  box(root, width, 0.62, 2.73, paint, 0, 0, 0, 0.125)
  box(root, width, 0.214, 2.47, steel, 0, 0.34, 0)
  box(root, width, 0.058, 2.78, bulb, 0, -0.114, 0)
  for (let j = -width / 2; j < width / 2; j += 2.3) {
    box(root, 0.067, 1.55, 0.067, chrome, j, 0.88, 1.32)
    box(root, 0.239, 0.23, 0.143, ink, j, -0.045, 1.34)
  }
  box(root, width, 0.057, 0.076, chrome, 0, 1.59, 1.32)
  box(root, width, 0.078, 0.116, chrome, 0, 1.02, 1.32)
  items.push({ root, width, items: [] })
  return root
}

function sorting(root, animators) {
  const hall = group(root)
  // The roof is a scissor truss inside a salmon-coloured service atrium.
  for (let i = -6; i <= 6; i++) {
    const x = 5.12 * i
    box(hall, 5.03, 17, 0.32, glass, x, 6.4, -19.4)
    box(hall, 0.108, 17, 0.5, steel, x, 6.4, -19.1)
    for (let k = 0; k < 6; k++) box(hall, 5.02, 0.083, 0.14, faded, x, 0.04 + k * 2.63, -19.05)
    box(hall, 0.156, 16, 0.21, steel, x, 6, -12)
    for (let k = 0; k < 3; k++) {
      const y = k * 6 - 1
      beam(hall, [x, y, -12], [x + 5.12, y + 5.8, -12], 0.127, enamel)
      beam(hall, [x, y + 5.8, -12], [x + 5.12, y, -12], 0.075, faded)
    }
    cyl(hall, 0.106, 14, chrome, x, 6.62, -9.06)
    cyl(hall, 0.083, 14, honey, x + 0.18, 6.62, -9.21)
    cyl(hall, 0.233, 2.52, chrome, x, -0.33, -9.11)
    if (i % 2 === 0) lightstrip(hall, x, 12.6, -8, 4.89)
  }
  for (let i = 0; i < 3; i++) {
    box(hall, 52, 0.566, 5.12, enamel, 0, i * 7.42 - 1.06, -12)
    box(hall, 52, 0.26, 0.172, coral, 0, i * 7.42 - 0.944, -9.36)
  }
  bake(hall, false)
  const tracks = []
  for (const [w, x, y, z, a, c] of [
    [45, -6, 1.82, -7.52, 0.21, coral],
    [42, 5, 6.5, -10.51, -0.19, aqua],
    [38, -9, 10.09, -7.2, 0.08, honey],
  ]) {
    const line = tread(root, w, x, y, z, a, c, tracks)
    bake(line, false)
    const t = tracks.at(-1)
    for (let j = 0; j < 10; j++) {
      const item = group(line)
      bag(item, 0, 0, 0, 1.16 + (j % 3) * 0.173, 0.82 - (j % 2) * 0.18, 0.76, baggage[j % 8])
      bake(item, false)
      t.items.push(item)
    }
  }
  board(root, -8.86, 3.48, -4.18, 'THE SORT', '02', 5.752)
  board(root, 10.2, 10.24, -5.21, 'TRANSFER', 'B', 5.642)
  animators.push((t) => {
    tracks.forEach(({ width, items }, i) =>
      items.forEach((item, j) => {
        const u = (((t * (i === 1 ? -0.054 : 0.044) + j / items.length) % 1) + 1) % 1
        item.position.set((u - 0.5) * width, 0.474, 0.227)
      })
    )
  })
}

function umbrella(g, x, y, z, size, col) {
  const root = group(g, x, y, z)
  root.rotation.z = 0.338
  root.scale.setScalar(size)
  cyl(root, 0.039, 2.37, bronze, 0, 0.112, 0)
  cyl(root, 0.125, 1.83, col, 0, 0, 0, 0.308, 10)
  pipe(
    root,
    [
      [0, 1.021, 0],
      [0, 1.421, 0],
      [0.236, 1.524, 0],
      [0.372, 1.38, 0],
      [0.332, 1.228, 0],
    ],
    0.056,
    hide
  )
  cyl(root, 0.195, 0.148, buff, 0, -0.15, 0)
}
function bicycle(g, x, y, z) {
  const root = group(g, x, y, z)
  for (let i of [-1, 1]) {
    ring(root, 0.707, 0.061, rubber, i * 1.097, 0, 0)
    ring(root, 0.654, 0.025, chrome, i * 1.097, 0, 0)
    for (let k = 0; k < 7; k++)
      box(root, 0.012, 1.296, 0.012, chrome, i * 1.097, 0, 0).rotation.z = (k * PI) / 7
    disc(root, 0.085, 0.079, chrome, i * 1.097, 0, 0.016)
  }
  pipe(
    root,
    [
      [-1.1, 0, 0.1],
      [-0.45, 0.895, 0.1],
      [0.755, 0.95, 0.1],
      [1.1, 0, 0.1],
    ],
    0.062,
    coral
  )
  beam(root, [-1.1, 0, 0.076], [0, 0, 0.08], 0.065, coral)
  beam(root, [0, 0, 0.08], [-0.54, 1.24, 0.08], 0.053, coral)
  beam(root, [0, 0, 0.08], [0.75, 0.932, 0.08], 0.048, coral)
  box(root, 0.56, 0.109, 0.21, hide, -0.58, 1.29, 0.08, 0.043)
  pipe(
    root,
    [
      [0.796, 0.942, 0],
      [0.57, 1.286, 0],
      [0.96, 1.34, 0],
      [0.91, 1.19, 0],
    ],
    0.05,
    chrome
  )
}
function piano(g, x, y, z) {
  const root = group(g, x, y, z)
  root.rotation.y = -0.26
  box(root, 3.38, 2.472, 1.188, ink, 0, 1.234, 0, 0.091)
  box(root, 3.452, 0.131, 1.231, black, 0, 2.343, 0, 0.056)
  box(root, 2.877, 0.866, 0.143, hide, 0, 1.786, 0.567, 0.067)
  for (const side of [-1, 1]) {
    box(root, 0.23, 1.623, 0.651, ink, 1.541 * side, 0.811, 0.725, 0.076)
    box(root, 0.26, 0.171, 0.68, brass, 1.541 * side, 0.1, 0.726, 0.054)
  }
  for (let i = 0; i < 28; i++) {
    box(root, 0.099, 0.134, 0.49, butter, (i - 13.5) * 0.101, 1.256, 0.77)
    if (![2, 6].includes(i % 7)) box(root, 0.06, 0.115, 0.253, ink, (i - 13) * 0.101, 1.359, 0.728)
  }
  sign(root, 'EBONY & SONS', 1.367, 0.279, 0, 1.75, 0.654, ink, honey, 0.811)
}
function lost(root) {
  const set = group(root)
  const rand = rng(365)
  box(set, 61, 17.1, 0.5, '#894027', 0, 6.4, -13.06)
  for (let i = -5; i <= 5; i++) {
    const x = i * 5.197
    box(set, 0.231, 16.85, 0.584, bronze, x - 2.51, 6.4, -9.908)
    for (let n = 0; n < 5; n++) {
      const y = -1.843 + n * 3.18
      box(set, 5.21, 0.197, 3.098, '#8e5530', x, y, -11.27)
      box(set, 5.19, 0.077, 0.15, brass, x, y + 0.058, -9.69)
      const key = (i * 4 + n + 37) % 7
      const article = group(set, x, y + 0.128, -10.834)
      if (key === 0) {
        bicycle(article, 0, 0.81, 0)
      } else if (key === 1) {
        box(article, 2.1, 1.309, 1.12, '#215e6d', 0.11, 0.56, 0, 0.178)
        for (let j = 0; j < 3; j++) umbrella(article, j * 0.63 - 0.652, 1.362, 0, 0.943, baggage[3 + j])
      } else if (key === 2) {
        const big = topHat(article, 0.16, 0.091, 0.12, 4.92)
        big.rotation.z = 0.163
        for (let k = 0; k < 2; k++)
          orb(article, 0.285, 0.855, 0.178, butter, 0.25 + k * 0.42, 1.688, 0.44).rotation.z = -k * 0.27
      } else if (key === 3) {
        piano(article, 0.12, 0.016, 0)
      } else {
        for (let j = 0; j < 6; j++) {
          const a = group(article, ((j % 3) - 1) * 1.409, 0.099 + Math.floor(j / 3) * 1.083, 0)
          a.rotation.z = rand() * 0.197 - 0.092
          bag(a, 0, 0, 0.066, 1.327, 0.965, 0.862, baggage[Math.floor(rand() * 8)])
        }
      }
    }
  }
  bake(set, false)
  const big = group(root)
  for (let s of [-1, 1]) {
    const x = s * 8.1
    box(big, 5.2, 16, 0.8, '#ae653a', x, 6.84, -7.01)
    box(big, 4.91, 15.87, 0.213, '#d48344', x, 6.84, -6.48)
    for (let y = -0.28; y < 15; y += 1.572)
      for (let k of [-1, 1]) {
        box(big, 2.237, 1.41, 0.356, '#ac5c2d', x + k * 1.17, y, -6.27, 0.056)
        box(big, 0.705, 0.36, 0.064, brass, x + k * 1.17, y + 0.232, -6.05, 0.033)
        box(big, 0.564, 0.224, 0.044, buff, x + k * 1.17, y + 0.232, -5.996)
        box(big, 0.595, 0.077, 0.154, ink, x + k * 1.17, y - 0.211, -5.974, 0.038)
      }
  }
  bake(big, false)
  clock(root, -0.4, 6.39, -5.433, 2.681, brass)
  board(root, 7.5, 2.741, -5.48, 'LOST PROPERTY', '03', 6.632)
  board(root, -8.16, 11.68, -5.48, 'FOUND AGAIN', '?', 5.462)
}
function monitorTexture(index) {
  return printed(
    'xray-' + index,
    768,
    480,
    (c, w, h) => {
      c.fillStyle = '#07364b'
      c.fillRect(0, 0, w, h)
      c.strokeStyle = '#206981'
      c.lineWidth = 2
      for (let x = 0; x < w; x += 48) {
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x, h)
        c.stroke()
      }
      for (let y = 0; y < h; y += 48) {
        c.beginPath()
        c.moveTo(0, y)
        c.lineTo(w, y)
        c.stroke()
      }
      c.fillStyle = '#71e4dc'
      c.fillRect(0, 0, w, 61)
      lettering(c, ['SCAN  /  087', 'SCAN  /  089', 'SCAN  /  088'][index], 144, 27, 43, ink, 247)
      lettering(c, ['RABBIT', 'A WHOLE PIANO', 'EXTRA HAND'][index], 728, 27, 41, ink, 380, '900', 'right')
      c.shadowColor = '#3efffe'
      c.shadowBlur = 22
      c.lineJoin = 'round'
      c.lineCap = 'round'
      c.strokeStyle = '#92fff3'
      c.lineWidth = 11
      const path = (a, b, d, e) => {
        c.beginPath()
        c.moveTo(a, b)
        c.lineTo(d, e)
        c.stroke()
      }
      const ellipse = (x, y, u, v, a = 0) => {
        c.beginPath()
        c.ellipse(x, y, u, v, a, 0, TAU)
        c.stroke()
      }
      c.save()
      c.translate(w / 2, h * 0.57)
      c.rotate(-0.12)
      c.beginPath()
      c.roundRect(-292, -147, 584, 294, 38)
      c.stroke()
      c.strokeStyle = '#f0ca51'
      if (index === 0) {
        ellipse(-17, 41, 99, 73)
        for (const s of [-1, 1]) {
          ellipse(-9 + s * 61, -77, 22, 72, s * 0.32)
          ellipse(-15 + s * 38, 36, 6, 8)
          for (let j = 0; j < 3; j++) path(s * 52, 60 + j * 6, s * 125, 48 + j * 22)
        }
        path(-22, 66, -6, 66)
        path(-16, 66, -19, 83)
        ellipse(-216, -4, 25, 73, 0.29)
        ellipse(196, 24, 25, 76, -0.38)
      } else if (index === 1) {
        c.strokeRect(-184, -109, 368, 207)
        for (let i = -5; i < 6; i++) path(i * 32, 21, i * 32, 92)
        path(-188, 20, 188, 20)
        ellipse(0, -53, 65, 21)
      } else {
        for (let j = 0; j < 5; j++) {
          const x = (j - 2) * 42
          path(x * 0.49, 73, x, -18 + Math.abs(j - 2) * 8)
          path(x, -31 + Math.abs(j - 2) * 8, x * 1.33, -93 + Math.abs(j - 2) * 12)
          ellipse(x * 1.34, -102 + Math.abs(j - 2) * 12, 7, 7)
        }
        path(-42, 86, 42, 86)
        path(-29, 96, -29, 119)
        path(24, 96, 24, 119)
      }
      c.restore()
      c.shadowBlur = 0
      c.fillStyle = '#081d3055'
      for (let j = 0; j < h; j += 5) c.fillRect(0, j, w, 2)
    },
    { lit: false }
  )
}
function security(root, animators) {
  const cabin = group(root)
  box(cabin, 59, 16, 0.55, '#152d49', 0, 6.44, -12.1)
  for (let j = -5; j <= 5; j++) {
    const x = j * 5.33
    box(cabin, 5.17, 16, 0.274, '#234258', x, 6.5, -11.74)
    box(cabin, 0.317, 16, 0.791, '#162d40', x - 2.635, 6.5, -11.45)
    for (let k = 0; k < 3; k++) {
      const h = -0.74 + 5.12 * k
      box(cabin, 4.6, 4.384, 0.253, '#0f3043', x, h + 1.29, -11.413, 0.107)
      for (let i = -5; i <= 5; i++)
        box(cabin, 4.3, 0.072, 0.124, '#204959', x, h + 1.24 + i * 0.32, -11.246)
      lightstrip(cabin, x, h + 3.57, -10.715, 4.36)
    }
    for (let n = 0; n < 3; n++)
      cyl(cabin, 0.115, 16, n === 0 ? orange : steel, x + 2.16 - n * 0.29, 6.43, -10.56)
  }
  const mats = []
  for (const [x, y, index] of [
    [-10.61, 2.668, 0],
    [-1.145, 6, 2],
    [8.59, 9.839, 1],
    [-11.37, 11.63, 1],
    [9.82, 1, 2],
  ]) {
    const screen = group(root, x, y, -7.37)
    box(screen, 7.671, 5.275, 1.581, '#13263c', 0, 0, 0, 0.388, 2)
    box(screen, 7.28, 4.977, 0.321, '#39627a', 0, 0.11, 0.71, 0.155)
    plane(screen, 6.945, 4.34, monitorTexture(index), 0, 0.23, 0.89)
    for (let j = 0; j < 3; j++) disc(screen, 0.096, 0.06, j ? neon : honey, 2.39 + j * 0.354, -2.191, 0.88)
    sign(screen, 'ENCORE  /  SECURITY', 2.95, 0.33, -1.65, -2.203, 0.894, ink, '#57ffd7', 0.97)
    bake(screen, false)
    const bar = box(screen, 6.88, 0.032, 0.023, neon, 0, 0, 0.93)
    mats.push(bar)
  }
  for (let i = -2; i < 3; i++) {
    const x = 9.47 * i - 1.017
    box(cabin, 5.636, 0.46, 2.11, steel, x, -0.479, -6.74, 0.19)
    for (let k of [-1, 1]) {
      box(cabin, 0.571, 3.11, 1.6, '#537d8a', x + k * 2.41, 1.151, -6.92, 0.145)
      box(cabin, 0.079, 2.812, 1.039, neon, x + k * 2.047, 1.143, -6.743)
    }
    box(cabin, 5.336, 0.485, 1.442, steel, x, 2.791, -6.935, 0.098)
    for (let j = -5; j <= 5; j++)
      box(cabin, 0.337, 2.825, 0.041, '#143347', x + j * 0.356, 1.212, -6.871).rotation.x =
        0.035 * Math.cos(j)
  }
  for (let j = 0; j < 3; j++) {
    const h = 3.746 + 4.92 * j
    for (let side of [-1, 1]) {
      const x = side * 15.872
      box(cabin, 2.26, 0.224, 5.534, ink, x, h, -8.482)
      box(cabin, 2.253, 0.05, 0.06, neon, x, h, -5.668)
    }
  }
  bake(cabin, false)
  board(root, -8.65, 1.477, -4.86, 'SECURITY', '04', 5.826)
  animators.push((t) => mats.forEach((bar, i) => (bar.position.y = 0.228 + 2.094 * Math.sin(t * 2.46 + i))))
}

function fan(parent, x, y, z, radius) {
  const shell = group(parent, x, y, z)
  disc(shell, radius + 0.36, 0.825, '#556875')
  disc(shell, radius + 0.181, 0.98, ink)
  ring(shell, radius + 0.142, 0.1, brass, 0, 0, 0.517, 44)
  ring(shell, radius, 0.11, chrome, 0, 0, 0.56, 44)
  for (let i = 0; i < 16; i++)
    disc(
      shell,
      0.077,
      0.063,
      chrome,
      Math.sin((i * PI) / 8) * (radius + 0.274),
      Math.cos((i * PI) / 8) * (radius + 0.274),
      0.43,
      8
    )
  bake(shell, false)
  const rotor = group(shell, 0, 0, 0.56)
  for (let k = 0; k < 8; k++) {
    const blade = group(rotor)
    blade.rotation.z = (k * PI) / 4
    const b = orb(
      blade,
      0.158 * radius,
      0.417 * radius,
      0.089 * radius,
      '#9ec5c4',
      0,
      radius * 0.565,
      0,
      16
    )
    b.rotation.y = 0.532
    b.rotation.z = 0.363
  }
  disc(rotor, radius * 0.223, 0.477, orange, 0, 0, 0.164)
  disc(rotor, radius * 0.127, 0.503, honey, 0, 0, 0.22)
  return bake(rotor, false)
}
function airMail(root, animators) {
  const rig = group(root)
  for (let j = -3; j <= 3; j++) {
    const x = j * 8
    box(rig, 1.104, 25, 1.245, porcelain, x, 9.12, -14.521, 0.297)
    for (let k = 0; k < 3; k++) {
      box(rig, 8.821, 0.533, 0.661, porcelain, x + 3.456, k * 8.813, -14.096, 0.184)
      beam(rig, [x, k * 8 - 1.3, -13.85], [x + 8, k * 8 + 7.8, -13.85], 0.183, faded)
    }
    const y = j % 2 ? 6 : 12
    pipe(
      rig,
      [
        [x - 3.1, -2.379, -9.33],
        [x - 3.1, y, -9.33],
        [x - 1.184, y + 1.1, -9.33],
        [x + 0.1, y + 1.8, -9.33],
        [x + 0.1, 21, -9.33],
      ],
      0.481,
      j % 2 ? coral : blue,
      32,
      false,
      12
    )
    for (let i = 0; i < 4; i++) {
      cyl(rig, 0.555, 0.191, chrome, x - 3.1, i * 2 - 1, -9.335)
      cyl(rig, 0.553, 0.185, chrome, x + 0.1, 19 - i * 1.17, -9.335)
    }
  }
  bake(rig, false)
  const fans = []
  for (const [x, y, r] of [
    [8.1, 0.893, 3.4],
    [-3.124, 8.643, 4.622],
    [-12.36, 14.1, 3.339],
    [13.925, 13, 3.838],
    [0.234, 17.111, 2.85],
  ]) {
    fans.push(fan(root, x, y, -8.61, r))
  }
  board(root, 7.21, 4.27, -5.714, 'AIR MAIL', '05', 5.05)
  const letters = []
  for (let i = 0; i < 19; i++) {
    const m = group(root)
    box(m, 0.607, 0.381, 0.024, enamel)
    for (let s of [-1, 1]) box(m, 0.35, 0.022, 0.016, bronze, s * 0.139, 0.07, 0.025).rotation.z = s * 0.488
    box(m, 0.078, 0.078, 0.012, orange, 0.212, 0.113, 0.035)
    bake(m, false)
    letters.push(m)
  }
  animators.push((t) => {
    fans.forEach((f, i) => (f.rotation.z = t * (i % 2 ? -1.83 : 2.23)))
    letters.forEach((m, i) => {
      const phase = (t * 0.21 + i * 0.14373) % 1
      m.position.set(
        Math.cos(i * 33.812) * 13 + Math.sin(t * 2 + i),
        phase * 21 - 0.67,
        -5.07 - Math.cos(i * 73.22)
      )
      m.rotation.set(0.43 * t + i, 0.27 * t + i, 0.334 * Math.sin(t * 3 + i) + i * 0.826)
    })
  })
}

function carousel(root, animators) {
  const s = group(root)
  for (let i of [-1, 1]) {
    const x = i * 12.33
    cyl(s, 1.513, 20.42, '#55818b', x, 6.2, -13.3)
    for (let j = -1; j <= 5; j++) cyl(s, 1.611, 0.127, brass, x, j * 2.61, -13.3)
    cyl(s, 1.622, 2.533, enamel, x, 13.5, -13.3, 5.63)
  }
  const radius = 14.2
  cyl(s, 4.75, 21.2, '#d88d5b', 0.231, 6.51, -20.72)
  for (let i = 0; i < 28; i++) {
    const a = (TAU * i) / 28
    cyl(s, 0.094, 21.55, brass, 4.87 * Math.sin(a), 6.404, 4.865 * Math.cos(a) - 20.71)
  }
  for (let i = 0; i < 3; i++) {
    const y = -1.2 + i * 6.21
    const ringFace = group(s, 0, y, -20.72)
    ringFace.rotation.z = i === 0 ? -0.09 : i === 1 ? 0.116 : -0.185
    for (const [r, w, h, yy, col] of [
      [radius, 3.52, 0.817, 0, '#205363'],
      [radius, 3.384, 0.218, 0.473, rubber],
      [radius + 1.7, 0.254, 0.279, 0.45, chrome],
      [radius + 1.754, 0.197, 0.094, -0.119, bulb],
      [radius + 1.737, 0.169, 0.221, 0.097, orange],
    ]) {
      arc(ringFace, 0, yy, 0, r, w, h, -PI + 0.007, -0.007, col)
    }
    for (let k = -10; k <= 10; k++) {
      const a = (k * PI) / 23
      const x = radius * Math.sin(a),
        z = radius * Math.cos(a)
      cyl(ringFace, 0.078, 1.674, chrome, x, 1.248, z)
      if (k % 2 === 0) beam(ringFace, [x, -0.335, z], [x * 0.61, -3.501, z * 0.61], 0.173, steel)
    }
    arc(ringFace, 0, 2.104, 0, radius, 0.134, 0.104, -PI + 0.01, -0.01, brass)
    const movers = group(root, 0, y, -20.72)
    movers.rotation.z = ringFace.rotation.z
    const spin = group(movers)
    for (let j = 0; j < 22; j++) {
      const arm = group(spin)
      arm.rotation.y = (j * TAU) / 22
      bag(arm, 0, 0.638, radius + 0.651, 1.548, 0.871, 0.956, baggage[(j + i) % 8])
    }
    bake(spin, false)
    animators.push((t) => (spin.rotation.y = (i % 2 ? -0.128 : 0.145) * t))
  }
  bake(s, false)
  board(root, -7.04, 3.428, -4.67, 'CAROUSEL', '06', 5.756)
  const number = group(root, 8.197, 6.992, -6.335)
  disc(number, 1.703, 0.387, orange)
  const face = printed(
    'car6',
    480,
    480,
    (c) => {
      c.fillStyle = ink
      c.beginPath()
      c.arc(240, 240, 230, 0, TAU)
      c.fill()
      lettering(c, '6', 240, 232, 461, honey, 391)
    },
    { transparent: true }
  )
  plane(number, 3.329, 3.329, face, 0, 0, 0.216)
  for (let i = 0; i < 18; i++)
    disc(number, 0.073, 0.105, bulb, Math.sin((i * PI) / 9) * 1.571, Math.cos((i * PI) / 9) * 1.571, 0.198)
  cyl(number, 0.055, 7.618, brass, 0, 5.307, 0)
  bake(number, false)
}
function apron(root, animators) {
  const a = group(root)
  const lights = []
  for (let k of [-1, 1]) {
    const x = k * 13.46
    const p = group(a, x, 0, -9.16)
    p.rotation.z = k * 0.14
    for (let side of [-1, 1]) cyl(p, 0.193, 23, steel, side * 1.631, 6.4, 0)
    for (let j = 0; j < 7; j++) {
      const y = -4 + j * 3.014
      beam(
        p,
        [j % 2 === 0 ? -1.628 : 1.628, y, 0],
        [j % 2 === 0 ? 1.628 : -1.628, y + 3.014, 0],
        0.095,
        steel
      )
      box(p, 3.28, 0.142, 0.231, orange, 0, y, 0)
    }
    box(p, 4.282, 1.961, 0.412, ink, 0, 16.024, 0, 0.062)
    for (let j = 0; j < 10; j++) {
      const m = disc(
        p,
        0.31,
        0.111,
        bulb,
        (j % 5) * 0.821 - 1.642,
        15.611 + Math.floor(j / 5) * 0.843,
        0.214
      )
      lights.push(m)
    }
  }
  for (let i = -6; i < 7; i++) {
    const x = i * 7.33
    box(a, 7.421, 0.594, 12, enamel, x, -0.352, -24.517, 0.206)
    box(a, 7.428, 0.293, 12.113, '#ca5e32', x, -0.49, -24.521)
    box(a, 0.139, 2.1, 0.163, steel, x, 0.996, -18.642)
  }
  bake(a, false)
  const terminal = tower(root, -24, -32, 12.34)
  terminal.position.y -= 4.17
  board(root, 8.96, 4.529, -5.61, 'FLIGHT DECK', '07', 6.18)
  const plane = jet(root, 1.49, 5.092, -16.13, 3.026, -1)
  plane.rotation.set(0.092, -0.172, -0.063)
  const passing = jet(root, 0, 11, -32, 1.232)
  passing.rotation.z = 0.208
  const strip = group(root, -12.036, 13.01, -6.177)
  const duct = fan(strip, 0, 0.125, 0, 2.53)
  animators.push((t) => {
    plane.position.y = 5.2 + Math.sin(t * 0.616) * 0.31
    plane.position.x = -0.391 + Math.sin(t * 0.237) * 3.264
    plane.rotation.z = -0.064 + 0.031 * Math.sin(t * 0.611)
    const x = ((t * 5.9) % 108) - 54
    passing.position.x = x
    passing.position.y = 10 + x * 0.18
    duct.rotation.z = -t * 2.5
  })
}
function dusk(root, animators) {
  const city = group(root)
  const rand = rng(451)
  for (let row = 0; row < 2; row++)
    for (let k = -10; k <= 10; k++) {
      const h = rand() * 14 + 8,
        x = 4.132 * k + row,
        z = -37 + row * 7
      const tower = group(city, x, -18.422 + h / 2, z)
      box(tower, 3.4, h, 3.421, row ? '#433b5d' : '#775278')
      for (let level = 0; level < 9; level++)
        for (let window = 0; window < 3; window++) {
          if (rand() < 0.41) continue
          box(
            tower,
            0.458,
            0.208,
            0.1,
            rand() > 0.78 ? bulb : buff,
            (window - 1) * 0.872,
            h / 2 - 0.64 - level * 0.831,
            1.71
          )
        }
      if (rand() > 0.5) cyl(tower, 0.076, rand() * 4 + 0.83, steel, 0, h / 2 + 0.358, 0)
    }
  bake(city, false)
  const hall = group(root)
  for (let i = -4; i <= 4; i++) {
    const x = i * 7.38
    const arch = group(hall, x, 0, -9.78)
    cyl(arch, 0.223, 16, porcelain, 0, 5.921, 0, 0.285)
    cyl(arch, 0.234, 2, brass, 0, 5.7, 0, 0.238)
    pipe(
      arch,
      [
        [0, 8.41, 0],
        [0.74, 11.27, 0],
        [3.69, 12.622, 0],
        [6.64, 11.27, 0],
        [7.38, 8.41, 0],
      ],
      0.18,
      enamel,
      32
    )
    for (let j = 0; j < 4; j++) {
      box(arch, 0.048, 16, 0.055, steel, j * 1.845, 5.921, 0.04)
      box(arch, 7.38, 0.083, 0.099, steel, 3.69, j * 4.117 - 2.131, 0.063)
    }
    box(arch, 7.43, 0.28, 0.27, brass, 3.69, 13.261, 0.124)
    for (let j = 0; j < 5; j++) {
      const y = (1.1 + Math.cos(j * 2.83 + i * 1.4)) * 0.667
      cyl(arch, 0.023, 1.02 + y, brass, 0.75 + j * 1.46, 12.89 - y * 0.49, 0.32)
      orb(arch, 0.122, 0.19, 0.122, bulb, 0.75 + j * 1.46, 12.414 - y, 0.32)
    }
  }
  bake(hall, false)
  clock(root, 3.496, 8.847, -7.641, 2.56, ink)
  board(root, -7.36, 3.79, -5.361, 'LAST CALL', '08', 5.284)
  const jet1 = jet(root, 0, 8.426, -25.67, 1.149, -1)
  const jet2 = jet(root, -28, 8, -35.92, 0.804, 1)
  jet1.rotation.z = -0.16
  jet2.rotation.z = 0.074
  animators.push((t) => {
    jet1.position.x = 46 - ((t * 3.06) % 92)
    jet1.position.y = 6.37 - 0.147 * jet1.position.x
    jet2.position.x = ((t * 1.876) % 94) - 47
    jet2.position.y = 8.859 + 0.065 * jet2.position.x
  })
}

// The bracket ends on every belt are carried by a rail set safely behind
// the channel. Cutaways leave the collision edge and downward view clear.
function rigging(root, sim, first, last) {
  const g = group(root)
  for (let id = first; id <= last; id++) {
    const p = sim.deck(id, 0)
    if (p.kind === 7 || p.kind === 6 || id === 39) continue
    const height = p.home_y - (p.kind === 3 ? 1.887 : 1.105)
    const brace = group(g)
    place(brace, p.home_x, height, -2.73)
    if (id <= 2) {
      for (const side of [-1, 1]) {
        const x = (p.width * 0.5 - 0.622) * side
        const h = height + side * p.width * 0.5 * p.grade
        cyl(brace, 0.073, h, chrome, x, -h * 0.5, 0)
        cyl(brace, 0.149, Math.min(h, 1.114), steel, x, -h + Math.min(h, 1.114) * 0.5, 0)
        cyl(brace, 0.269, 0.111, ink, x, -h + 0.072, 0)
        cyl(brace, 0.194, 0.064, honey, x, -0.106, 0)
      }
    } else {
      const dir = p.x < 0 ? -1 : 1
      for (let s of [-1, 1]) {
        const x = (p.width * 0.5 - 0.761) * s
        beam(brace, [x, 0.045, 0], [x + dir * 0.71, 0.031, -4.92], 0.093, steel)
        beam(brace, [x, 0.045, 0], [x + dir * 0.71, -1.074, -4.92], 0.042, steel)
      }
      box(brace, p.width + 0.247, 1.1, 0.139, steel, 0.721 * dir, -0.467, -4.92)
    }
  }
  bake(g, false)
}

export class Scenery {
  constructor(director) {
    this.director = director
    this.scene = director.scene
    this.layers = [
      [0, 13, () => {}],
      [13, 27, sorting],
      [27, 42, lost],
      [42, 58, security],
      [58, 81, airMail],
      [81, 97, carousel],
      [97, 116, apron],
      [116, 132, dusk],
    ].map(([y, max, build], i) => ({ y, max, build, i, mounted: false }))
    this.mount(this.layers[0])
    this.mount(this.layers[1])
  }
  mount(layer) {
    if (layer.mounted) return
    const root = group(this.scene, 0, layer.y, 0)
    root.visible = false
    const animations = []
    layer.build(root, animations)
    const rack = group(root, 0, -layer.y, 0)
    rigging(rack, this.director.sim, Math.max(1, layer.i * 5), Math.min(38, layer.i * 5 + 4))
    layer.root = root
    layer.animations = animations
    layer.mounted = true
  }
  update(t, y, s) {
    const { sky } = this.director.terminal
    const uniforms = sky.material.uniforms
    let upper = 1
    while (upper < palette.length - 1 && y > palette[upper][0]) upper++
    const a = palette[upper - 1],
      b = palette[upper]
    const q = ease((y - a[0]) / (b[0] - a[0]))
    for (const [k, i] of [
      ['zenith', 1],
      ['horizon', 2],
      ['haze', 3],
    ])
      uniforms[k].value.lerpColors(a[i], b[i], q)
    uniforms.sunset.value = ease((y - 109) / 10) * (1 - ease((y - 128) / 6))
    this.scene.fog.color.lerpColors(a[4], b[4], q)
    this.scene.fog.density = lerp(a[5], b[5], q) * Math.min(1, 9.8 / this.director.smooth.h)
    this.director.key.color.lerpColors(a[6], b[6], q)
    this.director.skyLight.intensity = lerp(a[7], b[7], q)
    for (const layer of this.layers) {
      const distance = Math.max(layer.y - y, y - layer.max)
      if (distance < 20 && !layer.mounted) this.mount(layer)
      if (!layer.mounted) continue
      layer.root.visible = distance < (this.director.portrait ? 17 : 13) && (!s.show || layer.i === 7)
      if (layer.root.visible) for (const f of layer.animations) f(t)
    }
  }
}
