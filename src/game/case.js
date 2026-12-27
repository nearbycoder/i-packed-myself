import {
  T,
  TAU,
  PI,
  box,
  cyl,
  disc,
  orb,
  pipe,
  ring,
  beam,
  mesh,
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
  black,
  wool,
  enamel,
  brass,
  bronze,
  hide,
  leather,
  silk,
  pigment,
  clamp,
  lerp,
  mix,
  ease,
  lettering,
  rng,
  shadow,
} from './atelier.js'

const red = '#ce3f26',
  charcoal = '#161d27',
  pink = '#ff917c'
const checks = printed('checked webbing', 96, 384, (c, w, h) => {
  c.fillStyle = '#fff3c9'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#182132'
  for (let i = 0; i < 8; i++) c.fillRect((i % 2) * 48, i * 48, 48, 48)
  c.strokeStyle = 'rgba(125,75,22,.52)'
  c.lineWidth = 3
  c.setLineDash([6, 4])
  c.strokeRect(4, 0, w - 8, h)
})
const lidChecks = checks.clone()
lidChecks.map = checks.map.clone()
lidChecks.map.repeat.y = 0.393
const tag = printed('tag', 184, 304, (c, w, h) => {
  c.fillStyle = '#ffbe2d'
  c.fillRect(0, 0, w, h)
  c.fillStyle = '#bc482a'
  for (let i = 0; i < 2; i++) {
    c.beginPath()
    c.moveTo(0, 236 + 32 * i)
    c.lineTo(w, 192 + 32 * i)
    c.lineTo(w, 214 + 32 * i)
    c.lineTo(0, 258 + 32 * i)
    c.fill()
  }
  lettering(c, 'EA', w / 2, 84, 80, ink, w * 0.9, 'italic 900')
  lettering(c, '001', w / 2, 163, 88, ink, w * 0.9)
})

export function decal(index) {
  return printed(
    'case sticker ' + index,
    256,
    196,
    (c, w, h) => {
      const cols = [orange, blue, '#f09937', '#104164', '#49b49e', '#df5c4f', '#674384', orange]
      c.fillStyle = '#fff0bd'
      if (index % 2) c.roundRect(3, 3, w - 6, h - 6, 25)
      else c.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, TAU)
      c.fill()
      c.save()
      c.clip()
      c.translate(128, 98)
      c.scale(0.91, 0.89)
      c.translate(-128, -98)
      c.fillStyle = cols[index % 8]
      c.fill()
      c.beginPath()
      if (index % 2) c.roundRect(3, 3, w - 6, h - 6, 25)
      else c.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, TAU)
      c.fill()
      c.clip()
      if (index % 3 === 0) {
        c.fillStyle = honey
        c.beginPath()
        c.arc(140, 82, 57, 0, TAU)
        c.fill()
        c.fillStyle = ink
        c.fillRect(0, 124, w, 70)
        for (let i = 0; i < 3; i++) {
          c.beginPath()
          c.moveTo(0 + i * 100, 132)
          c.lineTo(65 + i * 92, 63 - i * 8)
          c.lineTo(117 + i * 92, 133)
          c.fill()
        }
        lettering(
          c,
          ['PORTO', 'EA', 'NICE', 'OSLO', 'RIO', 'LAX', 'PIP', 'YOU'][index],
          128,
          148,
          42,
          butter,
          190
        )
      } else if (index % 3 === 1) {
        c.translate(128, 98)
        c.rotate(-0.25)
        lettering(c, 'EA', 0, -1, 144, '#fff1bf', 186, 'italic 900')
        c.fillStyle = orange
        c.fillRect(-94, 54, 196, 12)
      } else {
        c.strokeStyle = butter
        c.lineWidth = 8
        for (let i = 0; i < 3; i++) {
          c.beginPath()
          c.ellipse(128, 98, 86 - i * 28, 75, 0, 0, TAU)
          c.stroke()
        }
        c.beginPath()
        c.ellipse(128, 98, 86, 27, 0, 0, TAU)
        c.stroke()
      }
      c.restore()
    },
    { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }
  )
}

