// Deterministic controller test. Enumerate ordinary keyboard timings on each
// deck. Only the chosen button transitions go into the playback fixture.
import { readFileSync, writeFileSync } from 'node:fs'
import { Simulation } from '../src/game/simulation.js'
const mod = new WebAssembly.Module(readFileSync('docs/play/packed.wasm'))
const sim = new Simulation(mod)
const { s } = sim
let history = [],
  record = [],
  ticks = 0
function press(duration, dir = 0, load = 0, brake = 0) {
  if (duration < 1) return
  history.push([duration, dir, load, brake])
  for (let i = 0; i < duration; i++) sim.step(dir, load, brake)
}
function approach(target, pass) {
  const start = sim.snapshot(),
    from = s.deck
  let best = -1e5,
    end,
    actions
  const moving =
    sim.deck(target).travel || sim.deck(target).rise || sim.deck(from).travel || sim.deck(from).rise
  const vent = sim.deck(from).kind === 5
  const waits = moving || vent ? [0, 24, 48, 72, 96, 120, 150, 180, 225, 280, 320, 370] : [0, 30, 90]
  for (const wait of waits) {
    for (const roll of pass === 0 ? [0] : [26, -26, 48, -48, 65, -65, 0]) {
      for (const hold of pass === 0 ? [90, 77, 71, 66] : [96, 80, 72, 66, 60, 54, 48, 150]) {
        sim.restore(start)
        history = []
        press(wait, 0, 0, 1)
        press(Math.abs(roll), Math.sign(roll))
        if (s.deck !== from) continue
        const t = sim.deck(target, s.t + hold / 120 + 1.08)
        const dir = Math.sign(t.x - s.x)
        press(hold, dir, 1)
        if (s.deck !== from) continue
        const ready = sim.snapshot(),
          aimed = history.slice()
        for (const trim of pass === 0 ? [0, 48, -42, 100] : [0, 25, -25, 78, -68, 124, -135, 150]) {
          sim.restore(ready)
          history = aimed.slice()
          press(1)
          press(Math.abs(trim), Math.sign(trim) * dir)
          let air = 0
          while (s.deck < 0 && air < 350 && s.y > t.y - 1.8) {
            sim.step()
            air++
          }
          if (s.deck !== target) continue
          if (air) history.push([air, 0, 0, 0])
          press(27)
          if (s.deck !== target) continue
          let score =
            10 -
            Math.abs(s.x - sim.deck(target).x) -
            wait * 0.003 -
            Math.abs(roll) * 0.003 -
            Math.abs(trim) * 0.003 -
            Math.abs(hold - 90) * 0.004
          if (score > best) {
            best = score
            end = sim.snapshot()
            actions = history
          }
          if (score > 9.79) break
        }
        if (best > 9.79) break
      }
      if (best > 9.79) break
    }
    if (best > 9.79) break
  }
  if (!end) {
    sim.restore(start)
    return false
  }
  sim.restore(end)
  record.push(...actions)
  ticks += actions.reduce((n, a) => n + a[0], 0)
  console.log(target, ticks, s.x.toFixed(2), s.y.toFixed(2), actions.map((a) => a.join(':')).join(' '))
  return true
}

const route = Array.from({ length: 39 }, (_, i) => i + 1)
const express = process.argv.includes('--express')
if (express) route.splice(17, 4, 44, 21)
else if (process.argv.includes('--suits')) {
  for (const [from, id] of [
    [5, 40],
    [10, 41],
    [15, 42],
    [30, 43],
  ]) {
    route.splice(route.indexOf(from) + 1, 0, id, from)
  }
}
for (const target of route) {
  if (target === 44 || (express && target === 21)) {
    // Cross the security gap using the service vent. Release vertically
    // from its high point, then turn back and bite the underside of 21.
    history = []
    if (target === 44) {
      press(740, 0, 0, 1)
      press(95, 0, 1)
      press(146)
    } else {
      press(456, 0, 0, 1)
      press(88, 0, 1)
      press(1)
      press(70, -1)
      press(30)
      press(59, 0, 0, 1)
    }
    if (s.deck !== target) throw Error('Missed express connection to ' + target)
    record.push(...history)
    ticks += history.reduce((n, a) => n + a[0], 0)
    continue
  }
  if (!approach(target, 0) && !approach(target, 1)) {
    console.error('Stuck going to', target, 'from', s.deck, s.x, s.y)
    process.exit(1)
  }
}
history = []
press(320)
press(10, 1)
press(15)
press(110, 0, 1)
press(1920)
record.push(...history)
console.log('Finished', s.show, s.stage, s.pops, s.stamps, s.saves)
writeFileSync(
  'tests/runs/' +
    (express ? 'express' : process.argv.includes('--suits') ? 'four-aces' : 'matinee') +
    '.json',
  JSON.stringify(record) + '\n'
)
