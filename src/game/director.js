import { T, PI, TAU, clamp, mix, lerp, ease, imageTexture, world, group } from './atelier.js'
import { Lens } from './lens.js'
import { Scenery } from './scenery.js'
import { Terminal } from './terminal.js'
import { Pockets } from './props.js'
import { Matinee } from './matinee.js'
import { Suitcase } from './case.js'
import { Decks } from './conveyors.js'

function environment(renderer) {
  const s = imageTexture(768, 384, (c, w, h) => {
    const gradient = c.createLinearGradient(0, 0, 0, h)
    ;[
      [0, '#68c8ed'],
      [0.28, '#b7e4ff'],
      [0.5, '#f8eee3'],
      [0.54, '#be906a'],
      [1, '#524b49'],
    ].forEach(([a, b]) => gradient.addColorStop(a, b))
    c.fillStyle = gradient
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < 9; i++) {
      c.fillStyle = i % 3 ? '#ffffff' : '#66564d'
      c.fillRect(i * 94, 119, 25, 95)
    }
    c.fillStyle = '#ffdc9a'
    c.fillRect(53, 63, 173, 44)
  })
  s.mapping = T.EquirectangularReflectionMapping
  const pmrem = new T.PMREMGenerator(renderer)
  const env = pmrem.fromEquirectangular(s).texture
  s.dispose()
  pmrem.dispose()
  return env
}

const target = new T.Vector3(),
  focus = new T.Vector3(),
  temp = new T.Vector3()
