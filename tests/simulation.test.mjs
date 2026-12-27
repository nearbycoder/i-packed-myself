import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { Simulation, HZ } from '../src/game/simulation.js'
import { stateFields } from '../src/game/layout.js'
import { zoneLabel, aceCount, checkInLean } from '../src/game/manifest.js'
import { Film } from '../src/game/replay.js'
const mod = new WebAssembly.Module(readFileSync('docs/play/packed.wasm'))
const tape = (name) => JSON.parse(readFileSync('tests/runs/' + name + '.json'))

function perform(name, sim = new Simulation(mod), each = () => {}) {
  let frame = 0
  for (const [ticks, axis, wind, bite] of tape(name)) {
    assert.ok(Number.isInteger(ticks) && ticks > 0)
    assert.ok([-1, 0, 1].includes(axis))
    assert.ok([0, 1].includes(wind) && [0, 1].includes(bite))
    for (let i = 0; i < ticks; i++) {
      const s = sim.step(axis, wind, bite)
      each(s, ++frame)
    }
  }
  return sim
}

test('standalone WASM needs no host physics or randomness', () => {
  assert.deepEqual(WebAssembly.Module.imports(mod), [])
  const sim = new Simulation(mod)
  assert.equal(HZ, 120)
  assert.equal(sim.count, 45)
  assert.equal(sim.s.y, 0.385)
  assert.equal(sim.s.deck, 0)
  assert.equal(sim.s.stage, 0)
  assert.equal(sim.s.show, 0)
  assert.equal(sim.s.pops, 0)
  assert.equal(zoneLabel(sim), '01 / CHECK-IN')
  assert.equal(sim.encore(), false)
})

test('normal controls reach every numbered belt and complete the chosen card trick', () => {
  const visited = new Set([0]),
    parts = new Set(),
    sim = new Simulation(mod)
  perform('matinee', sim, (s) => {
    if (s.deck >= 0) visited.add(s.deck)
    parts.add(s.show)
    assert.ok(Number.isFinite(s.x + s.y + s.angle))
    assert.ok(s.y >= -0.1 && s.y < 142)
  })
  assert.deepEqual(
    [...visited],
    Array.from({ length: 40 }, (_, i) => i)
  )
  assert.deepEqual([...parts], [0, 1, 2, 3, 4])
  assert.equal(sim.s.pops, 39)
  assert.equal(sim.s.landed, 39)
  assert.equal(sim.s.card, 1)
  assert.equal(sim.s.highest, 130.4)
  assert.equal(sim.s.express, 0)
  assert.equal(sim.s.loss, 0)
  assert.equal(sim.s.stamps, 0)
  assert.equal(zoneLabel(sim), '09 / ARRIVALS')
  assert.ok(sim.encore())
  assert.equal(sim.s.stage, 39)
  assert.equal(sim.s.show, 1)
})

test('four aces require four actual landings on the detours', () => {
  let stamps = 0
  const detours = []
  const sim = perform('four-aces', new Simulation(mod), (s) => {
    if (stamps === s.stamps) return
    assert.ok(40 <= s.deck && s.deck <= 43)
    assert.equal(stamps | (1 << (s.deck - 40)), s.stamps)
    assert.ok([5, 10, 15, 30].includes(s.target))
    detours.push(s.deck)
    stamps = s.stamps
  })
  assert.deepEqual(detours, [40, 41, 42, 43])
  assert.equal(aceCount(sim.s), 4)
  assert.equal(sim.s.pops, 47)
  assert.equal(sim.s.show, 4)
})

test('one action separates a 124 m return trip and an emergency save', () => {
  const fall = [],
    rescue = []
  const down = perform('drop', new Simulation(mod), (s, i) => {
    if (i >= 9929 && i <= 9952) fall.push(Array.from(s.raw))
  })
  const up = perform('caught', new Simulation(mod), (s, i) => {
    if (i >= 9929 && i <= 9952) rescue.push(Array.from(s.raw))
  })
  assert.deepEqual(fall.slice(0, -1), rescue.slice(0, -1))
  assert.notDeepEqual(fall.at(-1), rescue.at(-1))
  assert.equal(rescue.at(-1)[stateFields.indexOf('grip')], 1)
  assert.equal(fall.at(-1)[stateFields.indexOf('deck')], -1)
  assert.ok(down.s.loss > 124.2)
  assert.equal(down.s.deck, 0)
  assert.equal(down.s.stage, 37)
  assert.equal(zoneLabel(down), '01 / CHECK-IN')
  assert.equal(down.s.saves, 0)
  assert.equal(up.s.saves, 1)
  assert.equal(up.s.deck, 39)
  assert.equal(up.s.show, 1)
})

test('rewatching a fall cannot change a single value of the live flight', () => {
  const sim = new Simulation(mod),
    film = new Film(sim)
  assert.equal(film.open(), false)
  perform('drop', sim, () => film.sample())
  assert.equal(film.size, 600)
  assert.ok(film.reels.fall)
  const before = sim.snapshot()
  assert.ok(film.open('fall'))
  assert.equal(film.open(), false)
  film.seek(0)
  assert.ok(sim.s.y > 110)
  film.update(0.5)
  film.seek(Infinity)
  assert.equal(sim.s.deck, 0)
  assert.equal(film.running, false)
  film.toggle()
  assert.equal(film.position, 0)
  film.seek(-1)
  film.close()
  assert.deepEqual(sim.snapshot(), before)
  sim.reset()
  film.reset()
  perform('caught', sim, () => film.sample())
  assert.ok(film.reels.save)
  assert.ok(film.open('save'))
  assert.ok(film.frames.some((row) => row[stateFields.indexOf('grip')] === 1))
  film.close()
  assert.equal(sim.s.deck, 39)
})