function latches(parent, x, y) {
  box(parent, 0.133, 0.176, 0.032, brass, x, y, 0.461, 0.022)
  box(parent, 0.086, 0.11, 0.026, bronze, x, y, 0.482, 0.011)
  box(parent, 0.066, 0.081, 0.024, brass, x, y + 0.015, 0.5, 0.012)
  disc(parent, 0.012, 0.006, ink, x, y - 0.026, 0.515)
  box(parent, 0.134, 0.02, 0.023, brass, x, y + 0.063, 0.503, 0.006)
  for (const side of [-1, 1]) disc(parent, 0.009, 0.01, enamel, x + side * 0.049, y - 0.061, 0.486)
}
function band(g, x, y, h, z = 0) {
  box(g, 0.153, h - 0.003, 0.914, hide, x, y, z, 0.024)
  plane(g, 0.127, h - 0.004, z ? lidChecks : checks, x, y, z + 0.46)
  const top = plane(g, 0.127, 0.894, checks, x, y + h * 0.5 + 0.002, z)
  top.rotation.x = -PI / 2
}
function shell(parent) {
  const lower = group(parent)
  box(lower, 1.72, 0.557, 0.895, leather, 0, -0.085, 0, 0.105, 3)
  for (const y of [-0.328, 0.168]) box(lower, 1.726, 0.035, 0.903, enamel, 0, y, 0, 0.017)
  box(lower, 1.687, 0.04, 0.878, bronze, 0, 0.19, 0, 0.019)
  box(lower, 1.63, 0.11, 0.83, '#f48417', 0, 0.205, 0, 0.049)
  for (let i = 0; i < 14; i++)
    orb(lower, 0.08, 0.047, 0.067, i % 2 ? '#ff9411' : '#ffae23', -0.731 + i * 0.112, 0.219, 0.363)
  for (const side of [-1, 1]) {
    const x = side * 0.486
    band(lower, x, -0.081, 0.546)
    box(lower, 0.15, 0.05, 0.675, bronze, x, -0.36, 0, 0.024)
    box(lower, 0.153, 0.088, 0.133, brass, side * 0.777, -0.292, 0.391, 0.043)
    box(lower, 0.068, 0.164, 0.091, brass, side * 0.817, -0.241, 0.406, 0.03)
    disc(lower, 0.015, 0.012, bronze, side * 0.808, -0.219, 0.452)
    disc(lower, 0.014, 0.012, bronze, side * 0.746, -0.289, 0.46)
    disc(lower, 0.032, 0.014, brass, side * 0.8, -0.25, 0.442)
    const hx = side * 0.263
    box(lower, 0.129, 0.09, 0.04, brass, hx, 0.038, 0.466, 0.024)
    disc(lower, 0.029, 0.045, bronze, hx, 0.035, 0.492)
    latches(lower, side * 0.362, 0.154)
    for (let i = 0; i < 2; i++)
      disc(lower, 0.012, 0.009, brass, hx + side * (-0.047 + 0.094 * i), 0.045, 0.49)
  }
  const path = [
    [-0.261, 0.047, 0.5],
    [-0.254, -0.042, 0.573],
    [-0.22, -0.082, 0.617],
    [0, -0.089, 0.645],
    [0.22, -0.082, 0.617],
    [0.254, -0.042, 0.573],
    [0.261, 0.047, 0.5],
  ]
  pipe(lower, path, 0.041, hide, 24, false, 10)
  const stitching = new T.CatmullRomCurve3(path.map(([x, y, z]) => new T.Vector3(x, y + 0.02, z + 0.035)))
  for (let i = 0; i < 31; i++) {
    const a = stitching.getPoint(i / 31),
      b = stitching.getPoint((i + 0.63) / 31)
    beam(lower, a.toArray(), b.toArray(), 0.0027, '#ebb45e', 0.0027, 4)
  }
  const rand = rng(228)
  for (let i = 0; i < 24; i++) {
    const x = rand() * 1.39 - 0.695
    if (Math.abs(Math.abs(x) - 0.49) < 0.1) continue
    box(
      lower,
      0.009 + rand() * 0.04,
      0.004,
      0.003,
      '#f9de97',
      x,
      -0.303 + rand() * 0.062,
      0.448
    ).rotation.z = rand() - 0.5
  }
  bake(lower)
  const lid = group(parent, 0, 0.196, -0.392)
  box(lid, 1.72, 0.192, 0.895, leather, 0, 0.094, 0.392, 0.086, 3)
  box(lid, 1.706, 0.029, 0.892, enamel, 0, 0.02, 0.393, 0.014, 2)
  box(lid, 1.64, 0.038, 0.827, '#ff961e', 0, -0.003, 0.393, 0.018)
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 10; i++) {
      const x = -0.689 + i * 0.151,
        y = 0.099 + row * 0.182
      orb(lid, 0.105, 0.023, 0.132, row % 2 ? '#ffac28' : '#f99e1e', x, -0.028, y, 8)
      disc(lid, 0.012, 0.033, brass, x, -0.056, y).rotation.x = 0
    }
  for (let i = 0; i < 3; i++) box(lid, 1.24, 0.029, 0.037, '#bd5323', 0, -0.062, 0.133 + i * 0.076, 0.012)
  for (const side of [-1, 1]) {
    band(lid, side * 0.486, 0.098, 0.19, 0.393)
    box(lid, 0.132, 0.076, 0.04, brass, side * 0.362, 0.044, 0.847, 0.018)
    cyl(lid, 0.026, 0.142, brass, side * 0.49, 0.03, 0).rotation.z = PI / 2
  }
  bake(lid)
  return lid
}

