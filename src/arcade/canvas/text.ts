import type { View } from './view'

// Text in room pixels, as the originals' T, on the canvas being painted.
export const text = (view: View, words: string, x: number, y: number, colour: string): void => {
  view.target.fillStyle = colour
  view.target.fillText(words, Math.round(x - view.cam), y - view.yo)
}
