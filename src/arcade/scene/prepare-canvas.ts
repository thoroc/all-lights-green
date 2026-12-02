import type { View } from '../canvas'

const FONT = '8px "Press Start 2P", monospace'

// The first thing each frame, as the originals' draw: the room canvas scaled to K screen pixels per room pixel, kept
// crisp, and the room and scratch canvases set to the pixel font, top-aligned and centred.
export const prepareCanvas = ({ main, scratch, k }: View): void => {
  main.setTransform(k, 0, 0, k, 0, 0)
  main.imageSmoothingEnabled = false
  main.font = FONT
  scratch.font = FONT
  main.textBaseline = 'top'
  scratch.textBaseline = 'top'
  main.textAlign = 'center'
  scratch.textAlign = 'center'
}
