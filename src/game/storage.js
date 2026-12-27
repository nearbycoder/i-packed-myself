import { FORMAT } from './simulation.js'
import { lines } from './lines.js'
const key = 'encore-air-v' + FORMAT + '-'
const read = (k) => {
  try {
    return JSON.parse(localStorage.getItem(key + k))
  } catch {
    return null
  }
}
const write = (k, obj) => {
  try {
    localStorage.setItem(key + k, JSON.stringify(obj))
    return true
  } catch {
    return false
  }
}

export class CheckIn {
  constructor() {
    const stored = read('crew') || {}
    const defaults = {
      music: 46,
      voice: 90,
      fx: 80,
      cc: true,
      large: false,
      reduce: matchMedia('(prefers-reduced-motion:reduce)').matches,
      guide: true,
      tips: true,
      quality: 'auto',
    }
    for (const [k, d] of Object.entries(defaults)) {
      const v = stored[k]
      if (typeof v !== typeof d) continue
      if (typeof v === 'number' && (!Number.isFinite(v) || v < 0 || v > 100)) continue
      if (k === 'quality' && !['auto', 'high', 'lite'].includes(v)) continue
      defaults[k] = v
    }
    this.cfg = defaults
    this.available = write('crew', this.cfg)
    const take = read('take')
    this.take = Number.isInteger(take) && take >= 0 && take < 3 ? take : 0
    const best = read('record')
    this.best = Number.isFinite(best) && best > 0 ? best : 0
  }
  settings() {
    this.available = write('crew', this.cfg)
  }
  opening() {
    const current = this.take
    this.take = (current + 1) % 3
    write('take', this.take)
    return current
  }
  open(sim) {
    const run = read('seat1a')
    if (!run) return null
    // Early builds ended the record at lean, before the priority sticker.
    if (Array.isArray(run.state) && run.state.length === sim.s.raw.length - 1) run.state.push(0)
    if (!sim.restore(run.state)) return null
    const a = run.audio || {}
    const audio = {
      heard: Array.isArray(a.heard)
        ? a.heard.filter((k) => typeof k === 'string' && Object.hasOwn(lines, k))
        : [],
      turns: Number.isFinite(a.turns) ? a.turns : 0,
      travel: Number.isFinite(a.travel) ? a.travel : 0,
    }
    if (
      a.voice &&
      typeof a.voice.name === 'string' &&
      Object.hasOwn(lines, a.voice.name) &&
      a.voice.elapsed >= 0 &&
      a.voice.elapsed < lines[a.voice.name][2]
    )
      audio.voice = { name: a.voice.name, elapsed: Number(a.voice.elapsed) }
    if (Array.isArray(a.queue))
      audio.queue = a.queue
        .slice(0, 10)
        .filter(
          (q) =>
            q &&
            typeof q.name === 'string' &&
            Object.hasOwn(lines, q.name) &&
            [q.wait, q.life, q.priority].every((n) => Number.isFinite(n) && n >= 0 && n < 90)
        )
    const save = {
      state: run.state,
      audio,
      height: Math.max(0, sim.s.y - 0.385).toFixed(1),
      done: sim.s.show === 4,
    }
    sim.reset()
    return save
  }
  persist(save) {
    this.available = write('seat1a', save)
  }
  finish(s) {
    if (s.t > 0 && (!this.best || s.t < this.best)) {
      this.best = s.t
      write('record', s.t)
    }
  }
}