export function topHat(parent, x, y, z, scale = 1) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(scale)
  const crown = group(g)
  crown.rotation.z = -0.075
  cyl(crown, 0.27, 0.25, black, 0, 0.11, 0, 0.3, 36)
  cyl(g, 0.346, 0.04, black, 0, 0, 0, 0.355, 40)
  cyl(g, 0.281, 0.064, red, 0, 0.065, 0, 0.29, 36)
  cyl(g, 0.283, 0.01, brass, 0, 0.034, 0, 0.284, 36)
  cyl(crown, 0.303, 0.019, charcoal, 0, 0.229, 0, 0.304, 36)
  for (let i = 0; i < 5; i++) {
    const a = i * 0.21 - 0.75
    box(crown, 0.018, 0.006, 0.006, '#a3744f', 0.296 * Math.sin(a), 0.218, 0.296 * Math.cos(a)).rotation.y =
      a
  }
  ring(g, 0.336, 0.009, brass, 0, 0, 0, 38).rotation.x = PI / 2
  box(g, 0.05, 0.048, 0.02, brass, 0.152, 0.061, 0.245, 0.004).rotation.z = 0.15
  return bake(g)
}

function rabbit(parent) {
  const head = group(parent, -0.153, 0.49, 0.094)
  const face = group(head)
  orb(face, 0.25, 0.226, 0.22, wool, 0, -0.008, 0, 24)
  orb(face, 0.109, 0.063, 0.047, '#552f2b', 0, -0.142, 0.177)
  for (const side of [-1, 1]) {
    orb(face, 0.104, 0.071, 0.083, wool, 0.072 * side, -0.086, 0.157, 18)
    box(face, 0.038, 0.062, 0.025, enamel, side * 0.02, -0.123, 0.223, 0.007)
    for (let n = 0; n < 3; n++) {
      const y = -0.06 - n * 0.021
      beam(
        face,
        [side * 0.121, y, 0.243],
        [side * (0.3 + n * 0.008), y + 0.04 - 0.044 * n, 0.246],
        0.003,
        '#7c4425',
        0.001,
        4
      )
    }
    orb(face, 0.024, 0.061, 0.013, pink, 0.17 * side, -0.067, 0.143).rotation.z = 0.32 * side
  }
  orb(face, 0.044, 0.032, 0.027, '#e66f5e', 0, -0.051, 0.248, 16)
  bake(face)
  const hat = topHat(head, 0, 0.133, -0.043, 0.98)
  hat.rotation.set(-0.12, 0.18, 0.135)
  const ears = [],
    eyes = [],
    brows = []
  for (const side of [-1, 1]) {
    const ear = group(head, side * 0.118, 0.296, -0.06)
    orb(ear, 0.086, 0.31, 0.054, wool, 0, 0.264, 0, 18)
    orb(ear, 0.055, 0.24, 0.027, pink, 0, 0.284, 0.037, 16)
    bake(ear)
    ears.push(ear)
    const eye = group(head, 0.108 * side, 0.012, 0.19)
    orb(eye, 0.025, 0.039, 0.022, '#201c20', 0, 0, 0)
    orb(eye, 0.008, 0.01, 0.004, '#fffce7', 0.006, 0.012, 0.02)
    eyes.push(eye)
    const brow = orb(head, 0.066, 0.016, 0.023, '#462820', 0.112 * side, 0.064, 0.19)
    brows.push(brow)
    const paw = group(head, side * 0.177, -0.14, 0.272)
    orb(paw, 0.066, 0.046, 0.081, wool, 0, 0.011, -0.029)
    for (let j = -1; j <= 1; j++)
      orb(
        paw,
        0.023,
        0.038,
        0.041,
        wool,
        j * 0.034,
        0.001 + 0.003 * Math.abs(j),
        0.043 - 0.006 * Math.abs(j)
      )
    bake(paw)
  }
  const rand = rng(125)
  const tufts = group(head)
  for (let i = 0; i < 36; i++) {
    const a = rand() * TAU
    orb(tufts, 0.012, 0.019, 0.014, wool, 0.244 * Math.cos(a), 0.2 * Math.sin(a), 0.007, 5).rotation.z =
      a - PI / 2
  }
  bake(tufts)
  return { head, ears, eyes, brows, hat }
}

