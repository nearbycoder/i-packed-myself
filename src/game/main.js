import { Simulation, HZ } from './simulation.js'
import { Director } from './director.js'
import { Soundstage } from './sound.js'
import { Controls } from './controls.js'
import { CheckIn } from './storage.js'
import { HUD } from './hud.js'
import { Film } from './replay.js'
import { broadcastLink, metres } from './manifest.js'
import { downloadTicket } from './claim.js'
import { button, journey, controls, settings, reels } from './menus.js'

const $ = (id) => document.getElementById(id)
const tickets = new CheckIn(),
  config = tickets.cfg
const broadcast = broadcastLink(),
  dlg = $('dialog')
let sim,
  view,
  input,
  sound,
  film,
  hud,
  mode = 'boot',
  back = 'title',
  save
let clock = 0,
  saveTime = 0,
  lag = 0,
  lost = false

function show(screen) {
  mode = screen
  const replay = screen === 'replay'
  $('title').hidden = screen !== 'title'
  $('hud').hidden = screen !== 'game' && !replay
  $('hud').classList.toggle('reviewing', replay)
  $('reel').hidden = !replay
  $('over').hidden = ['game', 'title', 'replay'].includes(screen)
  input.setActive(screen === 'game')
  if (mode === 'title') {
    $('play').querySelector('span').textContent = save?.done
      ? 'View result'
      : save
        ? 'Resume · ' + save.height + ' m'
        : 'Check in'
    $('start-text').innerHTML = !tickets.available
      ? 'Playing without storage. Keep this tab open to keep your place.'
      : 'A disappearing act went halfway.<br> Your matinee is 130 metres upstairs.'
  }
  lag = 0
  clock = performance.now()
}
function menu(id, title, body, kicker = 'Encore Air  /  EA 001') {
  show(id)
  dlg.innerHTML = '<div class="kicker">' + kicker + '</div><h2 id="heading">' + title + '</h2>' + body
  $('over').scrollTop = 0
  dlg.querySelector('button')?.focus({ preventScroll: true })
}
function persist() {
  if (film.live || (!sim.s.start && !sim.s.show)) return
  save = {
    state: sim.snapshot(),
    audio: sound.save(),
    height: metres(sim.s).toFixed(1),
    done: sim.s.show === 4,
  }
  tickets.persist(save)
}
function play(fresh = false, encore = false) {
  if (lost) {
    location.reload()
    return
  }
  const checkin = mode === 'title'
  if (fresh || checkin || encore) {
    if (fresh) {
      sim.reset()
      save = null
      tickets.persist(null)
    } else if (checkin && save && !sim.restore(save.state)) {
      sim.reset()
      save = null
    }
    if (encore && !sim.encore()) return
    if (!encore) film.reset()
    hud.reset()
    view.pockets.clear()
    const audio = save?.audio
    // The previous performance may have ended mid-sentence. An encore
    // starts at the barrier with its own cues and the same travel time.
    if (encore) sound.reset({ heard: audio?.heard, travel: audio?.travel, turns: audio?.turns })
    else sound.reset(audio, audio ? 0 : tickets.opening())
    if (sim.s.show === 4) {
      ending()
      return
    }
    saveTime = 0
    // A resumed bag may be a hundred metres away from the title camera.
    if (save || fresh || config.reduce) view.init = true
  }
  sim.disarm()
  back = 'pause'
  show('game')
  sound.start()
  hud.render(0)
}
function pause() {
  if (mode === 'game') {
    sound.pause()
    sim.disarm()
    persist()
  }
  back = 'pause'
  menu('pause', 'In transit', journey(sim, tickets, film), 'Baggage report')
}
function ending() {
  sound.pause()
  sim.disarm()
  persist()
  tickets.finish(sim.s)
  back = 'end'
  menu('end', 'Full house.', journey(sim, tickets, film, true), 'Arrivals  /  The Great Merlo & Pip')
}
function title() {
  const focus = mode !== 'boot'
  sound.pause()
  sim.reset()
  view.init = true
  hud.reset()
  back = 'title'
  show('title')
  if (focus) $('play').focus({ preventScroll: true })
}
function escape() {
  if (mode === 'game') pause()
  else if (mode === 'pause') play()
  else if (mode === 'replay') closeFilm()
  else if (mode !== 'title' && mode !== 'end') go(back)
}
function go(id) {
  switch (id) {
    case 'resume':
      return play()
    case 'pause':
      return pause()
    case 'end':
      return ending()
    case 'title':
      return title()
    case 'ticket':
      return downloadTicket(sim.s)
    case 'reels':
      return menu('reels', 'Instant replay', reels(film, back), 'EA 001  /  Flight recorder')
    case 'recent':
    case 'fall':
    case 'save':
      return playFilm(id)
    case 'reset':
      return menu(
        'confirm',
        'Repack?',
        '<p>Your current climb will be replaced. Keep your place by going back.</p>' +
          button('pause', 'Go back', 'primary') +
          button('new', 'Start from check-in')
      )
    case 'new':
      return play(true)
    case 'encore':
      return play(false, true)
    case 'controls':
      return menu('controls', 'Safety briefing', controls(back))
    case 'settings':
      menu('settings', 'Settings', settings(config, back))
      dlg.querySelector('select').value = config.quality
  }
}

