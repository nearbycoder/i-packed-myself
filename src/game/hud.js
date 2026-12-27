import { metres, zoneLabel, aceCount, checkInLean } from './manifest.js'
import { suitNames } from './conveyors.js'
import { clamp } from './atelier.js'

const $ = (id) => document.getElementById(id)
const label = (id, text) => {
  if ($(id).textContent !== text) $(id).textContent = text
}
function flap(id, value, reduce) {
  const el = $(id)
  if (el.textContent === value) return
  const flip = id !== 'height' || Math.floor(Number(el.textContent)) !== Math.floor(Number(value))
  el.textContent = value
  if (flip && !reduce && el.animate) {
    el.animate(
      [
        { transform: 'perspective(90px) rotateX(46deg)', opacity: 0.67 },
        { transform: 'perspective(90px) rotateX(0)', opacity: 1 },
      ],
      { duration: 123, easing: 'ease-out' }
    )
  }
}
function tips(sim, input) {
  const s = sim.s
  const pad = input.input === 'pad',
    phone = input.input === 'touch',
    mouse = input.input === 'mouse'
  const load = pad ? 'A' : phone ? 'Wind' : mouse ? 'left click' : 'Space'
  const snap = pad ? 'B' : phone ? 'Snap' : mouse ? 'right click' : 'Shift'
  const dir = pad ? 'stick' : phone ? 'arrows' : mouse ? 'cursor' : 'A / D'
  if (s.show === 1) return 'One ticket sold. Full house.'
  if (s.show === 2) {
    if (s.charge >= 0.72) return 'Release ' + load + ' for your last trick.'
    return dir + ' to choose a card · Hold ' + load + ' past the mark'
  }
  if (s.show > 2) return ''
  if (s.grip) return 'Caught! Hold ' + load + ' to wind up, then release.'
  if (s.deck === 0) {
    const distance = sim.decks[1].x - s.x,
      side = distance < 0 ? 'left' : 'right'
    const aim = checkInLean(distance)
    if (aim === 0) {
      if (mouse) return 'Hold left click over the case. Release to spring straight up.'
      return 'Straight up from here. Hold ' + load + ' without leaning, then release.'
    }
    if (aim === null)
      return mouse
        ? 'Short pops ' + side + ' to get back to belt 01.'
        : 'Roll ' + side + ' toward belt 01 with ' + dir + '.'
    if (mouse) return 'Hold left click to the ' + side + ' of the case. Release to pop.'
    if (s.charge > 0.9) return 'Release ' + load + ' and direction together to pop.'
    return (
      'Hold ' +
      load +
      ' + ' +
      (pad ? 'stick ' : phone ? '' : '') +
      (phone || pad ? side : side === 'left' ? 'A' : 'D') +
      ' to wind the hinge. Release to pop.'
    )
  }
  if (s.deck === 1 && s.stage < 3) return 'Wind up to the right again. A shorter wind-up travels less.'
  if (s.deck === 2 && s.stage < 4) return 'Reverse! Aim left with ' + dir + '. Hold ' + snap + ' to brake.'
  if (s.deck >= 3 && s.deck <= 4 && s.stage < 6)
    return 'Missed the edge? Tap ' + snap + ' as you pass the brass lip.'
  if (s.deck === 5 && !s.stamps && s.stage < 7) return 'Optional act · Find and land on all four aces.'
  if (s.deck >= 0 && sim.decks[s.deck].gem) return 'Back to the numbered belts.'
  if (s.deck === 44) return 'Express vent · Ride it up and try for the lip of 21.'
  if (s.deck >= 0 && sim.decks[s.deck].kind === 5) return 'Release on the green light for extra lift.'
  if (s.deck === -1 && s.vy < -16 && s.saves === 0)
    return 'Tap ' + snap + ' beside a brass lip to catch it.'
  return ''
}

