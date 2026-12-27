import { aceCount, timecode, zoneLabel } from './manifest.js'

export const button = (id, text, cls = 'secondary') =>
  '<button class="' + cls + '" data-go="' + id + '">' + text + '</button>'
const duo = (a, b) => '<div class="duo">' + a + b + '</div>'
const fact = (description, value) =>
  '<div><small>' + description + '</small><strong>' + value + '</strong></div>'
export function journey(sim, tickets, film, done = false) {
  const { s } = sim
  const top = done
    ? s.stamps === 15
      ? 'Four aces, one seat, no empty chairs.'
      : 'Seat 1A gave you a standing ovation.'
    : 'EA 001 &nbsp; · &nbsp; ' + zoneLabel(sim)
  let html =
    '<p class="flight-note">' +
    top +
    (s.express ? ' · Priority baggage' : '') +
    '</p><div class="facts">' +
    fact('Best landing', s.highest.toFixed(1) + ' m') +
    fact('Biggest drop', s.loss.toFixed(1) + ' m') +
    fact('Lip saves', s.saves) +
    fact('Launches', s.pops) +
    fact('Aces', aceCount(s) + ' / 4') +
    fact('Travel time', timecode(s.t)) +
    '</div>'
  if (done)
    html +=
      '<p class="record">' +
      (tickets.best === s.t ? 'Personal best' : 'Best time · ' + timecode(tickets.best)) +
      ' &nbsp; / &nbsp; ' +
      (s.stamps === 15 ? 'Four-ace act' : 'Matinee') +
      '</p>'
  if (!tickets.available)
    html += '<p class="warning">Browser storage unavailable. Keep this tab open to keep your place.</p>'
  html += done ? button('encore', 'One more trick', 'primary') : button('resume', 'Resume', 'primary')
  html += duo(
    button('ticket', 'Claim tag ↓'),
    film.ready ? button('reels', 'Instant replay') : button('controls', 'Controls')
  )
  if (!done)
    html += film.ready
      ? duo(button('controls', 'Controls'), button('settings', 'Settings'))
      : button('settings', 'Settings')
  else html += button('new', 'Play again')
  html += done
    ? button('title', 'Back to title', 'quiet')
    : duo(button('reset', 'Start over', 'quiet'), button('title', 'Back to title', 'quiet'))
  return html
}
export function reels(film, back) {
  let body =
    '<p>Watch your last few seconds in slow motion. Your suitcase stays exactly where you left it.</p>' +
    button('recent', 'Last ' + (film.size / 60).toFixed(1) + ' seconds', 'primary')
  if (film.reels.fall) body += button('fall', 'Biggest drop')
  if (film.reels.save) body += button('save', 'Last lip save')
  return body + button(back, 'Go back', 'quiet')
}
export function controls(back) {
  return (
    '<div class="briefing"><p><b>Rock or roll</b> with A / D or the left and right arrows. Hold Space and lean toward the next belt. Release both to follow the dots. Steer in the air to rotate.</p>' +
    '<p><b>Bite the lip.</b> Press Shift or S as you pass a brass end. Hold to brake. Wind up while hanging to spring away.</p>' +
    '<p><b>Mouse</b> · Hold the left button on either side of the bag to lean and wind. Drag to aim, release to pop. Right-click to snap. Drag with the middle button to roll.</p>' +
    '<p><b>Touch</b> · Hold Wind and a direction together. Release both. Tap Snap for the lip.</p>' +
    '<p><b>Gamepad</b> · Stick or D-pad, A to wind, B to snap, Start to pause. On keyboard, use Esc or P to pause.</p>' +
    '<p><b>Four-ace act</b> · For an extra challenge, land on all four side shelves that carry an ace. You keep your aces even after a fall.</p></div>' +
    button(back, 'Got it', 'primary')
  )
}
export function settings(config, back) {
  const check = (key, name) =>
    '<label>' +
    name +
    '<input type="checkbox" data-opt="' +
    key +
    '" ' +
    (config[key] ? 'checked' : '') +
    '></label>'
  const range = (key, name) =>
    '<label>' +
    name +
    '<input type="range" data-opt="' +
    key +
    '" min="0" max="100" value="' +
    config[key] +
    '"></label>'
  return (
    range('music', 'Music') +
    range('voice', 'Voices') +
    range('fx', 'Effects') +
    check('cc', 'English captions') +
    check('large', 'Larger captions') +
    check('reduce', 'Reduced motion') +
    check('tips', 'Handling tips') +
    check('guide', 'Dotted flight path') +
    '<label>Graphics<select data-opt="quality"><option value="auto">Auto</option><option value="high">High</option><option value="lite">Light</option></select></label>' +
    button(back, 'Done', 'primary')
  )
}