function playFilm(id) {
  if (!film.open(id)) return
  show('replay')
  hud.reset()
  $('scrub').max = film.frames.length - 1
  setPlaybackSpeed()
  $('motion').focus({ preventScroll: true })
  view.pockets.clear()
  view.init = true
}
function closeFilm() {
  if (!film.live) return
  film.close()
  hud.reset()
  view.pockets.clear()
  view.draw(0, 'game', true)
  go(back)
}
function setPlaybackSpeed() {
  const speed = $('speed')
  speed.textContent = film.speed + '×'
  speed.setAttribute('aria-label', speed.textContent + ' · Change replay speed')
}
function filmControls() {
  const motion = $('motion'),
    slider = $('scrub')
  motion.onclick = () => film.toggle()
  slider.oninput = () => {
    film.running = false
    film.seek(+slider.value / (HZ / 2))
    view.init = true
  }
  $('speed').onclick = () => {
    film.speed = film.speed === 1 ? 0.35 : film.speed === 0.35 ? 0.65 : 1
    setPlaybackSpeed()
  }
  $('leave-reel').onclick = closeFilm
  addEventListener('keydown', (event) => {
    if (mode !== 'replay') return
    if (event.code === 'Space') {
      event.preventDefault()
      if (!event.repeat) film.toggle()
    }
    if (['ArrowLeft', 'ArrowRight'].includes(event.code) && document.activeElement !== slider) {
      event.preventDefault()
      film.seek(film.position + (event.code === 'ArrowLeft' ? -0.4 : 0.4))
      view.init = true
    }
  })
}
function renderFilm(dt) {
  film.update(dt)
  $('scrub').value = Math.round((film.position * HZ) / 2)
  $('scrub').setAttribute('aria-valuetext', film.position.toFixed(1) + ' seconds')
  const mark = film.running ? 'Ⅱ' : '▶'
  if ($('motion').textContent !== mark) $('motion').textContent = mark
  $('motion').setAttribute('aria-label', film.running ? 'Pause replay' : 'Play replay')
  const changed = view.init || film.running || film.position !== view.prior
  if (changed) {
    view.draw(dt * film.speed, 'replay')
    hud.render(dt, true)
    view.prior = film.position
  }
}
function screenSettings() {
  $('hud').classList.toggle('large-cc', config.large)
  document.documentElement.classList.toggle('reduce', config.reduce)
  $('hud').classList.toggle('no-tips', !config.tips)
}
function bindMenus() {
  $('play').onclick = () => play()
  $('pause').onclick = pause
  $('learn').onclick = () => go('controls')
  document.querySelector('[data-options]').onclick = () => go('settings')
  dlg.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]')
    if (b) go(b.dataset.go)
  })
  dlg.addEventListener('input', (e) => {
    const obj = e.target,
      key = obj.dataset.opt
    if (!key || !Object.hasOwn(config, key)) return
    config[key] = obj.type === 'checkbox' ? obj.checked : obj.type === 'range' ? +obj.value : obj.value
    tickets.settings()
    sound.refresh()
    screenSettings()
    if (key === 'quality') {
      view.configure()
      view.draw(0, back === 'title' ? 'title' : 'game', true)
    }
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return
    const panel = mode === 'replay' ? $('reel') : !$('over').hidden ? dlg : null
    if (!panel) return
    const all = [...panel.querySelectorAll('button,input,select,a[href]')]
    const first = all[0],
      last = all.at(-1),
      here = document.activeElement
    if ((e.shiftKey && here === first) || (!e.shiftKey && here === last) || !panel.contains(here)) {
      e.preventDefault()
      ;(e.shiftKey ? last : first)?.focus()
    }
  })
  filmControls()
}

