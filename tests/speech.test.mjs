import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Soundstage } from '../src/game/sound.js'
import { Simulation, HZ } from '../src/game/simulation.js'

const mod = new WebAssembly.Module(readFileSync('docs/play/packed.wasm'))
function rehearsal() {
  const caption = {
    b: {},
    span: {},
    querySelector(selector) {
      return this[selector]
    },
  }
  const muted = { music: 0, voice: 0, fx: 0, cc: true }
  const pa = new Soundstage(muted, caption)
  const sim = new Simulation(mod)
  function advance(seconds) {
    for (let i = 0; i < Math.round(seconds * 60); i++) pa.update(1 / 60, sim.s)
  }
  return { pa, caption, sim, advance }
}

test('the three openings have different speakers or jokes, with room between lines', () => {
  const { pa, caption, advance } = rehearsal()
  for (const [opening, first, second] of [
    [0, 'packed', 'upstairs'],
    [1, 'intro', 'impacked'],
    [2, 'out', 'booking'],
  ]) {
    pa.reset(null, opening)
    advance(1.1)
    assert.equal(pa.voice.name, first)
    assert.equal(caption.hidden, false)
    advance(2.95)
    if (opening === 0) {
      assert.doesNotMatch(caption.span.textContent, /literal yes/)
      advance(3.95)
    }
    assert.equal(caption.hidden, true)
    advance(opening === 2 ? 5 : 1.38)
    assert.equal(pa.voice.name, second)
  }
})

test('resuming during the setup restores the same line and preserves its punchline', () => {
  const { pa, caption, advance } = rehearsal()
  advance(3)
  assert.match(caption.span.textContent, /asked/)
  const save = JSON.parse(JSON.stringify(pa.save()))
  pa.reset(save)
  assert.deepEqual(pa.save(), save)
  advance(1)
  assert.match(caption.span.textContent, /asked/)
  advance(1.2)
  assert.match(caption.span.textContent, /literal yes/)
  assert.equal(pa.turns, save.turns)
  pa.pause()
  const frozen = pa.save()
  advance(12)
  assert.deepEqual(pa.save(), frozen)
})

test('the cereal box callback follows the ticket even on a fast climb', () => {
  const { pa, sim, advance } = rehearsal()
  pa.reset({})
  advance(0.1)
  const position = { ...sim.s, stage: 27 }
  pa.update(0.05, position)
  position.stage = 28
  for (let i = 0; i < 15 * 60; i++) pa.update(1 / 60, position)
  assert.deepEqual([...pa.heard], ['ticket', 'cereal'])
})

test('the two routes through the last moving tray earn different PA responses', () => {
  for (const name of ['caught', 'drop']) {
    const { pa, sim, advance } = rehearsal()
    const calls = new Set()
    const input = JSON.parse(readFileSync('tests/runs/' + name + '.json'))
    let tick = 0
    for (const [frames, axis, load, snap] of input)
      for (let n = 0; n < frames; n++) {
        sim.step(axis, load, snap)
        if (++tick % 2 === 0) {
          pa.update(2 / HZ, sim.s)
          for (const q of pa.queue) calls.add(q.name)
          if (pa.voice) calls.add(pa.voice.name)
        }
      }
    advance(8)
    const save = name === 'caught'
    assert.equal(calls.has('miracle'), save)
    assert.equal(calls.has('briefly'), !save)
    assert.equal(pa.heard.has('pip'), save)
  }
})
