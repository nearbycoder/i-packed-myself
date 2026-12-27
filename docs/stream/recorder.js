import { chart, souvenir } from './path.js'

const $ = (id) => document.getElementById(id)
const frame = $('flight'),
  panel = $('setup-panel'),
  graph = $('trace')
const labels = { menu: 'Boarding', game: 'Live', replay: 'Replay', paused: 'Paused', end: 'Arrived' }
const remarks = {
  ordinary: [
    'One magician. One bag. Same weight.',
    'The rabbit has requested an upgrade.',
    'No liquids. Several doves.',
    'The hat has cleared security.',
    'The bag is now airmail.',
    'The rabbit is claiming both armrests.',
    'Cabin crew, cross your fingers.',
    'Please keep your ears upright.',
    'We saved you a seat.',
  ],
  save: [
    'Held by a hinge and good manners.',
    'Passengers may resume breathing.',
    'The rabbit has cancelled its complaint.',
    'Clipped in. Entirely on purpose.',
  ],
  drop: [
    'Your luggage has gone on ahead.',
    'Gravity has priority boarding.',
    'Express service to the carpet.',
    'The floor sends its regards.',
  ],
  big: [
    'Returned to sender. In person.',
    'Baggage reclaim is coming to you.',
    'Complimentary return flight.',
  ],
}
const readings = ['height', 'peak', 'loss', 'saves']
const origin = new URL(frame.src).origin
const html = document.documentElement
let trace = [],
  last = null,
  shown = null,
  notes = null,
  runClock = 0,
  priorTime = null,
  storyUntil = 0
let count = 0,
  stamp = 0,
  paintQueued = false,
  printing = false,
  timer = 0
const text = (id, string) => {
  const el = $(id)
  if (el.textContent !== string) el.textContent = string
}
const format = (n) => n.toFixed(1)
const focusGame = () => {
  if (!panel.open && document.hasFocus()) frame.focus({ preventScroll: true })
}

// Accept only the opted-in player frame. Use literal text, no HTML in messages.
function valid(event) {
  const d = event.data
  return (
    event.origin === origin &&
    event.source === frame.contentWindow &&
    d?.type === 'ipm:flight' &&
    d.v === 1 &&
    typeof d.mode === 'string' &&
    Object.hasOwn(labels, d.mode) &&
    readings.every((k) => Number.isFinite(d[k]) && d[k] >= 0 && d[k] <= 1e6) &&
    Number.isSafeInteger(d.saves) &&
    typeof d.zone === 'string' &&
    d.zone.length <= 96
  )
}

function note(kind, title, content) {
  if (notes === content) return
  notes = content
  html.dataset.event = kind
  text('stamp', title)
  text('joke', content)
}
function makeNote(d, save, drop) {
  const id = Math.max(0, (Number.parseInt(d.zone, 10) || 1) - 1)
  if (d.mode === 'end') return note('save', 'EA 001 landed', 'Your party is waiting at arrivals.')
  if (save) {
    storyUntil = runClock + 5.8
    note(
      'save',
      'Emergency save ' + String(d.saves).padStart(2, '0'),
      remarks.save[(d.saves - 1) % remarks.save.length],
    )
  } else if (drop) {
    const list = d.loss >= 56 ? remarks.big : remarks.drop
    storyUntil = runClock + 6
    note('drop', 'New drop · ' + format(d.loss) + ' m', list[count++ % list.length])
  } else if (runClock >= storyUntil)
    note('normal', 'Ground staff', remarks.ordinary[id] || remarks.ordinary[0])
}

function paint() {
  paintQueued = false
  const box = graph.getBoundingClientRect()
  if (!box.width || !box.height) return
  const dpr = Math.min(3, devicePixelRatio || 1)
  const w = Math.ceil(box.width * dpr),
    h = Math.ceil(box.height * dpr)
  if (graph.width !== w || graph.height !== h) {
    graph.width = w
    graph.height = h
  }
  const context = graph.getContext('2d')
  context.setTransform(w / box.width, 0, 0, h / box.height, 0, 0)
  chart(context, box.width, box.height, trace)
}
function redraw() {
  if (!paintQueued) {
    paintQueued = true
    requestAnimationFrame(paint)
  }
}
function clear() {
  trace = []
  last = null
  priorTime = null
  runClock = 0
  storyUntil = 0
  count = 0
  shown = null
  $('idle').hidden = false
  note('normal', 'Ground staff', remarks.ordinary[0])
  redraw()
}

