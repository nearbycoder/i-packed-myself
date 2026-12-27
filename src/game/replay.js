// A bounded circular buffer of unmodified Blood frames. No rendered images,
// microphone, input log or browser information is captured. Closing the tab
// discards the reel. Game progress is saved separately.
import { HZ } from './simulation.js'
const rate = HZ / 2
const samples = rate * 10
export class Film {
  constructor(sim) {
    this.sim = sim
    this.ring = Array.from({ length: samples }, () => new Float64Array(sim.s.raw.length))
    this.reset()
  }
  reset() {
    this.live = null
    this.at = 0
    this.size = 0
    this.parity = 0
    this.reels = {}
    this.candidates = {}
    this.lastLoss = this.sim.s.loss
    this.lastSaves = this.sim.s.saves
  }
  sample() {
    const s = this.sim.s
    if (this.live || !s.start || s.show > 0) return
    this.parity ^= 1
    if (this.parity) return
    this.ring[this.at].set(s.raw)
    this.at = (this.at + 1) % samples
    this.size = Math.min(samples, this.size + 1)
    if (s.loss > this.lastLoss && s.loss >= 3) {
      this.candidates.fall = { remaining: rate * 0.9, amount: s.loss }
    }
    if (s.saves > this.lastSaves) this.candidates.save = { remaining: rate, amount: s.saves }
    this.lastLoss = s.loss
    this.lastSaves = s.saves
    for (const id in this.candidates) {
      const event = this.candidates[id]
      if (--event.remaining <= 0) {
        this.reels[id] = this.recent(id === 'save' ? 6 : 10)
        delete this.candidates[id]
      }
    }
  }
  recent(seconds = 10) {
    const count = Math.min(this.size, seconds * rate)
    const from = (this.at + samples - count) % samples
    return Array.from({ length: count }, (_, i) => this.ring[(from + i) % samples].slice())
  }
  get ready() {
    return this.size >= rate * 0.6
  }
  get duration() {
    return this.frames ? (this.frames.length - 1) / rate : 0
  }
  open(reel = 'recent') {
    if (!this.ready || this.live) return false
    this.frames = this.reels[reel] || this.recent()
    this.live = this.sim.s.raw.slice()
    this.running = true
    this.speed = 0.65
    this.seek(0)
    return true
  }
  seek(t) {
    this.position = Math.min(this.duration, Math.max(0, t))
    this.sim.s.raw.set(this.frames[Math.round(this.position * rate)])
    if (this.position >= this.duration) this.running = false
  }
  update(dt) {
    if (this.running) this.seek(this.position + dt * this.speed)
  }
  toggle() {
    if (this.position >= this.duration) this.seek(0)
    this.running = !this.running
  }
  close() {
    if (!this.live) return
    this.sim.s.raw.set(this.live)
    this.frames = null
    this.live = null
  }
}
