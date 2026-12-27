import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { serveForTests } from './sandbox.mjs'
import { openBrowser, enter } from './browser.mjs'
import { click } from './input.mjs'
import { readState } from './performance.mjs'

const stop = await serveForTests()
const base = process.env.BASE_URL
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
const checks = []
async function scan(page, label) {
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: axe })
  const report = await page.evaluate(async (values) => {
    const data = await window.axe.run(document, { runOnly: { type: 'tag', values } })
    return data.violations.map((v) => ({
      id: v.id,
      bad: v.nodes.map((n) => n.target + ' ' + n.failureSummary.slice(0, 170)).slice(0, 5),
    }))
  }, tags)
  if (report.length) checks.push({ label, report })
}
async function coffee(page) {
  const cup = page.locator('a.cup').first()
  assert.ok(await cup.isVisible())
  assert.equal(await cup.getAttribute('href'), 'https://buymeacoffee.com/nearbycoder')
  assert.equal(await cup.getAttribute('target'), '_blank')
  assert.equal(await cup.getAttribute('rel'), 'noopener noreferrer')
  assert.match(await cup.textContent(), /Buy me a coffee/i)
}
function verifyErrors(errors) {
  const failures = errors.filter(
    (e) => !/Binding aborted|cancelled|Canceled|interrupted by another load/i.test(e)
  )
  assert.deepEqual(failures, [])
}
async function terminal(browser, name, size) {
  const { page: p, errors } = await enter(browser, { url: '', ...size })
  try {
    await p.evaluate(() => document.fonts.ready)
    assert.equal(await p.title().then((t) => t.includes('I Packed Myself')), true)
    await coffee(p)
    const available = await p.locator('#fly').boundingBox()
    assert.ok(available.y + available.height <= size.height + 1, JSON.stringify(available))
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    if (name === 'chromium') await scan(p, 'Terminal ' + size.width)
    if (size.touch) {
      await p.locator('.toggle').tap()
      assert.equal(await p.locator('#links').isVisible(), true)
      await p.locator('a[href="#handling"]').first().tap()
      assert.equal(await p.locator('#links').isVisible(), false)
    }
    for (const k of ['keys', 'mouse', 'pad', 'touch']) {
      await p.locator('[data-device=' + k + ']').click()
      assert.equal(await p.locator('.switches [aria-pressed=true]').getAttribute('data-device'), k)
      assert.ok((await p.locator('.instructions kbd').count()) >= 1)
    }
    await p.locator('#sweep').focus()
    await p.keyboard.press('End')
    const content = new Set()
    for (let i = 0; i < 4; i++) {
      content.add(await p.locator('#inspection').innerText())
      await p.locator('#random').click()
    }
    assert.equal(content.size, 4)
    await p.locator('#scan').click({ position: { x: 30, y: 35 } })
    assert.ok(Number(await p.locator('#sweep').inputValue()) < 20)
    await p.locator('#call').click()
    await p.waitForFunction(() => document.querySelector('#agent').currentTime > 0.02)
    assert.ok((await p.locator('#page-line').innerText()).includes('rabbit'))
    await p.locator('#voice').evaluate((el) => el.play())
    await p.waitForFunction(() => document.querySelector('#agent').paused)
    assert.equal(await p.locator('#voice').evaluate((el) => el.paused), false)
    await p.locator('#voice').evaluate((el) => el.pause())
    await p.locator('#photos').click()
    const photos = new Set()
    for (let i = 0; i < 6; i++) {
      const src = await p.locator('#photo').evaluate(async (el) => {
        await el.decode()
        return el.src
      })
      photos.add(src)
      await p.locator('#next').click()
    }
    assert.equal(photos.size, 6)
    assert.equal(await p.locator('#film').isVisible(), false)
    await p.locator('#prev').click()
    assert.ok((await p.locator('#shot-caption').textContent()).includes('Last call'))
    if (name === 'chromium') await scan(p, 'Photo and PA ' + size.width)
    await p.locator('#movie').click()
    const supported = await p
      .locator('#film')
      .evaluate((v) => v.canPlayType('video/mp4; codecs="avc1.640029, mp4a.40.2"'))
    if (supported) {
      await p.locator('#watch').click()
      await p.waitForFunction(() => document.querySelector('#film').currentTime > 0.03, null, {
        timeout: 18000,
      })
      await p.waitForFunction(() => document.querySelector('track').track.cues?.length === 21)
      assert.equal(await p.locator('#cc').getAttribute('aria-pressed'), 'true')
      await p.locator('#cc').click()
      assert.equal(await p.locator('#cc').getAttribute('aria-pressed'), 'false')
      await p.locator('#film').evaluate((v) => {
        v.currentTime = 30.91
      })
      await p.waitForFunction(() => {
        const v = document.querySelector('#film')
        return !v.seeking && v.currentTime >= 30.91 && v.readyState >= 2
      })
      const info = await p.locator('#film').evaluate((v) => {
        v.pause()
        return [v.duration, v.videoWidth, v.videoHeight]
      })
      const phone = size.width <= 920
      assert.ok(Math.abs(info[0] - 52) < 0.15)
      assert.deepEqual(info.slice(1), phone ? [1280, 720] : [1920, 1080])
      assert.equal(await p.locator('#cc').getAttribute('aria-pressed'), 'false')
      await p.locator('#cc').click()
      await p.waitForFunction(() => document.querySelector('track').track.cues?.length === 21)
    } else console.warn(name + ' reports no native H.264 decoder. File verified separately.')
    await p.locator('#fly').click()
    await p.locator('#title').waitFor({ timeout: 30000 })
    assert.equal(new URL(p.url()).pathname, new URL('play/', base).pathname)
    await coffee(p)
    verifyErrors(errors)
    console.log(name, 'terminal, interactions and handoff', size.width + '×' + size.height)
  } finally {
    await p.close()
  }
}

