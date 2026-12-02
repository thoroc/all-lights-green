import type { View } from '../canvas'
import type { Colleague } from '../people'

// The intro's caption for the colleague it is showing (level counts from 0): a dark band along the bottom, the level
// and name, then their role, as the originals' draw.
export const drawIntroCaption = ({ main, vw, vh }: View, level: number, colleague: Colleague): void => {
  main.fillStyle = 'rgba(12,9,25,0.88)'
  main.fillRect(0, vh - 34, vw, 34)
  main.fillStyle = '#ffd447'
  main.fillText(`LEVEL ${level + 1}: ${colleague.name.toUpperCase()}`, Math.round(vw / 2), vh - 28)
  main.fillStyle = '#f6eedc'
  main.fillText(colleague.role.toUpperCase(), Math.round(vw / 2), vh - 15)
}
