import { rect } from './rect'
import { text } from './text'
import type { View } from './view'

// A framed sign with its lines centred, ten pixels apart, as the originals' sign.
export const sign = (view: View, x: number, y: number, w: number, h: number, lines: string[], colour: string): void => {
  rect(view, x, y, w, h, '#0c0919')
  rect(view, x + 1, y + 1, w - 2, h - 2, '#17122b')
  rect(view, x + 1, y + 1, w - 2, 1, '#2b2256')
  rect(view, x + 2, y + 2, 1, 1, '#8d86b3')
  rect(view, x + w - 3, y + 2, 1, 1, '#8d86b3')
  lines.forEach((line, k) => text(view, line, x + w / 2, y + 5 + k * 10, colour))
}
