import {
  T,
  TAU,
  box,
  cyl,
  orb,
  beam,
  ring,
  group,
  plane,
  bake,
  place,
  clamp,
  ink,
  orange,
  brass,
  black,
  fern,
  honey,
  aqua,
  flat,
  butter,
} from './atelier.js'
import { topHat, decal } from './case.js'
import { playingCard } from './conveyors.js'
import { HZ } from './simulation.js'

// Only the visual templates live here. Blood scatters each item and keeps
// simulating strikes against the moving belts while the suitcase moves on.
function prop(type, variant) {
  const m = group()
  switch (type) {
    case 1:
      plane(m, 0.285, 0.41, playingCard(variant))
      break
    case 2:
      ring(m, 0.217, 0.028, brass)
      break
    case 3:
      cyl(m, 0.015, 0.44, orange, 0, -0.025, 0, 0.101, 10)
      for (let i = -1; i <= 1; i++)
        beam(m, [0, 0.16, 0], [0.095 * i, 0.346 - Math.abs(i) * 0.038, 0], 0.012, fern, 0.034)
      break
    case 4:
      cyl(m, 0.036, 0.584, black)
      for (let i of [-1, 1]) cyl(m, 0.037, 0.098, butter, 0, i * 0.34)
      break
    case 5:
      cyl(m, 0.019, 0.34, fern, 0, -0.12)
      orb(m, 0.066, 0.066, 0.066, honey, 0, 0.099, 0.022)
      for (let i = 0; i < 6; i++)
        orb(
          m,
          0.074,
          0.074,
          0.035,
          i % 2 ? orange : '#ff5990',
          Math.cos((i * TAU) / 6) * 0.11,
          0.099 + Math.sin((i * TAU) / 6) * 0.11,
          0
        )
      break
    case 6:
      topHat(m, 0, -0.08, 0, 0.87)
      return m
    case 7: {
      const cloth = new T.PlaneGeometry(0.23, 0.98, 1, 12)
      const pos = cloth.getAttribute('position')
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i)
        pos.setX(i, pos.getX(i) + 0.073 * Math.sin(y * 8))
        pos.setZ(i, 0.094 * Math.cos(y * 13))
      }
      cloth.computeVertexNormals()
      m.add(
        new T.Mesh(
          cloth,
          new T.MeshStandardMaterial({
            side: T.DoubleSide,
            color: [aqua, orange, honey, '#fc6094'][variant],
            roughness: 0.41,
          })
        )
      )
      break
    }
    case 8:
      plane(m, 0.39, 0.3, decal(variant))
      break
    case 9:
      for (let i = 0; i < 3; i++)
        box(m, 0.044, 0.34, 0.04, flat(i === 1 ? butter : '#ffcf37')).rotation.z = (i * TAU) / 6
      break
  }
  return bake(m, false)
}

export class Pockets {
  constructor(scene, sim) {
    this.sim = sim
    this.scene = scene
    this.objects = sim.props.map(() => ({ shape: null, alive: false }))
    this.templates = new Map()
    this.first = 0
    this.clear()
  }
  clear() {
    for (const obj of this.objects) {
      if (obj.shape) obj.shape.visible = false
      obj.alive = false
    }
    this.last = null
    this.first = 0
  }
  spawn(event) {
    const sim = this.sim,
      objects = this.objects
    for (let slot = 0; slot < objects.length; slot++) {
      const i = this.first
      if (!sim.spill(i, event, slot)) break
      this.first = (i + 1) % objects.length
      const obj = objects[i],
        p = sim.props[i],
        variant = (i + slot + sim.s.pops * 3 + (slot >> 1)) % 4
      const id = p.kind * 4 + ([1, 7, 8].includes(p.kind) ? variant : 0)
      if (obj.key !== id) {
        if (obj.shape) this.scene.remove(obj.shape)
        if (!this.templates.has(id)) this.templates.set(id, prop(p.kind, variant))
        obj.key = id
        obj.shape = this.templates.get(id).clone()
        this.scene.add(obj.shape)
      }
      obj.alive = true
      obj.shape.visible = true
    }
  }
  update(s, reduce) {
    if (s.show || reduce || s.t < this.last?.t) {
      if (this.last) this.clear()
      return
    }
    if (this.last) {
      const old = this.last
      const ticks = Math.min(24, Math.round((s.t - old.t) * HZ))
      if (ticks > 0)
        for (let i = 0; i < this.objects.length; i++) if (this.objects[i].alive) this.sim.tumble(i, ticks)
      if (s.pops > old.pops) this.spawn(0)
      if (s.landed > old.landed) {
        if (s.grip) this.spawn(3)
        else if (s.drop > 2 || s.impact > 15) this.spawn(1)
      }
      if (s.stamps !== old.stamps) this.spawn(2)
    }
    this.last ??= {}
    for (const k of ['pops', 'landed', 'stamps', 't']) this.last[k] = s[k]
    this.objects.forEach(({ shape, alive }, i) => {
      if (!alive) return
      const p = this.sim.props[i]
      if (p.age >= p.life) {
        shape.visible = false
        this.objects[i].alive = false
        return
      }
      place(shape, p.x, p.y, p.z)
      shape.rotation.y += Math.sin(p.angle * 0.84) * 0.83
      shape.rotation.z = p.angle
      shape.rotation.x = 0.29 * Math.cos(p.angle * 1.3)
      shape.scale.setScalar(clamp((p.life - p.age) * 4.8))
    })
  }
}
