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
} from './atelier.js'
import { topHat } from './case.js'
import { playingCard } from './conveyors.js'
import { logo, jet, palm } from './terminal.js'

const peach = '#d8804c',
  pink = '#ef8d61',
  hair = '#442521',
  suit = '#201d35',
  lapel = '#333451',
  vest = '#7b3e80',
  dress = '#ef562b'
const height = 130.4
function arm(parent, x, y, side, small = false) {
  const g = group(parent, x, y, 0.029)
  const skin = small ? peach : enamel
  const l = small ? 0.286 : 0.437
  beam(g, [0, 0, 0], [0.127 * side, -l * 0.65, 0.132], 0.094, small ? dress : suit, 0.071, 14)
  beam(
    g,
    [0.127 * side, -l * 0.65, 0.132],
    [0.079 * side, -l, 0.308],
    0.076,
    small ? peach : suit,
    0.063,
    14
  )
  orb(g, 0.077, 0.077, 0.079, small ? peach : suit, 0.127 * side, -l * 0.65, 0.132)
  if (!small) {
    cyl(g, 0.083, 0.09, enamel, 0.079 * side, -l, 0.288, 0.076).rotation.x = -0.67
    disc(g, 0.023, 0.021, brass, 0.054 * side, -l + 0.006, 0.36)
  }
  orb(g, 0.084, 0.094, 0.067, skin, 0.077 * side, -l - 0.041, 0.354)
  orb(g, 0.031, 0.075, 0.035, skin, 0.014 * side, -l - 0.031, 0.406).rotation.z = -0.65 * side
  return bake(g)
}
function face(parent, kid) {
  const g = group(parent, 0, kid ? 1.153 : 1.852, 0)
  if (!kid) g.scale.set(0.863, 1, 0.877)
  const face = group(g)
  orb(face, 0.314, 0.335, 0.289, peach, 0, 0, 0, 22)
  for (const i of [-1, 1]) {
    orb(face, 0.061, 0.073, 0.051, pink, i * 0.291, -0.013, 0)
    orb(face, 0.103, 0.052, 0.026, pink, i * 0.159, -0.063, 0.227, 14)
    orb(face, 0.029, 0.04, 0.024, '#291c23', i * 0.114, 0.018, 0.275, 16)
    orb(face, 0.009, 0.012, 0.007, '#fffbde', i * 0.114 + 0.008, 0.032, 0.295)
    orb(face, 0.065, 0.015, 0.018, hair, i * 0.123, 0.101, 0.261).rotation.z = i * 0.184
    if (kid) {
      orb(face, 0.123, 0.194, 0.132, hair, 0.291 * i, 0.107, -0.046)
      orb(face, 0.162, 0.225, 0.144, hair, 0.369 * i, 0.086, -0.172).rotation.z = 0.5 * i
      orb(face, 0.061, 0.072, 0.058, honey, 0.304 * i, 0.128, 0.067)
    } else {
      orb(face, 0.072, 0.226, 0.086, hair, 0.272 * i, 0.153, -0.066)
      orb(face, 0.137, 0.057, 0.059, hair, i * 0.1, -0.094, 0.298, 16).rotation.z = 0.152 * i
      pipe(
        face,
        [
          [i * 0.181, -0.084, 0.275],
          [i * 0.255, -0.077, 0.245],
          [i * 0.281, -0.038, 0.233],
        ],
        0.02,
        hair
      )
    }
  }
  orb(face, kid ? 0.042 : 0.071, kid ? 0.034 : 0.075, kid ? 0.036 : 0.069, pink, 0, -0.036, 0.297, 16)
  orb(face, 0.344, 0.191, 0.31, hair, 0, 0.218, -0.04, 18)
  for (let i = 0; i < 6; i++)
    orb(face, 0.091, 0.104, 0.084, hair, -0.226 + i * 0.084, 0.192 - 0.013 * Math.sin(i), 0.199, 14)
  const y = kid ? -0.107 : -0.159
  pipe(
    face,
    [
      [-0.079, y, 0.27],
      [0.008, y - 0.039, 0.257],
      [0.087, y + 0.005, 0.27],
    ],
    0.013,
    '#701f25',
    12
  )
  bake(face)
  if (!kid) topHat(g, -0.02, 0.33, 0, 1.14).rotation.z = 0.097
  return g
}

