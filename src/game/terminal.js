import {
  T,
  TAU,
  PI,
  box,
  cyl,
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
  disc,
  ink,
  orange,
  aqua,
  blue,
  honey,
  butter,
  black,
  enamel,
  brass,
  chrome,
  rubber,
  bulb,
  bronze,
  pigment,
  flat,
  clamp,
  lerp,
  ease,
  lettering,
  rng,
  shadow,
  sign,
  grain,
  imageTexture,
} from './atelier.js'
import { Reflector } from 'three/addons/objects/Reflector.js'

const panel = '#ffebc5',
  trim = '#b5dada',
  smoked = '#376879',
  bronzeGlass = '#ad754a'
const concrete = pigment('#f8dfba', 0.82, 0, { normalMap: grain, normalScale: new T.Vector2(0.14, 0.14) })
const cool = pigment('#71c6d2', 0.2, 0.31)
const glass = pigment('#416f77', 0.24, 0.44)
const windows = pigment('#3a8492', 0.18, 0.23)
const palmLeaves = ['#167062', '#349268', '#629948', '#18544f']
const lightBar = flat('#fff7d2')
export function logo(c, x, y, s, color) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.rotate(-0.22)
  c.fillStyle = color
  c.beginPath()
  c.moveTo(-42, 0)
  c.lineTo(2, -4)
  c.bezierCurveTo(26, -11, 38, -5, 42, -1)
  c.lineTo(35, 3)
  c.lineTo(5, 5)
  c.lineTo(-17, 24)
  c.lineTo(-28, 24)
  c.lineTo(-15, 5)
  c.lineTo(-34, 5)
  c.lineTo(-49, -12)
  c.lineTo(-39, -12)
  c.lineTo(-27, -3)
  c.fill()
  c.beginPath()
  c.moveTo(4, -2)
  c.quadraticCurveTo(-10, -32, -26, -28)
  c.lineTo(-10, 0)
  c.fill()
  c.restore()
}

export function jet(parent, x, y, z, scale, direction = 1) {
  const g = group(parent, x, y, z)
  g.scale.set(scale * direction, scale, scale)
  orb(g, 5.4, 0.65, 0.66, enamel, 0, 0, 0, 32)
  orb(g, 5.3, 0.201, 0.685, orange, 0, 0.08, 0, 28)
  orb(g, 4.98, 0.11, 0.673, ink, 0.32, 0.14, 0, 28)
  for (let i = 0; i < 19; i++) {
    const a = -3.05 + i * 0.38
    disc(g, 0.082, 0.029, panel, a, 0.15, 0.68 * Math.sqrt(1 - (a * 0.18) ** 2), 8)
  }
  orb(g, 0.445, 0.13, 0.45, glass, 4.52, 0.214, 0)
  const tail = box(g, 1.17, 2.12, 0.23, orange, -4.19, 0.755, 0, 0.095, 2)
  tail.rotation.z = 0.47
  disc(g, 0.39, 0.025, butter, -4.39, 1.22, 0.137)
  const mark = printed('fin', 256, 256, (c) => logo(c, 132, 122, 2.6, orange), { transparent: true })
  plane(g, 0.72, 0.72, mark, -4.39, 1.235, 0.153)
  for (const s of [-1, 1]) {
    box(g, 1.42, 0.107, 5.83, enamel, -0.67, -0.115, 2.9 * s, 0.045).rotation.y = -s * 0.41
    box(g, 0.7, 0.11, 2.65, enamel, -4.61, 0.32, 1.15 * s, 0.049).rotation.y = -s * 0.39
    for (let i = 0; i < 2; i++) {
      const px = 0.63 - i * 0.84,
        pz = (1.47 + i * 1.66) * s
      box(g, 0.53, 0.55, 0.096, chrome, px - 0.26, -0.37, pz)
      cyl(g, 0.316, 1.28, chrome, px, -0.58, pz, 0.36, 18).rotation.z = -PI / 2
      cyl(g, 0.286, 0.15, ink, px + 0.6, -0.58, pz, 0.27, 16).rotation.z = -PI / 2
      cyl(g, 0.322, 0.24, orange, px + 0.305, -0.58, pz, 0.355, 18).rotation.z = -PI / 2
    }
    orb(g, 0.12, 0.085, 0.13, s === 1 ? orange : aqua, -1.58, -0.12, 5.58 * s)
  }
  bake(g, false)
  return g
}

