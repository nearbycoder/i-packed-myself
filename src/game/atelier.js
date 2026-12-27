import * as T from 'three'
import { clamp } from './math.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export { T }
export const PI = Math.PI,
  TAU = 2 * PI,
  R = 41
export { clamp }
export const lerp = (a, b, t) => a + (b - a) * t
export const ease = (v) => {
  v = clamp(v)
  return v * v * (3 - 2 * v)
}
export const mix = (v, dest, dt, rate = 8) => lerp(v, dest, 1 - Math.exp(-rate * dt))
export function rng(seed = 371) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export function world(out, x, y, z = 0) {
  const a = x / R
  return out.set(Math.sin(a) * (R + z), y, Math.cos(a) * (R + z) - R)
}
export function place(o, x, y, z = 0) {
  world(o.position, x, y, z)
  o.rotation.y = x / R
  return o
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent?.add(g)
  return g
}

const cache = new Map(),
  solid = new Map(),
  painted = new Map()
function geom(key, create) {
  if (!cache.has(key)) cache.set(key, create())
  return cache.get(key)
}
export const pigment = (color, roughness = 0.64, metalness = 0, extra = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...extra })
export function paint(mat) {
  if (typeof mat !== 'string' && typeof mat !== 'number') return mat
  if (!solid.has(mat)) solid.set(mat, pigment(mat))
  return solid.get(mat)
}
export function flat(color, options = {}) {
  return new T.MeshBasicMaterial({ color, ...options })
}
export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geometry, paint(material))
  o.position.set(x, y, z)
  o.castShadow = !o.material.transparent && !o.material.isMeshBasicMaterial
  o.receiveShadow = !o.material.isMeshBasicMaterial
  parent?.add(o)
  return o
}