test('JSON saves round-trip during rolling, flight, latching and the final trick', () => {
  const a = new Simulation(mod),
    b = new Simulation(mod)
  for (const name of ['caught', 'drop', 'four-aces', 'express']) {
    a.reset()
    b.reset()
    let i = 0
    for (const [n, d, w, brake] of tape(name)) {
      for (let k = 0; k < n; k++) {
        a.step(d, w, brake)
        b.step(d, w, brake)
        if (++i % 150 === 0 || (a.s.grip && k === 0) || k === n - 1) {
          assert.deepEqual(b.snapshot(), a.snapshot())
          const copy = JSON.parse(JSON.stringify(a.snapshot()))
          b.reset()
          assert.equal(b.restore(copy), true)
        }
      }
    }
    assert.deepEqual(b.snapshot(), a.snapshot())
  }
})
test('invalid save data is ignored atomically', () => {
  const sim = new Simulation(mod)
  const before = sim.snapshot()
  for (const data of [null, [], {}, 'broken', before.slice(0, -1)]) assert.equal(sim.restore(data), false)
  for (const [field, value] of Object.entries({
    x: Infinity,
    angle: 99,
    charge: NaN,
    deck: 45,
    express: 0.5,
    grip: -2,
    stage: 700.1,
    target: 0,
    show: 4,
    last: -2,
    card: 2,
  })) {
    const copy = before.slice()
    copy[stateFields.indexOf(field)] = value
    assert.equal(sim.restore(copy), false, field)
    assert.deepEqual(sim.snapshot(), before)
  }
})

test('the dotted sight predicts an actual launch and leaves the spring armed', () => {
  const a = new Simulation(mod)
  for (let i = 0; i < 88; i++) a.step(1, true)
  const ready = a.snapshot()
  const n = a.trace()
  assert.deepEqual(a.snapshot(), ready)
  assert.ok(n > 10 && n < 28)
  a.step()
  for (let i = 0; i < 230 && a.s.deck === -1; i++) a.step()
  assert.equal(a.s.deck, 1)
  assert.equal(a.arc[3 * n - 1], a.s.deck)
  assert.ok(Math.abs(a.arc[3 * n - 3] - a.s.x) < 0.05)
  assert.ok(Math.abs(a.arc[3 * n - 2] - a.s.y) < 0.025)
})

test('the physical props use the same floors and do not write player state', () => {
  const a = new Simulation(mod)
  for (let i = 0; i < 85; i++) a.step(1, true)
  a.step()
  const before = a.snapshot()
  for (let i = 0; i < 7; i++) {
    assert.equal(a.spill(i, 0, i), 1)
    assert.equal(a.props[i].kind, 1)
    a.tumble(i, 60)
    assert.ok(Math.abs(a.props[i].age - 0.5) < 0.001)
  }
  assert.equal(a.spill(7, 0, 7), 0)
  assert.deepEqual(a.snapshot(), before)
})
test('each dot matches the real unsteered flight from all 47 four-ace wind-ups', () => {
  const track = new Simulation(mod),
    forecast = new Simulation(mod)
  let launches = 0,
    dots = 0
  for (const [ticks, axis, wind, snap] of tape('four-aces')) {
    for (let frame = 0; frame < ticks; frame++) {
      if (track.s.charge > 0 && !wind && !track.s.show) {
        launches++
        const ready = track.snapshot()
        assert.ok(forecast.restore(ready))
        const n = track.trace()
        assert.deepEqual(track.snapshot(), ready)
        forecast.step()
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < 8; k++) {
            forecast.step()
            if (forecast.s.deck !== -1) break
          }
          const { x, y, deck } = forecast.s
          assert.deepEqual(Array.from(track.arc.slice(i * 3, i * 3 + 3)), [x, y, deck])
          dots++
        }
      }
      track.step(axis, wind, snap)
    }
  }
  assert.equal(launches, 47)
  assert.ok(dots > 480)
})
test('a vertical service-vent release can skip two transfers by catching the lip of 21', () => {
  const visits = []
  let awarded = false
  const sim = perform('express', new Simulation(mod), (s) => {
    if (s.landed > visits.length) visits.push(s.deck)
    if (s.express && !awarded) {
      assert.equal(s.deck, 21)
      assert.equal(s.grip, -1)
      assert.deepEqual(visits.slice(-3), [17, 44, 21])
      awarded = true
    }
  })
  assert.ok(awarded)
  assert.equal(sim.s.pops, 37)
  assert.equal(sim.s.express, 1)
  assert.equal(sim.s.saves, 1)
  assert.equal(sim.s.show, 4)
})

test('full wind and the indicated lean reach the first or second belt after a fall', () => {
  const sim = new Simulation(mod),
    belt = sim.deck(1)
  // Include neutral releases from places directly below the first belt.
  for (let tenth = -91; tenth <= 91; tenth++) {
    const distance = tenth / 10
    sim.reset()
    sim.s.raw[stateFields.indexOf('x')] = belt.x - distance
    const dir = checkInLean(distance)
    assert.notEqual(dir, null)
    for (let i = 0; i < 96; i++) sim.step(dir, true)
    for (let i = 0; i < 240; i++) sim.step()
    assert.ok([1, 2].includes(sim.s.deck), 'horizontal distance ' + distance)
  }
})
