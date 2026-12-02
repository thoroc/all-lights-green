import type { View } from '../../../arcade'
import { GROUND_SKIES } from './ground-skies'
import { parallaxRect } from './parallax-rect'

// The sky through the glass, as Ground Control's draw: six bands with dithered joins, fixed to the screen; at night,
// stars and a moon, otherwise a low sun (lower in the morning), both drifting slowly with the camera.
export const drawSky = (view: View, sky: number): void => {
  const shown = sky % 3
  ;(GROUND_SKIES[shown] ?? []).forEach((colour, k) => {
    view.main.fillStyle = colour
    view.main.fillRect(0, 18 + k * 13, view.vw, 13)
    if (k)
      for (let i = 0; i < view.vw; i += 4) {
        view.main.fillRect(i, 17 + k * 13, 2, 1)
        view.main.fillRect(i + 2, 16 + k * 13, 1, 1)
      }
  })
  if (shown === 1) {
    for (let i = 0; i < 60; i++)
      parallaxRect(view, 0.05, (i * 53) % 760, 20 + ((i * 29) % 44), 1, 1, (i + view.tick) % 13 ? '#ffffff' : '#6a70a0')
    parallaxRect(view, 0.1, 240, 26, 12, 8, '#d6e0ff')
    parallaxRect(view, 0.1, 242, 24, 8, 12, '#d6e0ff')
    parallaxRect(view, 0.1, 245, 26, 6, 7, '#0e1338')
    return
  }
  const sy = shown ? 74 : 63
  parallaxRect(view, 0.1, 286, sy + 5, 20, 14, '#fff3b0')
  parallaxRect(view, 0.1, 288, sy + 2, 16, 20, '#fff3b0')
  parallaxRect(view, 0.1, 291, sy, 10, 24, '#fff3b0')
  parallaxRect(view, 0.1, 276, sy + 15, 40, 1, '#f9c96b')
}