export function palm(parent, x, y, z, scale = 1) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(scale)
  cyl(g, 0.34, 0.65, orange, 0, 0.33, 0, 0.51)
  cyl(g, 0.52, 0.076, enamel, 0, 0.61, 0, 0.5)
  cyl(g, 0.44, 0.08, bronzeGlass, 0, 0.63, 0)
  cyl(g, 0.119, 1.78, bronzeGlass, 0, 1.44, 0, 0.08)
  const rand = rng(122)
  for (let i = 0; i < 12; i++) {
    const a = (TAU * i) / 12
    const h = 1 + rand() * 0.8
    const leaf = group(g, 0, 2.17, 0)
    leaf.rotation.y = a
    leaf.rotation.x = rand() * 0.32
    const color = palmLeaves[i % 4]
    pipe(
      leaf,
      [
        [0, 0, 0],
        [0.35, h * 0.42, 0],
        [0.85, h * 0.54, 0],
        [1.3, h * 0.25, 0],
      ],
      0.018,
      color,
      9,
      false,
      4
    )
    for (let j = 0; j < 8; j++) {
      const f = (j + 1) / 9
      const height = Math.sin(2.67 * f) * h * 0.5
      const size = 0.14 * Math.sin(f * PI) + 0.038
      const o = orb(leaf, 0.137, size * 0.39, size * 1.55, color, 1.3 * f, height, 0, 6)
      o.rotation.z = Math.cos(2.67 * f)
    }
  }
  bake(g)
  shadow(parent, 1.76 * scale, 1.28 * scale, x, y + 0.012, z)
  return g
}

export function bag(g, x, y, z, w, h, d, col) {
  box(g, w, h, d, col, x, y + h / 2, z, 0.081)
  for (let i of [-1, 1]) {
    const dx = x + i * w * 0.29
    box(g, w * 0.086, h + 0.015, d + 0.014, bronzeGlass, dx, y + h / 2, z, 0.027)
    box(g, 0.083, 0.084, 0.019, brass, dx, y + h * 0.65, z + d / 2 + 0.016, 0.009)
    box(g, 0.043, 0.096, d * 0.9, ink, dx, y, z)
  }
  pipe(
    g,
    [
      [x - 0.14, y + h, z],
      [x - 0.12, y + h + 0.102, z],
      [x + 0.12, y + h + 0.102, z],
      [x + 0.14, y + h, z],
    ],
    0.026,
    ink,
    8
  )
}
function chairs(parent, x, y, z, count = 4, col = orange) {
  const g = group(parent, x, y, z)
  for (let i = 0; i < count; i++) {
    box(g, 0.87, 0.121, 0.81, col, i, 0.54, 0, 0.06)
    box(g, 0.879, 0.92, 0.152, col, i, 1.01, -0.377, 0.075).rotation.x = -0.184
    box(g, 0.041, 0.054, 0.72, chrome, i + 0.47, 0.756, 0)
    box(g, 0.036, 0.3, 0.06, chrome, i + 0.47, 0.593, -0.279)
    if (i % 3 === 0 || i === count - 1) {
      box(g, 0.12, 0.48, 0.119, chrome, i, 0.243, 0)
      box(g, 0.13, 0.078, 0.8, chrome, i, 0.039, 0)
    }
  }
  box(g, count, 0.137, 0.173, ink, (count - 1) * 0.5, 0.414, 0)
  bake(g)
  shadow(parent, count + 1, 1.96, x + (count - 1) / 2, y + 0.012, z)
}