export class Director {
  constructor(canvas, sim, options) {
    this.canvas = canvas
    this.sim = sim
    this.options = options
    const mobile = matchMedia('(pointer:coarse)').matches
    this.mobile = mobile
    const renderer = new T.WebGLRenderer({
      canvas,
      antialias: options.quality === 'high' || (!mobile && devicePixelRatio <= 1.25),
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    })
    this.renderer = renderer
    const gl = renderer.getContext(),
      probe = gl.getExtension('WEBGL_debug_renderer_info')
    this.software =
      probe &&
      /swiftshader|llvmpipe|software|lavapipe/i.test(gl.getParameter(probe.UNMASKED_RENDERER_WEBGL))
    this.full = options.quality === 'high' || (options.quality === 'auto' && !mobile && !this.software)
    this.low = options.quality === 'lite' || (options.quality === 'auto' && this.software)
    renderer.outputColorSpace = T.SRGBColorSpace
    renderer.toneMapping = T.NeutralToneMapping
    renderer.toneMappingExposure = 1.04
    renderer.shadowMap.enabled = !this.low
    renderer.shadowMap.type = T.PCFShadowMap
    const scene = (this.scene = new T.Scene())
    scene.background = new T.Color(0x93d4e6)
    scene.environment = environment(renderer)
    scene.environmentIntensity = 0.55
    scene.fog = new T.FogExp2('#ffe8cb', 0.0155)
    this.hdr = renderer.extensions.has('EXT_color_buffer_float')
    this.camera = new T.PerspectiveCamera(36, 1, 0.16, 245)
    this.skyLight = new T.HemisphereLight('#d5f2ff', '#ffd5b5', 0.88)
    scene.add(this.skyLight)
    const key = (this.key = new T.DirectionalLight(0xffe9c5, 2.61))
    scene.add(key, key.target)
    key.castShadow = true
    key.shadow.mapSize.setScalar(this.full ? 2048 : 1024)
    Object.assign(key.shadow.camera, { left: -13, bottom: -10, top: 10, right: 13, near: 0.1, far: 53 })
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.normalBias = 0.018
    key.shadow.bias = -0.00032
    key.shadow.radius = 3
    const rim = new T.DirectionalLight('#fff1c7', 2.18)
    rim.position.set(3, 4, -6)
    scene.add(rim)
    const fill = new T.DirectionalLight('#bde2ff', 0.53)
    fill.position.set(4, 1, 4)
    scene.add(fill)
    this.terminal = new Terminal(scene, this.full)
    this.scenery = new Scenery(this)
    this.hero = new Suitcase(scene)
    this.ending = new Matinee(scene)
    this.track = new Decks(scene, sim)
    this.pockets = new Pockets(scene, sim)
    this.smooth = { x: 0, y: 0, h: 10, azimuth: 0 }
    this.time = 0
    this.init = true
    this.scale = 1
    this.resize()
    this.frames = 0
    this.duration = 0
    this.grace = 36
  }
  configure(level = this.options.quality) {
    this.full = level === 'high' || (level === 'auto' && !this.mobile && !this.software)
    this.low = level === 'lite' || (level === 'auto' && this.software)
    this.renderer.shadowMap.enabled = !this.low
    const map = this.key.shadow,
      size = this.full ? 2048 : 1024
    if (map.mapSize.x !== size) {
      map.map?.dispose()
      map.map = null
      map.mapSize.setScalar(size)
    }
    this.terminal.lobby.userData.reflections(this.full)
    this.scale = 1
    this.frames = 0
    this.duration = 0
    this.grace = 36
    this.resize()
  }
  sampleRate(dt) {
    // Allow time for the scene to compile. Require sustained low performance,
    // not a single heavy frame or a hidden tab. Never change simulation rate.
    if (this.options.quality !== 'auto' || dt <= 0.003 || document.hidden) return
    if (this.grace > 0) {
      this.grace--
      return
    }
    this.frames++
    this.duration += dt
    if (this.duration < 2.9) return
    const fps = this.frames / this.duration
    this.frames = 0
    this.duration = 0
    if (fps < 30 && this.full) this.configure('balanced')
    else if (fps < 27 && !this.low) this.configure('lite')
    else if (fps < 24 && this.scale > 0.72) {
      this.scale = Math.max(0.72, this.scale * 0.84)
      this.resize()
    }
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth,
      h = this.canvas.clientHeight || innerHeight
    this.w = w
    this.h = h
    this.portrait = w / h < 0.91
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    const cap =
      this.software && this.options.quality !== 'high'
        ? 386000
        : this.low
          ? 804000
          : this.full
            ? 2750000
            : 1420000
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Math.sqrt(cap / (w * h))) * this.scale)
    this.renderer.setSize(w, h, false)
  }
  direct(dt, mode, instant) {
    const { s } = this.sim,
      { camera: cam, smooth: state } = this
    const ar = cam.aspect,
      portrait = this.portrait
    const minHeight = Math.min(25.4, Math.max(9.4, 10.15 / ar))
    const intro = mode === 'title'
    const end = s.show > 0
    const next = this.sim.deck(s.target)
    const reduce = this.options.reduce
    const dir = clamp((next.x - s.x) * (portrait ? 0.465 : 0.41), -3.1, 3.1)
    const chase = s.deck < 0 && s.vy < -8
    let dx = s.deck >= 0 ? dir : clamp(0.21 * s.vx, -1.65, 1.65)
    let dy = 1.88
    if (s.deck >= 0 && Math.abs(dir) < 1) dy = 2.2
    if (s.deck < 0) dy = clamp(1.17 + s.vy * 0.12, -1.1, 2.15)
    let height = minHeight + (!reduce && chase ? clamp((-s.vy - 8) * 0.18, 0, 3.1) : 0)
    if (s.deck >= 0 && next.y - s.y > 4.44) height = Math.max(height, 11.8)
    if (portrait) dy += height * 0.022
    let x = s.x + dx,
      y = s.y + dy,
      az = 0.085,
      pitch = 0.123
    if (intro) {
      const above = portrait || ar < 1.19
      height = above ? Math.max(5.1, 3.55 / ar) : Math.max(3.12, 5.15 / ar)
      x = -3.6 - (above ? 0.06 : 0.213 * height * ar)
      y = 0.82 + (above ? height * 0.223 : 0.16)
      az = reduce ? -0.165 : -0.215 + Math.sin(this.time * 0.25) * 0.06
      pitch = 0.092
    }
    if (end) {
      const close = s.show >= 3 && !reduce ? ease((s.finale - 3.95) / 2.8) : 0
      height = Math.max(4.8 - close * 0.82, (7.3 - 1.35 * close) / ar)
      x = 1.35 + 0.29 * close
      y = 132.02 + clamp((1 - ar) * 0.65) - close * 0.23
      az = -0.12
      pitch = 0.116
    }
    if (mode === 'replay') {
      if (!reduce) height *= 0.91
      if (!portrait) y -= 0.72
    }
    const rate = instant || this.init ? 1000 : reduce ? 17 : 10
    const t = instant || this.init ? 0.1 : Math.min(dt, 0.1)
    state.x = mix(state.x, x, t, rate * 0.78)
    state.y = mix(state.y, y, t, chase ? Math.max(19, rate) : rate)
    state.h = mix(state.h, height, t, rate * 0.64)
    state.azimuth = mix(state.azimuth, az, t, rate * 0.54)
    state.pitch = mix(state.pitch ?? pitch, pitch, t, rate * 0.54)
    this.init = false
    const impact = !reduce && !intro ? clamp(s.impact / 26) ** 2 * 0.069 : 0
    const d = state.h / (2 * Math.tan((cam.fov * PI) / 360))
    world(target, state.x, state.y - impact, 0)
    const alpha = state.x / 41 + state.azimuth
    cam.position.set(
      target.x + d * Math.sin(alpha) * Math.cos(state.pitch),
      target.y + d * Math.sin(state.pitch),
      target.z + d * Math.cos(alpha) * Math.cos(state.pitch)
    )
    cam.lookAt(target)
    cam.updateMatrixWorld()
    world(focus, s.x, s.y)
    this.key.target.position.copy(focus)
    this.key.position.copy(focus).add(temp.set(-9, 15, 7))
  }
  screen(x, y, z = 0) {
    world(temp, x, y, z).project(this.camera)
    return { x: (0.5 + temp.x * 0.5) * this.w, y: (0.5 - temp.y * 0.5) * this.h }
  }
  draw(dt, mode = 'game', instant = false) {
    const sim = this.sim,
      s = sim.s
    if (mode !== 'replay') this.sampleRate(dt)
    this.time += dt
    const t = this.options.reduce ? 0 : this.time
    this.direct(dt, mode, instant)
    this.scenery.update(t, this.smooth.y, s)
    this.track.update(t, this.smooth.y, s, this.portrait, mode === 'game' && this.options.guide)
    this.pockets.update(s, this.options.reduce)
    this.hero.update(sim, dt, t, this.options.reduce)
    this.terminal.update(t, this.camera, this.smooth.y)
    this.ending.update(s, t, this.options.reduce)
    if (this.full && this.hdr && this.options.quality !== 'lite') {
      this.lens ??= new Lens(this.renderer)
      this.lens.draw(this.scene, this.camera, this.camera.position.distanceTo(focus), this.options.reduce)
    } else this.renderer.render(this.scene, this.camera)
  }
}
