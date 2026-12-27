import { readFileSync } from 'node:fs'
import { stateFields } from '../src/game/layout.js'

// Deterministic browser recording clock. Advance normal RAF callbacks after
// dispatching keyboard transitions. Never write simulation memory or saves.
export function stageClock() {
  const callbacks = new Map()
  let id = 0,
    tick = 0
  performance.now = () => (tick * 1000) / 120
  window.requestAnimationFrame = (fn) => {
    callbacks.set(++id, fn)
    return id
  }
  window.cancelAnimationFrame = (i) => callbacks.delete(i)
  window.stepTicks = (ticks) => {
    tick += ticks
    const ready = [...callbacks.values()]
    callbacks.clear()
    ready.forEach((fn) => fn(performance.now()))
  }
}

export async function forward(page, ticks, step = 12) {
  while (ticks) {
    const n = Math.min(step, ticks)
    await page.evaluate((n) => window.stepTicks(n), n)
    ticks -= n
  }
}

export class Keyboard {
  constructor(page) {
    this.page = page
    this.held = []
  }
  async apply(axis, load, snap) {
    const buttons = []
    if (axis) buttons.push(axis > 0 ? 'KeyD' : 'KeyA')
    if (load) buttons.push('Space')
    if (snap) buttons.push('Shift')
    for (const key of this.held) if (!buttons.includes(key)) await this.page.keyboard.up(key)
    for (const key of buttons) if (!this.held.includes(key)) await this.page.keyboard.down(key)
    this.held = buttons
  }
}

export function tape(name = 'matinee') {
  return JSON.parse(readFileSync('tests/runs/' + name + '.json'))
}
export async function perform(page, route, keys, hooks = {}) {
  let elapsed = 0
  for (const [ticks, axis, load, snap] of route) {
    await keys.apply(axis, load, snap)
    let left = ticks
    while (left > 0) {
      const frame = hooks.next?.(elapsed) ?? Infinity
      const delta = Math.min(left, frame - elapsed)
      if (!delta) throw Error('Clock did not advance at ' + elapsed)
      await forward(page, delta, hooks.step || 12)
      elapsed += delta
      left -= delta
      if (elapsed === frame) await hooks.capture(elapsed)
    }
    if (hooks.visit) await hooks.visit(elapsed)
  }
  return elapsed
}
export async function readState(page) {
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('encore-air-v4-seat1a')))
  if (!saved) return null
  return Object.fromEntries(stateFields.map((name, i) => [name, saved.state[i]]))
}
