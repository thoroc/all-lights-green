// The arcade palette, shared with the games: cyan is the agent, pink is you, yellow is what you learn,
// red and green are the station lights. src/styles.css carries the same values as Tailwind theme tokens.
export const PALETTE = {
  night: '#17122b',
  night2: '#120e22',
  panel: '#231b45',
  panel2: '#30265e',
  rule: '#4a3d85',
  ink: '#f6eedc',
  dim: '#c3bce0',
  agent: '#62e0e6',
  you: '#ff6fa8',
  learn: '#ffd447',
  alarm: '#ff7a6b',
  good: '#5cf08a',
  buttonText: '#2a1f00',
} as const

export type Colour = keyof typeof PALETTE

// Text colour, background, and the WCAG AA minimum: 4.5 for body text, 3 for large text and buttons.
export const TEXT_PAIRS: [Colour, Colour, number][] = [
  ['ink', 'night', 4.5],
  ['ink', 'panel', 4.5],
  ['dim', 'night', 4.5],
  ['dim', 'night2', 4.5],
  ['dim', 'panel', 4.5],
  ['dim', 'panel2', 3],
  ['agent', 'night', 4.5],
  ['agent', 'panel', 4.5],
  ['you', 'night', 4.5],
  ['learn', 'night', 3],
  ['learn', 'panel', 3],
  ['alarm', 'panel', 4.5],
  ['alarm', 'night', 3],
  ['good', 'panel', 4.5],
  ['buttonText', 'learn', 3],
]
