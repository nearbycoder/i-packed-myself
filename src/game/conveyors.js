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
} from './atelier.js'
import { bag } from './terminal.js'

const edge = pigment('#f8aa1f', 0.29, 0.4)
const body = pigment('#15374a', 0.46, 0.18)
const rim = pigment('#f8e4be', 0.49, 0.23)
const lit = flat('#ffe386')
function guideSprite(diameter, outline = false) {
  const map = imageTexture(96, 96, (c) => {
    c.strokeStyle = ink
    c.lineWidth = outline ? 23 : 13
    c.fillStyle = '#fff6c1'
    c.beginPath()
    c.arc(48, 48, 35, 0, TAU)
    c.stroke()
    if (outline) {
      c.strokeStyle = '#ffe35b'
      c.lineWidth = 11
      c.stroke()
    } else c.fill()
  })
  const mat = new T.SpriteMaterial({
    map,
    transparent: true,
    depthTest: true,
    depthWrite: true,
    alphaTest: 0.28,
    toneMapped: false,
  })
  const o = new T.Sprite(mat)
  o.scale.setScalar(diameter)
  o.renderOrder = 10
  return o
}
const colors = [ink, orange, aqua, '#ac5c39', '#00a4be', '#ef9f23', '#f45f39', '#197b9f', '#ef563a']
export const suitNames = ['Hearts', 'Clubs', 'Diamonds', 'Spades']
const suits = ['♥', '♣', '♦', '♠']

export function playingCard(index, back = false) {
  return printed(
    'ace' + index + '-' + back,
    256,
    368,
    (c, w, h) => {
      c.fillStyle = '#fff3d4'
      c.beginPath()
      c.roundRect(1, 1, w - 2, h - 2, 18)
      c.fill()
      const col = index % 2 === 0 ? '#ed402a' : ink
      c.strokeStyle = back ? orange : col
      c.lineWidth = 4
      c.beginPath()
      c.roundRect(10, 10, w - 20, h - 20, 12)
      c.stroke()
      if (back) {
        c.fillStyle = orange
        c.fillRect(17, 17, w - 34, h - 34)
        c.strokeStyle = honey
        c.lineWidth = 3
        for (let r = 15; r < 116; r += 13) {
          c.beginPath()
          c.arc(w / 2, h / 2, r, 0, TAU)
          c.stroke()
        }
        lettering(c, 'EA', w / 2, h / 2, 125, ink, 183, 'italic 900')
      } else {
        lettering(c, 'A', 43, 52, 70, col, 62)
        c.save()
        c.translate(w - 43, h - 52)
        c.rotate(PI)
        lettering(c, 'A', 0, 0, 70, col, 62)
        c.restore()
        c.font = '173px serif'
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.fillStyle = col
        c.fillText(suits[index], w / 2, h * 0.508)
      }
    },
    { transparent: true, side: T.DoubleSide, alphaTest: 0.4 }
  )
}

function beltTexture(direction) {
  return imageTexture(
    512,
    256,
    (c, w, h) => {
      c.fillStyle = '#243846'
      c.fillRect(0, 0, w, h)
      for (let i = 0; i < 16; i++) {
        c.fillStyle = '#12222c'
        c.fillRect(i * 32, 0, 3, h)
        c.fillStyle = '#627079'
        c.fillRect(i * 32 + 3, 0, 2, h)
      }
      if (direction) {
        c.fillStyle = '#eab851'
        for (let i = 0; i < 2; i++) {
          c.save()
          c.translate(114 + i * 256, 128)
          c.scale(direction, 1)
          for (let k = 0; k < 2; k++) {
            c.save()
            c.translate(3 + k * 43, 0)
            c.beginPath()
            c.moveTo(-50, -78)
            c.lineTo(-21, -78)
            c.lineTo(30, 0)
            c.lineTo(-21, 78)
            c.lineTo(-50, 78)
            c.lineTo(1, 0)
            c.closePath()
            c.fill()
            c.restore()
          }
          c.restore()
        }
      }
    },
    { tile: true }
  )
}