export function box(parent, w, h, d, material, x = 0, y = 0, z = 0, r = 0, n = 1) {
  const geometry = r
    ? geom([w, h, d, r, n].join(','), () => new RoundedBoxGeometry(w, h, d, n, r))
    : geom('box', () => new T.BoxGeometry())
  const o = mesh(parent, geometry, material, x, y, z)
  if (!r) o.scale.set(w, h, d)
  return o
}
export function orb(parent, w, h, d, material, x = 0, y = 0, z = 0, n = 12) {
  const o = mesh(
    parent,
    geom('s' + n, () => new T.SphereGeometry(1, n, Math.ceil(n * 0.67))),
    material,
    x,
    y,
    z
  )
  o.scale.set(w, h, d)
  return o
}
export function cyl(parent, r, h, material, x = 0, y = 0, z = 0, top = r, n = 20) {
  const ratio = r ? top / r : 1
  const o = mesh(
    parent,
    geom('c' + ratio + '/' + n, () => new T.CylinderGeometry(ratio, 1, 1, n)),
    material,
    x,
    y,
    z
  )
  o.scale.set(r, h, r)
  return o
}
export function disc(parent, r, h, mat, x = 0, y = 0, z = 0, n = 24) {
  const o = cyl(parent, r, h, mat, x, y, z, r, n)
  o.rotation.x = PI / 2
  return o
}
export function ring(parent, r, t, mat, x = 0, y = 0, z = 0, n = 32, arc = TAU) {
  return mesh(
    parent,
    geom('r' + [r, t, n, arc], () => new T.TorusGeometry(r, t, 6, n, arc)),
    mat,
    x,
    y,
    z
  )
}
const up = new T.Vector3(0, 1, 0)
export function beam(parent, start, end, r, mat, top = r, n = 10) {
  const a = new T.Vector3(...start),
    b = new T.Vector3(...end),
    v = b.sub(a)
  const o = cyl(parent, r, v.length(), mat, 0, 0, 0, top, n)
  o.quaternion.setFromUnitVectors(up, v.normalize())
  o.position
    .copy(a)
    .add(new T.Vector3(...end))
    .multiplyScalar(0.5)
  return o
}
export function pipe(parent, points, r, mat, n = 20, closed = false, sides = 6) {
  const path = new T.CatmullRomCurve3(
    points.map((p) => new T.Vector3(...p)),
    closed
  )
  return mesh(parent, new T.TubeGeometry(path, n, r, sides, closed), mat)
}
export function imageTexture(w, h, draw, { tile = false, color = true, aniso = 4 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const map = new T.CanvasTexture(canvas)
  if (tile) map.wrapS = map.wrapT = T.RepeatWrapping
  if (color) map.colorSpace = T.SRGBColorSpace
  map.anisotropy = aniso
  return map
}
export function printed(key, w, h, draw, options = {}) {
  if (!painted.has(key)) {
    const map = imageTexture(w, h, draw)
    const { lit = true, ...opts } = options
    painted.set(
      key,
      lit ? pigment('#ffffff', 0.55, 0, { map, ...opts }) : flat('#ffffff', { map, ...opts })
    )
  }
  return painted.get(key)
}
export function plane(parent, w, h, mat, x = 0, y = 0, z = 0) {
  const o = mesh(
    parent,
    geom('plane', () => new T.PlaneGeometry()),
    mat,
    x,
    y,
    z
  )
  o.scale.set(w, h, 1)
  o.castShadow = false
  return o
}
export function lettering(c, text, x, y, size, color, maxWidth, font = '900', align = 'center') {
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'middle'
  c.font = font + ' ' + size + 'px "Barlow Condensed", sans-serif'
  c.fillText(text, x, y, maxWidth)
}
export function sign(parent, text, w, h, x, y, z, bg = '#102c3d', fg = '#fff1c3', size = 0.75) {
  const scale = clamp(Math.ceil((192 * w) / h), 128, 1536)
  const mat = printed(
    [text, bg, fg, size, w / h].join('-'),
    scale,
    192,
    (c, W, H) => {
      c.fillStyle = bg
      c.fillRect(0, 0, W, H)
      lettering(c, text, W / 2, H * 0.47, H * size, fg, W * 0.94)
    },
    { emissive: new T.Color('#473719'), emissiveIntensity: 0.14 }
  )
  return plane(parent, w, h, mat, x, y, z)
}

// Combine rigid subassemblies by surface finish. The original colour is
// kept in the vertices. Decals keep their own UVs and materials.
const baked = new Map()
export function bake(root, shadow = true) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    sets = new Map()
  root.traverse((o) => {
    if (!o.isMesh) return
    const m = o.material
    const colorOnly =
      m.isMeshStandardMaterial &&
      !m.map &&
      !m.normalMap &&
      !m.bumpMap &&
      !m.roughnessMap &&
      !m.transparent &&
      !m.emissive.getHex() &&
      !m.vertexColors
    const key = colorOnly ? [m.roughness, m.metalness, m.side].join(':') : m
    if (!sets.has(key)) sets.set(key, [])
    sets.get(key).push(o)
  })
  const batches = []
  for (const [key, parts] of sets) {
    const colored = typeof key === 'string'
    const geos = parts.map((p) => {
      const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone()
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, p.matrixWorld))
      if (colored) {
        const { r, g: green, b } = p.material.color
        const values = new Float32Array(3 * g.attributes.position.count)
        for (let i = 0; i < values.length; i += 3) {
          values[i] = r
          values[i + 1] = green
          values[i + 2] = b
        }
        g.setAttribute('color', new T.BufferAttribute(values, 3))
      }
      return g
    })
    let material = key
    if (colored) {
      if (!baked.has(key)) {
        const m = parts[0].material.clone()
        m.color.set(0xffffff)
        m.vertexColors = true
        baked.set(key, m)
      }
      material = baked.get(key)
    }
    const combined = new T.Mesh(geos.length === 1 ? geos[0] : mergeGeometries(geos), material)
    combined.castShadow = shadow && parts.some((o) => o.castShadow)
    combined.receiveShadow = parts.some((o) => o.receiveShadow)
    batches.push(combined)
  }
  root.clear()
  for (const b of batches) root.add(b)
  return root
}
export const ink = '#102a3a',
  midnight = '#082136',
  orange = '#ef582d',
  honey = '#ffb82f',
  butter = '#ffefca',
  aqua = '#25b2b0',
  blue = '#0083a7',
  coral = '#eb6b58',
  fern = '#247459',
  violet = '#775589'