function figure(parent, x, kid) {
  const root = group(parent, x, 0, 0)
  const body = group(root)
  const stat = group(body)
  for (let s of [-1, 1]) {
    const px = (kid ? 0.114 : 0.131) * s
    cyl(stat, 0.083, kid ? 0.5 : 0.848, kid ? peach : suit, px, kid ? 0.321 : 0.469, 0, kid ? 0.09 : 0.13)
    if (kid) cyl(stat, 0.089, 0.218, enamel, px, 0.202, 0, 0.091)
    orb(stat, 0.115, 0.083, 0.206, kid ? redShoe : ink, px, 0.088, 0.088, 15)
    if (!kid) {
      // A pair of black silk tails, scalloped into the back of the coat.
      cyl(stat, 0.022, 0.82, suit, px, 0.739, -0.181, 0.144, 7).rotation.x = -0.268
    }
  }
  cyl(
    stat,
    kid ? 0.365 : 0.257,
    kid ? 0.565 : 0.71,
    kid ? dress : suit,
    0,
    kid ? 0.669 : 1.18,
    0,
    kid ? 0.183 : 0.306,
    24
  )
  cyl(stat, 0.124, 0.198, peach, 0, kid ? 0.941 : 1.567, 0)
  if (kid) {
    cyl(stat, 0.332, 0.054, honey, 0, 0.477, 0, 0.316)
    cyl(stat, 0.274, 0.063, butter, 0, 0.672, 0, 0.254)
    for (let i = 0; i < 7; i++)
      disc(
        stat,
        0.022,
        0.014,
        butter,
        0.212 * Math.sin((i * TAU) / 7),
        0.829,
        0.215 * Math.cos((i * TAU) / 7)
      )
  } else {
    orb(stat, 0.18, 0.392, 0.077, vest, 0, 1.191, 0.216)
    orb(stat, 0.137, 0.147, 0.06, enamel, 0, 1.46, 0.223)
    for (const i of [-1, 1]) {
      box(stat, 0.095, 0.424, 0.076, lapel, 0.142 * i, 1.359, 0.237, 0.03).rotation.z = -i * 0.287
      orb(stat, 0.104, 0.069, 0.053, dress, 0.078 * i, 1.548, 0.298).rotation.z = -0.224 * i
    }
    disc(stat, 0.059, 0.05, orange, 0, 1.552, 0.342)
    for (let i = 0; i < 3; i++) disc(stat, 0.022, 0.04, brass, 0, 1.22 - i * 0.113, 0.293)
  }
  bake(stat)
  const head = face(body, kid)
  const arms = [-1, 1].map((i) => arm(body, i * (kid ? 0.193 : 0.264), kid ? 0.881 : 1.434, i, kid))
  const blob = shadow(root, kid ? 1.08 : 1.36, 0.61, 0, 0.099, 0, 0.89)
  return { root, body, head, arms, blob }
}
const redShoe = '#a52c26'

