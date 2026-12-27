import { lines } from '../game/lines.js'
import { security } from './security.js'

const $ = (id) => document.getElementById(id)
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const menu = document.querySelector('.toggle')
function navigation(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  $('links').classList.toggle('open', open)
}
menu.onclick = () => navigation(menu.getAttribute('aria-expanded') !== 'true')
$('links').onclick = () => navigation(false)
document.addEventListener('click', (e) => {
  if (!e.target.closest('.mast')) navigation(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('links').classList.contains('open')) {
    navigation(false)
    menu.focus()
  }
})

const prompts = {
  keys: [
    'Use [A] and [D] or the arrow keys to rock onto a corner. Keep leaning to roll.',
    'Hold [Space] and [D] together. At full wind, release both to follow the dots. Steer in the air to rotate.',
    'Tap [Shift] or [S] as you pass a brass lip. Hold to brake. Wind again while hanging to spring away.',
    'Pause with [Esc] or [P]. Your flight is saved on this device.',
  ],
  mouse: [
    'Hold [Left click] beside the bag. Drag left or right to aim. Middle-drag to roll.',
    'Stay on the right for your first launch. Release the left button to pop. Drag again to rotate in the air.',
    'Press [Right click] as you pass the brass lip. Hold to brake. While hanging, aim and release another pop.',
    'Click the pause icon to stop, adjust settings or watch a replay.',
  ],
  touch: [
    'Hold [◀] or [▶] with your left thumb. Keep leaning to roll.',
    'Hold [Wind] and [▶] together for your first launch. Release both to follow the dots. Steer in the air.',
    'Tap [Snap] as you pass a brass lip. Hold to brake. Wind while hanging and release for a rescue.',
    'Tap the pause icon to stop. Play in portrait or landscape.',
  ],
  pad: [
    'Rock with the [left stick] or [D-pad]. Keep leaning to roll.',
    'Hold [A] and lean right. At full wind release both to follow the dots. Steer to rotate in the air.',
    'Tap [B] as you pass a brass lip. Hold it to brake. Wind the hinge while hanging and pop again.',
    'Press [Start] to pause. In menus use the D-pad, [A] to choose and [B] to go back.',
  ],
}
const devices = [...document.querySelectorAll('[data-device]')]
function controlCard(btn, speak) {
  for (const item of devices) item.setAttribute('aria-pressed', String(btn === item))
  const device = btn.dataset.device
  prompts[device].forEach((line, i) => {
    $(['rock', 'pop', 'snap', 'brief'][i]).innerHTML = line.replace(/\[(.*?)\]/g, '<kbd>$1</kbd>')
  })
  if (speak) $('device-status').textContent = btn.textContent + ' instructions shown.'
}
for (const btn of devices) btn.onclick = () => controlCard(btn, true)
if (matchMedia('(pointer: coarse)').matches) controlCard(devices[2], false)

const film = $('film'),
  voice = $('voice'),
  agent = $('agent')
for (const channel of [film, voice, agent])
  channel.onplay = () => {
    for (const other of [film, voice, agent]) if (channel !== other) other.pause()
  }

// A visible switch also covers mobile WebKit, where the native menu can
// default to Off even for a <track default>. Follow subsequent native choices.
const cc = $('cc'),
  vtt = film.querySelector('track').track
const english = () =>
  Array.from(film.textTracks).filter((track) => ['captions', 'subtitles'].includes(track.kind))
const showing = () => english().some((track) => track.mode === 'showing')
function reflectCaptions() {
  const on = showing()
  cc.setAttribute('aria-pressed', String(on))
  cc.title = on ? 'Hide English captions' : 'Show English captions'
}
if (vtt) {
  cc.hidden = false
  let manual = false
  vtt.mode = 'showing'
  cc.onclick = () => {
    manual = true
    const on = showing()
    for (const track of english()) track.mode = !on && track === vtt ? 'showing' : 'disabled'
    reflectCaptions()
  }
  film.textTracks.addEventListener('change', reflectCaptions)
  // Loading a file with its own embedded subtitle can reset the sidecar.
  // Apply the initial choice once. Never re-enable on a seek or a replay.
  film.addEventListener(
    'playing',
    () => {
      if (!manual && !showing()) vtt.mode = 'showing'
      reflectCaptions()
    },
    { once: true }
  )
  reflectCaptions()
}

