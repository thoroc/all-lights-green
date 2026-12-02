import { PIP_PARTS } from './pip-parts'

// Pip as the certificate draws it on its small canvas, as the originals: each part at its own size, centred at 10, 7.
export const drawPipBadge = (pen: CanvasRenderingContext2D): void => {
  PIP_PARTS.forEach(([x, y, width, height, colour]) => {
    pen.fillStyle = colour
    pen.fillRect(10 + x, 7 + y, width, height)
  })
}