function lips(root, width, kind) {
  const w = width
  for (let s of [-1, 1]) {
    const end = s * (w / 2 - 0.181)
    disc(root, 0.194, 1.59, chrome, end, -0.209, 0)
    disc(root, 0.138, 0.026, ink, end, -0.209, 0.81)
    disc(root, 0.084, 0.04, edge, end, -0.209, 0.831)
    disc(root, 0.044, 0.046, body, end, -0.209, 0.835)
    box(root, 0.269, 0.073, 1.653, edge, end + s * 0.055, -0.043, 0, 0.031)
    box(root, 0.11, 0.17, 0.09, edge, end + s * 0.116, -0.115, 0.78, 0.036)
    box(root, 0.08, 0.047, 0.087, lit, end + s * 0.05, -0.058, 0.826)
    for (let i = 0; i < 3; i++)
      box(root, 0.073, 0.168, 0.02, body, end - s * (0.257 + 0.132 * i), -0.194, 0.811).rotation.z =
        -0.45 * s
  }
}
function vent(root, w) {
  for (let k of [-1, 1]) {
    const x = k * w * 0.235
    cyl(root, w * 0.154, 0.086, ink, x, -0.018, 0)
    for (let i = 0; i < 3; i++)
      ring(root, w * (0.055 + 0.047 * i), 0.023, chrome, x, 0.031, 0).rotation.x = -PI / 2
    for (let i = 0; i < 5; i++)
      box(root, 0.033, 0.048, w * 0.31, chrome, x, 0.025, 0).rotation.y = (i * PI) / 5
  }
}
function wing(root, w) {
  box(root, w * 0.91, 0.27, 2.8, enamel, 0, -0.385, -0.84, 0.128)
  box(root, 0.76, 0.63, 2.15, chrome, 0, -0.68, -0.623, 0.28)
  disc(root, 0.45, 0.5, chrome, 0, -0.694, 0.324, 28)
  disc(root, 0.359, 0.025, ink, 0, -0.694, 0.59, 28)
  disc(root, 0.085, 0.026, chrome, 0, -0.694, 0.61)
  for (let k = 0; k < 9; k++)
    box(root, 0.044, 0.66, 0.021, '#52616a', 0, -0.694, 0.605).rotation.z = (k * PI) / 9
  box(root, w * 0.93, 0.052, 0.35, orange, 0, -0.349, 0.41)
}
function stack(root, w, id) {
  const items = [orange, '#294c61', '#e6b744', '#a47383', aqua, '#b15635']
  for (let i = 0; i < 3; i++) {
    const item = group(root, ((i - 1) * w) / 3.35, -1.11, -0.182)
    bag(item, 0, 0, 0, w * 0.302, 0.653, 0.96, items[(i + id) % 6])
  }
  box(root, w + 0.06, 0.11, 1.3, honey, 0, -1.164, -0.171, 0.036)
  for (const s of [-1, 1]) {
    disc(root, 0.131, 0.154, ink, s * (w / 2 - 0.414), -1.281, 0.323)
    disc(root, 0.073, 0.16, chrome, s * (w / 2 - 0.414), -1.281, 0.334)
  }
}
export class Decks {
  constructor(scene, sim) {
    this.sim = sim
    this.scene = scene
    this.models = new Map()
    this.belts = [-1, 0, 1].map(beltTexture)
    this.cardMats = suits.map((_, i) => playingCard(i))
    this.highlight = group(scene)
    const halo = flat('#ffeb75', { depthTest: true, depthWrite: true, transparent: true })
    for (const sign of [-1, 1]) {
      const m = box(this.highlight, 0.231, 0.06, 0.047, halo, sign * 0.09, 0, 0.006)
      m.rotation.z = 0.62 * sign
      m.renderOrder = 8
    }
    const underlay = flat(ink, { depthTest: true, depthWrite: true, transparent: true })
    for (const sign of [-1, 1]) {
      const m = box(this.highlight, 0.289, 0.109, 0.056, underlay, sign * 0.09, 0, 0)
      m.rotation.z = 0.62 * sign
      m.renderOrder = 7
    }
    this.glow = halo
    this.dots = []
    for (let i = 0; i < 28; i++) {
      const d = i ? this.dots[0].clone() : guideSprite(0.18)
      this.scene.add(d)
      d.renderOrder = 8
      this.dots.push(d)
    }
    this.marker = guideSprite(0.67, true)
    this.scene.add(this.marker)
    this.marker.renderOrder = 9
    this.t = 0
  }
  create(p, id) {
    const g = group(this.scene),
      base = group(g)
    const w = p.width,
      kind = p.kind,
      col = colors[kind]
    const moving = p.travel > 0 || p.rise > 0
    const metal = kind === 7 ? rim : body
    box(base, w - 0.33, 0.377, 1.581, metal, 0, -0.228, 0, 0.065)
    box(base, w - 0.39, 0.196, 1.607, col, 0, -0.201, 0, 0.054)
    box(base, w - 0.39, 0.058, 1.646, chrome, 0, -0.357, 0, 0.027)
    box(base, w - 0.41, 0.044, 1.605, rim, 0, -0.071, 0, 0.022)
    box(base, w - 0.225, 0.044, 1.465, rubber, 0, -0.023, 0)
    lips(base, w, kind)
    const map = this.belts[Math.sign(p.belt) + 1].clone()
    map.repeat.x = (w - 0.39) / 2.48
    const top = pigment('#ffffff', 0.58, 0.09, { map })
    plane(base, w - 0.37, 1.441, top, 0, 0.003, 0).rotation.x = -PI / 2
    if (kind === 3) stack(base, w, id)
    if (kind === 5) vent(base, w)
    if (kind === 7) wing(base, w)
    if (kind === 4) {
      for (const s of [-1, 1]) {
        box(base, 0.046, 0.144, 1.28, '#66d1df', s * (w * 0.5 - 0.18), 0.05, -0.087, 0.02)
      }
      box(base, w - 0.299, 0.183, 0.047, chrome, 0, 0.065, -0.731)
    }
    if (kind === 2) {
      for (let i = 0; i < Math.floor(w / 0.26) - 5; i++) {
        const x = -w / 2 + 0.739 + i * 0.26
        cyl(base, 0.061, 1.43, chrome, x, -0.021, 0, 0.061, 10).rotation.x = PI / 2
      }
    }
    if (kind === 6) {
      cyl(base, 0.65, 0.29, chrome, 0, -0.467, -0.25)
      cyl(base, 0.59, 0.28, orange, 0, -0.65, -0.25)
      cyl(base, 0.445, 0.179, ink, 0, -0.805, -0.25)
    }
    if (id === 39) {
      box(base, w - 0.05, 0.07, 1.49, '#d24332', 0, 0.028, 0, 0.033)
      for (const s of [-1, 1]) box(base, w - 0.12, 0.023, 0.044, honey, 0, 0.073, 0.6 * s)
    }
    if (id !== 39) {
      const support = kind === 3 ? -1.19 : -0.38
      for (const s of [-1, 1]) {
        const x = s * (w / 2 - 0.582)
        box(base, 0.171, 0.211, 2.74, metal, x, support - 0.08, -1.115, 0.049)
        beam(base, [x, support - 0.11, -0.3], [x, support - 0.859, -2.34], 0.062, chrome)
        box(base, 0.262, 1.218, 0.189, metal, x, support - 0.42, -2.495, 0.044)
        disc(base, 0.076, 0.053, brass, x, support - 0.16, -0.173)
      }
      box(base, w - 0.37, 0.26, 0.279, body, 0, support - 0.7, -2.571, 0.069)
    }
    const label = p.gem ? 'ACE' : kind === 5 ? 'AIR' : String(id).padStart(2, '0')
    box(base, 0.644, 0.272, 0.041, ink, 0, -0.206, 0.822, 0.035)
    sign(base, label, 0.55, 0.246, 0, -0.2, 0.85, ink, '#ffebad', 0.93)
    if (p.belt !== 0) {
      for (let s of [-1, 1]) {
        for (let i of [0, 1]) {
          for (let j of [-1, 1])
            box(
              base,
              0.103,
              0.029,
              0.037,
              butter,
              0.664 * s + 0.128 * i,
              -0.193 + j * 0.027,
              0.819
            ).rotation.z = -0.57 * j * Math.sign(p.belt)
        }
      }
    }
    bake(base)
    let rail = null,
      card = null,
      air = null
    if (moving) {
      rail = group(this.scene)
      place(rail, p.home_x, p.home_y - (kind === 3 ? 1.96 : 1.08), -2.72)
      const len = w + 2 * p.travel + 0.615
      box(rail, len, 0.232, 0.327, ink, 0, 0, 0, 0.095)
      box(rail, len - 0.162, 0.094, 0.035, chrome, 0, 0, 0.171)
      for (const s of [-1, 1]) {
        box(rail, 0.172, 0.343 + p.rise * 2, 0.368, orange, s * (len / 2 - 0.12), 0, 0, 0.064)
        disc(rail, 0.051, 0.069, bulb, s * (len / 2 - 0.12), 0, 0.177)
      }
      bake(rail, false)
    }
    if (p.gem) {
      card = group(g, 0, 1.17, 0)
      plane(card, 0.724, 1.04, this.cardMats[Math.log2(p.gem)])
      ring(card, 0.736, 0.027, brass, 0, 0, -0.095)
      for (let k = 0; k < 8; k++)
        orb(
          card,
          0.044,
          0.044,
          0.04,
          lit,
          0.736 * Math.sin((k * PI) / 4),
          0.736 * Math.cos((k * PI) / 4),
          -0.07
        )
    }
    if (kind === 5) {
      air = group(g)
      air.userData.streaks = []
      for (let i = 0; i < 15; i++) {
        const x = (i / 14 - 0.5) * w * 0.84
        const m = flat('#e0ffff', { transparent: true, opacity: 0.64, depthWrite: false })
        const o = box(air, 0.028, 0.445, 0.024, m, x, 0.42, -0.28 + Math.cos(i * 1.21) * 0.4)
        air.userData.streaks.push(o)
      }
      const lamp = flat(honey)
      for (let k of [-1, 1]) box(air, 0.42, 0.055, 0.042, lamp, k * 0.661, -0.197, 0.819)
      air.userData.lamp = lamp
    }
    const model = { g, map, rail, air, card }
    this.models.set(id, model)
    return model
  }
  update(t, level, s, portrait, assist = true) {
    const sim = this.sim
    const ahead = portrait ? 18 : 13
    let next = null
    for (let i = 1; i < sim.count; i++) {
      if (Math.abs(sim.decks[i].y - level) > ahead + 3) {
        const model = this.models.get(i)
        if (model) {
          model.g.visible = false
          if (model.rail) model.rail.visible = false
        }
        continue
      }
      const p = sim.deck(i)
      const { g, map, air, card, rail } = this.models.get(i) ?? this.create(p, i)
      g.visible = Math.abs(p.y - level) < ahead && (!s.show || i === 39)
      if (rail) rail.visible = g.visible
      place(g, p.x, p.y)
      g.rotation.order = 'YXZ'
      g.rotation.z = Math.atan(p.grade)
      if (p.belt) map.offset.x = (-s.t * p.belt) / 2.48
      if (i === s.target) next = p
      if (card) {
        card.visible = !(s.stamps & p.gem)
        card.rotation.y = 0.62 * Math.sin(t * 2.14)
        card.position.y = 1.25 + 0.104 * Math.sin(t * 3.1)
      }
      if (air) {
        air.userData.lamp.color.set(p.draft > 0.68 ? '#cbff9c' : '#f98437')
        air.userData.streaks.forEach((o, k) => {
          const phase = (t * 1.57 + 0.142 * k) % 1
          o.position.y = 0.19 + phase * (0.7 + p.draft * 4.7)
          o.scale.y = 0.128 + 0.57 * p.draft
          o.material.opacity = Math.sin(PI * phase) * (0.28 + 0.62 * p.draft)
        })
      }
    }
    this.highlight.visible = !!(next && s.charge === 0 && s.deck >= 0 && s.show === 0 && assist)
    if (next) place(this.highlight, next.x, next.y + 0.46 + Math.sin(t * 3.4) * 0.055, 0.73)
    let n = s.charge > 0 && s.show === 0 && assist ? sim.trace() : 0
    this.marker.visible = false
    for (let i = 0; i < this.dots.length; i++) {
      const dot = this.dots[i],
        j = i * 3
      dot.visible = i < n && i > 0
      if (!dot.visible) continue
      const x = sim.arc[j],
        y = sim.arc[j + 1],
        id = sim.arc[j + 2]
      place(dot, x, y, 0.67)
      dot.scale.setScalar((portrait ? 0.265 : 0.172) * (1 + 0.13 * Math.sin(i * 1.8 - t * 14)))
      if (id >= 0) {
        this.marker.visible = true
        place(this.marker, x, y, 0.64)
        this.marker.material.color.set(id === s.target ? '#caffac' : '#ffdda0')
      }
    }
    if (!n) this.glow.color.set('#fffdac')
  }
}
