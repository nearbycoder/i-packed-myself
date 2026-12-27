import { chromium, webkit, firefox } from 'playwright'
const gpuFlags = [
  '--enable-gpu',
  '--ignore-gpu-blocklist',
  '--use-gl=angle',
  '--use-angle=vulkan',
  '--enable-features=Vulkan',
  '--disable-vulkan-surface',
]
export async function openBrowser(engine = 'chromium', software = process.env.SOFTWARE_RENDERING === '1') {
  if (engine === 'webkit') return webkit.launch()
  if (engine === 'firefox') return firefox.launch()
  return chromium.launch({
    args: software
      ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
      : process.platform === 'linux'
        ? gpuFlags
        : [],
  })
}
export const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4776/'
export async function enter(
  browser,
  { width = 1440, height = 900, touch = false, dpr = 1, init, url = 'play/' } = {}
) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    deviceScaleFactor: dpr,
    acceptDownloads: true,
  })
  const errors = []
  page.on('pageerror', (err) => {
    errors.push(err.message)
    console.error('error', err.message)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.error(m.text())
    }
  })
  page.on('requestfailed', (req) => {
    if (!req.failure().errorText.includes('ABORTED'))
      errors.push(req.url() + ': ' + req.failure().errorText)
  })
  if (init) for (const script of [init].flat()) await page.addInitScript(script)
  await page.goto(new URL(url, process.env.BASE_URL || baseURL).href, { waitUntil: 'domcontentloaded' })
  if (url.startsWith('play/')) await page.locator('#title').waitFor({ timeout: 25000 })
  return { page, errors }
}
