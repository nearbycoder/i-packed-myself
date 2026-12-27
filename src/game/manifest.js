const areas = [
  'CHECK-IN',
  'THE SORT',
  'LOST PROPERTY',
  'SECURITY',
  'AIR MAIL',
  'CAROUSEL',
  'FLIGHT DECK',
  'LAST CALL',
  'ARRIVALS',
]
// A full straight release can clear the first belt and, from the right
// side of the floor, land on the second one. This is a hint only.
export const checkInLean = (distance) => {
  if (Math.abs(distance) > 9.1) return null
  if (distance > -8.25 && distance < 3.02) return 0
  return Math.sign(distance)
}
export const metres = (s) => Math.max(0, s.y - 0.385)
export const aceCount = (s) => [1, 2, 4, 8].filter((mask) => s.stamps & mask).length
export const timecode = (seconds) =>
  Math.floor(seconds / 60) +
  ':' +
  String(Math.floor(seconds) % 60).padStart(2, '0') +
  '.' +
  Math.floor((seconds * 10) % 10)

// The chip describes the room in view. The highest stage is reserved for
// story and sticker progress, including after a long fall.
export function zoneLabel({ s, decks }) {
  let id = 0
  if (s.show) id = 8
  else if (s.deck >= 0 && s.deck < 39) id = Math.floor(s.deck / 5)
  else while (id < 7 && s.y >= decks[5 * (id + 1)].home_y - 0.52) id++
  return String(id + 1).padStart(2, '0') + ' / ' + areas[id]
}

// Explicit opt-in for the self-hosted flight recorder. No incoming commands.
// A cross-origin parent cannot read this flight or receive any messages.
export function broadcastLink() {
  const off = () => {}
  if (window.parent === window || new URLSearchParams(location.search).get('broadcast') !== '1') return off
  try {
    if (window.parent.location.origin !== location.origin) return off
  } catch {
    return off
  }
  let sent = -Infinity,
    prior = ''
  return (t, screen, sim, back) => {
    const mode = ['game', 'replay', 'end'].includes(screen)
      ? screen
      : screen === 'pause' || back === 'pause'
        ? 'paused'
        : 'menu'
    if (mode === prior && t - sent < 198) return
    prior = mode
    sent = t
    const { s } = sim
    window.parent.postMessage(
      {
        type: 'ipm:flight',
        v: 1,
        mode,
        height: +metres(s).toFixed(1),
        peak: +s.peak.toFixed(1),
        loss: +s.loss.toFixed(1),
        saves: s.saves,
        zone: zoneLabel(sim),
      },
      location.origin
    )
  }
}
