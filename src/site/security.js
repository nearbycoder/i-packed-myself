const $ = (id) => document.getElementById(id)
const declarations = [
  ['An upright piano. Laid flat to comply with cabin rules.', 'A whole piano with a tiny stool.'],
  ['Seven doves. All seven have requested a window seat.', 'Seven doves in top hats.'],
  ['A box of carrots. The rabbit declared them as dependants.', 'Fourteen carrots in two neat rows.'],
  [
    'A pair of trousers. Both legs are travelling separately.',
    'A pair of spotted stage trousers split in two.',
  ],
]
export function security() {
  const canvas = $('scan'),
    slider = $('sweep'),
    readout = $('inspection')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const navy = '#102d43',
    yellow = '#ffbf42',
    cream = '#fff2c0',
    cyan = '#83ffe9',
    ghost = '#61d3e1',
    pale = '#5ca5c0'
  let parcel = 0
  const fill = (color, line, stroke) => {
    if (color) {
      ctx.fillStyle = color
      ctx.fill()
    }
    if (line) {
      ctx.lineWidth = line
      ctx.strokeStyle = stroke
      ctx.stroke()
    }
  }
  const box = (x, y, w, h, r, color, line, stroke) => {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, r)
    fill(color, line, stroke)
  }
  const circle = (x, y, r, color, line, stroke) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    fill(color, line, stroke)
  }
  function path(d, color = null, line = 0, stroke = cyan) {
    const p = new Path2D(d)
    if (color) {
      ctx.fillStyle = color
      ctx.fill(p)
    }
    if (line) {
      ctx.lineWidth = line
      ctx.strokeStyle = stroke
      ctx.stroke(p)
    }
  }
  const print = (str, x, y, color, size = 29) => {
    ctx.font = '600 ' + size + 'px "IBM Plex Mono", monospace'
    ctx.fillStyle = color
    ctx.fillText(str, x, y)
  }
  function bench() {
    const grad = ctx.createLinearGradient(0, 0, 0, 650)
    grad.addColorStop(0, '#234f64')
    grad.addColorStop(0.67, '#efb384')
    grad.addColorStop(1, '#f8c18c')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 1056, 650)
    for (let i = 0; i < 9; i++) box(60 + i * 141, 0, 27, 545, 4, '#5b808a')
    for (let i = 0; i < 4; i++) box(0, 101 + i * 170, 1056, 10, 0, '#fde9bd')
    box(0, 539, 1056, 111, 0, navy)
    for (let i = 1; i < 17; i++) {
      const x = i * 74 - 33
      circle(x, 588, 34, '#809ba3', 5, '#041a2b')
      circle(x, 589, 23, '#557581', 3, '#f4e1c0')
      circle(x, 589, 8, navy)
    }
    box(0, 620, 1056, 40, 0, '#f57539')
    box(112, 158, 824, 377, 64, '#035879', 8, navy)
    box(114, 149, 824, 361, 60, '#0084a4', 8, navy)
    box(119, 155, 814, 323, 57, '#0087a9', 5, '#038099')
    box(115, 251, 822, 33, 13, '#733b2c', 7, navy)
    box(118, 247, 815, 11, 5, cream)
    box(118, 277, 815, 9, 4, cream)
    for (const side of [-1, 1]) {
      const x = 523 + side * 223
      box(x - 41, 143, 82, 384, 12, '#744538', 6, navy)
      for (let i = 0; i < 11; i++) {
        box(x - 34, 149 + i * 34, 34, 34, 0, i % 2 ? cream : navy)
        box(x, 149 + i * 34, 34, 34, 0, i % 2 ? navy : cream)
      }
      const clasp = 523 + side * 132
      box(clasp - 30, 211, 60, 101, 10, yellow, 7, navy)
      box(clasp - 17, 227, 34, 59, 8, '#e37d30', 5, '#6d4228')
      box(clasp - 14, 231, 28, 25, 3, '#fff0af')
      const foot = 523 + side * 321
      box(foot - 38, 504, 76, 36, 13, navy)
      circle(foot + 18 * side, 220, 24, yellow, 4, navy)
      circle(foot + 18 * side, 220, 10, '#ffe4b3')
    }
    path('M410 155V116Q410 81 445 81H604Q639 81 639 116V155', null, 44, navy)
    path('M410 155V116Q410 81 445 81H604Q639 81 639 116V155', null, 30, '#995734')
    path('M412 117Q412 77 449 77H596Q642 77 642 117', null, 4, '#e1965c')
    circle(539, 396, 81, '#ed6433', 9, cream)
    path('M469 401L581 365Q624 356 593 379L549 401 532 448H518L525 410L489 421L467 410Z', cream)
    path('M494 372L517 372L550 388L530 397Z', cream)
    ctx.save()
    ctx.translate(736, 350)
    ctx.rotate(-0.28)
    box(0, 0, 127, 90, 9, '#fcb63b', 5, cream)
    print('EA', 19, 66, navy, 61)
    ctx.restore()
    ctx.save()
    ctx.translate(376, 339)
    ctx.rotate(0.22)
    box(0, 0, 65, 133, 6, yellow, 4, '#e59f30')
    circle(32, 19, 6, navy)
    print('001', 5, 90, navy, 31)
    ctx.restore()
    path('M404 361Q462 296 390 261Q348 243 392 341', null, 5, navy)
  }
  function contents() {
    ctx.save()
    ctx.shadowBlur = 8
    ctx.shadowColor = '#45f5ff99'
    if (parcel === 0) {
      box(226, 207, 479, 210, 11, '#00c6ca20', 8, cyan)
      box(203, 188, 527, 27, 6, '#007592', 5, ghost)
      for (let i = 0; i < 16; i++) box(259 + i * 27, 233, 9, 103, 2, '#4dabb4')
      path('M248 341L658 238M283 352L673 259', null, 8, cyan)
      box(211, 348, 507, 77, 6, '#064967', 5, cyan)
      for (let i = 0; i < 21; i++) {
        box(224 + i * 23, 360, 21, 54, 2, '#97ffe8')
      }
      for (let i = 0; i < 20; i++) if (![2, 6].includes(i % 7)) box(239 + i * 23, 356, 12, 33, 2, '#084457')
      for (let x of [242, 661]) {
        box(x, 424, 19, 66, 3, ghost)
        circle(x + 9, 494, 9, cyan)
      }
      box(766, 397, 103, 25, 12, '#206a6c', 5, cyan)
      for (let x of [777, 838]) box(x, 424, 11, 70, 2, ghost)
      for (let j = 0; j < 2; j++) {
        ctx.save()
        ctx.translate(757 + j * 64, 265 + j * 52)
        ctx.rotate(-0.12)
        path('M0 45V-7L28 -13V6H0', null, 6, yellow)
        circle(-9, 45, 14, yellow)
        ctx.restore()
      }
    } else if (parcel === 1) {
      for (let i = 0; i < 7; i++) {
        ctx.save()
        ctx.translate(i < 4 ? 246 + 181 * i : 346 + 173 * (i - 4), i < 4 ? 271 : 422)
        if (i % 2 === 0) ctx.scale(-1, 1)
        path('M-67 -4Q-9 17 2 -13Q18 -62 49 -40Q65 -26 43 8Q3 90 -67 -4Z', '#42dfcf44', 6, cyan)
        path('M-49 5Q-8 36 4 -3Q-40 -34 -49 5Z', null, 4, ghost)
        circle(38, -26, 5, cream)
        path('M54 -28L78 -17L52 -13Z', yellow)
        box(8, -78, 46, 32, 4, navy, 5, yellow)
        box(-1, -48, 66, 7, 3, yellow)
        ctx.restore()
      }
    } else if (parcel === 2) {
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 7; i++) {
          ctx.save()
          ctx.translate(222 + i * 101, 259 + j * 153)
          ctx.rotate(i % 2 ? 0.49 : -0.42)
          path('M-29 -22Q-1 -45 29 -22Q25 24 -2 73Z', '#ea81324d', 5, yellow)
          path('M0 -24Q-59 -82 1 -48Q24 -94 14 -41Q69 -49 0 -24Z', '#246d62', 5, cyan)
          path('M-19 0H3 M0 20H16 M-12 36H2', null, 4, yellow)
          ctx.restore()
        }
    } else {
      for (const sign of [-1, 1]) {
        ctx.save()
        ctx.translate(525 + 13 * sign, 192)
        ctx.scale(sign, 1)
        ctx.rotate(-0.32)
        path('M0 0H176L190 74L170 264L9 269L14 68L0 61Z', '#50bfbe40', 6, cyan)
        box(3, 2, 167, 36, 9, null, 4, ghost)
        for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) circle(39 + 49 * i, 77 + 50 * j, 11, yellow)
        box(6, 246, 179, 33, 8, '#215c75', 5, cyan)
        ctx.restore()
      }
      path('M470 199L508 219L544 180L579 229L615 201', null, 5, yellow)
    }
    ctx.restore()
  }
  function xray() {
    const g = ctx.createRadialGradient(532, 332, 57, 532, 332, 586)
    g.addColorStop(0, '#105675')
    g.addColorStop(1, '#032449')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 1056, 650)
    for (let k = 0; k < 34; k++) {
      box(32 * k, 0, 1.6, 650, 0, '#17567e')
      box(0, 32 * k, 1056, 1.6, 0, '#17567e')
    }
    box(108, 143, 839, 397, 62, '#02497359', 9, ghost)
    box(124, 161, 807, 361, 44, null, 2, pale)
    path('M410 144V116Q410 81 445 81H604Q639 81 639 116V144', null, 15, ghost)
    for (const x of [294, 741]) box(x - 21, 142, 60, 396, 9, null, 4, pale)
    for (let k = 0; k < 15; k++) circle(44 + k * 70, 593, 28, null, 4, pale)
    print('EA / 0' + (parcel + 1), 51, 76, cyan)
    print('X-RAY', 887, 76, cyan)
    contents()
  }
  const layers = [bench, xray].map(() => document.createElement('canvas'))
  function paint() {
    for (const [i, fn] of [bench, xray].entries()) {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      fn()
      const layer = layers[i]
      layer.width = canvas.width
      layer.height = canvas.height
      layer.getContext('2d').drawImage(canvas, 0, 0)
    }
    draw()
  }
  function draw() {
    const percent = Number(slider.value),
      x = percent * 10.56
    ctx.drawImage(layers[0], 0, 0)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, x, 650)
    ctx.clip()
    ctx.drawImage(layers[1], 0, 0)
    ctx.restore()
    if (percent > 0 && percent < 100) {
      ctx.save()
      ctx.shadowBlur = 27
      ctx.shadowColor = cyan
      box(x - 6, 0, 12, 650, 0, cyan)
      box(x - 2, 0, 4, 650, 0, 'white')
      ctx.restore()
    }
    const msg =
      percent >= 78
        ? declarations[parcel][0]
        : percent >= 40
          ? 'Unusual density. Keep scanning…'
          : 'Slide to inspect the bag.'
    if (readout.textContent !== msg) readout.textContent = msg
    const alt = percent >= 78 ? declarations[parcel][1] : 'A blue suitcase on the X-ray belt.'
    canvas.setAttribute('aria-label', alt)
    slider.setAttribute('aria-valuetext', percent + ' percent scanned')
  }
  function move(e) {
    const rect = canvas.getBoundingClientRect()
    slider.value = ((e.clientX - rect.left) * 100) / rect.width
    draw()
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    move(e)
  }
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) move(e)
  }
  slider.oninput = draw
  $('random').onclick = () => {
    parcel = (parcel + 1) % declarations.length
    if (+slider.value < 40) slider.value = 85
    paint()
  }
  paint()
  document.fonts.ready.then(paint)
}