export const enamel = pigment('#fff0cf', 0.34, 0.08),
  brass = pigment('#ecaa49', 0.29, 0.72),
  chrome = pigment('#d2d6cb', 0.23, 0.81),
  rubber = pigment('#263745', 0.78, 0.06),
  bulb = pigment('#fff6d8', 0.22, 0, { emissive: '#ffde97', emissiveIntensity: 1.05 }),
  bronze = pigment('#926142', 0.35, 0.64),
  hide = pigment('#78331c', 0.46, 0.08),
  wool = pigment('#fff3d7', 0.89),
  black = pigment('#101728', 0.72, 0.06)

export function granulate(seed, w, colored = false) {
  const rand = rng(seed)
  return imageTexture(
    w,
    w,
    (c, W, H) => {
      const img = c.createImageData(W, H)
      for (let i = 0; i < img.data.length; i += 4) {
        const grain = (rand() + rand() + rand() - 1.5) * 0.65
        img.data[i] = colored ? 220 + grain * 35 : 128 + grain * 80
        img.data[i + 1] = colored ? 220 + grain * 35 : 128 + (rand() - 0.5) * 95
        img.data[i + 2] = colored ? 220 + grain * 35 : 246
        img.data[i + 3] = 255
      }
      c.putImageData(img, 0, 0)
    },
    { tile: true, color: colored }
  )
}
export const grain = granulate(119, 256)
grain.repeat.set(2, 2)
// Grained hide, faded scars concentrated at the corners and a stitched seam.
// The same handwork is projected on both halves of the travelling case.
const hideMap = imageTexture(768, 320, (c, w, h) => {
  const r = rng(8935)
  const image = c.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const d = 4 * (y * w + x)
      const n = (r() + r() + r() - 1.5) * 25 + 3 * Math.sin(x * 0.46 + Math.sin(y * 0.161))
      const shade = Math.sin((y / h) * PI) * 6 + Math.cos(0.031 * x) * 1.8
      image.data[d] = 10 + n * 0.55
      image.data[d + 1] = 126 + n + shade
      image.data[d + 2] = 159 + n + shade
      image.data[d + 3] = 255
    }
  c.putImageData(image, 0, 0)
  for (let i = 0; i < 480; i++) {
    const a = r() * TAU
    const x = (r() < 0.5 ? 0 : w) + (r() - 0.5) * 154
    const y = (r() < 0.5 ? 0 : h) + (r() - 0.5) * 106
    c.fillStyle = r() < 0.5 ? '#d8a065' : '#f3d190'
    c.globalAlpha = 0.22 + r() * 0.68
    c.beginPath()
    c.ellipse(x, y, r() * 7 + 0.5, r() * 2 + 0.25, a, 0, TAU)
    c.fill()
  }
  c.globalAlpha = 0.46
  c.lineWidth = 1.8
  c.strokeStyle = '#8ad4cc'
  c.setLineDash([8, 6])
  c.beginPath()
  c.roundRect(26, 29, w - 52, h - 58, 30)
  c.stroke()
})
wool.normalMap = grain
wool.normalScale = new T.Vector2(0.36, 0.36)
export const leather = pigment('#ffffff', 0.475, 0.08, {
  map: hideMap,
  normalMap: grain,
  normalScale: new T.Vector2(0.77, 0.77),
  roughnessMap: grain,
})
export const silk = pigment('#ff521d', 0.3, 0.16, { side: T.DoubleSide })
export const shadowMat = flat('#301f1c', {
  map: imageTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 6, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,0.65)')
    g.addColorStop(0.5, 'rgba(255,255,255,0.3)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }),
  depthWrite: false,
  transparent: true,
  toneMapped: false,
})
export function shadow(parent, w, d, x, y, z, opacity = 1) {
  const mat = shadowMat.clone()
  mat.opacity = opacity
  const o = plane(parent, w, d, mat, x, y, z)
  o.rotation.x = -PI / 2
  return o
}
