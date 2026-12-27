import { clamp } from './math.js'
const bind = {
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  Space: 'load',
  KeyW: 'load',
  ArrowUp: 'load',
  KeyZ: 'load',
  ShiftLeft: 'snap',
  ShiftRight: 'snap',
  ArrowDown: 'snap',
  KeyS: 'snap',
  KeyX: 'snap',
}
export class Controls {
  constructor(canvas, handlers) {
    this.canvas = canvas
    this.handlers = handlers
    this.keys = new Set()
    this.pointers = new Map()
    this.touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 1
    this.input = this.touch ? 'touch' : 'keys'
    this.active = false
    this.padState = []
    this.mouse = null
    this.lock = false
    this.bindKeys()
    this.bindPointers()
    document.getElementById('touch').hidden = !this.touch
    document.getElementById('hud').classList.toggle('touch', this.touch)
    addEventListener('gamepadconnected', () => (this.input = 'pad'))
    addEventListener('gamepaddisconnected', () => this.lostPad())
  }
  lostPad() {
    if (this.active && this.input === 'pad') this.handlers.cancel()
    this.input = this.touch ? 'touch' : 'keys'
    this.padState = []
    this.connected = false
  }
  bindKeys() {
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (!e.repeat) this.handlers.escape()
        return
      }
      if (!this.active) {
        if (
          this.handlers.isTitle() &&
          ['Space', 'Enter'].includes(e.code) &&
          !e.repeat &&
          !e.target.closest?.('button,a,input,select')
        ) {
          e.preventDefault()
          this.handlers.play()
        }
        return
      }
      if (!bind[e.code]) return
      e.preventDefault()
      if (!e.repeat) {
        this.keys.add(e.code)
        this.input = 'keys'
      }
    })
    addEventListener('keyup', (e) => this.keys.delete(e.code))
    addEventListener('blur', () => {
      this.handlers.cancel()
      this.clear()
    })
  }
  bindPointers() {
    const canvas = this.canvas
    canvas.addEventListener('contextmenu', (e) => e.preventDefault())
    canvas.addEventListener('auxclick', (e) => e.preventDefault())
    const mouse = (e) => {
      if (!this.active || e.pointerType === 'touch') return
      this.input = 'mouse'
      this.mouse = e.buttons
        ? { x: e.clientX, load: !!(e.buttons & 1), snap: !!(e.buttons & 2), roll: !!(e.buttons & 4) }
        : null
    }
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.active) return
      if (e.pointerType === 'touch') {
        this.touch = true
        document.getElementById('touch').hidden = false
        document.getElementById('hud').classList.add('touch')
        return
      }
      e.preventDefault()
      canvas.setPointerCapture(e.pointerId)
      mouse(e)
    })
    canvas.addEventListener('pointermove', (e) => {
      if (this.mouse) mouse(e)
    })
    canvas.addEventListener('pointerup', mouse)
    canvas.addEventListener('pointercancel', () => {
      if (this.mouse) this.handlers.cancel()
      this.mouse = null
    })
    for (const b of document.querySelectorAll('[data-action]')) {
      b.addEventListener('contextmenu', (e) => e.preventDefault())
      b.addEventListener('pointerdown', (e) => {
        if (!this.active) return
        e.preventDefault()
        this.input = 'touch'
        this.pointers.set(e.pointerId, b.dataset.action)
        b.setPointerCapture(e.pointerId)
        b.classList.add('pressed')
      })
      for (const key of ['pointerup', 'pointercancel', 'lostpointercapture'])
        b.addEventListener(key, (e) => {
          if (key !== 'pointerup' && this.pointers.has(e.pointerId)) this.handlers.cancel()
          this.pointers.delete(e.pointerId)
          b.classList.remove('pressed')
        })
    }
  }
  clear() {
    this.keys.clear()
    this.pointers.clear()
    this.mouse = null
    document.querySelectorAll('.pressed').forEach((b) => b.classList.remove('pressed'))
  }
  setActive(active) {
    this.active = active
    this.clear()
    this.canvas.classList.toggle('active', active)
    if (active) {
      this.lock = this.input === 'pad'
      this.canvas.focus({ preventScroll: true })
    }
  }
  read(center) {
    let dir = 0,
      load = false,
      snap = false
    let gp
    try {
      gp = Array.from(navigator.getGamepads?.() || []).find(
        (g) => g && g.connected && g.buttons.length >= 10
      )
    } catch {
      /* An embed can deny gamepad access. Keyboard and touch stay live. */
    }
    if (!gp && this.connected) this.lostPad()
    if (gp) {
      this.connected = true
      const held = gp.buttons.map((b) => b.pressed),
        down = (n) => held[n] && !this.padState[n]
      const vertical = gp.axes[1] ?? 0,
        horizontal = gp.axes[0] ?? 0
      held[20] = vertical < -0.6
      held[21] = vertical > 0.6
      held[22] = horizontal < -0.6
      held[23] = horizontal > 0.6
      if (held.some(Boolean)) this.input = 'pad'
      if (this.active) {
        if (this.lock && !held.some(Boolean)) this.lock = false
        if (this.lock) {
          this.padState = held
          return [0, false, false]
        }
        if (down(9)) this.handlers.escape()
        dir = +!!held[15] - +!!held[14] || (Math.abs(horizontal) > 0.15 ? horizontal : 0)
        load = held[0] || held[7]
        snap = held[1] || held[2] || held[6]
      } else {
        const all = [
          ...document.querySelectorAll(
            '#title:not([hidden]) button:not([disabled]),#over:not([hidden]) button:not([disabled]),#over:not([hidden]) input,#over:not([hidden]) select,#reel:not([hidden]) button,#reel:not([hidden]) input'
          ),
        ]
        const i = all.indexOf(document.activeElement)
        if (down(12) || down(20) || down(13) || down(21)) {
          const d = down(12) || down(20) ? -1 : 1
          all[i < 0 ? 0 : (i + d + all.length) % all.length]?.focus()
        }
        if ((down(14) || down(15) || down(22) || down(23)) && i >= 0) {
          const el = all[i],
            d = down(14) || down(22) ? -1 : 1
          if (el.type === 'range')
            el.value = clamp(+el.value + (el.id === 'scrub' ? 27 : 10) * d, +el.min, +el.max)
          else if (el.tagName === 'SELECT') el.selectedIndex = clamp(el.selectedIndex + d, 0, el.length - 1)
          el.dispatchEvent(new Event('input', { bubbles: true }))
        }
        if (down(0) || down(9)) all[i < 0 ? 0 : i]?.click()
        if (down(1)) this.handlers.escape()
      }
      this.padState = held
    }
    if (!this.active) return [0, false, false]
    const buttons = new Set([...this.pointers.values(), ...[...this.keys].map((k) => bind[k])])
    if (buttons.has('left') || buttons.has('right'))
      dir = Number(buttons.has('right')) - Number(buttons.has('left'))
    load = load || buttons.has('load')
    snap = snap || buttons.has('snap')
    if (this.mouse) {
      const d = this.mouse.x - center
      if (this.mouse.load || this.mouse.roll)
        dir = clamp(d / Math.min(176, this.canvas.clientWidth * 0.22), -1, 1)
      load = load || this.mouse.load
      snap = snap || this.mouse.snap
    }
    return [dir, !!load, !!snap]
  }
}
