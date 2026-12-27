// Browser test fixtures. Each driver only supplies ordinary controls to the
// same player. No route or driver is bundled with the game.
import { Keyboard } from './performance.mjs'

export async function center(page, selector) {
  const element = page.locator(selector)
  await element.evaluate((el) => el.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
  const b = await element.boundingBox()
  if (!b) throw Error('Missing control ' + selector)
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 }
}
export async function click(page, selector, touch = false) {
  const { x, y } = await center(page, selector)
  if (touch) await page.touchscreen.tap(x, y)
  else await page.mouse.click(x, y)
}
export class Pointer {
  constructor(page) {
    this.page = page
    this.held = []
  }
  async apply(axis, load, snap) {
    const mouse = this.page.mouse
    const { width, height } = this.page.viewportSize()
    const pressed = []
    if (load) pressed.push('left')
    else if (axis) pressed.push('middle')
    if (snap) pressed.push('right')
    for (const button of this.held) if (!pressed.includes(button)) await mouse.up({ button })
    const x = axis > 0 ? width - 1 : axis < 0 ? 1 : width / 2
    await mouse.move(x, height * 0.55)
    for (const button of pressed) if (!this.held.includes(button)) await mouse.down({ button })
    this.held = pressed
  }
}
export class Touch {
  constructor(page) {
    this.page = page
    this.previous = []
  }
  async connect() {
    this.cdp = await this.page.context().newCDPSession(this.page)
    this.coords = {}
    let id = 0
    for (const k of ['left', 'right', 'load', 'snap']) {
      const pos = await center(this.page, '[data-action=' + k + ']')
      this.coords[k] = { id: ++id, ...pos }
    }
  }
  async apply(axis, load, snap) {
    const pressed = []
    if (axis) pressed.push(axis === 1 ? 'right' : 'left')
    if (load) pressed.push('load')
    if (snap) pressed.push('snap')
    if (pressed.join() === this.previous.join()) return
    // No simulation time advances between these two parts of one transition.
    if (this.previous.length)
      await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    if (pressed.length)
      await this.cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: pressed.map((k) => this.coords[k]),
      })
    this.previous = pressed
  }
}
export function virtualGamepad() {
  const pad = {
    id: 'Standard input test',
    index: 0,
    connected: true,
    mapping: 'standard',
    buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
    axes: [0, 0, 0, 0],
  }
  Object.defineProperty(navigator, 'getGamepads', { value: () => (pad.connected ? [pad] : []) })
  window.testController = (axes, held, linked = true) => {
    pad.connected = linked
    pad.axes[0] = axes
    for (let i = 0; i < pad.buttons.length; i++)
      pad.buttons[i] = { pressed: held.includes(i), value: +held.includes(i) }
  }
}
export class Pad {
  constructor(page) {
    this.page = page
  }
  async button(n) {
    await this.page.evaluate((n) => {
      window.testController(0, [n])
      window.stepTicks(0)
      window.testController(0, [])
      window.stepTicks(0)
    }, n)
  }
  async apply(axis, load, snap) {
    const buttons = []
    if (load) buttons.push(0)
    if (snap) buttons.push(1)
    await this.page.evaluate(([a, b]) => window.testController(a, b), [axis, buttons])
  }
}
export const drivers = { keyboard: Keyboard, pointer: Pointer, touch: Touch, pad: Pad }
