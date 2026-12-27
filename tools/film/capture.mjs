// Record a launch film from real browser runs. No state injection, alternate
// simulation or debug camera. The only compositing here is the film's titles.
import { openBrowser, enter } from '../browser.mjs'
import { perform, tape, Keyboard, stageClock, forward } from '../performance.mjs'
import { edits } from './cuts.mjs'
import { mkdirSync, existsSync, writeFileSync } from 'node:fs'
import { once } from 'node:events'

const folder = '.local/film'
mkdirSync(folder, { recursive: true })
const names = process.argv.slice(2)
process.env.PORT = '4792'
const { server } = await import('../serve.mjs')
if (!server.listening) await once(server, 'listening')
const origin = 'http://127.0.0.1:' + process.env.PORT + '/'
const browser = await openBrowser()
const pad = (n) => String(n).padStart(5, '0')
const begin = Date.now()
function elapsed() {
  return ((Date.now() - begin) / 1000).toFixed(2)
}
function pathOf(frame) {
  return folder + '/f' + pad(frame) + '.jpg'
}
const redo = process.env.FORCE === '1'
async function shot(session, frame) {
  const file = pathOf(frame)
  if (existsSync(file) && !redo) return
  const shot = await session.send('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 96,
    fromSurface: true,
    optimizeForSpeed: true,
  })
  writeFileSync(file, Buffer.from(shot.data, 'base64'))
  if (frame % 60 === 0) console.log('Frame ' + frame + ' at ' + elapsed() + ' s')
}
async function prepare() {
  const { page, errors } = await enter(browser, {
    url: origin + 'play/',
    width: 1920,
    height: 1080,
    init: stageClock,
  })
  await page.locator('#title').waitFor()
  await page.evaluate(() => {
    // Use the stock settings panel. Voice-over has its own caption track.
    document.querySelector('[data-options]').click()
    const opt = (k) => document.querySelector('[data-opt=' + k + ']')
    const quality = opt('quality')
    quality.value = 'high'
    quality.dispatchEvent(new Event('input', { bubbles: true }))
    for (const k of ['cc', 'tips']) if (opt(k).checked) opt(k).click()
    for (const k of ['music', 'voice', 'fx']) {
      const el = opt(k)
      el.value = 0
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }
    document.querySelector('[data-go=title]').click()
  })
  await forward(page, 120, 4)
  const cdp = await page.context().newCDPSession(page)
  return { page, cdp, errors }
}
async function record(name, sequence) {
  const todo = sequence.filter(
    (e) =>
      redo || Array.from({ length: e.length }, (_, i) => !existsSync(pathOf(e.start + i))).some(Boolean)
  )
  if (!todo.length) return
  const { page, cdp, errors } = await prepare()
  const keys = new Keyboard(page)
  const capture = new Map()
  for (const { first, length, stride, start } of todo) {
    for (let i = 0; i < length; i++) {
      const t = first + i * stride
      if (!capture.has(t)) capture.set(t, [])
      capture.get(t).push(start + i)
    }
  }
  const times = [...capture.keys()].sort((a, b) => a - b)
  const route = tape(name)
  if (name === 'drop') route.push([320, 0, 0, 0])
  if (name === 'caught') {
    // Pick the right card, hold past the mark and let go.
    const t = route.reduce((k, a) => k + a[0], 0)
    route.push([10750 - t, 0, 0, 0], [20, 1, 0, 0], [85, 0, 1, 0], [120, 0, 0, 0])
  }
  const last = times.at(-1)
  const trimmed = []
  let at = 0
  for (const [n, ...args] of route) {
    const count = Math.min(n, last - at)
    trimmed.push([count, ...args])
    at += count
    if (at === last) break
  }
  if (at !== last) throw Error('Short tape ' + name)
  let index = 0
  await page.keyboard.press('Enter')
  await perform(page, trimmed, keys, {
    step: 4,
    next: () => times[index],
    async capture(t) {
      if (t !== times[index]) throw Error('Wrong clock at ' + t)
      index++
      for (const frame of capture.get(t)) await shot(cdp, frame)
      if (errors.length) throw Error(errors.join('\n'))
    },
  })
  if (index !== times.length) throw Error('Missed edit in ' + name)
  const stats = await page.locator('#board').innerText()
  console.log('Recorded ' + name + ' at ' + elapsed(), stats.replaceAll('\n', ' '))
  await page.close()
}
async function title(edit) {
  const { page, cdp } = await prepare()
  await page.addStyleTag({
    content: `
    #title{visibility:hidden}
    #notice{position:fixed;left:128px;top:242px;width:740px;padding:47px 49px 51px;border-radius:17px;
      box-shadow:0 10px 0 #021724,0 26px 34px #0b1f3450;background:#09283b;color:var(--paper)}
    #notice .flightmark{align-items:center;color:var(--sun);font-size:35px}
    #notice header,#notice section{display:flex;align-items:center;justify-content:space-between}
    #notice header{font:600 27px var(--mono);margin-bottom:38px}
    #notice section{font:600 24px var(--mono);letter-spacing:2px;text-transform:uppercase;padding-bottom:17px;border-bottom:2px solid #597283}
    #notice h2{font:italic 900 82px/1 var(--head);text-transform:uppercase;letter-spacing:-1px;margin:26px 0 29px;color:#ffebba}
    #notice footer{display:flex;gap:7px;justify-content:space-between}
    #notice footer b{display:grid;place-items:center;position:relative;width:67px;height:93px;font:900 78px/.8 var(--head);color:var(--sun);padding-bottom:6px;
      border-top:2px solid #4b6875;background:linear-gradient(#223e52 50%,#173649 50%);border-radius:5px;box-shadow:0 4px #031f31}
    #notice footer b:after{content:'';position:absolute;left:0;right:0;height:3px;background:#04172075;top:49%}
  `,
  })
  await page.evaluate(async () => {
    const panel = document.createElement('div')
    panel.id = 'notice'
    panel.innerHTML =
      '<header>' +
      document.querySelector('#title .flightmark').outerHTML +
      '<span>EA 001</span></header>' +
      '<section><span>Passenger</span><span>Gate 01</span></section><h2>The Great Merlo</h2><footer>' +
      '<b></b>'.repeat(10) +
      '</footer>'
    document.body.append(panel)
    await document.fonts.ready
  })
  for (let i = 0; i < edit.length; i++) {
    await forward(page, 4)
    await page.evaluate((i) => {
      const q = document.getElementById('notice')
      const x = Math.min(1, i / 16)
      q.style.transform = 'translateX(' + -940 * (1 - x) ** 3 + 'px) rotate(-2deg)'
      const chars = 'FINAL CALL'
      ;[...q.querySelectorAll('footer b')].forEach((b, j) => {
        const t = i - 16 - j * 2
        b.textContent = t > 15 ? chars[j] : t > 0 ? String.fromCharCode(65 + ((j * 11 + i * 9) % 26)) : ' '
        b.style.transform = 'perspective(420px) rotateX(' + (t > 0 && t < 15 ? (t % 3) * -24 : 0) + 'deg)'
      })
    }, i)
    await shot(cdp, edit.start + i)
  }
  await page.close()
}
async function cover(edit) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  const cdp = await page.context().newCDPSession(page)
  await page.goto(origin + 'style.css')
  await page.setContent(`<link rel="stylesheet" href="${origin}style.css">
    <style>body{background:var(--navy);width:1920px;height:1080px;overflow:hidden}
    img{display:block}#pass{display:flex;align-items:center;position:absolute;left:61px;bottom:59px;padding:18px 40px 18px 19px;gap:25px;color:var(--paper);background:var(--navy);border-radius:16px;box-shadow:0 7px 0 #ffb72c}
    #pass img{width:173px;height:173px}
    strong{color:var(--sun);font:italic 900 66px/.94 var(--head);letter-spacing:.005em;text-transform:uppercase}
    p{margin-top:10px;font:600 29px var(--mono)}
    </style>
    <img width="1920" height="1080" src="${origin}media/cover.jpg">
    <div id="pass"><img src="${origin}stream/boarding.png"><div><strong>Play free in your browser</strong>
      <p>nearbycoder.github.io/i-packed-myself/</p></div></div>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => i.decode()))
  })
  const { copyFileSync } = await import('node:fs')
  for (let i = 0; i < edit.length; i++) {
    if (i && (i < 60 || i > 76)) {
      copyFileSync(pathOf(edit.start + i - 1), pathOf(edit.start + i))
      continue
    }
    await page.evaluate((i) => {
      const k = Math.min(1, Math.max(0, (i - 60) / 16))
      document.querySelector('#pass').style.transform = 'translateY(' + 350 * (1 - k) ** 3 + 'px)'
    }, i)
    await shot(cdp, edit.start + i)
  }
  await page.close()
}
try {
  for (const take of ['title', 'matinee', 'drop', 'caught', 'cover']) {
    if (names.length && !names.includes(take)) continue
    const sequence = edits.filter((e) => e.take === take)
    if (take === 'title') await title(sequence[0])
    else if (take === 'cover') await cover(sequence[0])
    else await record(take, sequence)
  }
} finally {
  await browser.close()
  server.close()
}
