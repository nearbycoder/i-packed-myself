// Source speed is in simulation ticks per output frame at 30 fps. A value
// of 4 plays at full speed. Earlier ticks are reached using normal input.
export const fps = 30
export const cuts = [
  ['call', 'title', 4, 4, 120],
  ['pop', 'matinee', 4, 4, 93],
  ['clock', 'matinee', 2220, 4, 66],
  ['scan', 'matinee', 3450, 4, 66],
  ['draft', 'matinee', 5844, 4, 66],
  ['wing', 'matinee', 7560, 4, 54],
  ['high', 'matinee', 9300, 4, 60],
  ['miss', 'drop', 9800, 4, 279],
  ['rewind', 'drop', 10564, -20, 39],
  ['roll', 'caught', 9784, 2, 84],
  ['bite', 'caught', 9952, 1, 60],
  ['save', 'caught', 10012, 2, 124],
  ['gate', 'caught', 10260, 2, 126],
  ['card', 'caught', 10700, 2, 73],
  ['cover', 'cover', 0, 1, 250],
]
let elapsed = 0
export const edits = cuts.map(([name, take, first, stride, length]) => {
  const start = elapsed
  elapsed += length
  return { name, take, first, stride, length, start, end: elapsed }
})
export const frames = elapsed
export const seconds = frames / fps