async function player(browser, name, size) {
  const { page: p, errors } = await enter(browser, size)
  try {
    await coffee(p)
    if (name === 'chromium') await scan(p, 'Title ' + size.width)
    const press = async (q) => click(p, q, size.touch)
    await press('#learn')
    if (name === 'chromium') await scan(p, 'Controls ' + size.width)
    await press('[data-go=title]')
    await press('[data-options]')
    if (name === 'chromium') await scan(p, 'Settings ' + size.width)
    for (const opt of ['reduce', 'large', 'cc', 'cc', 'tips', 'guide']) {
      await press('[data-opt=' + opt + ']')
    }
    await p.locator('[data-opt=music]').fill('0')
    await p.locator('[data-opt=fx]').fill('24')
    await p.locator('[data-opt=voice]').fill('100')
    await p.locator('[data-opt=quality]').selectOption('lite')
    await press('[data-go=title]')
    await press('#play')
    assert.equal(await p.locator('a.cup').isVisible(), false)
    await p.keyboard.down('Space')
    await p.keyboard.down('KeyD')
    await p.waitForFunction(() => document.querySelector('#gauge b').textContent === 'FULL')
    await p.keyboard.up('Space')
    await p.keyboard.up('KeyD')
    await p.waitForFunction(() => +document.querySelector('#height').textContent > 3)
    await p.waitForFunction(
      () => Math.abs(Number(document.querySelector('#height').textContent) - 2.35) < 0.12
    )
    await p.waitForTimeout(260)
    await press('#pause')
    const saved = await readState(p)
    assert.equal(saved.deck, 1)
    assert.equal(saved.pops, 1)
    if (name === 'chromium') await scan(p, 'Pause ' + size.width)
    await press('[data-go=reels]')
    await press('[data-go=recent]')
    await p.locator('#scrub').focus()
    await p.keyboard.press('End')
    await p.waitForFunction(
      () => document.querySelector('#motion').getAttribute('aria-label') === 'Play replay'
    )
    await press('#speed')
    assert.match(await p.locator('#speed').getAttribute('aria-label'), /^1×/)
    await press('#speed')
    assert.match(await p.locator('#speed').getAttribute('aria-label'), /^0\.35×/)
    if (name === 'chromium') await scan(p, 'Replay ' + size.width)
    await press('#motion')
    await p.waitForFunction(() => Number(document.querySelector('#scrub').value) < 60)
    await press('#leave-reel')
    assert.deepEqual(await readState(p), saved)
    await p.reload()
    await p.locator('#title').waitFor()
    assert.match(await p.locator('#play').innerText(), /resume/i)
    await press('#play')
    await p.keyboard.down('Space')
    await p.waitForFunction(() => document.querySelector('#gauge b').textContent === 'FULL')
    await p.keyboard.press('Escape')
    await p.keyboard.up('Space')
    const wound = await readState(p)
    assert.equal(wound.charge, 0)
    await press('[data-go=resume]')
    await p.waitForTimeout(200)
    await p.keyboard.press('Escape')
    assert.equal((await readState(p)).pops, 1)
    await press('[data-go=reset]')
    await press('[data-go=pause]')
    await press('[data-go=reset]')
    await press('[data-go=new]')
    await p.waitForFunction(() => document.querySelector('#height').textContent === '0.0')
    verifyErrors(errors)
    console.log(
      name,
      'real-time play, disarm, pause, replay, reset and resume',
      size.width + '×' + size.height
    )
  } finally {
    await p.close()
  }
}
async function recorder(browser) {
  const { page: p, errors } = await enter(browser, { url: 'stream/', width: 1536, height: 864 })
  try {
    const frame = p.frameLocator('#flight')
    await frame.locator('#play').click()
    await p.keyboard.down('KeyD')
    await p.keyboard.down('Space')
    await frame.locator('#gauge b').filter({ hasText: 'FULL' }).waitFor()
    await p.keyboard.up('KeyD')
    await p.keyboard.up('Space')
    await p.waitForFunction(() => Number(document.getElementById('peak').textContent) > 3)
    await p.keyboard.press('Escape')
    await p.waitForFunction(() => document.documentElement.dataset.mode === 'paused')
    await scan(p, 'Recorder')
    await p.locator('#prefs').click()
    await p.locator('#flip').click()
    await p.locator('#again').click()
    await p.locator('#exit').click()
    const download = p.waitForEvent('download')
    await p.locator('#print').click()
    const bytes = readFileSync(await (await download).path())
    assert.equal(bytes.readUInt32BE(16), 1600)
    assert.equal(bytes.readUInt32BE(20), 900)
    verifyErrors(errors)
    console.log('Recorder and PNG chart')
  } finally {
    await p.close()
  }
}
async function storageDenied(browser) {
  const blocked = () => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Denied', 'SecurityError')
      },
    })
    Object.defineProperty(navigator, 'getGamepads', {
      value() {
        throw new DOMException('Denied', 'SecurityError')
      },
    })
  }
  const { page: p, errors } = await enter(browser, { init: blocked })
  await p.keyboard.press('Enter')
  await p.keyboard.down('KeyD')
  await p.keyboard.down('Space')
  await p.waitForFunction(() => document.querySelector('#gauge b').textContent === 'FULL')
  await p.keyboard.up('KeyD')
  await p.keyboard.up('Space')
  await p.waitForFunction(() => +document.querySelector('#height').textContent > 3)
  await p.keyboard.press('Escape')
  assert.match(await p.locator('#dialog').innerText(), /storage unavailable/i)
  verifyErrors(errors)
  await p.close()
  console.log('Restricted storage and Gamepad API')
}
async function offline(browser) {
  const page = await browser.newPage()
  await page.route('**/packed.wasm', (route) => route.abort('internetdisconnected'))
  await page.goto(new URL('play/', base).href)
  await page.locator('#retry').waitFor({ timeout: 8000 })
  assert.match(await page.locator('#loadMsg').textContent(), /connection/)
  await page.unroute('**/packed.wasm')
  await page.route('**/*.woff2', (route) => route.abort())
  await page.locator('#retry').click()
  await page.locator('#title').waitFor()
  await page.close()
  console.log('Retry missing WASM, then start without fonts')
}

const engines = process.argv.slice(2)
try {
  for (const name of engines.length ? engines : ['chromium']) {
    const b = await openBrowser(name)
    try {
      for (const size of [
        { width: 1440, height: 900, touch: false },
        { width: 390, height: 844, touch: true },
        { width: 844, height: 390, touch: true },
      ]) {
        await terminal(b, name, size)
        await player(b, name, size)
      }
      if (name === 'chromium') {
        await recorder(b)
        await offline(b)
        await storageDenied(b)
      }
    } finally {
      await b.close()
    }
  }
  if (checks.length) throw Error('Accessibility findings ' + JSON.stringify(checks))
} finally {
  stop()
}