function frame(now) {
  const dt = Math.max(0, Math.min(0.1, (now - clock) / 1000))
  clock = now
  const ctrl = input.read(view.screen(sim.s.x, sim.s.y).x)
  if (mode === 'game' && !lost) {
    lag += dt
    while (lag + 1e-10 >= 1 / HZ) {
      sim.step(...ctrl)
      film.sample()
      lag -= 1 / HZ
    }
    saveTime += dt
    if (saveTime > 0.65) {
      saveTime = 0
      persist()
    }
    sound.update(dt, sim.s)
    view.draw(dt, 'game')
    hud.render(dt)
    if (sim.s.show === 4) ending()
  } else if (mode === 'title' && !lost) view.draw(dt, 'title')
  else if (mode === 'replay' && !lost) renderFilm(dt)
  broadcast(now, mode, sim, back)
  requestAnimationFrame(frame)
}
async function init() {
  const [physics] = await Promise.all([
    Simulation.load('./packed.wasm'),
    Promise.race([
      Promise.allSettled(
        [
          '900 48px "Barlow Condensed"',
          'italic 900 48px "Barlow Condensed"',
          '600 16px "IBM Plex Mono"',
        ].map((font) => document.fonts?.load(font))
      ),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]),
  ])
  sound = new Soundstage(config)
  sim = physics
  view = new Director($('world'), sim, config)
  input = new Controls($('world'), {
    escape,
    play: () => play(),
    isTitle: () => mode === 'title',
    cancel: () => {
      if (mode === 'game') pause()
    },
  })
  film = new Film(sim)
  hud = new HUD(sim, view, input, config)
  save = tickets.open(sim)
  bindMenus()
  screenSettings()
  addEventListener('resize', () => {
    view.resize()
    if (!lost)
      view.draw(
        0,
        mode === 'title' || back === 'title' ? 'title' : mode === 'replay' ? 'replay' : 'game',
        true
      )
  })
  addEventListener('pagehide', () => {
    if (mode === 'game') {
      sim.disarm()
      persist()
    }
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mode === 'game') pause()
    if (document.hidden && mode === 'replay') film.running = false
  })
  $('world').addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    if (mode === 'game') pause()
    lost = true
    $('load').hidden = false
    $('load').querySelector('h2').textContent = 'One moment, please.'
    $('loadMsg').innerHTML = 'The display disconnected. <button id="retry">Reload the terminal</button>'
    $('retry').onclick = () => location.reload()
  })
  $('world').addEventListener('webglcontextrestored', () => location.reload())
  $('load').hidden = true
  title()
  view.draw(0, 'title', true)
  requestAnimationFrame(frame)
}
init().catch((err) => {
  console.error(err)
  $('load').hidden = false
  $('load').querySelector('h2').textContent = 'The belt has stopped.'
  const why =
    err.code === 'download'
      ? 'Flight data could not download. Check your connection and retry.'
      : err.code === 'wasm'
        ? 'Flight data could not start. Check that WebAssembly is supported and enabled.'
        : /WebGL|context/i.test(err.message)
          ? 'Graphics could not start. Enable WebGL 2 and hardware acceleration.'
          : 'The terminal could not start. Check your connection and try reloading.'
  $('loadMsg').innerHTML =
    why + '<br><button id="retry">Retry</button> or <a href="../">return to the terminal ↗</a>'
  $('retry').onclick = () => location.reload()
})