const shots = [
  ['check-in', 'Check-in', 'A fountain of playing cards following the first launch.'],
  ['lost-property', 'Lost property', 'The rabbit spins past a clock and a wall of unclaimed suitcases.'],
  ['security', 'Security', 'The suitcase climbs among glowing airport security X-rays.'],
  ['air-mail', 'Air mail', 'A vent launches Merlo toward the rotating carousel.'],
  ['flight-deck', 'Flight deck', 'A jet passes behind the tumbling bag, high above check-in.'],
  ['lip-save', 'Last call', 'A brass hook catches the edge of tray 37 during a 124-metre near miss.'],
]
let shot = 0
function photo(index) {
  shot = (index + shots.length) % shots.length
  const [file, place, alt] = shots[shot],
    src = 'media/' + file + '.webp'
  $('photolink').href = src
  $('file').href = src
  $('photo').alt = alt
  $('photo').src = src
  $('shot-caption').textContent = '0' + (shot + 1) + ' / 06 · ' + place
}
function projection(movie) {
  cc.hidden = !movie || !vtt
  $('movie').setAttribute('aria-pressed', String(movie))
  $('photos').setAttribute('aria-pressed', String(!movie))
  $('photo-controls').hidden = $('photolink').hidden = movie
  $('movie-links').hidden = film.hidden = !movie
  if (!movie) {
    film.pause()
    photo(shot)
  }
}
$('movie').onclick = () => projection(true)
$('photos').onclick = () => projection(false)
$('next').onclick = () => photo(shot + 1)
$('prev').onclick = () => photo(shot - 1)
$('watch').onclick = (e) => {
  e.preventDefault()
  projection(true)
  film.scrollIntoView({ block: 'center', behavior: reduce.matches ? 'instant' : 'smooth' })
  film.focus({ preventScroll: true })
  film.play().catch(() => {})
  history.replaceState(null, '', '#cinema')
}
$('cinema').onkeydown = (e) => {
  if ($('photolink').hidden) return
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    photo(shot + (e.key === 'ArrowLeft' ? -1 : 1))
  }
}

const calls = [
  ['UNBOOKED', 'booking'],
  ['ON BOARD', 'window'],
  ['OVER SIZE', 'dignity'],
  ['REPACKED', 'piano'],
  ['RETURNED', 'return'],
  ['FALLING', 'sandwich'],
  ['NEXT KIN', 'kin'],
  ['IN A BAG', 'packed'],
]
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
function flaps(el, value, shuffle = false) {
  const chars = value.toUpperCase().padEnd(el.id === 'flaps' ? 9 : 0)
  const title = document.createElement('span')
  title.className = 'ghost'
  title.textContent = value
  const pieces = [title]
  for (const target of chars) {
    const part = document.createElement('i')
    part.setAttribute('aria-hidden', 'true')
    part.textContent = target
    pieces.push(part)
    if (!shuffle || reduce.matches) continue
    const count = 4 + pieces.length
    let tick = 0
    const spin = () => {
      if (!part.isConnected) return
      part.textContent = tick < count ? alphabet[(tick * 7 + count * 3) % alphabet.length] : target
      if (tick++ < count) {
        part.animate?.(
          [
            { transform: 'perspective(80px) rotateX(-69deg)' },
            { transform: 'perspective(80px) rotateX(0)' },
          ],
          { duration: 67 }
        )
        setTimeout(spin, 73)
      }
    }
    setTimeout(spin, count * 9)
  }
  el.replaceChildren(...pieces)
}
for (const el of document.querySelectorAll('.field b')) flaps(el, el.textContent)
let at = 0
$('call').onclick = () => {
  if (!agent.paused) {
    agent.pause()
    return
  }
  const [status, name] = calls[at++ % calls.length]
  flaps($('flaps'), status, true)
  $('page-line').hidden = false
  $('page-line').textContent = 'PA   “' + lines[name][1] + '”'
  agent.src = 'audio/voice/' + name + '.mp3'
  agent.play().catch(() => {})
}
function speaking(yes) {
  $('call').classList.toggle('speaking', yes)
  $('call').setAttribute(
    'aria-label',
    yes ? 'Page Merlo, stop announcement' : 'Page Merlo with a PA announcement'
  )
  $('call').title = yes ? 'Stop the announcement' : 'Play a PA announcement'
}
agent.addEventListener('playing', () => speaking(true))
agent.addEventListener('pause', () => speaking(false))
agent.onended = () => speaking(false)
security()