export function glove(parent, x, y, z, scale = 1) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(scale)
  cyl(g, 0.092, 0.235, black, 0.055, -0.016, 0, 0.07).rotation.z = -1.55
  cyl(g, 0.115, 0.083, enamel, 0.184, -0.018, 0, 0.104).rotation.z = -1.55
  disc(g, 0.027, 0.012, brass, 0.18, -0.014, 0.11)
  orb(g, 0.124, 0.095, 0.056, wool, 0.31, -0.008, 0, 16)
  for (let i = 0; i < 4; i++) {
    const a = (i - 1.5) * 0.295
    const digit = orb(
      g,
      0.109 - i * i * 0.0019,
      0.026,
      0.03,
      wool,
      0.42 - Math.abs(a) * 0.04,
      0.16 * a,
      0.005,
      14
    )
    digit.rotation.z = a
  }
  orb(g, 0.086, 0.037, 0.037, wool, 0.327, 0.083, 0.024).rotation.z = 1.04
  return bake(g)
}

// Cloth simulated in the inertial world frame. Corrugate and twist a mesh,
// retaining segment lengths even when the case changes direction suddenly.
class Scarf {
  constructor(scene) {
    this.n = 22
    this.cur = Array.from({ length: this.n }, () => new T.Vector3())
    this.old = this.cur.map((v) => v.clone())
    const g = new T.BufferGeometry(),
      verts = new Float32Array(this.n * 9),
      indices = [],
      colors = []
    for (let i = 0; i < this.n; i++) {
      const stripe = i === this.n - 2 || i === this.n - 4
      for (let j = 0; j < 3; j++) {
        colors.push(1, stripe ? 2.65 : 1, stripe ? 2 : 1)
        if (i > 0 && j > 0) {
          const k = i * 3 + j
          indices.push(k - 4, k - 1, k, k, k - 3, k - 4)
        }
      }
    }
    g.setAttribute('position', new T.BufferAttribute(verts, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.setIndex(indices)
    this.mat = silk.clone()
    this.mat.vertexColors = true
    this.o = mesh(scene, g, this.mat)
    this.o.frustumCulled = false
    this.buffer = verts
    this.tmp = new T.Vector3()
    this.last = 0
  }
  update(root, s, t, dt, still) {
    const origin = this.cur[0]
    const p = this.tmp.set(-0.66, 0.206, -0.044).applyMatrix4(root.matrixWorld)
    const reset = p.distanceToSquared(origin) > 0.6 || dt > 0.12 || this.last === 0
    origin.copy(p)
    const len = 0.083 + s.hinge * 0.022
    const n = this.n
    const time = clamp(dt, 0.002, 0.035)
    for (let i = 1; i < n; i++) {
      const v = this.cur[i],
        b = this.old[i]
      const a = t * 4 - i * 0.52
      if (reset || still) {
        v.copy(origin)
        v.x -= len * i * 0.88
        v.y += Math.sin(a * 0.55) * 0.19 + i * 0.017
        b.copy(v)
      } else {
        const damping = Math.pow(0.884, time * 60) * clamp(time / this.last, 0.3, 1.5)
        p.subVectors(v, b).multiplyScalar(damping)
        b.copy(v)
        v.add(p)
        v.x += (-10 - s.vx * 1.2 + Math.cos(a) * 8) * time * time
        v.y += (3 + Math.sin(a) * 34) * time * time
        v.z += (Math.cos(a * 0.8) * 11 - 3) * time * time
        if (s.deck >= 0 && Math.abs(v.x - origin.x) < 1.8) v.y = Math.max(v.y, s.y - 0.23)
      }
    }
    this.last = time
    for (let j = 0; j < 6; j++)
      for (let i = 1; i < n; i++) {
        const a = this.cur[i - 1],
          b = this.cur[i]
        p.subVectors(b, a)
        const l = p.length() || 0.01
        p.multiplyScalar(((l - len) / l) * (i === 1 ? 1 : 0.5))
        if (i > 1) a.add(p)
        b.sub(p)
      }
    for (let i = 0; i < n; i++) {
      const v = this.cur[i],
        a = t * 4 - i * 0.54
      const w = 0.078 + (0.045 * i) / n
      const tangent = p
        .subVectors(this.cur[Math.min(i + 1, n - 1)], this.cur[Math.max(i - 1, 0)])
        .normalize()
      const tilt = 0.26 + Math.cos(a * 0.5) * 0.66
      for (let j = 0; j < 3; j++) {
        const k = (3 * i + j) * 3,
          offset = (j - 1) * w
        this.buffer[k] = v.x + tangent.y * offset
        this.buffer[k + 1] = v.y - tangent.x * offset * Math.cos(tilt)
        this.buffer[k + 2] = v.z + offset * Math.sin(tilt) + (j === 1 ? 0.017 : 0)
      }
    }
    this.o.geometry.attributes.position.needsUpdate = true
    this.o.geometry.computeVertexNormals()
  }
}
export class Suitcase {
  constructor(scene) {
    this.anchor = group(scene)
    this.roll = group(this.anchor)
    this.shell = group(this.roll)
    this.lid = shell(this.shell)
    this.bunny = rabbit(this.shell)
    this.arm = glove(this.shell, 0.799, 0.168, 0.228, 1.025)
    this.ticket = group(this.shell, -0.213, -0.047, 0.647)
    pipe(
      this.ticket,
      [
        [0, 0.032, -0.022],
        [-0.02, 0.04, 0.015],
        [0, -0.098, 0.04],
        [0.032, -0.121, 0.047],
      ],
      0.006,
      bronze,
      8
    )
    box(this.ticket, 0.137, 0.243, 0.012, honey, 0.032, -0.205, 0.044, 0.006)
    plane(this.ticket, 0.132, 0.234, tag, 0.032, -0.205, 0.052)
    disc(this.ticket, 0.017, 0.01, brass, 0.032, -0.113, 0.056)
    this.stickers = [
      [-0.651, -0.035, 0.216, 0.17, 0.18],
      [0.664, -0.095, 0.232, 0.17, -0.21],
      [0.207, -0.208, 0.182, 0.135, 0.16],
      [-0.592, -0.196, 0.183, 0.13, -0.1],
      [0.612, 0.079, 0.177, 0.11, 0.14],
      [0.723, -0.218, 0.172, 0.112, 0.22],
      [0.006, -0.205, 0.162, 0.107, -0.31],
      [0.148, 0.058, 0.106, 0.078, 0.17],
    ].map(([x, y, w, h, angle], i) => {
      const o = plane(this.shell, w, h, decal(i), x, y, 0.452 + i * 0.0003)
      o.rotation.z = angle
      return o
    })
    const priority = printed('priority', 320, 96, (c, w, h) => {
      c.fillStyle = '#ffe084'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#b7351d'
      c.fillRect(8, 8, w - 16, h - 16)
      lettering(c, 'PRIORITY', 160, 48, 71, butter, 281, 'italic 900')
    })
    this.priority = plane(this.shell, 0.405, 0.117, priority, -0.5, 0.066, 0.459)
    this.priority.rotation.z = 0.17
    const kick = group(this.roll)
    this.foot = kick
    box(kick, 1.38, 0.056, 0.734, brass, 0.69, 0, 0, 0.024)
    box(kick, 1.26, 0.028, 0.626, orange, 0.678, 0.033, 0, 0.013)
    box(kick, 0.224, 0.047, 0.723, black, 1.24, -0.036, 0, 0.023)
    disc(kick, 0.06, 0.81, brass, 0, 0, 0)
    bake(kick)
    this.spring = group(this.roll)
    const pts = []
    for (let i = 0; i <= 56; i++)
      pts.push([0.067 * Math.sin((i * TAU) / 8), i / 56, 0.062 * Math.cos((i * TAU) / 8)])
    pipe(this.spring, pts, 0.018, brass, 86, false, 5)
    this.scarf = new Scarf(scene)
    this.clamps = [-1, 1].map((side) => {
      const g = group(this.roll, 0.745 * side, 0.08, 0.29)
      box(g, 0.432, 0.065, 0.115, brass, 0.207 * side, 0, 0, 0.029)
      box(g, 0.091, 0.155, 0.115, brass, 0.4 * side, -0.051, 0, 0.026)
      disc(g, 0.052, 0.11, bronze, 0, 0, 0.003)
      return bake(g)
    })
    this.blob = shadow(scene, 2.67, 1.45, 0, 0.01, 0)
    this.blob.rotation.order = 'YXZ'
    this.earV = 0
    this.ear = 0
    this.lastLand = 0
  }
  update(sim, dt, t, still = false) {
    const s = sim.s,
      hit = clamp(s.impact / 18)
    const { head, eyes, ears, brows, hat } = this.bunny
    const reveal = s.show >= 3 ? ease(s.finale / 0.5) : 0
    const pulse = still ? 0 : Math.sin(t * 2.8)
    place(this.anchor, s.x, s.y)
    this.roll.rotation.z = s.angle
    this.shell.scale.y = 1 - s.charge * 0.104 - hit * 0.105
    this.shell.scale.x = 1 + hit * 0.045
    this.lid.rotation.x = -0.058 - 0.094 * s.charge - 0.54 * s.hinge - 0.29 * hit - reveal * 0.97
    this.lid.rotation.z = -s.lean * 0.031
    this.priority.visible = !!s.express
    this.stickers.forEach((o, i) => (o.visible = i < 2 + Math.floor(s.stage / 5)))
    const upright = Math.cos(s.angle)
    const above = upright > 0 ? 1 : -1
    const emerges = ease((Math.abs(upright) - 0.12) / 0.62)
    head.scale.setScalar(0.01 + 0.99 * emerges)
    head.position.y =
      above *
      (0.18 +
        emerges * (0.408 + s.charge * 0.054 + s.hinge * 0.171 - hit * 0.08 + 0.011 * pulse + reveal * 0.41))
    head.rotation.z = (above === 1 ? 0 : PI) + clamp(s.omega * 0.047, -0.21, 0.21) - 0.046 * pulse
    head.rotation.y = clamp(s.vx * 0.038, -0.62, 0.62) + 0.12
    hat.rotation.z = 0.134 + clamp(s.omega * 0.043, -0.22, 0.22)
    const blink = (t * 1.19) % 4.7
    const time = Math.min(0.033, dt)
    if (this.lastLand !== s.landed) this.earV += hit * 4.6
    this.lastLand = s.landed
    this.earV += (-s.vx * 0.069 - this.ear) * time * 109 - this.earV * time * 12
    this.ear += time * this.earV
    for (let i = 0; i < 2; i++) {
      const sign = i * 2 - 1
      ears[i].rotation.z = sign * -0.265 - (still ? 0 : this.ear) + 0.071 * pulse + s.charge * 0.17 * sign
      ears[i].rotation.x = -0.16 - 0.22 * i - hit * 0.56 + s.charge * 0.2 + clamp(-s.vy * 0.025, -0.46, 0.4)
      eyes[i].scale.y = blink < 0.14 ? Math.max(0.05, Math.abs(blink - 0.07) * 14) : 1 + hit * 0.42
      brows[i].rotation.z = (s.vy < -14 ? -0.38 : 0.39 + hit * 0.33) * sign
      this.clamps[i].visible = (s.bite > 0 || s.grip !== 0) && (s.grip === 0 || -s.grip === sign)
      this.clamps[i].rotation.z = sign * (s.grip === 0 ? -0.28 : s.grip * 0.18)
    }
    this.arm.scale.setScalar(Math.max(0.001, 1 - reveal) * 0.96)
    this.arm.visible = reveal < 0.99
    this.arm.rotation.z =
      0.22 + 0.23 * pulse - 0.06 * s.vx + clamp(-s.vy * 0.055, -0.75, 0.9) + reveal * 0.56
    this.arm.rotation.x = s.omega * 0.22 + pulse * 0.24
    this.ticket.rotation.z = 0.18 - clamp(s.vx * 0.095, -0.8, 0.8) + Math.sin(t * 8) * 0.075
    this.ticket.rotation.x = -0.46 - 0.05 * Math.abs(s.omega)
    this.foot.position.set(-0.68 * s.side, -0.318, 0)
    this.foot.rotation.z = s.side * (s.deck < 0 ? -1.09 * s.hinge : 0)
    this.foot.scale.x = s.side
    this.spring.visible = s.hinge > 0.06
    this.spring.position.set(0.11 * s.side, -0.32 - 0.74 * s.hinge, 0.134)
    this.spring.scale.y = 0.079 + 0.74 * s.hinge
    this.anchor.updateMatrixWorld(true)
    this.scarf.update(this.anchor, s, t, dt, still)
    let nearest = null,
      gap = 4
    for (let i = 0; i < sim.count; i++) {
      const p = sim.decks[i]
      const dx = s.x - p.x
      if (Math.abs(dx) > p.width / 2 + 0.15) continue
      const d = s.y - (p.y + p.grade * dx)
      if (d >= 0.16 && d < gap) {
        nearest = p
        gap = d
      }
    }
    this.blob.visible = !!nearest
    if (nearest) {
      place(this.blob, s.x, s.y - gap + 0.027)
      this.blob.rotation.z = 0
      this.blob.material.opacity = clamp(1.39 - gap * 0.36)
      this.blob.scale.x = 2.36 + gap * 0.39
    }
  }
}
