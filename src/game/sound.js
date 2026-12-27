import { lines } from './lines.js'
import { clamp } from './math.js'

// Hold the second half of a joke until the speaker actually says it.
const splits = {
  packed: [4.64, "That's quite"],
  visible: [2.74, 'One rabbit'],
  upstairs: [2.19, 'You seem'],
  silk: [3.8, 'So far.'],
  shoes: [2.49, 'Oh.'],
  piano: [4.27, 'Play something.'],
  ticket: [3.09, 'Cut from'],
  delivered: [2.29, 'Delivered,'],
  bite: [2.22, 'The brass'],
  return: [2.09, "I don't"],
  hinge: [2.53, 'I am,'],
  miracle: [2.58, "I'll need"],
  trousers: [1.72, 'One extremely'],
  pip: [2.11, 'Pick a card.'],
}
const musicOrder = ['lounge', 'sort', 'lounge', 'matinee', 'sort']
const chapters = {
  3: 'bishop',
  5: 'silk',
  8: 'booking',
  10: 'trousers',
  12: 'shoes',
  15: 'glove',
  17: 'piano',
  19: 'deck',
  20: 'pocket',
  23: 'coming',
  25: 'carousel',
  27: 'ticket',
  28: 'cereal',
  30: 'refund',
  32: 'house',
  34: 'promise',
  36: 'missed',
  38: 'lot',
}
const callbacks = ['return', 'dignity', 'rest', 'kin', 'desk', 'crumbs', 'sandwich']
// Change the cold open on deliberate restarts. A resumed flight keeps the
// line and remaining delays it saved, even in the middle of a punchline.
const openings = [
  [
    ['packed', 0.27],
    ['upstairs', 9.15],
    ['visible', 17.6],
  ],
  [
    ['intro', 0.32],
    ['impacked', 4.82],
    ['upstairs', 12.4],
  ],
  [
    ['out', 0.84],
    ['booking', 8.45],
    ['visible', 18.6],
  ],
]
const straps = ['miracle', 'hinge', 'release', 'purpose', 'meant']
const clampVolume = (v) => clamp(Number.isFinite(v) ? v : 0, 0, 100) / 100
const put = (el, str) => {
  if (el.textContent !== str) el.textContent = str
}

class Mixer {
  constructor(config) {
    this.config = config
    this.cache = new Map()
    this.active = new Set()
    this.shots = {}
    this.ready = false
    this.muted = false
    this.run = 0
  }
  open() {
    if (this.ctx) {
      this.ctx.resume().catch(() => {})
      return
    }
    try {
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context) return
      const c = (this.ctx = new Context({ latencyHint: 'interactive' }))
      const limiter = c.createDynamicsCompressor()
      limiter.threshold.value = -8
      limiter.knee.value = 6
      limiter.ratio.value = 9
      limiter.attack.value = 0.004
      limiter.release.value = 0.17
      limiter.connect(c.destination)
      this.bus = {}
      for (const k of ['music', 'fx', 'voice']) {
        const channel = c.createGain()
        channel.connect(limiter)
        this.bus[k] = channel
      }
      const hp = c.createBiquadFilter(),
        lp = c.createBiquadFilter(),
        delay = c.createDelay(),
        echo = c.createGain()
      hp.type = 'highpass'
      hp.frequency.value = 292
      lp.type = 'lowpass'
      lp.frequency.value = 5900
      hp.connect(lp)
      lp.connect(this.bus.voice)
      delay.delayTime.value = 0.096
      echo.gain.value = 0.115
      lp.connect(delay)
      delay.connect(echo)
      echo.connect(this.bus.voice)
      this.pa = hp
      this.ready = true
      this.setLevels(false)
      c.resume().catch(() => {})
    } catch {
      this.ready = false
    }
  }
  setLevels(talking) {
    if (!this.ready) return
    const c = this.ctx
    for (const key of ['voice', 'fx', 'music']) {
      const music = key === 'music',
        voice = key === 'voice'
      const gain = clampVolume(this.config[key]) * (music ? (talking ? 0.33 : 0.71) : voice ? 1 : 0.88)
      this.bus[key].gain.setTargetAtTime(gain, c.currentTime, music ? 0.22 : 0.045)
    }
  }
  async clip(name) {
    if (!this.ready) return null
    if (!this.cache.has(name)) {
      const promise = fetch('../audio/' + name + '.mp3')
        .then((r) => {
          if (!r.ok) throw Error('Audio asset')
          return r.arrayBuffer()
        })
        .then((data) => this.ctx.decodeAudioData(data))
        .catch(() => null)
      this.cache.set(name, promise)
      if (name.startsWith('voice/')) {
        const batch = [...this.cache.keys()].filter((s) => s.startsWith('voice/'))
        if (batch.length > 10) this.cache.delete(batch[0])
      }
    }
    return this.cache.get(name)
  }
  play(buf, bus, gain = 1, rate = 1, loop = false, pa = false, offset = 0) {
    if (!this.ready || !buf || this.muted || offset >= buf.duration) return
    const c = this.ctx,
      source = c.createBufferSource(),
      amp = c.createGain()
    source.buffer = buf
    source.playbackRate.value = rate
    source.loop = loop
    amp.gain.value = gain
    source.connect(amp)
    amp.connect(pa ? this.pa : this.bus[bus])
    const sound = {
      source,
      amp,
      stop: (fade = 0.04) => {
        const at = c.currentTime
        amp.gain.cancelScheduledValues(at)
        amp.gain.setTargetAtTime(0.0001, at, fade / 3)
        try {
          source.stop(at + fade + 0.02)
        } catch {}
      },
    }
    this.active.add(sound)
    source.onended = () => {
      this.active.delete(sound)
      source.disconnect()
      amp.disconnect()
    }
    source.start(0, offset)
    return sound
  }
  async effect(name, volume = 1, rate = 1, debounce = 0.09) {
    if (!this.ready || this.muted || !this.config.fx) return
    const t = this.ctx.currentTime
    if (t - (this.shots[name] ?? -10) < debounce) return
    this.shots[name] = t
    const id = this.run
    const audio = await this.clip('fx/' + name)
    if (id === this.run && this.ctx.currentTime - t < 0.45) return this.play(audio, 'fx', volume, rate)
  }
  suspend() {
    this.muted = true
    this.ctx?.suspend().catch(() => {})
  }
  resume() {
    this.muted = false
    this.open()
  }
  silence() {
    this.run++
    for (const s of this.active) s.stop()
    this.shots = {}
  }
}

