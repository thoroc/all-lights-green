import type { View } from './view'

// A filled shape on the room canvas, its points placed from the camera, as the originals' poly (the light cones).
export const polygon = (view: View, points: number[][], colour: string): void => {
  const { main, cam } = view
  main.fillStyle = colour
  main.beginPath()
  points.forEach(([x = 0, y = 0], k) => (k ? main.lineTo(x - cam, y) : main.moveTo(x - cam, y)))
  main.fill()
}