function sky(scene) {
  const sky = new T.Mesh(
    new T.SphereGeometry(222, 40, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        zenith: { value: new T.Color('#167caf') },
        horizon: { value: new T.Color('#bce4e5') },
        haze: { value: new T.Color('#ffe4ba') },
        sunset: { value: 0 },
      },
      vertexShader: `
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
    uniform vec3 zenith;
    uniform vec3 horizon;
    uniform vec3 haze;
    uniform float sunset;
    varying vec3 ray;
    void main() {
      vec3 n=normalize(ray);
      float f=smoothstep(-.38,.24,n.y);
      vec3 col=mix(haze,horizon,smoothstep(-.48,-.13,n.y));
      col=mix(col,zenith,f*.89);
      vec3 sun=normalize(vec3(.31,.025,-1.));
      col+=sunset*(vec3(2.65,1.26,.48)*pow(max(dot(n,sun),0.),88.)+vec3(2.,1.6,.87)*smoothstep(.9981,.9989,dot(n,sun)));
      float glow=pow(max(dot(n,normalize(vec3(-.68,.39,-.73))),0.),13.);
      gl_FragColor=vec4(col+vec3(.64,.69,.38)*glow,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    })
  )
  scene.add(sky)
  sky.renderOrder = -100
  return sky
}

export function tower(parent, x, z, h) {
  const g = group(parent, x, -0.34, z)
  cyl(g, 2.66, h, panel, 0, h / 2, 0, 1.18, 20)
  for (let i = 0; i < 7; i++)
    beam(g, [-0.6 + 0.2 * i, 0, 2.68], [-0.49 + 0.17 * i, h, 1.18], 0.035, bronzeGlass)
  cyl(g, 2.32, 1.8, concrete, 0, h, 0, 4.56)
  cyl(g, 4.69, 0.47, orange, 0, h + 0.96, 0)
  cyl(g, 4.3, 1.94, glass, 0, h + 2.1, 0, 4.95, 32)
  for (let i = 0; i < 24; i++) {
    const a = (TAU * i) / 24
    beam(
      g,
      [Math.sin(a) * 4.29, h + 1, Math.cos(a) * 4.29],
      [Math.sin(a) * 4.96, h + 3.1, Math.cos(a) * 4.96],
      0.06,
      enamel
    )
  }
  cyl(g, 5.42, 0.26, concrete, 0, h + 3.21, 0)
  cyl(g, 4.1, 0.49, panel, 0, h + 3.49, 0, 2.7)
  for (let i = -1; i <= 1; i++) {
    cyl(g, 0.075, 3 + (i === 0 ? 2 : 0), orange, i * 1.28, h + 4.93, 0)
    orb(g, 0.18, 0.19, 0.18, orange, i * 1.28, h + 6.43 + (i === 0 ? 1 : 0), 0)
  }
  return bake(g, false)
}

function terrazzo(scene, quality, y) {
  const root = group(scene, 0, y, 0)
  const random = rng(27)
  const tile = imageTexture(
    1024,
    1024,
    (c, w, h) => {
      c.fillStyle = '#f1c794'
      c.fillRect(0, 0, w, h)
      for (let i = 0; i < 5000; i++) {
        c.globalAlpha = 0.1 + random() * 0.32
        c.fillStyle = ['#fffbce', '#bd805e', '#837974', '#fff5c3'][i % 4]
        c.beginPath()
        c.ellipse(random() * w, random() * h, random() * 5, random() * 3, random() * TAU, 0, TAU)
        c.fill()
      }
      c.globalAlpha = 1
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#996841'
        c.fillRect(256 * i, 0, 2, h)
        c.fillRect(0, 256 * i, w, 2)
        c.fillStyle = '#ffebbd'
        c.fillRect(256 * i + 2, 0, 2, h)
        c.fillRect(0, 256 * i + 2, w, 2)
      }
    },
    { tile: true }
  )
  tile.repeat.set(9, 7)
  const norm = grain.clone()
  norm.repeat.set(46, 36)
  const floor = pigment('#fff7ed', 0.25, 0.12, {
    map: tile,
    normalMap: norm,
    normalScale: new T.Vector2(0.16, 0.16),
    roughnessMap: norm,
    transparent: true,
    opacity: quality ? 0.616 : 1,
    depthWrite: true,
  })
  plane(root, 72, 56, floor, 0, 0, 12).rotation.x = -PI / 2
  root.userData.reflections = (enabled) => {
    floor.opacity = enabled ? 0.616 : 1
    if (root.userData.mirror) {
      root.userData.mirror.visible = enabled
      return
    }
    if (!enabled) return
    const mirror = new Reflector(new T.PlaneGeometry(72, 56), {
      textureWidth: 768,
      textureHeight: 396,
      color: 0xebe1c7,
      clipBias: 0.0004,
    })
    mirror.position.set(0, -0.017, 12)
    mirror.rotation.x = -PI / 2
    mirror.onBeforeRender = ((run) =>
      function (...args) {
        floor.visible = false
        try {
          run.apply(this, args)
        } finally {
          floor.visible = true
        }
      })(mirror.onBeforeRender)
    root.add(mirror)
    root.userData.mirror = mirror
  }
  root.userData.reflections(quality)
  const detail = group(root)
  for (let side of [-1, 1]) {
    const a = side > 0 ? 1.46 : -1.52
    for (let i = 0; i < 2; i++) box(detail, 45, 0.008, 0.065, i ? honey : orange, 0, 0.006, a + 0.126 * i)
  }
  for (let i = -8; i < 9; i++) {
    for (let j = 0; j < 2; j++)
      box(detail, 0.273, 0.011, 0.062, ink, i * 2.4, 0.014, 1.905 + j * 0.17).rotation.y = j ? 0.65 : -0.65
  }
  bake(detail, false)
  return root
}

export function board(parent, x, y, z, words, id, w = 4.9, bg = ink) {
  const g = group(parent, x, y, z)
  for (let i of [-1, 1]) cyl(g, 0.029, 4, chrome, i * w * 0.361, 2.13, 0)
  box(g, w + 0.12, 1.17, 0.19, ink, 0, 0, 0, 0.061)
  box(g, w + 0.047, 1.092, 0.195, brass)
  sign(g, words, w - 1.07, 1, -0.525, 0, 0.105, bg, butter, 0.69)
  sign(g, id, 1.07, 1, w / 2 - 0.535, 0, 0.108, honey, ink, 0.82)
  return bake(g, false)
}
export class Terminal {
  constructor(scene, quality) {
    this.sky = sky(scene)
    this.slices = []
    this.crossings = []
    this.t = 0
    this.lobby = terrazzo(scene, quality, 0)
    const set = group(scene)
    this.slices.push([set, 4, 14])
    // A curtain wall overlooking the apron with a fluted concrete ticket hall.
    box(set, 160, 0.24, 56, '#b78c72', 0, -0.59, -26)
    for (let i = -8; i <= 8; i++) {
      const x = i * 3.77
      box(set, 0.126, 15, 0.219, smoked, x, 7.45, -6.92)
      box(set, 0.038, 15, 0.243, trim, x - 0.059, 7.45, -6.92)
      if (i % 3 === 0) {
        cyl(set, 0.244, 12, concrete, x, 6, -6.51, 0.325)
        cyl(set, 0.325, 1.8, concrete, x, 11.85, -6.51, 1.11)
        cyl(set, 0.323, 0.27, brass, x, 0.135, -6.51)
      }
      for (let j = 0; j < 2; j++) box(set, 3.77, 0.055, 0.073, trim, x + 1.89, 2.1 + j * 5.4, -6.97)
    }
    for (let x = -40; x < 42; x += 6.2) {
      box(set, 6.08, 3.8, 3, windows, x, 1.91, -27.2)
      for (let n = -3; n <= 3; n++) box(set, 0.077, 4, 0.14, trim, x + 0.85 * n, 2, -25.66)
      cyl(set, 0.228, 3.55, concrete, x, 1.72, -23.7, 0.3)
      cyl(set, 0.303, 1.13, concrete, x, 3.51, -23.7, 2.06)
      box(set, 6.26, 0.362, 6.73, concrete, x, 4.1, -25.07, 0.17)
      box(set, 6.25, 0.135, 0.2, orange, x, 4.2, -21.69)
    }
    tower(set, 7.76, -33, 11)
    tower(set, -28, -46, 15)
    const parked = jet(set, 12.27, 2.33, -15, 1.63, 1)
    parked.rotation.y = -0.26
    const line = group(set)
    for (let i = 0; i < 13; i++) {
      const x = i * 1.26 - 8
      cyl(line, 0.062, 0.96, brass, x, 0.53, -4.81)
      cyl(line, 0.201, 0.092, chrome, x, 0.053, -4.81)
      orb(line, 0.103, 0.119, 0.103, brass, x, 1.02, -4.81)
      if (i > 0)
        pipe(
          line,
          [
            [x - 1.25, 0.96, -4.81],
            [x - 0.625, 0.76, -4.81],
            [x, 0.96, -4.81],
          ],
          0.03,
          orange,
          9
        )
    }
    bake(line)
    for (let i = -3; i <= 3; i++) {
      const x = i * 8.4
      if (i !== 0) palm(set, x - 1.31, 0, -4.01, i % 2 ? 1.15 : 0.85)
      chairs(set, x - 0.31, 0, -5.77, 5, i % 2 ? orange : aqua)
    }
    const desk = group(set, -10.85, 0, -3.27)
    box(desk, 3.73, 1.27, 1.27, aqua, 0, 0.66, 0, 0.109)
    box(desk, 4, 0.142, 1.46, panel, 0, 1.352, 0, 0.067)
    sign(desk, 'ENCORE  AIR', 2.77, 0.62, 0, 0.74, 0.65, ink, honey, 0.77)
    for (let i = 0; i < 2; i++) {
      box(desk, 0.71, 0.59, 0.24, ink, i * 1.58 - 0.81, 1.69, -0.11, 0.08)
      box(desk, 0.85, 0.052, 0.41, panel, i * 1.58 - 0.81, 1.454, 0.279, 0.024)
    }
    bake(desk)
    board(set, -8.53, 4.26, -3.94, 'CHECK-IN', '01', 5.55)
    board(set, 11.76, 4.8, -5.26, 'BAG DROP', '02', 5.38)
    const upper = group(scene)
    this.slices.push([upper, 13, 12])
    for (let i = 0; i < 10; i++) {
      box(upper, 46, 0.18, 0.44, i % 3 ? concrete : lightBar, 0, 12.16, -6 - i * 1.2)
    }
    box(upper, 55, 0.56, 8, panel, 0, 11.57, -9)
    box(upper, 56, 0.28, 0.32, orange, 0, 11.31, -4.94)
    bake(upper, false)
    this.fly = jet(scene, 0, 5, -41, 1.15, 1)
    this.fly.rotation.z = 0.15
    // Little sculpted cloud islands in the open central court.
    const r = rng(621)
    for (let k = 0; k < 5; k++) {
      const clouds = group(scene)
      this.slices.push([clouds, 6 + k * 34, 48])
      for (let n = 0; n < 7; n++) {
        const x = (r() - 0.5) * 176,
          y = r() * 39 + 34 * k - 9,
          z = -42 - r() * 39
        for (let l = 0; l < 5; l++)
          orb(clouds, r() * 6 + 3, r() * 2.9 + 0.7, 4, '#fff5e7', x + l * 4, y + (r() - 0.5) * 2, z, 9)
      }
      bake(clouds, false)
    }
  }
  update(t, cam, y) {
    this.sky.position.copy(cam.position)
    this.lobby.visible = y < (cam.aspect < 0.91 ? 16 : 10.4)
    for (const [g, h, r] of this.slices) g.visible = Math.abs(h - y) < r
    this.fly.position.x = ((t * 4.83 + 31) % 128) - 64
    this.fly.position.y = 8 + (Math.floor((t * 4.83 + 31) / 128) % 5) * 26 + this.fly.position.x * 0.14
  }
}
