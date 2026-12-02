import type { Game } from '../game'
import { ROOM_WIDTH } from '../room'

export type Screen = { width: number; innerHeight: number; dpr: number }

// The canvas sized to the scene, as the originals' fit: a whole number of screen pixels per room pixel (K), the height
// between 240 and 62% of the window, and as much of the room shown as fits the width (VW, 200 to the whole room). A
// scene with no width is left alone.
export const fitCanvas = ({ room }: Game, canvas: HTMLCanvasElement, { width, innerHeight, dpr }: Screen): void => {
  if (!width) return
  const { view } = room
  const height = Math.max(
    Math.min((width * view.vh) / 320, Math.max(260, innerHeight * 0.62)),
    Math.min(240, (width * view.vh) / 200),
  )
  view.k = Math.max(1, Math.round((height * dpr) / view.vh))
  view.vw = Math.max(200, Math.min(ROOM_WIDTH, Math.floor((width * dpr) / view.k)))
  if (canvas.width !== view.vw * view.k || canvas.height !== view.vh * view.k) {
    canvas.width = view.vw * view.k
    canvas.height = view.vh * view.k
  }
  canvas.style.width = `${(view.vw * view.k) / dpr}px`
  canvas.style.height = `${(view.vh * view.k) / dpr}px`
}
