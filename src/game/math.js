// Shared by the audio mixer, input and rendering code.
export const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value))