function placard(label, small, inkColor) {
  return printed(
    'placard' + label,
    540,
    268,
    (c, w, h) => {
      c.fillStyle = '#f3d192'
      c.fillRect(0, 0, w, h)
      c.strokeStyle = '#b3865f'
      c.lineWidth = 7
      c.strokeRect(5, 5, w - 10, h - 10)
      c.save()
      c.translate(272, 109)
      c.rotate(-0.05)
      lettering(c, label, 0, 0, 173, inkColor, w * 0.8)
      c.restore()
      lettering(c, small, w / 2, h * 0.848, 43, ink, w * 0.89)
      c.fillStyle = '#ee9e38'
      for (let i = 0; i < 4; i++) {
        c.beginPath()
        c.arc(45 + (i % 2) * 450, 39 + 161 * Math.floor(i / 2), 11, 0, TAU)
        c.fill()
      }
      const rand = rng(72)
      for (let i = 0; i < 1324; i++) {
        c.fillStyle = 'rgba(126,59,17,.09)'
        c.fillRect(rand() * w, rand() * h, rand() * 8, 1.5)
      }
    },
    { side: T.DoubleSide }
  )
}
function glitter(parent) {
  const rand = rng(2114)
  const particles = []
  const cs = [orange, honey, blue, aqua, butter, '#dd4477']
  for (let i = 0; i < 91; i++) {
    const part = box(parent, 0.038 + rand() * 0.068, 0.078 + rand() * 0.092, 0.011, cs[i % cs.length])
    part.castShadow = false
    particles.push({
      o: part,
      delay: rand() * 0.65,
      speed: 4.5 + rand() * 5.2,
      drift: rand() * 6.6 - 2.3,
      dist: rand() * 2 - 0.6,
      phase: rand() * TAU,
    })
  }
  return particles
}
export class Matinee {
  constructor(scene) {
    const root = (this.root = group(scene, 0, height, 0))
    const set = group(root)
    const proscenium = group(set, 1.43, 0, -3.15)
    box(proscenium, 17, 0.26, 5.42, '#eab275', 0, -0.141, 0.057, 0.067)
    box(proscenium, 17, 0.102, 0.12, honey, 0, -0.152, 2.805)
    for (let i = -4; i <= 4; i++) {
      const x = i * 1.52
      box(proscenium, 0.067, 6.41, 0.11, '#4a8992', x, 3.024, -1.52)
      if (i % 2 === 0) {
        cyl(proscenium, 0.137, 5.73, enamel, x, 2.83, -1.142, 0.24)
        cyl(proscenium, 0.153, 0.97, enamel, x, 5.62, -1.142, 0.857)
      }
    }
    for (let i of [-1, 1]) {
      const x = i * 3.59
      cyl(proscenium, 0.228, 5.38, brass, x, 2.62, 0.95)
      for (let j = 0; j < 9; j++) {
        const drape = cyl(
          proscenium,
          0.141,
          5.082,
          j % 2 ? '#c13a21' : '#942e26',
          x + i * j * 0.181,
          2.51,
          1.08 + Math.sin(j * PI) * 0.08,
          0.128,
          14
        )
        drape.rotation.z = i * 0.104
      }
      for (let j = 0; j < 5; j++)
        orb(
          proscenium,
          0.448,
          0.831,
          0.419,
          '#b83a1e',
          x - i * j * 0.571,
          4.979 + Math.sin(j * 0.89) * 0.237,
          1.13
        )
    }
    box(proscenium, 6.943, 0.819, 0.244, ink, 0, 3.57, 0.882, 0.09)
    sign(proscenium, 'A R R I V A L S', 4.24, 0.651, -0.426, 3.57, 1.014, ink, butter, 0.95)
    sign(proscenium, '1A', 1.058, 0.65, 2.73, 3.57, 1.014, honey, ink, 1.01)
    for (let j = 0; j < 20; j++) {
      disc(proscenium, 0.043, 0.046, bulb, j * 0.309 - 2.923, 3.08, 1.054)
    }
    for (let i of [-1, 1]) {
      const x = 2.86 + i * 1.19
      cyl(set, 0.045, 0.956, brass, x, 0.506, 0.596)
      cyl(set, 0.148, 0.068, chrome, x, 0.111, 0.596)
      orb(set, 0.101, 0.106, 0.102, brass, x, 1.02, 0.596)
    }
    pipe(
      set,
      [
        [1.68, 0.972, 0.596],
        [2.79, 0.637, 0.596],
        [4.03, 0.972, 0.596],
      ],
      0.039,
      '#c83624'
    )
    bake(set)
    this.plane = jet(root, -5.85, 1.04, -9.57, 1.14, 1)
    this.plane.rotation.y = 0.13
    palm(root, -1.69, 0, -1.53, 0.8)
    palm(root, 4.79, 0, -1.96, 0.77)
    this.pip = figure(root, 2.967, true)
    this.merlo = figure(root, 0.971, false)
    this.sign = group(root, 2.91, 0.766, 0.655)
    box(this.sign, 1.105, 0.509, 0.023, '#d8ac67', 0, 0, 0, 0.01)
    this.welcome = placard('DAD!', 'MY FAVOURITE MAGICIAN', orange)
    this.please = placard('PLEASE!', 'THE MAGIC WORD', blue)
    this.again = placard('AGAIN!', 'ENCORE  /  ENCORE', orange)
    this.board = plane(this.sign, 1.082, 0.496, this.welcome, 0, 0, 0.021)
    this.cards = []
    for (let i = 0; i < 3; i++) {
      const g = group(root)
      const mat = playingCard([2, 0, 3][i])
      box(g, 0.458, 0.654, 0.034, brass, 0, 0, 0, 0.016)
      plane(g, 0.445, 0.641, mat, 0, 0, 0.022)
      plane(g, 0.445, 0.641, playingCard(0, true), 0, 0, -0.022).rotation.y = PI
      this.cards.push(g)
    }
    this.glitter = glitter(root)
    this.root.visible = false
  }
  update(s, t, reduce) {
    const active = s.show > 0
    this.root.visible = s.y > 116
    if (!this.root.visible) return
    const show = s.show,
      age = show >= 3 ? s.finale : 0
    const reveal = ease((age - 0.48) / 1.22)
    const hug = ease((age - 4.44) / 1.77) - 0.67 * ease((age - 8.42) / 1.13)
    const bow = ease((age - 2.38) / 0.81) - ease((age - 3.27) / 0.87)
    const welcome = show === 2 ? s.charge : 0
    const kid = this.pip,
      magician = this.merlo
    magician.root.visible = reveal > 0
    magician.root.position.x = lerp(-0.21, 1.255, reveal) + 0.531 * hug + 0.22 * ease((age - 8.5) / 1.27)
    magician.root.position.z = -0.044 + 0.23 * hug
    magician.body.scale.setScalar(reveal)
    magician.body.position.y = 0.077 + Math.sin(PI * reveal) * 0.821
    magician.body.rotation.y = 0.08 + hug * 0.524
    magician.body.rotation.x = bow * 0.57
    magician.body.rotation.z = -hug * 0.186
    magician.head.rotation.x = hug * 0.31 + bow * 0.13
    magician.head.rotation.y = 0.066 + hug * 0.083
    magician.arms[0].rotation.z = -1.76 + 1.35 * hug
    magician.arms[1].rotation.z = 1.97 - 0.934 * hug
    magician.arms[1].rotation.x = -0.27 + hug * 0.577
    kid.root.position.x = 2.98 - 0.346 * hug
    kid.root.position.z = -0.21
    kid.body.position.y =
      0.074 + (reduce ? 0 : Math.abs(Math.sin(t * 6.32)) * (age > 1.7 && age < 5 ? 0.199 : 0.028))
    kid.head.rotation.y = -0.34 - 0.31 * hug
    kid.head.rotation.x = -0.068 - hug * 0.32
    kid.head.rotation.z = Math.sin(t * 2.7) * 0.057 + welcome * 0.161
    kid.body.rotation.z = hug * 0.115
    kid.arms[0].rotation.z = -0.28 - (age > 1.44 ? 1.31 : 0.09)
    kid.arms[1].rotation.z = 0.29 + (age > 1.44 ? 1.13 : 0.04)
    kid.arms[1].rotation.x = age > 1.5 ? -0.54 : 0
    this.sign.rotation.z = 0.061 + 0.06 * Math.sin(t * 2.16) + 0.088 * welcome
    this.sign.position.y = 0.766 + 0.097 * welcome - 0.182 * hug
    this.board.material = !active
      ? this.please
      : age > 8.83
        ? this.again
        : age > 0 || welcome > 0.24
          ? this.please
          : this.welcome
    this.sign.visible = active
    const choose = show === 2
    for (let i = 0; i < 3; i++) {
      const card = this.cards[i]
      const selected = i - 1 === s.card
      card.visible = choose || (show >= 3 && selected)
      if (!card.visible) continue
      const m = ease((age - 0.1) / 1.61)
      const a = i - 1
      const inHand = lerp(0.974, 3.574, m) + Math.sin(PI * m) * 0.66
      card.position.set(
        choose ? 0.957 + a * 0.597 : inHand,
        (choose ? 1.51 + (selected ? 0.273 : 0) : 1.783 + Math.sin(PI * m) * 1.17 - 0.317 * m) +
          Math.sin(t * 3 + i) * 0.043,
        0.64
      )
      card.rotation.z = choose ? -a * 0.214 : 0.29 * (1 - m) - 0.28 * m
      card.rotation.y = reduce ? 0 : m * TAU * 2
      card.scale.setScalar((choose ? ease(s.finale * 3) : 1) * (selected ? 1.184 - 0.46 * m : 0.833))
    }
    for (const { o, delay, speed, drift, dist, phase } of this.glitter) {
      const q = age - delay - 0.4
      const y = 0.78 + q * speed - q * q * 3.9
      o.visible = active && !reduce && q > 0 && y > 0.11
      if (!o.visible) continue
      o.position.set(-0.15 + drift * q * 0.8, y, dist * q)
      o.rotation.set(phase + q * 4.4, q * 5.14, q * 3.57)
    }
  }
}
