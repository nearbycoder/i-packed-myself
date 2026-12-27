import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { serveForTests } from './sandbox.mjs'
import { openBrowser, enter } from './browser.mjs'
import { tape, perform, stageClock, readState, forward } from './performance.mjs'
import { drivers, click, virtualGamepad } from './input.mjs'
import { Simulation } from '../src/game/simulation.js'

const stop = await serveForTests()
const mod = new WebAssembly.Module(readFileSync('docs/play/packed.wasm'))
const b = await openBrowser()
const args = process.argv.slice(2)
const full = args.includes('--all')
const input = Object.keys(drivers).find((k) => args.includes(k))
const selected = input ? [input] : full ? Object.keys(drivers) : ['keyboard', 'touch']
async function run(source, name) {
  const phone = source === 'touch'
  const size = phone
    ? name === 'matinee'
      ? { width: 844, height: 390 }
      : { width: 390, height: 844 }
    : { width: 1260, height: 720 }
  const init = [stageClock]
  if (source === 'pad') init.push(virtualGamepad)
  const { page: p, errors } = await enter(b, { touch: phone, init, ...size })
  try {
    const keys = new drivers[source](p)
    if (source === 'pad') await keys.button(0)
    else if (source === 'keyboard') await p.keyboard.press('Enter')
    else await click(p, '#play', phone)
    assert.ok(await p.locator('#hud').isVisible())
    if (phone) await keys.connect()
    const sim = new Simulation(mod)
    const route = tape(name)
    const marks = [],
      want = []
    let ticks = 0
    for (const [dur, axis, wind, snap] of route) {
      for (let i = 0; i < dur; i++) {
        const landed = sim.s.landed
        sim.step(axis, wind, snap)
        if (sim.s.landed !== landed) {
          marks.push(ticks + i + 1)
          want.push(Math.max(0, sim.s.y - 0.385).toFixed(1))
        }
      }
      ticks += dur
    }
    let hit = 0
    const start = Date.now()
    await perform(p, route, keys, {
      step: 12,
      next: () => marks[hit],
      async capture(t) {
        const seen = await p.locator('#height').textContent()
        assert.equal(
          seen,
          want[hit],
          source +
            ' ' +
            name +
            ' at tick ' +
            t +
            ' landing ' +
            hit +
            ' got ' +
            seen +
            'm, expected ' +
            want[hit] +
            'm'
        )
        hit++
      },
    })
    assert.equal(hit, want.length)
    const done = sim.s.show === 4
    if (!done) await p.keyboard.press('Escape')
    const actual = await readState(p)
    for (const k of [
      'pops',
      'stage',
      'landed',
      'stamps',
      'express',
      'saves',
      'loss',
      'deck',
      'show',
      'card',
      't',
      'falls',
      'x',
      'y',
      'angle',
    ]) {
      assert.equal(actual[k], sim.s[k], source + ' ' + name + ' ' + k)
    }
    if (done) {
      assert.match(await p.locator('#dialog').textContent(), /Full house/)
      if (name === 'express') assert.match(await p.locator('#dialog').textContent(), /Priority baggage/)
      await p.reload({ waitUntil: 'domcontentloaded' })
      await p.locator('#title').waitFor()
      assert.match(await p.locator('#play').innerText(), /View result/i)
      if (phone) await click(p, '#play', true)
      else await p.keyboard.press('Enter')
      await click(p, '[data-go=encore]', phone)
      await forward(p, 280)
      // Pick a different card in a second performance.
      if (phone) await keys.connect()
      await keys.apply(-1, 1, 0)
      await forward(p, 92)
      await keys.apply(0, 0, 0)
      await forward(p, 1850)
      const encore = await readState(p)
      assert.equal(encore.card, -1)
      assert.equal(encore.show, 4)
      assert.equal(encore.t, actual.t)
      assert.equal(encore.stamps, actual.stamps)
      assert.equal(encore.express, actual.express)
    } else {
      await click(p, '[data-go=reels]')
      await click(p, '[data-go=' + (name === 'drop' ? 'fall' : 'save') + ']')
      await forward(p, 72)
      await p.locator('#scrub').focus()
      await p.keyboard.press('End')
      await forward(p, 1)
      assert.equal(await p.locator('#motion').getAttribute('aria-label'), 'Play replay')
      await click(p, '#motion')
      await forward(p, 2)
      assert.equal(await p.locator('#motion').getAttribute('aria-label'), 'Pause replay')
      assert.ok(Number(await p.locator('#scrub').inputValue()) < 4)
      await click(p, '#leave-reel')
      assert.deepEqual(await readState(p), actual)
      const file = p.waitForEvent('download')
      await click(p, '[data-go=ticket]')
      const downloaded = await file
      assert.match(downloaded.suggestedFilename(), /claim.png$/)
      const png = readFileSync(await downloaded.path())
      assert.equal(png.readUInt32BE(16), 1600)
      assert.equal(png.readUInt32BE(20), 900)
    }
    assert.deepEqual(errors, [])
    console.log(
      [
        source,
        name,
        hit + ' contacts',
        actual.stamps === 15 ? 'four aces' : '',
        actual.saves + ' saves',
        actual.loss.toFixed(2) + 'm loss',
        Math.round((Date.now() - start) / 100) / 10 + 's run',
      ]
        .filter(Boolean)
        .join(' · ')
    )
  } finally {
    await p.close()
  }
}
try {
  for (const source of selected) for (const name of ['matinee', 'four-aces']) await run(source, name)
  if (!input || input === 'keyboard')
    for (const name of ['drop', 'caught', 'express']) await run('keyboard', name)
} finally {
  await b.close()
  stop()
}