export class HUD {
  constructor(sim, view, input, cfg) {
    this.sim = sim
    this.view = view
    this.input = input
    this.cfg = cfg
    this.suits = Array.from($('aces').children)
    this.reset()
  }
  reset() {
    this.timer = 0
    this.old = null
    $('message').hidden = true
    $('gauge').hidden = true
    label('tip', '')
  }
  announce(text, duration = 1.74) {
    this.timer = duration
    label('message', text)
    $('message').hidden = false
    if (!this.cfg.reduce)
      $('message').animate?.(
        [
          { transform: 'translate(-50%,-11%) scale(.78) rotate(-7deg)', opacity: 0.51 },
          { transform: 'translate(-50%,0) scale(1) rotate(-4deg)', opacity: 1 },
        ],
        { duration: 155, easing: 'ease-out' }
      )
  }
  events(s, dt) {
    this.timer -= dt
    if (this.timer <= 0 || s.show) $('message').hidden = true
    if (this.old && !s.show) {
      const prev = this.old
      if (s.express > prev.express) this.announce('Priority baggage!', 2.14)
      else if (s.stamps !== prev.stamps) {
        const bit = s.stamps & ~prev.stamps
        this.announce(
          s.stamps === 15
            ? 'Four of a kind!'
            : 'Ace of ' + suitNames[Math.floor(Math.log2(bit))] + '  ·  ' + aceCount(s) + '/4',
          2.12
        )
      } else if (s.saves > prev.saves) this.announce('Lip service!', 1.05)
      else if (s.falls > prev.falls) {
        const line =
          s.drop > 75
            ? 'Return to sender'
            : s.drop > 32
              ? 'Express descent'
              : s.drop > 14
                ? 'Mind the drop'
                : 'Unscheduled stop'
        this.announce(line + '  ↓ ' + s.drop.toFixed(1) + ' m', s.drop > 14 ? 2.75 : 1.31)
      } else if (s.turns > prev.turns && s.landed > prev.landed) this.announce('Barrel roll!', 1)
    }
    this.old ??= {}
    for (const k of ['stamps', 'saves', 'turns', 'falls', 'landed', 'express']) this.old[k] = s[k]
  }
  render(dt, replay = false) {
    const sim = this.sim,
      s = sim.s,
      view = this.view,
      reduce = this.cfg.reduce
    flap('height', metres(s).toFixed(1), reduce)
    flap('loss', String(Math.round(s.loss)), reduce)
    flap('saves', String(s.saves).padStart(2, '0'), reduce)
    label('zone', zoneLabel(sim))
    $('aces').hidden = !s.stamps && s.stage < 5
    if (!this.old || this.old.stamps !== s.stamps || replay) {
      this.suits.forEach((el, i) => el.classList.toggle('won', !!(s.stamps & (1 << i))))
      $('aces').setAttribute('aria-label', aceCount(s) + ' out of four aces')
    }
    if (!replay) this.events(s, dt)
    $('hud').classList.toggle('trick', !!s.show || !!s.grip)
    label('tip', replay ? '' : tips(sim, this.input))
    const gauge = $('gauge')
    gauge.hidden = !(s.charge > 0 || s.grip || s.bite > 0) || s.show >= 3
    if (!gauge.hidden) {
      const spot = view.screen(s.x, s.y + 1.96)
      gauge.style.left = clamp(spot.x, 68, view.w - 68) + 'px'
      gauge.style.top = clamp(spot.y, 64, view.h - 80) + 'px'
      const hold = s.grip && !s.charge
      const fill = hold ? (s.snap ? 1 : clamp(1 - s.settled / 1.3)) : s.charge || s.bite / 0.52
      gauge.querySelector('span').style.width = 100 * fill + '%'
      gauge.querySelector('b').textContent = hold
        ? 'LIP LOCK'
        : s.bite > 0 && !s.charge
          ? 'SNAP'
          : s.charge >= 1
            ? 'FULL'
            : 'HINGE'
      gauge.classList.toggle('locking', !!hold)
    }
  }
}