export class Soundstage {
  constructor(config, caption = document.getElementById('subtitle')) {
    this.cfg = config
    this.audio = new Mixer(config)
    this.cc = caption
    this.generation = 0
    this.reset()
  }
  reset(store = null, opening = 0) {
    this.audio.silence()
    this.generation++
    this.prev = null
    this.heard = new Set(store?.heard || [])
    this.travel = store?.travel || 0
    this.request = null
    this.turns = store?.turns || 0
    this.queue = []
    this.voice = null
    this.source = null
    this.music = null
    this.nextMusic = 0
    this.hall = null
    this.free = 0.15
    this.now = 0
    this.done = false
    this.stageIndex = 0
    this.paused = false
    this.activeAudio = false
    this.cc.hidden = true
    this.restoreSpeech = store?.voice
    this.resumeQueue = store?.queue
    if (!store) {
      openings[opening].forEach(([name, wait], i) =>
        this.enqueue(name, wait, [2, 13, 24][i], [20, 16, 8][i])
      )
    }
  }
  save() {
    const voice = this.voice
      ? { name: this.voice.name, elapsed: Math.max(0, this.now - this.voice.start) }
      : this.restoreSpeech || null
    const queue = this.resumeQueue?.length
      ? this.resumeQueue
      : this.queue.slice(0, 10).map(({ name, ready, expires, priority }) => ({
          name,
          wait: Math.max(0, ready - this.now),
          life: expires - Math.max(ready, this.now),
          priority,
        }))
    return { heard: [...this.heard], travel: this.travel, turns: this.turns, voice, queue }
  }
  start() {
    this.audio.resume()
    this.paused = false
    if (this.activeAudio) {
      this.refresh()
      if (this.voice && !this.voice.playing) this.playLine(this.voice)
      if (this.done && !this.music && !this.request) this.score('matinee')
      return
    }
    this.activeAudio = true
    if (this.cfg.voice) {
      const preload = [
        this.restoreSpeech?.name,
        ...(this.resumeQueue || this.queue).slice(0, 3).map((clip) => clip.name),
      ]
      for (const clip of preload) if (clip) this.audio.clip('voice/' + clip)
    }
    for (const k of ['latch', 'spring', 'pop', 'thud', 'snap', 'ding', 'bang']) this.audio.clip('fx/' + k)
    if (this.cfg.fx) {
      const id = this.generation
      this.audio.clip('score/hall').then((buf) => {
        if (this.generation === id) this.hall = this.audio.play(buf, 'fx', 0.14, 1, true)
      })
    }
  }
  pause() {
    this.paused = true
    this.audio.suspend()
  }
  refresh() {
    this.audio.setLevels(!!this.voice)
    if (!this.cfg.cc) this.cc.hidden = true
    if (this.cfg.fx && this.activeAudio && !this.hall && this.audio.ready && !this.paused) {
      const id = this.generation
      this.audio.clip('score/hall').then((buf) => {
        if (this.generation === id && !this.hall) this.hall = this.audio.play(buf, 'fx', 0.14, 1, true)
      })
    }
  }
  async score(name) {
    if (!this.cfg.music || !this.audio.ready) return
    this.music?.stop?.(0.76)
    this.music = null
    const id = this.generation
    this.nextMusic = Infinity
    this.request = name
    const path = 'score/' + name
    const buf = await this.audio.clip(path)
    if (this.generation !== id || this.request !== name) return
    this.audio.cache.delete(path)
    this.request = null
    this.music = this.audio.play(buf, 'music', 1, 1)
    this.nextMusic = this.now + (this.music ? buf.duration + 6.5 : 6)
  }
  enqueue(name, wait = 0, life = 9, priority = 3, repeat = false) {
    if ((this.heard.has(name) && !repeat) || this.queue.some((item) => item.name === name)) return
    if (this.cfg.voice && wait < 8) this.audio.clip('voice/' + name)
    this.queue.push({ name, ready: this.now + wait, expires: this.now + wait + life, priority })
  }
  stopVoice() {
    this.source?.stop(0.085)
    this.voice = null
    this.source = null
    this.cc.hidden = true
    this.refresh()
  }
  say(name, elapsed = 0) {
    const [who, , length] = lines[name],
      duration = Math.max(0.05, length - elapsed)
    this.heard.add(name)
    if (name === 'ticket' && this.stage >= 28 && !elapsed) this.enqueue('cereal', length + 1, 12, 9)
    const line = { name, finish: this.now + duration, start: this.now - elapsed, offset: elapsed }
    this.voice = line
    this.free =
      this.now +
      duration +
      (this.done
        ? 0.15
        : name === 'intro'
          ? 0.87
          : this.now < 19
            ? 1.85
            : 3.2 + Math.sin(this.turns * 39) * 0.89)
    if (!elapsed) this.turns++
    this.refresh()
    const pa = who === 'PA'
    put(this.cc.querySelector('b'), pa ? 'PA' : 'MERLO')
    this.caption(line)
    this.playLine(line)
  }
  caption(line) {
    let text = lines[line.name][1]
    const split = splits[line.name]
    if (split) {
      const at = text.indexOf(split[1])
      if (at > 0) text = this.now - line.start < split[0] ? text.slice(0, at).trimEnd() : text.slice(at)
    }
    put(this.cc.querySelector('span'), text)
    this.cc.hidden = !this.cfg.cc
  }
  playLine(line) {
    if (!this.cfg.voice || this.paused || line.loading) return
    line.loading = true
    const pa = lines[line.name][0] === 'PA'
    this.audio.clip('voice/' + line.name).then((buf) => {
      line.loading = false
      if (this.voice !== line || !buf || this.paused) return
      const shift = Math.min(0.67, Math.max(0, this.now - line.start - line.offset))
      line.start += shift
      line.finish += shift
      this.free += shift
      this.source = this.audio.play(
        buf,
        'voice',
        pa ? 1.1 : 0.95,
        1,
        false,
        pa,
        Math.max(0, this.now - line.start)
      )
      line.playing = !!this.source
    })
  }
  nextLine() {
    if (this.voice && this.now >= this.voice.finish) this.stopVoice()
    if (this.voice) {
      this.caption(this.voice)
      return
    }
    if (this.now < this.free) return
    this.queue = this.queue.filter((item) => this.now < item.expires)
    const item = this.queue
      .filter((item) => this.now >= item.ready)
      .sort((a, b) => b.priority - a.priority || a.ready - b.ready)[0]
    if (!item) return
    this.queue.splice(this.queue.indexOf(item), 1)
    this.say(item.name)
  }
  react(s, old) {
    const a = this.audio
    const launch = s.pops > old.pops,
      land = s.landed > old.landed
    if (s.charge > 0 && !old.charge) a.effect('spring', 0.37, 1.74)
    if (s.charge === 1 && old.charge < 1) a.effect('latch', 0.46, 1.48)
    if (launch) {
      a.effect('pop', 0.46, 0.97 + s.speed * 0.009)
      a.effect('crack', 0.38, 1.08)
      if (s.pops === 1) this.enqueue('dent', 0.83, 29, 5)
      if (s.pops === 5) this.enqueue('watch', 0.5, 8, 3)
      if (s.pops === 12 && s.stage < 4) this.enqueue('help', 0.4, 8, 8)
      if (s.pops === 23) this.enqueue('behold', 0.21, 5, 5)
      if (s.pops === 45) this.enqueue('here', 0.6, 7, 3)
    }
    if (s.snap && !old.snap) a.effect('snap', 0.58, 1.12)
    if (s.deck >= 0 && Math.abs(s.omega) > 3 && !s.charge) a.effect('roll', 0.31, 1.31, 1.46)
    if (s.vy < -16 && old.vy >= -16) a.effect('fall', 0.42, 0.99, 4.5)
    if (s.gust > 5 && old.gust <= 5) a.effect('wind', 0.3, 0.93, 2)
    if (s.stage > old.stage) {
      const phrase = chapters[s.stage]
      if (phrase && s.stage !== 28)
        this.enqueue(phrase, 0.7, s.stage === 27 ? 22 : 11, s.stage === 27 ? 10 : 6)
      if (s.stage === 28 && this.heard.has('ticket')) this.enqueue('cereal', 0.7, 13, 9)
      if (s.stage % 5 === 0) a.effect('flap', 0.32, 1.64, 4)
      if (s.stage === 30) a.effect('jet', 0.48, 1)
      if (s.stage === 31) this.enqueue('window', 1.08, 9, 4)
    }
    if (s.express > old.express) {
      a.effect('magic', 0.61, 1.46)
      this.enqueue('purpose', 0.32, 12, 15, true)
    }
    if (s.stamps !== old.stamps) {
      a.effect('magic', 0.56, 1.25)
      if (s.stamps === 15) this.enqueue('four', 0.5, 15, 13)
      else if (old.stamps === 0) this.enqueue('where', 0.42, 11, 9)
      else this.enqueue('ta', 0.12, 5, 6)
    }
    if (land) {
      const volume = 0.17 + clamp(s.impact / 22) * 0.67
      a.effect(
        s.grip ? 'bite' : s.impact > 15 ? 'bang' : 'thud',
        volume,
        1.12 - clamp(s.impact / 27) * 0.25
      )
      if (s.grip) {
        a.effect('ding', 0.62, 1.43)
        this.enqueue(straps[(s.saves - 1) % straps.length], 0.25, 9, 11, s.saves % 7 === 0)
      } else if (s.drop > 2) {
        const late = s.stage >= 35 && s.drop > 25 && !this.heard.has('briefly')
        const name = late
          ? 'briefly'
          : !this.heard.has('bite')
            ? 'bite'
            : callbacks[(s.falls - 2) % callbacks.length]
        this.enqueue(name, 0.73, 9, 8, s.falls % 11 === 0)
        if (s.drop > 14) a.effect('cards', 0.53, 1.1)
      } else if (s.turns > old.turns) this.enqueue('meant', 0.2, 6, 7)
    }
    if (s.show && !old.show) this.arrive()
    if (s.show === 2 && old.card !== s.card) a.effect('latch', 0.45, 1.6)
    if (s.show === 3 && old.show !== 3) this.reveal()
    if (s.show === 3) {
      if (s.finale >= 1.12 && old.finale < 1.12) a.effect('magic', 0.85, 0.95)
      if (s.finale >= 2.12 && old.finale < 2.12) a.effect('clap', 0.53, 1.16)
    }
  }
  arrive() {
    this.done = true
    this.stopVoice()
    this.queue = []
    this.free = this.now
    this.audio.effect('ding', 0.55, 0.85)
    this.score('matinee')
    this.enqueue('pip', 0.16, 4, 10, true)
    this.enqueue('magic', 4.41, 10, 9, true)
    if (this.cfg.voice) for (const name of ['works', 'delivered', 'again']) this.audio.clip('voice/' + name)
  }
  reveal() {
    this.queue = []
    const wait = Math.max(0, (this.voice?.finish || 0) - this.now)
    this.free = this.now + wait + 0.07
    this.audio.effect('puff', 0.86, 1.15)
    this.audio.effect('swish', 0.39, 1.05)
    this.enqueue('works', 0.34, 5, 9, true)
    if (wait < 0.58) this.enqueue('delivered', 4.52, 4, 9, true)
    this.enqueue('again', 9.35, 4, 9, true)
  }
  update(dt, s) {
    if (this.paused) return
    this.now += dt
    this.travel += dt
    this.stage = s.stage
    if (this.prev) this.react(s, this.prev)
    else if (this.restoreSpeech || this.resumeQueue?.length) {
      if (s.show) {
        this.done = true
        this.score('matinee')
      }
      for (const q of this.resumeQueue || []) this.enqueue(q.name, q.wait, q.life, q.priority, true)
      if (this.restoreSpeech) this.say(this.restoreSpeech.name, this.restoreSpeech.elapsed)
      this.restoreSpeech = null
      this.resumeQueue = null
    } else if (s.show === 1 || s.show === 2) this.arrive()
    else if (s.show >= 3) {
      this.done = true
      this.score('matinee')
    }
    if (this.now >= this.nextMusic && !this.done && this.cfg.music && this.audio.ready)
      this.score(musicOrder[this.stageIndex++ % musicOrder.length])
    this.nextLine()
    this.prev ??= {}
    for (const key of [
      'pops',
      'landed',
      'charge',
      'snap',
      'vy',
      'gust',
      'stage',
      'stamps',
      'express',
      'turns',
      'show',
      'card',
      'finale',
    ])
      this.prev[key] = s[key]
  }
}
