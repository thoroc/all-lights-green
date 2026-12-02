import type { View } from '../canvas'

// The red wash over the view while a mistake flashes, as the originals' draw. The caller counts the flash down.
export const drawFlash = ({ main, vw, vh }: View): void => {
  main.fillStyle = 'rgba(255,60,60,0.28)'
  main.fillRect(0, 0, vw, vh)
}