function printEnabled() {
  $('print').disabled = $('save').disabled = printing || !shown || !trace.length
}
function read(event) {
  if (!valid(event)) return
  const d = event.data
  const now = performance.now()
  const previous = html.dataset.mode
  html.dataset.mode = d.mode
  text('state', labels[d.mode])
  // A replay is historical footage. Neither the counters nor the sample
  // interval should change while a recorded fall plays a second time.
  if (d.mode === 'replay') {
    priorTime = null
    return
  }
  if (d.mode === 'menu') {
    if (previous !== 'menu') clear()
    text('zone', '01 / Check-in')
    for (const k of readings) text(k, k === 'saves' ? '00' : '0.0')
    printEnabled()
    return
  }
  if (
    last &&
    (d.peak + 0.2 < last.peak ||
      d.saves < last.saves ||
      d.loss + 0.2 < last.loss ||
      (previous === 'end' && d.mode === 'game'))
  )
    clear()
  if (d.mode === 'game' || (d.mode === 'end' && previous !== 'end')) {
    const dt = priorTime === null ? 0 : Math.min(0.8, Math.max(0, (now - priorTime) / 1000))
    runClock += dt
    priorTime = now
    const saved = !!last && d.saves > last.saves
    const dropped = !!last && d.loss > last.loss + 0.08 && d.loss >= 5
    trace.push({ t: runClock, h: d.height, save: saved })
    // Include at most one interpolating point to the left of the window.
    while (trace.length > 1 && (trace[1].t < runClock - 60 || trace.length > 510)) trace.shift()
    makeNote(d, saved, dropped)
    last = d
    $('idle').hidden = true
    redraw()
  } else priorTime = null
  // The game may show the pause panel from a replay. Keep the saved trace.
  shown = d.mode === 'paused' && last ? last : d
  text('zone', shown.zone)
  for (const k of readings) text(k, k === 'saves' ? String(shown[k]).padStart(2, '0') : format(shown[k]))
  printEnabled()
}

function say(s) {
  clearTimeout(timer)
  text('message', panel.open ? s : '')
  text('status', panel.open ? '' : s)
  timer = setTimeout(() => {
    text('status', '')
    text('message', '')
  }, 3300)
}
async function print() {
  if (!shown || !trace.length || printing) return
  const current = { ...shown }
  const copy = trace.slice()
  const comment = notes
  printing = true
  printEnabled()
  try {
    const png = await souvenir(current, copy, comment)
    const url = URL.createObjectURL(png)
    const link = document.createElement('a')
    link.href = url
    link.download =
      'encore-air-' + String(++stamp).padStart(2, '0') + '-' + Math.round(current.peak) + 'm.png'
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    say('Chart ready · 1600 × 900 PNG')
  } catch {
    say('Could not draw the chart. Try again after the page finishes loading.')
  } finally {
    printing = false
    printEnabled()
    focusGame()
  }
}

function screenLabel() {
  const label = document.fullscreenElement ? 'Exit full screen' : 'Full screen'
  $('full').title = label
  $('full').setAttribute('aria-label', label)
  text('screen', label)
}
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await html.requestFullscreen()
    if (panel.open) panel.close()
    focusGame()
  } catch {
    openSetup()
    say('Use your browser’s full-screen command.')
  }
}
function openSetup() {
  const rect = $('camera').getBoundingClientRect()
  text(
    'space',
    rect.width
      ? 'The boarding pass measures ' +
          Math.round(rect.width) +
          ' × ' +
          Math.round(rect.height) +
          ' px. Place a camera source over it, or let viewers scan to play.'
      : 'On a wider display, the boarding pass doubles as a space for a 16∶9 camera source.',
  )
  text(
    'message',
    !html.dataset.mode
      ? 'If the player has not loaded, try the plain player.'
      : !shown
        ? 'Start a flight to save a chart.'
        : '',
  )
  if (!panel.open) panel.showModal()
}
for (const [key, id] of [
  ['left', 'flip'],
  ['quiet', 'again'],
]) {
  const btn = $(id)
  const apply = (value) => {
    html.classList.toggle(key, value)
    btn.setAttribute('aria-pressed', String(value))
  }
  const storage = 'encore-air.recorder.' + key
  try {
    apply(localStorage.getItem(storage) === 'yes')
  } catch {}
  btn.onclick = () => {
    const on = !html.classList.contains(key)
    apply(on)
    try {
      localStorage.setItem(storage, on ? 'yes' : 'no')
    } catch {}
    redraw()
  }
}

for (const id of ['full', 'screen']) {
  if (document.fullscreenEnabled) $(id).onclick = toggleFullscreen
  else $(id).hidden = true
}
for (const id of ['print', 'save']) $(id).onclick = print
$('prefs').onclick = openSetup
panel.addEventListener('close', () => {
  text('message', '')
  focusGame()
})
document.addEventListener('fullscreenchange', screenLabel)
frame.addEventListener('load', focusGame)
window.addEventListener('message', read)
window.addEventListener('resize', redraw)
new ResizeObserver(redraw).observe(graph)
document.fonts.ready.then(redraw)
focusGame()
redraw()
