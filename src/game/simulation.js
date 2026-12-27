import { stateFields, deckFields, propFields } from './layout.js'

export const HZ = 120
export const FORMAT = 4

// Memory views only. Nothing in the renderer decides whether a move succeeds.
function view(buffer, ptr, fields) {
  const raw = new Float64Array(buffer, ptr, fields.length)
  const result = { raw }
  fields.forEach((field, index) =>
    Object.defineProperty(result, field, {
      get: () => raw[index],
      enumerable: true,
    })
  )
  return result
}

export class Simulation {
  constructor(module) {
    const e = new WebAssembly.Instance(module).exports
    e.__wasm_call_ctors?.()
    this.exports = e
    this.count = e.packed_count()
    this.addr = e.blood_alloc(stateFields.length * 8, 16)
    this.paddr = e.blood_alloc(deckFields.length * 8 * this.count, 16)
    this.taddr = e.blood_alloc(3 * 32 * 8, 16)
    this.propAddr = e.blood_alloc(propFields.length * 8 * 24, 16)
    const buffer = e.memory.buffer
    this.props = Array.from({ length: 24 }, (_, i) =>
      view(buffer, this.propAddr + i * propFields.length * 8, propFields)
    )
    this.s = view(buffer, this.addr, stateFields)
    this.decks = Array.from({ length: this.count }, (_, i) =>
      view(buffer, this.paddr + i * deckFields.length * 8, deckFields)
    )
    this.arc = new Float64Array(buffer, this.taddr, 3 * 32)
    this.reset()
  }
  static async load(url) {
    if (typeof WebAssembly === 'undefined')
      throw Object.assign(Error('WebAssembly unavailable'), { code: 'wasm' })
    let data
    try {
      const response = await fetch(url)
      if (!response.ok) throw Error('HTTP ' + response.status)
      data = await response.arrayBuffer()
    } catch (cause) {
      throw Object.assign(Error('Flight data could not be downloaded.'), { code: 'download', cause })
    }
    try {
      return new Simulation(await WebAssembly.compile(data))
    } catch (cause) {
      throw Object.assign(Error('The browser did not start the simulation.'), { code: 'wasm', cause })
    }
  }
  reset() {
    this.exports.packed_reset(this.addr)
    for (let i = 0; i < this.count; i++) this.deck(i)
  }
  disarm() {
    this.exports.packed_disarm(this.addr)
  }
  encore() {
    return this.exports.packed_encore(this.addr) === 1
  }
  snapshot() {
    return Array.from(this.s.raw)
  }
  restore(data) {
    const valid =
      Array.isArray(data) &&
      data.length === stateFields.length &&
      data.every((v) => Number.isFinite(v) && Math.abs(v) < 1e8)
    if (!valid) return false
    const check = Object.fromEntries(stateFields.map((k, i) => [k, data[i]]))
    if (
      Math.abs(check.x) > 18 ||
      check.y < -1 ||
      check.y > 150 ||
      !Number.isInteger(check.deck) ||
      check.deck < -1 ||
      check.deck >= this.count ||
      !Number.isInteger(check.target) ||
      check.target < 1 ||
      check.target > 39 ||
      !Number.isInteger(check.last) ||
      check.last < 0 ||
      check.last >= this.count ||
      ![-1, 0, 1].includes(check.grip) ||
      (check.grip && check.deck < 1) ||
      ![-1, 0, 1].includes(check.card) ||
      (check.show !== 0 && check.deck !== 39) ||
      check.finale < 0 ||
      check.t > 31557600 ||
      check.saves < 0 ||
      check.loss < 0 ||
      !Number.isInteger(check.stage) ||
      check.stage < 0 ||
      check.stage > 39 ||
      !Number.isInteger(check.show) ||
      check.show < 0 ||
      check.show > 4 ||
      ![0, 1].includes(check.express) ||
      !Number.isInteger(check.stamps) ||
      check.stamps < 0 ||
      check.stamps > 15 ||
      check.charge < 0 ||
      check.charge > 1 ||
      Math.abs(check.omega) > 25 ||
      Math.abs(check.vx) > 36 ||
      Math.abs(check.vy) > 36 ||
      check.t < 0 ||
      Math.abs(check.angle) > Math.PI + 0.01
    )
      return false
    this.s.raw.set(data)
    return true
  }
  deck(i, t = this.s.t) {
    this.exports.packed_deck(this.paddr + i * deckFields.length * 8, i, t)
    return this.decks[i]
  }
  step(axis = 0, load = false, snap = false) {
    this.exports.packed_step(this.addr, axis, +load, +snap)
    return this.s
  }
  spill(index, event, slot) {
    return this.exports.packed_spill(this.addr, this.propAddr + index * propFields.length * 8, event, slot)
  }
  tumble(index, n) {
    this.exports.packed_tumble(this.propAddr + index * propFields.length * 8, this.s.t, n)
  }
  trace() {
    return this.exports.packed_trace(this.addr, this.taddr, this.arc.length)
  }
}
